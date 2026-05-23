import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSportById, updateSport } from '@/services/sportService';
import { Sport } from '@/types/sport';

const EditSportPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [nom, setNom] = useState('');

  const { data: sport, isLoading, error } = useQuery<Sport>({
    queryKey: ['sport', id],
    queryFn: () => getSportById(Number(id)),
    enabled: !!id,
  });

  useEffect(() => {
    if (sport) {
      setNom(sport.nom);
    }
  }, [sport]);

  const mutation = useMutation({
    mutationFn: (updatedSport: { nom: string }) => updateSport(Number(id), updatedSport),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sports'] });
      navigate('/sports');
    },
    onError: () => {
      alert('Error updating sport');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate({ nom });
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading sport</div>;

  return (
    <div>
      <h1>Edit Sport</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Sport Name:</label>
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />
        </div>
        <button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Updating...' : 'Update'}
        </button>
      </form>
    </div>
  );
};

export default EditSportPage;
