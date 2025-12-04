import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../../lib/api';
import { ClubFormData } from '../services/validation';

// Fetch all clubs
const getClubs = async () => {
  const response = await api.get('/clubs');
  return response.data;
};

export const useGetClubs = () => {
  return useQuery({
    queryKey: ['clubs'],
    queryFn: getClubs,
  });
};

// Fetch club by ID
const getClubById = async (id: string) => {
  const response = await api.get(`/clubs/${id}`);
  return response.data;
};

export const useGetClubById = (id: string) => {
  return useQuery({
    queryKey: ['club', id],
    queryFn: () => getClubById(id),
    enabled: !!id,
  });
};

// Create a new club
const createClub = async (data: ClubFormData) => {
  const response = await api.post('/clubs', data);
  return response.data;
};

export const useCreateClub = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createClub,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clubs'] });
    },
  });
};
