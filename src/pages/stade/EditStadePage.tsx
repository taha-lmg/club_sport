// src/pages/stade/EditStadePage.tsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getStadeById, updateStade } from '@/services/stadeService';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const EditStadePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [nom, setNom] = useState('');
  const [ville, setVille] = useState('');
  const [capacite, setCapacite] = useState<number | ''>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStade = async () => {
      try {
        if (id) {
          const res = await getStadeById(parseInt(id));
          setNom(res.data.nom);
          setVille(res.data.ville);
          setCapacite(res.data.capacite || '');
        }
      } catch (err) {
        setError('Erreur lors du chargement des données du stade.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStade();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;

    try {
      await updateStade(parseInt(id), { nom, ville, capacite: Number(capacite) });
      navigate('/stades');
    } catch (err) {
      console.error('Erreur lors de la mise à jour:', err);
      setError("Une erreur est survenue lors de la mise à jour du stade.");
    }
  };

  return (
    <MainLayout title="Modifier le Stade">
      <div className="max-w-xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Modifier le Stade</CardTitle>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="bg-red-100 text-red-700 border border-red-400 px-4 py-2 rounded mb-4">
                {error}
              </div>
            )}
            {loading ? (
              <div className="text-center py-10">Chargement...</div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block font-medium mb-1">Nom</label>
                  <Input
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Ville</label>
                  <Input
                    type="text"
                    value={ville}
                    onChange={(e) => setVille(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Capacité</label>
                  <Input
                    type="number"
                    min={0}
                    value={capacite}
                    onChange={(e) => setCapacite(e.target.value === '' ? '' : parseInt(e.target.value))}
                    required
                  />
                </div>
                <div className="flex justify-end">
                  <Button type="submit" className="bg-sport-blue hover:bg-blue-600">
                    Enregistrer les modifications
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default EditStadePage;
