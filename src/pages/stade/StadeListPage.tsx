// src/pages/stade/StadeListPage.tsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Plus, Search, Edit, Trash2, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { getAllStades, deleteStade } from '@/services/stadeService';

interface Stade {
  id: number;
  nom: string;
  ville: string;
  capacite: number;
}

const StadeListPage = () => {
  const [stades, setStades] = useState<Stade[]>([]);
  const [filteredStades, setFilteredStades] = useState<Stade[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStades();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = stades.filter(stade => 
        stade.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        stade.ville.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredStades(filtered);
    } else {
      setFilteredStades(stades);
    }
  }, [searchTerm, stades]);

  const fetchStades = async () => {
    try {
      setLoading(true);
      const data = await getAllStades();
      setStades(data);
      setFilteredStades(data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch stades:', err);
      setError('Failed to load stadiums');
      setLoading(false);
    }
  };

  const handleAddStade = () => {
    navigate('/stades/add');
  };

  const handleEditStade = (id: number) => {
    navigate(`/stades/edit/${id}`);
  };

  const handleViewStade = (id: number) => {
    navigate(`/stades/${id}`);
  };

  const handleDeleteStade = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this stadium?')) {
      try {
        await deleteStade(id);
        setStades(stades.filter(stade => stade.id !== id));
      } catch (err) {
        console.error(`Failed to delete stadium ${id}:`, err);
        setError('Failed to delete stadium');
      }
    }
  };

  if (loading) {
    return (
      <MainLayout title="Stades">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sport-blue"></div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Stades">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Rechercher un stade..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button 
          onClick={handleAddStade}
          className="bg-sport-blue hover:bg-blue-600"
        >
          <Plus className="h-4 w-4 mr-2" />
          Ajouter un Stade
        </Button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Liste des Stades</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredStades.length > 0 ? (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom</TableHead>
                    <TableHead>Ville</TableHead>
                    <TableHead>Capacité</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredStades.map((stade) => (
                    <TableRow key={stade.id}>
                      <TableCell className="font-medium">{stade.nom}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-gray-50">
                          {stade.ville}
                        </Badge>
                      </TableCell>
                      <TableCell>{stade.capacite}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleViewStade(stade.id)}
                          >
                            <MapPin className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleEditStade(stade.id)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-500 hover:text-red-600"
                            onClick={() => handleDeleteStade(stade.id)}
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
              <p className="text-gray-500">Aucun stade trouvé</p>
              <Button 
                onClick={handleAddStade}
                variant="link"
                className="mt-2 text-sport-blue"
              >
                Ajouter un nouveau stade
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </MainLayout>
  );
};

export default StadeListPage;