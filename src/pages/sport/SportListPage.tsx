import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { getAllSports, deleteSport } from '@/services/sportService';
import { Sport } from '@/types/sport';
import { Plus, Search, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const SportListPage = () => {
  const [sports, setSports] = useState<Sport[]>([]);
  const [filteredSports, setFilteredSports] = useState<Sport[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSports();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = sports.filter((sport) =>
        sport.nom.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredSports(filtered);
    } else {
      setFilteredSports(sports);
    }
  }, [searchTerm, sports]);

  const fetchSports = async () => {
    try {
      setLoading(true);
      const data = await getAllSports();
      setSports(data);
      setFilteredSports(data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch sports:', err);
      setError('Failed to load sports');
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this sport?')) {
      try {
        await deleteSport(id);
        const updatedSports = sports.filter((sport) => sport.id !== id);
        setSports(updatedSports);
        setFilteredSports(updatedSports);
      } catch (err) {
        console.error(`Failed to delete sport ${id}:`, err);
        setError('Failed to delete sport');
      }
    }
  };

  const handleAddSport = () => {
    navigate('/sports/add');
  };

  const handleViewSport = (id: number) => {
    navigate(`/sports/${id}`);
  };

  if (loading) {
    return (
      <MainLayout title="Sports">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sport-blue"></div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Sports">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search sports..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button onClick={handleAddSport} className="bg-sport-blue hover:bg-blue-600">
          <Plus className="h-4 w-4 mr-2" />
          Add Sport
        </Button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>All Sports</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredSports.length > 0 ? (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSports.map((sport) => (
                    <TableRow key={sport.id}>
                      <TableCell>
                        <button
                          onClick={() => handleViewSport(sport.id)}
                          className="text-sport-blue hover:underline font-medium"
                        >
                          {sport.nom}
                        </button>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDelete(sport.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-500">No sports found</p>
              <Button
                onClick={handleAddSport}
                variant="link"
                className="mt-2 text-sport-blue"
              >
                Create your first sport
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </MainLayout>
  );
};

export default SportListPage;
