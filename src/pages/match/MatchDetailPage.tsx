import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getMatchById } from '@/services/matchService';
import { Match } from '@/types/match';
import MainLayout from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const MatchDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [match, setMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchMatch(parseInt(id));
    }
  }, [id]);

  const fetchMatch = async (matchId: number) => {
    try {
      setLoading(true);
      const data = await getMatchById(matchId);
      setMatch(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load match details');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <MainLayout title="Match Details">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sport-blue"></div>
        </div>
      </MainLayout>
    );
  }

  if (error || !match) {
    return (
      <MainLayout title="Match Details">
        <div className="text-center py-10 text-red-600 font-semibold">{error || 'Match not found'}</div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Match Details">
      <div className="mb-6">
        <Button onClick={() => navigate(-1)} className="bg-sport-blue hover:bg-blue-600 text-white">
          Back
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>
            <CardTitle>
  {match.equipe1Nom || 'Unknown'} vs {match.equipe2Nom || 'Unknown'}
</CardTitle>

          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p><strong>Date:</strong> {new Date(match.date).toLocaleString()}</p>
          <p><strong>Location:</strong> {match.lieu || 'N/A'}</p>
          <p><strong>Status:</strong> {match.status}</p>
          {(match.status === 'COMPLETED' || match.status === 'ONGOING') && (
            <p><strong>Result:</strong> {match.scoreA} - {match.scoreB}</p>
          )}
        </CardContent>
      </Card>
    </MainLayout>
  );
};

export default MatchDetailPage;
