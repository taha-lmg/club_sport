import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getAllMatches, deleteMatch } from '@/services/matchService';
import { Match } from '@/types/match';
import { useAuth } from '@/contexts/AuthContext';
import { Plus, Search, Edit, Calendar, Trash } from 'lucide-react';

const MatchListPage = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [filteredMatches, setFilteredMatches] = useState<Match[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isAdmin, isEntraineur } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchMatches();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = matches.filter(match =>
        (match.equipe1?.nom.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (match.equipe2?.nom.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (match.stade?.nom?.toLowerCase().includes(searchTerm.toLowerCase())) ||
        match.status.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredMatches(filtered);
    } else {
      setFilteredMatches(matches);
    }
  }, [searchTerm, matches]);

  const fetchMatches = async () => {
    try {
      setLoading(true);
      const data = await getAllMatches();
      setMatches(data);
      setFilteredMatches(data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch matches:', err);
      setError('Failed to load matches');
      setLoading(false);
    }
  };

  const handleAddMatch = () => {
    navigate('/matches/add');
  };

  const handleEditMatch = (id: number) => {
    navigate(`/matches/${id}/edit`);
  };

  const handleViewMatch = (id: number) => {
    navigate(`/matches/${id}`);
  };

  const handleDeleteMatch = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this match?')) return;
    try {
      await deleteMatch(id);
      const updatedMatches = matches.filter(match => match.id !== id);
      setMatches(updatedMatches);
      setFilteredMatches(updatedMatches.filter(match =>
        match.equipe1?.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        match.equipe2?.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        match.stade?.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        match.status.toLowerCase().includes(searchTerm.toLowerCase())
      ));
    } catch (err) {
      console.error('Failed to delete match:', err);
      alert('Failed to delete match');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'UPCOMING':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Upcoming</Badge>;
      case 'ONGOING':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Ongoing</Badge>;
      case 'COMPLETED':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>;
      case 'CANCELLED':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  if (loading) {
    return (
      <MainLayout title="Matches">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sport-blue"></div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Matches">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search matches..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {(isAdmin()) && (
          <Button
            onClick={handleAddMatch}
            className="bg-sport-blue hover:bg-blue-600"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Match
          </Button>
        )}
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>All Matches</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredMatches.length > 0 ? (
            <div className="rounded-md border overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Teams</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Result</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMatches.map((match) => (
                    <TableRow key={match.id}>
                      <TableCell>
                        <div className="font-medium">
                          {match.equipe1Nom} vs {match.equipe2Nom}
                        </div>
                      </TableCell>
                      <TableCell>{new Date(match.date).toLocaleDateString()}</TableCell>
                      <TableCell>{match.lieu || 'N/A'}</TableCell>
                      <TableCell>{getStatusBadge(match.status)}</TableCell>
                      <TableCell>
                        {match.status === 'COMPLETED' || 'ONGOING' ? (
                          <span className="font-bold">{match.scoreA} - {match.scoreB}</span>
                        ) : (
                          <span className="text-gray-500">-</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleViewMatch(match.id)}
                          >
                            <Calendar className="h-4 w-4" />
                          </Button>
                          {(isAdmin()) && (
                            <>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleEditMatch(match.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDeleteMatch(match.id)}
                              >
                                <Trash className="h-4 w-4 text-red-600" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-500">No matches found</p>
              {(isAdmin()) && (
                <Button
                  onClick={handleAddMatch}
                  variant="link"
                  className="mt-2 text-sport-blue"
                >
                  Create your first match
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </MainLayout>
  );
};

export default MatchListPage;
