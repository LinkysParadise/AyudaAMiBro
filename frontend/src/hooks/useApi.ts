import { useQuery, useMutation, useQueryClient } from 'react-query';
import { getApi, Club, Trainer, Player, PlayerProgress } from '../lib/api';

// Clubs
export const useClubs = (skip: number = 0, limit: number = 10) => {
  return useQuery(['clubs', skip, limit], async () => {
    try {
      const api = getApi();
      const { data } = await api.get<Club[]>('/clubs', {
        params: { skip, limit },
      });
      return data;
    } catch (error) {
      console.warn('Failed to fetch clubs:', error);
      return []; // Return empty array if fetch fails
    }
  }, {
    retry: false,
  });
};

export const useCreateClub = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (club: Omit<Club, 'id' | 'usuario_id' | 'fecha_creacion' | 'fecha_actualizacion'>) => {
      const api = getApi();
      const { data } = await api.post<Club>('/clubs', club);
      return data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['clubs']);
      },
    }
  );
};

export const useUpdateClub = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async ({ id, club }: { id: number; club: Partial<Club> }) => {
      const api = getApi();
      const { data } = await api.patch<Club>(`/clubs/${id}`, club);
      return data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['clubs']);
      },
    }
  );
};

export const useDeleteClub = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async (id: number) => {
      const api = getApi();
      await api.delete(`/clubs/${id}`);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['clubs']);
      },
    }
  );
};

// Trainers
export const useTrainers = (clubId: number, skip: number = 0, limit: number = 10) => {
  return useQuery(['trainers', clubId, skip, limit], async () => {
    const api = getApi();
    const { data } = await api.get<Trainer[]>(`/trainers/${clubId}`, {
      params: { skip, limit },
    });
    return data;
  });
};

export const useCreateTrainer = (clubId: number) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (trainer: Omit<Trainer, 'id' | 'club_id' | 'usuario_id' | 'fecha_creacion'>) => {
      const api = getApi();
      const { data } = await api.post<Trainer>(`/trainers/${clubId}`, trainer);
      return data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['trainers', clubId]);
      },
    }
  );
};

// Players
export const usePlayers = (clubId: number, skip: number = 0, limit: number = 10) => {
  return useQuery(['players', clubId, skip, limit], async () => {
    const api = getApi();
    const { data } = await api.get<Player[]>(`/players/${clubId}`, {
      params: { skip, limit },
    });
    return data;
  });
};

export const useCreatePlayer = (clubId: number) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (player: Omit<Player, 'id' | 'club_id' | 'fecha_creacion'>) => {
      const api = getApi();
      const { data } = await api.post<Player>(`/players/${clubId}`, player);
      return data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['players', clubId]);
      },
    }
  );
};

// Player Progress
export const usePlayerProgress = (playerId: number) => {
  return useQuery(['progress', playerId], async () => {
    const api = getApi();
    const { data } = await api.get<PlayerProgress[]>(`/players/${playerId}/progress`);
    return data;
  });
};

export const useCreatePlayerProgress = (playerId: number) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (progress: Omit<PlayerProgress, 'id' | 'jugador_id' | 'entrenador_id' | 'fecha_creacion'>) => {
      const api = getApi();
      const { data } = await api.post<PlayerProgress>(`/players/${playerId}/progress`, progress);
      return data;
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['progress', playerId]);
      },
    }
  );
};
