import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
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
import MainLayout from '@/components/layout/MainLayout';
import { Match } from '@/types/match';
import { getMatchById, updateMatch } from '@/services/matchService';
import { getAllEquipes } from '@/services/equipeService';
import { getAllSports } from '@/services/sportService';
import { Equipe } from '@/types/equipe';
import { Sport } from '@/types/sport';
import { Save, ArrowLeft } from 'lucide-react';

const EditMatchPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [match, setMatch] = useState<Match | null>(null);
  const [allEquipes, setAllEquipes] = useState<Equipe[]>([]);
  const [filteredEquipes, setFilteredEquipes] = useState<Equipe[]>([]);
  const [sports, setSports] = useState<Sport[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    date: '',
    lieu: '',
    equipe1Id: '',
    equipe2Id: '',
    status: '',
    sportId: '',
    scoreA: '',
    scoreB: '',
  });

  const statusOptions = ['UPCOMING', 'ONGOING', 'COMPLETED', 'CANCELLED'];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedMatch = await getMatchById(Number(id));
        const fetchedEquipes = await getAllEquipes();
        const fetchedSports = await getAllSports();

        setMatch(fetchedMatch);
        setAllEquipes(fetchedEquipes);
        setSports(fetchedSports);
        
        // Parse the date from the backend to ensure proper formatting
        let formattedDate = '';
        if (fetchedMatch.date) {
          // Make sure we have a valid date object
          const dateObj = new Date(fetchedMatch.date);
          // Format it as YYYY-MM-DDThh:mm (format required by datetime-local input)
          formattedDate = dateObj.toISOString().slice(0, 16);
        }
        
        setFormData({
          date: formattedDate,
          lieu: fetchedMatch.lieu,
          equipe1Id: String(fetchedMatch.equipe1?.id || ''),
          equipe2Id: String(fetchedMatch.equipe2?.id || ''),
          status: fetchedMatch.status || '',
          sportId: String(fetchedMatch.sport?.id || ''),
          scoreA: fetchedMatch.scoreA !== null ? String(fetchedMatch.scoreA) : '',
          scoreB: fetchedMatch.scoreB !== null ? String(fetchedMatch.scoreB) : '',
        });

        // Filter teams based on the sport
        if (fetchedMatch.sport?.id) {
          const teamsForSport = fetchedEquipes.filter(team => team.sportId === fetchedMatch.sport.id);
          setFilteredEquipes(teamsForSport);
        }

        setLoading(false);
      } catch (err) {
        console.error('Error fetching match or teams:', err);
        setError('Failed to load match data');
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  // Update filtered teams when sport changes
  useEffect(() => {
    if (formData.sportId) {
      const sportIdNum = parseInt(formData.sportId);
      const teamsForSport = allEquipes.filter(team => team.sportId === sportIdNum);
      setFilteredEquipes(teamsForSport);
    } else {
      setFilteredEquipes([]);
    }
  }, [formData.sportId, allEquipes]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));

    // If changing sport, reset team selections
    if (name === 'sportId') {
      setFormData(prev => ({
        ...prev,
        sportId: value,
        equipe1Id: '',
        equipe2Id: '',
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    try {
      const {
        date,
        lieu,
        equipe1Id,
        equipe2Id,
        status,
        sportId,
        scoreA,
        scoreB,
      } = formData;

      if (!equipe1Id || !equipe2Id || !date || !lieu || !sportId || !status) {
        throw new Error('Please fill all required fields');
      }

      if (equipe1Id === equipe2Id) {
        throw new Error('Team 1 and Team 2 must be different');
      }

      // Format the date string to ISO format for the backend
      const formattedDate = new Date(date).toISOString();

      const updatedMatch = {
        date: formattedDate, // Use the formatted ISO string date
        lieu,
        status,
        sportId: Number(sportId),
        equipe1: { id: Number(equipe1Id) },
        equipe2: { id: Number(equipe2Id) },
        scoreA: scoreA !== '' ? Number(scoreA) : null,
        scoreB: scoreB !== '' ? Number(scoreB) : null,
      };

      await updateMatch(Number(id), updatedMatch);
      
      setSuccessMessage('Match updated successfully!');
      setTimeout(() => navigate(`/matches/${id}`), 1500);
    } catch (err) {
      console.error('Failed to update match:', err);
      const msg = err instanceof Error ? err.message : 'Update failed';
      setError(msg);
    }
  };

  if (loading) {
    return (
      <MainLayout title="Edit Match">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sport-blue"></div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Edit Match">
      <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Edit Match</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {error && (
              <div className="bg-red-100 text-red-700 px-4 py-2 rounded">
                {error}
              </div>
            )}
            {successMessage && (
              <div className="bg-green-100 text-green-700 px-4 py-2 rounded">
                {successMessage}
              </div>
            )}

            {/* Sport Selection */}
            <div>
              <Label>Sport</Label>
              <Select
                value={formData.sportId}
                onValueChange={(value) => handleSelectChange('sportId', value)}
              >
                <SelectTrigger>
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

            {/* Teams */}
            <div>
              <Label>Team 1</Label>
              <Select
                value={formData.equipe1Id}
                onValueChange={(value) => handleSelectChange('equipe1Id', value)}
                disabled={!formData.sportId}
              >
                <SelectTrigger>
                  <SelectValue placeholder={formData.sportId ? "Select Team 1" : "Select a sport first"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {filteredEquipes.map((equipe) => (
                      <SelectItem key={equipe.id} value={equipe.id.toString()}>
                        {equipe.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Team 2</Label>
              <Select
                value={formData.equipe2Id}
                onValueChange={(value) => handleSelectChange('equipe2Id', value)}
                disabled={!formData.sportId}
              >
                <SelectTrigger>
                  <SelectValue placeholder={formData.sportId ? "Select Team 2" : "Select a sport first"} />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {filteredEquipes.map((equipe) => (
                      <SelectItem key={equipe.id} value={equipe.id.toString()}>
                        {equipe.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Match Date */}
            <div>
              <Label>Match Date</Label>
              <Input
                name="date"
                type="datetime-local"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>

            {/* Location */}
            <div>
              <Label>Location</Label>
              <Input
                name="lieu"
                type="text"
                value={formData.lieu}
                onChange={handleChange}
                required
              />
            </div>

            {/* Scores - Added for result modification */}
            <div>
              <Label>Score Team 1</Label>
              <Input
                name="scoreA"
                type="number"
                value={formData.scoreA}
                onChange={handleChange}
                placeholder="e.g. 0"
                min="0"
              />
            </div>

            <div>
              <Label>Score Team 2</Label>
              <Input
                name="scoreB"
                type="number"
                value={formData.scoreB}
                onChange={handleChange}
                placeholder="e.g. 0"
                min="0"
              />
            </div>

            {/* Status */}
            <div>
              <Label>Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => handleSelectChange('status', value)}
              >
                <SelectTrigger>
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
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button type="button" variant="ghost" onClick={() => navigate(`/matches/${id}`)}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button type="submit" className="bg-sport-blue hover:bg-blue-600">
              <Save className="w-4 h-4 mr-2" />
              Update Match
            </Button>
          </CardFooter>
        </Card>
      </form>
    </MainLayout>
  );
};

export default EditMatchPage;