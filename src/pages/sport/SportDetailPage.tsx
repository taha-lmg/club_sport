import { useParams, Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { getSportById } from '@/services/sportService';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const SportDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  const {
    data: sport,
    isLoading,
    isError,
  } = useQuery(['sport', id], () => getSportById(Number(id)), {
    enabled: !!id,
  });

  if (isLoading) return <p className="p-4">Chargement...</p>;
  if (isError) return <p className="p-4 text-red-500">Erreur lors du chargement du sport.</p>;
  if (!sport) return <p className="p-4">Aucun sport trouvé.</p>;

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">Détails du Sport</h1>

      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <p><strong>ID :</strong> {sport.id}</p>
            <p><strong>Nom :</strong> {sport.nom}</p>
          </div>

          <div className="mt-6">
            <Link to="/sports">
              <Button variant="outline" className="w-full">
                Retour à la liste des sports
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SportDetailPage;
