import { useState } from 'react';
import { createSport } from '@/services/sportService';
import { useNavigate } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const AddSportPage = () => {
  const [nom, setNom] = useState('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom.trim()) {
      setError('Le nom du sport est requis.');
      return;
    }

    try {
      await createSport({ nom });
      navigate('/sports');
    } catch (err) {
      setError('Erreur lors de la création du sport.');
    }
  };

  return (
    <MainLayout title="Ajouter un Sport">
      <div className="max-w-md mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Ajouter un Sport</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {error && (
              <div className="mb-4 text-red-600 font-medium">{error}</div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="nom"
                  className="block text-sm font-medium mb-2"
                >
                  Nom du sport
                </label>
                <Input
                  id="nom"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  placeholder="Entrez le nom du sport"
                />
              </div>

              <Button type="submit" className="w-full bg-sport-blue hover:bg-blue-600">
                Ajouter
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default AddSportPage;
