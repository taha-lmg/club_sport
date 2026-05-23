
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Equipe } from '@/types/equipe';
import { getAllEquipes, deleteEquipe } from '@/services/equipeService';
import { useAuth } from '@/contexts/AuthContext';
import { Plus, Search, Edit, Trash2, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const EquipeListPage = () => {
  const [equipes, setEquipes] = useState<Equipe[]>([]);
  const [filteredEquipes, setFilteredEquipes] = useState<Equipe[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isAdmin, isEntraineur, authState } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchEquipes();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = equipes.filter(equipe => 
        equipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (equipe.sportName && equipe.sportName.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredEquipes(filtered);
    } else {
      setFilteredEquipes(equipes);
    }
  }, [searchTerm, equipes]);

  const fetchEquipes = async () => {
    try {
      setLoading(true);
      
      // For development, use mock data
      // In production, uncomment the service call
      /*
      const data = await getAllEquipes();
      setEquipes(data);
      */
      
      // Mock data
      /*setTimeout(() => {
        const mockEquipes: Equipe[] = [
          { id: 1, name: 'Senior Football Team', sportId: 1, sportName: 'Football', entraineurId: 2, entraineurName: 'Coach Martin', createdAt: '2023-01-15', updatedAt: '2023-04-10' },
          { id: 2, name: 'Junior Basketball', sportId: 2, sportName: 'Basketball', entraineurId: 2, entraineurName: 'Coach Martin', createdAt: '2023-02-20', updatedAt: '2023-04-05' },
          { id: 3, name: 'Tennis Academy', sportId: 3, sportName: 'Tennis', entraineurId: 4, entraineurName: 'Coach Sophie', createdAt: '2023-03-10', updatedAt: '2023-03-28' },
          { id: 4, name: 'Swimming Club', sportId: 4, sportName: 'Swimming', entraineurId: 5, entraineurName: 'Coach Pierre', createdAt: '2023-01-05', updatedAt: '2023-04-15' },
          { id: 5, name: 'Youth Football', sportId: 1, sportName: 'Football', entraineurId: 6, entraineurName: 'Coach Thomas', createdAt: '2023-02-12', updatedAt: '2023-03-22' },
        ];
        
        setEquipes(mockEquipes);
        setFilteredEquipes(mockEquipes);
        setLoading(false);
      }, 500);
      */
      const data = await getAllEquipes();
      setEquipes(data);
      setFilteredEquipes(data);
      setLoading(false);
      
    } catch (err) {
      console.error('Failed to fetch equipes:', err);
      setError('Failed to load teams');
      setLoading(false);
    }
  };

  const handleAddEquipe = () => {
    navigate('/equipes/add');
  };

  const handleEditEquipe = (id: number) => {
    navigate(`/equipes/${id}/edit`);
  };

  const handleViewEquipe = (id: number) => {
    navigate(`/equipes/${id}`);
  };

  const handleDeleteEquipe = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this team?')) {
      try {
        await deleteEquipe(id);
        setEquipes(equipes.filter(equipe => equipe.id !== id));
      } catch (err) {
        console.error(`Failed to delete team ${id}:`, err);
        setError('Failed to delete team');
      }
    }
  };

  const canManage = (equipe: Equipe) => {
    if (isAdmin()) return true;
    if (isEntraineur() && authState.user && equipe.entraineurId === authState.user.id) return true;
    return false;
  };

  if (loading) {
    return (
      <MainLayout title="Teams">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sport-blue"></div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Teams">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search teams..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {(isAdmin()) && (
          <Button 
            onClick={handleAddEquipe}
            className="bg-sport-blue hover:bg-blue-600"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Team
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
          <CardTitle>All Teams</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredEquipes.length > 0 ? (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Sport</TableHead>
                    <TableHead>Coach</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEquipes.map((equipe) => (
                    <TableRow key={equipe.id}>
                      <TableCell className="font-medium">{equipe.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-gray-50">
                          {equipe.sportName || `Sport ${equipe.sportId}`}
                        </Badge>
                      </TableCell>
                      <TableCell>{equipe.entraineurName || `Coach ${equipe.entraineurId}`}</TableCell>
                      <TableCell>{new Date(equipe.createdAt).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleViewEquipe(equipe.id)}
                          >
                            <Users className="h-4 w-4" />
                          </Button>
                          {isAdmin() && (
                            <>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleEditEquipe(equipe.id)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              {isAdmin() && (
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="text-red-500 hover:text-red-600"
                                  onClick={() => handleDeleteEquipe(equipe.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              )}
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
              <p className="text-gray-500">No teams found</p>
              {(isAdmin()) && (
                <Button 
                  onClick={handleAddEquipe}
                  variant="link"
                  className="mt-2 text-sport-blue"
                >
                  Create your first team
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </MainLayout>
  );
};

export default EquipeListPage;
