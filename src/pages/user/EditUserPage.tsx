import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { getUserById, updateUser } from '@/services/userService';
import { User, UserRole } from '@/types/auth';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import MainLayout from '@/components/layout/MainLayout';
import { Save, ArrowLeft } from 'lucide-react';

const EditUserPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { 
    data: userData,
    isLoading, 
    isError 
  } = useQuery<User, Error>({
    queryKey: ['user', id],
    queryFn: () => getUserById(Number(id)),
    enabled: !!id,
  });

  const [formData, setFormData] = useState<User | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (userData) {
      setFormData(userData);
    }
  }, [userData]);

  const mutation = useMutation({
    mutationFn: (updatedUser: User) => updateUser(Number(id), updatedUser),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      queryClient.invalidateQueries({ queryKey: ['user', id] });
      navigate(`/users/${id}`);
    },
    onError: (err) => {
      setError('Failed to update user');
      console.error(err);
    }
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => (prevData ? { ...prevData, [name]: value } : null));
  };

  const handleRoleChange = (value: UserRole) => {
    setFormData((prev) => (prev ? { ...prev, role: value } : null));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
      mutation.mutate(formData);
    }
  };

  if (isLoading) {
    return (
      <MainLayout title="Edit User">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sport-blue"></div>
        </div>
      </MainLayout>
    );
  }

  if (isError || !formData) {
    return (
      <MainLayout title="Edit User">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          Failed to load user data.
        </div>
        <Button variant="ghost" onClick={() => navigate('/users')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Users
        </Button>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Edit User">
      <div className="mb-6 flex justify-between items-center">
        <Button variant="ghost" onClick={() => navigate(`/users/${id}`)}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to User Details
        </Button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Edit User: {formData.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <Label htmlFor="role">Role</Label>
                <Select value={formData.role} onValueChange={handleRoleChange}>
                  <SelectTrigger id="role">
                    <SelectValue placeholder="Select a role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Admin">Admin</SelectItem>
                    <SelectItem value="Entraineur">Entraineur</SelectItem>
                    <SelectItem value="Joueur">Joueur</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <Button 
                type="submit" 
                className="bg-sport-blue hover:bg-blue-600" 
                disabled={mutation.isPending}
              >
                <Save className="h-4 w-4 mr-2" />
                {mutation.isPending ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </MainLayout>
  );
};

export default EditUserPage;