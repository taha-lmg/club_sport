import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { createMatch } from '@/services/matchService';
import { getAllEquipes } from '@/services/equipeService';
import { getAllSports } from '@/services/sportService';
import { getAllStades } from '@/services/stadeService';
import { Equipe } from '@/types/equipe';
import { Sport } from '@/types/sport';
import { Stade } from '@/types/stade';
import { useAuth } from '@/contexts/AuthContext';
import { Save, ArrowLeft } from 'lucide-react';

const AddMatchPage = () => {
  const navigate = useNavigate();
  const { isAdmin, authState } = useAuth();

  const [formData, setFormData] = useState({
    team1Id: '',
    team2Id: '',
    sportId: '',
    matchDate: '',
    location: '',
    status: 'UPCOMING',
    scoreA: '',
    scoreB: '',
    stadeId: '', // Keep as string for selection
  });

  const statusOptions = ['UPCOMING', 'ONGOING', 'COMPLETED', 'CANCELLED'];
  const [allTeams, setAllTeams] = useState([]);
  const [filteredTeams, setFilteredTeams] = useState([]);
  const [sports, setSports] = useState([]);
  const [stades, setStades] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Determine if score inputs should be enabled based on status
  const areScoreInputsEnabled = formData.status === 'ONGOING' || formData.status === 'COMPLETED';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const teamsData = await getAllEquipes();
        const sportsData = await getAllSports();
        const stadesData = await getAllStades();

        setAllTeams(teamsData);
        setFilteredTeams([]); // Initially no teams are shown until a sport is selected
        setSports(sportsData);
        setStades(stadesData);
      } catch (err) {
        console.error('Failed to load data:', err);
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter teams when sport changes
  useEffect(() => {
    if (formData.sportId) {
      const sportIdNum = parseInt(formData.sportId);
      const teamsForSport = allTeams.filter(team => team.sportId === sportIdNum);
      setFilteredTeams(teamsForSport);
      
      // Reset team selections when sport changes
      setFormData(prev => ({
        ...prev,
        team1Id: '',
        team2Id: ''
      }));
    } else {
      setFilteredTeams([]);
    }
  }, [formData.sportId, allTeams]);

  // Reset scores when status changes to a value that doesn't allow scores
  useEffect(() => {
    if (!areScoreInputsEnabled) {
      setFormData(prev => ({
        ...prev,
        scoreA: '',
        scoreB: ''
      }));
    }
  }, [formData.status, areScoreInputsEnabled]);

  const handleChange = (e: React.ChangeEvent) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    try {
      const {
        team1Id,
        team2Id,
        sportId,
        matchDate,
        location,
        status,
        scoreA,
        scoreB,
        stadeId,
      } = formData;

      if (!team1Id || !team2Id || !sportId || !matchDate || !location || !stadeId) {
        throw new Error('Please fill all required fields, including the stadium.');
      }

      if (team1Id === team2Id) {
        throw new Error('Team 1 and Team 2 must be different.');
      }
      
      // Validate scores based on status
      if ((status === 'ONGOING' || status === 'COMPLETED') && (scoreA === '' || scoreB === '')) {
        throw new Error('Scores are required when the match status is Ongoing or Completed.');
      }

      if ((status !== 'ONGOING' && status !== 'COMPLETED') && (scoreA !== '' || scoreB !== '')) {
        throw new Error('Scores can only be set when status is Ongoing or Completed.');
      }

      const matchData = {
        equipeAId: parseInt(team1Id),
        equipeBId: parseInt(team2Id),
        sportId: parseInt(sportId),
        date: matchDate,
        location,
        status: status as 'UPCOMING' | 'ONGOING' | 'COMPLETED' | 'CANCELLED',
        scoreA: areScoreInputsEnabled && scoreA !== '' ? Number(scoreA) : null,
        scoreB: areScoreInputsEnabled && scoreB !== '' ? Number(scoreB) : null,
        stadeId: parseInt(stadeId),
      };

      await createMatch(matchData);

      setSuccessMessage('Match created successfully!');
      setTimeout(() => navigate('/matches'), 1500);
    } catch (err) {
      console.error('Failed to create match:', err);
      const msg = err instanceof Error ? err.message : 'Creation failed';
      setError(msg);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-full">
          <div>Loading...</div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="container mx-auto p-4">
        <Card className="w-full max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl">Add New Match</CardTitle>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="p-3 mb-4 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
            {successMessage && (
              <div className="p-3 mb-4 bg-green-100 border border-green-400 text-green-700 rounded">
                {successMessage}
              </div>
            )}

            {/* Sport Selection - This should be first and will filter the teams */}
            <div className="mb-4">
              <Label htmlFor="sportId">Sport</Label>
              <Select
                value={formData.sportId}
                onValueChange={(value) => handleSelectChange('sportId', value)}
              >
                <SelectTrigger id="sportId">
                  <SelectValue placeholder="Select a sport" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {sports.map((sport) => (
                      <SelectItem key={sport.id} value={sport.id.toString()}>
                        {sport.nom}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Teams - Now these will be filtered based on the selected sport */}
            <div className="mb-4">
              <Label htmlFor="team1Id">Team 1</Label>
              <Select
                value={formData.team1Id}
                onValueChange={(value) => handleSelectChange('team1Id', value)}
                disabled={!formData.sportId} // Disable until a sport is selected
              >
                <SelectTrigger id="team1Id">
                  <SelectValue placeholder="Select team 1" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {filteredTeams.map((team) => (
                      <SelectItem key={team.id} value={team.id.toString()}>
                        {team.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div className="mb-4">
              <Label htmlFor="team2Id">Team 2</Label>
              <Select
                value={formData.team2Id}
                onValueChange={(value) => handleSelectChange('team2Id', value)}
                disabled={!formData.sportId} // Disable until a sport is selected
              >
                <SelectTrigger id="team2Id">
                  <SelectValue placeholder="Select team 2" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {filteredTeams.map((team) => (
                      <SelectItem key={team.id} value={team.id.toString()}>
                        {team.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Stadium */}
            <div className="mb-4">
              <Label htmlFor="stadeId">Stadium</Label>
              <Select
                value={formData.stadeId}
                onValueChange={(value) => handleSelectChange('stadeId', value)}
              >
                <SelectTrigger id="stadeId">
                  <SelectValue placeholder="Select a stadium" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {stades.map((stade) => (
                      <SelectItem key={stade.id} value={stade.id.toString()}>
                        {stade.nom} - {stade.ville}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Match Date */}
            <div className="mb-4">
              <Label htmlFor="matchDate">Match Date</Label>
              <Input
                id="matchDate"
                name="matchDate"
                type="datetime-local"
                value={formData.matchDate}
                onChange={handleChange}
              />
            </div>

            {/* Location */}
            <div className="mb-4">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            {/* Status - Placed before scores so status can affect score inputs */}
            <div className="mb-4">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => handleSelectChange('status', value)}
              >
                <SelectTrigger id="status">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {statusOptions.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Scores */}
            <div className="mb-4">
              <Label htmlFor="scoreA">Score Team 1 </Label>
              <Input
                id="scoreA"
                name="scoreA"
                type="number"
                min="0"
                value={formData.scoreA}
                onChange={handleChange}
                disabled={!areScoreInputsEnabled}
              />
            </div>

            <div className="mb-4">
              <Label htmlFor="scoreB">Score Team 2 </Label>
              <Input
                id="scoreB"
                name="scoreB"
                type="number"
                min="0"
                value={formData.scoreB}
                onChange={handleChange}
                disabled={!areScoreInputsEnabled}
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={() => navigate('/matches')}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              <Save className="mr-2 h-4 w-4" />
              Save Match
            </Button>
          </CardFooter>
        </Card>
      </div>
    </MainLayout>
  );
};

export default AddMatchPage;