// src/pages/stade/StadeDetailPage.tsx
import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getStadeById } from '@/services/stadeService';
import MainLayout from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Stade {
  id: number;
  nom: string;
  ville: string;
  capacite?: number;
}

const StadeDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [stade, setStade] = useState<Stade | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      getStadeById(parseInt(id))
        .then((res) => setStade(res.data))
        .catch((err) => {
          console.error('Erreur de chargement:', err);
          setError("Erreur lors de la récupération du stade.");
        });
    }
  }, [id]);

  return (
    <MainLayout title="Détails du Stade">
      <div className="max-w-xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Détails du Stade</CardTitle>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="bg-red-100 text-red-700 border border-red-400 px-4 py-2 rounded mb-4">
                {error}
              </div>
            )}
            {!stade ? (
              <div className="text-center py-6">Chargement...</div>
            ) : (
              <div className="space-y-2">
                <p><strong>Nom :</strong> {stade.nom}</p>
                <p><strong>Ville :</strong> {stade.ville}</p>
                {stade.capacite !== undefined && (
                  <p><strong>Capacité :</strong> {stade.capacite}</p>
                )}
                <div className="mt-4">
                  <Button asChild variant="outline">
                    <Link to="/stades">← Retour à la liste</Link>
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
};

export default StadeDetailPage;
