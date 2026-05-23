
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { getEquipeById, updateEquipeJoueurs , removePlayerFromTeam, getEquipeJoueurs } from '@/services/equipeService';
import { getAllUsers } from '@/services/userService';
import { Equipe } from '@/types/equipe';
import { User } from '@/types/auth';
import { Match } from '@/types/match';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft, Edit, Users, UserPlus, X, Calendar } from 'lucide-react';

// Mock match data
const mockMatches: Match[] = [
  { 
    id: 1, 
    equipeAId: 1, 
    equipeAName: 'Senior Football Team',
    equipeBId: 7, 
    equipeBName: 'City United',
    date: '2023-05-20',
    location: 'Main Field',
    status: 'UPCOMING'
  },
  { 
    id: 2, 
    equipeAId: 6, 
    equipeAName: 'Riverside FC',
    equipeBId: 1, 
    equipeBName: 'Senior Football Team',
    date: '2023-05-27',
    location: 'Away Field',
    scoreA: 2,
    scoreB: 3,
    status: 'COMPLETED'
  },
  { 
    id: 3, 
    equipeAId: 1, 
    equipeAName: 'Senior Football Team',
    equipeBId: 8, 
    equipeBName: 'Northside FC',
    date: '2023-05-10',
    location: 'Main Field',
    scoreA: 3,
    scoreB: 1,
    status: 'COMPLETED'
  },
];

// Mock player data
const mockPlayers: User[] = [
  { id: 3, username: 'player1', name: 'Thomas Martin', role: 'Joueur', email: 'thomas@example.com' },
  { id: 7, username: 'player2', name: 'Julie Dupont', role: 'Joueur', email: 'julie@example.com' },
  { id: 8, username: 'player3', name: 'Pierre Leclerc', role: 'Joueur', email: 'pierre@example.com' },
  { id: 9, username: 'player4', name: 'Sophie Bernard', role: 'Joueur', email: 'sophie@example.com' },
];

// Mock available players for adding
const mockAvailablePlayers: User[] = [
  { id: 10, username: 'player5', name: 'Jean Renault', role: 'Joueur', email: 'jean@example.com' },
  { id: 11, username: 'player6', name: 'Marie Lambert', role: 'Joueur', email: 'marie@example.com' },
];

const EquipeDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { authState, isAdmin, isEntraineur } = useAuth();
  const [equipe, setEquipe] = useState<Equipe | null>(null);
  const [joueurs, setJoueurs] = useState<User[]>([]);
  const [availableJoueurs, setAvailableJoueurs] = useState<User[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddPlayers, setShowAddPlayers] = useState(false);

  useEffect(() => {
    if (id) {
      fetchEquipeData(parseInt(id));
    }
  }, [id]);

  const fetchEquipeData = async (equipeId: number) => {
  try {
    setLoading(true);

    const equipeData = await getEquipeById(equipeId);
    setEquipe(equipeData);

    const joueursList = await getEquipeJoueurs(equipeId);
    setJoueurs(joueursList);



    const allUsers = await getAllUsers();
    const entraineur = allUsers.find(user => user.id === equipeData.entraineurId);
    equipeData.entraineurName = entraineur ? `${entraineur.name} ` : 'Inconnu';

    const availableUsers = allUsers.filter(
      user => user.role === 'Joueur' && !equipeData.joueurs?.some(j => j.id === user.id)
    );
    setAvailableJoueurs(availableUsers);


    // Keep using mock matches unless a real endpoint exists
    const teamMatches = mockMatches.filter(
      match => match.equipeAId === equipeId || match.equipeBId === equipeId
    );
    setMatches(teamMatches);

    setLoading(false);
  } catch (err) {
    console.error(`Failed to fetch data for team ${equipeId}:`, err);
    setError('Failed to load team details');
    setLoading(false);
  }
};


  const handleAddPlayer = async (playerId: number) => {
    if (!equipe) return;
    
    try {
      const player = availableJoueurs.find(p => p.id === playerId);
      if (player) {
        setJoueurs([...joueurs, player]);
        setAvailableJoueurs(availableJoueurs.filter(p => p.id !== playerId));
      }
      // For a real app, uncomment this service call
      const updatedJoueurs = [...joueurs, player];
      setJoueurs(updatedJoueurs);
      setAvailableJoueurs(availableJoueurs.filter(p => p.id !== playerId));

      // Save to backend
      await updateEquipeJoueurs(equipe.id, updatedJoueurs.map(p => p.id));
      
      // Update local state
      
    } catch (err) {
      console.error(`Failed to add player ${playerId} to team:`, err);
      setError('Failed to add player to team');
    }
  };

  const handleRemovePlayer = async (playerId: number) => {
    if (!equipe) return;
    if (!window.confirm('Are you sure you want to remove this player from the team?')) return;
    
    try {
      // For a real app, uncomment this service call
      await removePlayerFromTeam(equipe.id, playerId);
      
      // Update local state
      const player = joueurs.find(p => p.id === playerId);
      if (player) {
        setAvailableJoueurs([...availableJoueurs, player]);
        setJoueurs(joueurs.filter(p => p.id !== playerId));
      }
    } catch (err) {
      console.error(`Failed to remove player ${playerId} from team:`, err);
      setError('Failed to remove player from team');
    }
  };

  const canManageTeam = () => {
    if (!equipe) return false;
    if (isAdmin()) return true;
    if (isEntraineur() && authState.user && equipe.entraineurId === authState.user.id) return true;
    return false;
  };

  if (loading) {
    return (
      <MainLayout title="Team Details">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sport-blue"></div>
        </div>
      </MainLayout>
    );
  }

  if (error || !equipe) {
    return (
      <MainLayout title="Team Details">
        <Button variant="ghost" className="mb-4" onClick={() => navigate('/equipes')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Teams
        </Button>
        
        <Card>
          <CardContent className="pt-6">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error || 'Team not found'}
            </div>
          </CardContent>
        </Card>
      </MainLayout>
    );
  }

  return (
    <MainLayout title={equipe.name}>
      <Button variant="ghost" className="mb-4" onClick={() => navigate('/equipes')}>
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Teams
      </Button>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-2xl">{equipe.name}</CardTitle>
                <div className="flex items-center mt-2">
                  <Badge variant="outline" className="mr-2">
                    {equipe.sportName || `Sport ${equipe.sportId}`}
                  </Badge>
                  <span className="text-gray-500 text-sm">
                    Created: {new Date(equipe.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-2">Coach</h3>
                <div className="bg-gray-50 p-3 rounded-md">
                  <p className="font-medium">{equipe.entraineurName || `Coach ${equipe.entraineurId}`}</p>
                </div>
              </div>
              
              <Separator className="my-4" />
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-semibold">Players ({joueurs.length})</h3>
                  {canManageTeam() && (
                    <Button 
                      size="sm" 
                      variant={showAddPlayers ? "default" : "outline"}
                      onClick={() => setShowAddPlayers(!showAddPlayers)}
                      className={showAddPlayers ? "bg-sport-blue" : ""}
                    >
                      {showAddPlayers ? (
                        <>
                          <X className="h-4 w-4 mr-2" />
                          Close
                        </>
                      ) : (
                        <>
                          <UserPlus className="h-4 w-4 mr-2" />
                          Add Players
                        </>
                      )}
                    </Button>
                  )}
                </div>
                
                {showAddPlayers && (
                  <Card className="mb-4">
                    <CardHeader>
                      <CardTitle>Available Players</CardTitle>
                    </CardHeader>
                    <CardContent>
                      {availableJoueurs.length > 0 ? (
                        <div className="space-y-3">
                          {availableJoueurs.map(joueur => (
                            <div key={joueur.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                              <div>
                                <p className="font-medium">{joueur.name}</p>
                                <p className="text-sm text-gray-500">{joueur.email}</p>
                              </div>
                              <Button 
                                size="sm" 
                                onClick={() => handleAddPlayer(joueur.id)}
                              >
                                Add to Team
                              </Button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-center text-gray-500 py-4">No available players</p>
                      )}
                    </CardContent>
                  </Card>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {joueurs.length > 0 ? (
                    joueurs.map(joueur => (
                      <div key={joueur.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                        <div>
                          <p className="font-medium">{joueur.name}</p>
                          <p className="text-sm text-gray-500">{joueur.email}</p>
                        </div>
                        {canManageTeam() && (
                          <Button 
                            size="sm" 
                            variant="ghost" 
                            className="text-red-500 hover:text-red-600"
                            onClick={() => handleRemovePlayer(joueur.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="col-span-2 text-center py-8 bg-gray-50 rounded-md">
                      <Users className="h-10 w-10 mb-2 text-gray-400 mx-auto" />
                      <p className="text-gray-500">No players in this team</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <div className="flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-sport-green" />
                <CardTitle>Matches</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="upcoming">
                <TabsList className="grid w-full grid-cols-2 mb-4">
                  <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                  <TabsTrigger value="past">Past</TabsTrigger>
                </TabsList>
                
                <TabsContent value="upcoming" className="space-y-4">
                  {matches.filter(m => m.status === 'UPCOMING').map(match => (
                    <div key={match.id} className="p-3 bg-gray-50 rounded-md">
                      <div className="flex flex-col">
                        <p className="font-medium">
                          {match.equipeAId === equipe.id 
                            ? `vs ${match.equipeBName}` 
                            : `vs ${match.equipeAName}`
                          }
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(match.date).toLocaleDateString()}
                        </p>
                        <p className="text-sm text-gray-500">
                          {match.location}
                        </p>
                        <Button 
                          size="sm" 
                          variant="link" 
                          className="self-end mt-2 p-0 text-sport-blue"
                          onClick={() => navigate(`/matches/${match.id}`)}
                        >
                          Match Details
                        </Button>
                      </div>
                    </div>
                                    ))}
                  {matches.filter(m => m.status === 'UPCOMING').length === 0 && (
                    <p className="text-gray-500 text-sm text-center">No upcoming matches</p>
                  )}
                </TabsContent>

                <TabsContent value="past" className="space-y-4">
                  {matches.filter(m => m.status === 'COMPLETED').map(match => (
                    <div key={match.id} className="p-3 bg-gray-50 rounded-md">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium">
                            {match.equipeAName} {match.scoreA} - {match.scoreB} {match.equipeBName}
                          </p>
                          <p className="text-sm text-gray-500">
                            {new Date(match.date).toLocaleDateString()}
                          </p>
                          <p className="text-sm text-gray-500">
                            {match.location}
                          </p>
                        </div>
                        <Button 
                          size="sm" 
                          variant="link" 
                          className="text-sport-blue p-0"
                          onClick={() => navigate(`/matchs/${match.id}`)}
                        >
                          View Match
                        </Button>
                      </div>
                    </div>
                  ))}
                  {matches.filter(m => m.status === 'COMPLETED').length === 0 && (
                    <p className="text-gray-500 text-sm text-center">No completed matches</p>
                  )}
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default EquipeDetailPage;
