// src/pages/stade/AddStadePage.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createStade } from '@/services/stadeService';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const AddStadePage = () => {
  const [nom, setNom] = useState('');
  const [ville, setVille] = useState('');
  const [capacite, setCapacite] = useState<number | ''>('');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createStade({ nom, ville, capacite: Number(capacite) });
      navigate('/stades');
    } catch (err) {
      console.error("Erreur lors de l'ajout du stade", err);
      setError("Impossible d'ajouter le stade.");
    }
  };

  return (
    <MainLayout title="Ajouter un Stade">
      <div className="max-w-xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Ajouter un Nouveau Stade</CardTitle>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="bg-red-100 text-red-700 border border-red-400 px-4 py-2 rounded mb-4">
                {error}
              </div>
            )}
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
                  value={capacite}
                  min={0}
                  onChange={(e) =>
                    setCapacite(e.target.value === '' ? '' : parseInt(e.target.value))
                  }
                  required
                />
              </div>
              <div className="flex justify-end">
                <Button type="submit" className="bg-sport-blue hover:bg-blue-600">
                  Ajouter
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default AddStadePage;
