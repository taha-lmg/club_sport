import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
import { getEquipeById, updateEquipe } from '@/services/equipeService';
import { getAllSports } from '@/services/sportService';
import { getAllUsers } from '@/services/userService';
import { Sport } from '@/types/sport';
import { User } from '@/types/auth';
import { useAuth } from '@/contexts/AuthContext';
import { Save, ArrowLeft } from 'lucide-react';

const EditEquipeForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAdmin, authState } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    sportId: '',
    entraineurId: '',
  });

  const [sports, setSports] = useState<Sport[]>([]);
  const [coaches, setCoaches] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const equipe = await getEquipeById(Number(id));
        const sportsData = await getAllSports();
        const coachesData = await getAllUsers();

        setFormData({
          name: equipe.name ?? '',
          sportId: equipe.sportId?.toString() ?? '',
          entraineurId: equipe.entraineurId?.toString() ?? '',
        });


        setSports(sportsData);
        setCoaches(coachesData.filter((u) => u.role === 'Entraineur' && u.id));
      } catch (err) {
        console.error('Failed to load data:', err);
        setError('Failed to load team data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectChange = (name: string, value: string | number) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      if (!formData.name || !formData.sportId || !formData.entraineurId) {
        throw new Error('Please fill all required fields');
      }

      await updateEquipe(Number(id), {
        name: formData.name,
        sportId: Number(formData.sportId),
        entraineurId: Number(formData.entraineurId),
      });

      setSuccessMessage('Team updated successfully!');
      setTimeout(() => navigate('/equipes'), 1500);
    } catch (err) {
      console.error('Failed to update equipe:', err);
      const msg = err instanceof Error ? err.message : 'Update failed';
      setError(msg);
    }
  };

  if (loading) {
    return (
      <MainLayout title="Edit Team">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sport-blue"></div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Edit Team">
      <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Edit Team</CardTitle>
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

            <div>
              <Label htmlFor="name">Team Name</Label>
              <Input
                name="name"
                value={formData.name ?? ''}
                onChange={handleChange}
                required
              />
            </div>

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

            <div>
              
              <Label>Coach</Label>
              <Select
                value={formData.entraineurId || ''}
                onValueChange={(value) => handleSelectChange('entraineurId', value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a coach">
                    {coaches.find(c => c.id.toString() === formData.entraineurId)?.name || ''}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {coaches.length > 0 ? (
                      coaches.map((coach) => (
                        <SelectItem key={coach.id} value={coach.id.toString()}>
                          {coach.name}
                        </SelectItem>
                      ))
                    ) : (
                      <SelectItem value="" disabled>
                        No coaches available
                      </SelectItem>
                    )}
                  </SelectGroup>
                </SelectContent>
              </Select>



            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button
              type="button"
              variant="ghost"
              onClick={() => navigate('/equipes')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button type="submit" className="bg-sport-blue hover:bg-blue-600">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </CardFooter>
        </Card>
      </form>
    </MainLayout>
  );
};

export default EditEquipeForm;
