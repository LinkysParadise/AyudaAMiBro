import { useQuery, useMutation, useQueryClient } from 'react-query';
import { getApi, Club, Trainer, Player, PlayerProgress } from '../lib/api';

// ===== CLUBS =====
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
      return [];
    }
  }, {
    retry: false,
  });
};

export const useGetClub = (clubId: number | null) => {
  return useQuery(['club', clubId], async () => {
    if (!clubId) return null;
    const api = getApi();
    const { data } = await api.get<Club>(`/clubs/${clubId}`);
    return data;
  }, {
    enabled: !!clubId,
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
      onSuccess: (data) => {
        queryClient.invalidateQueries(['clubs']);
        queryClient.invalidateQueries(['club', data.id]);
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

// ===== TRAINERS =====
export const useTrainers = (clubId: number | null, skip: number = 0, limit: number = 10) => {
  return useQuery(['trainers', clubId, skip, limit], async () => {
    if (!clubId) return [];
    const api = getApi();
    const { data } = await api.get<Trainer[]>(`/trainers/${clubId}`, {
      params: { skip, limit },
    });
    return data;
  }, {
    enabled: !!clubId,
    retry: false,
  });
};

export const useGetTrainer = (trainerId: number | null) => {
  return useQuery(['trainer', trainerId], async () => {
    if (!trainerId) return null;
    const api = getApi();
    const { data } = await api.get<Trainer>(`/trainers/${trainerId}/detail`);
    return data;
  }, {
    enabled: !!trainerId,
    retry: false,
  });
};

export const useCreateTrainer = (clubId: number | null) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (trainer: Omit<Trainer, 'id' | 'club_id' | 'usuario_id' | 'fecha_creacion'>) => {
      if (!clubId) throw new Error('Club ID is required');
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

export const useUpdateTrainer = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async ({ id, trainer }: { id: number; trainer: Partial<Trainer> }) => {
      const api = getApi();
      const { data } = await api.patch<Trainer>(`/trainers/${id}`, trainer);
      return data;
    },
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries(['trainers']);
        queryClient.invalidateQueries(['trainer', data.id]);
      },
    }
  );
};

export const useDeleteTrainer = (clubId: number | null) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (trainerId: number) => {
      const api = getApi();
      await api.delete(`/trainers/${trainerId}`);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['trainers', clubId]);
      },
    }
  );
};

// ===== PLAYERS =====
export const usePlayers = (clubId: number | null, skip: number = 0, limit: number = 10) => {
  return useQuery(['players', clubId, skip, limit], async () => {
    if (!clubId) return [];
    const api = getApi();
    const { data } = await api.get<Player[]>(`/players/${clubId}`, {
      params: { skip, limit },
    });
    return data;
  }, {
    enabled: !!clubId,
    retry: false,
  });
};

export const useGetPlayer = (playerId: number | null) => {
  return useQuery(['player', playerId], async () => {
    if (!playerId) return null;
    const api = getApi();
    const { data } = await api.get<Player>(`/players/${playerId}/detail`);
    return data;
  }, {
    enabled: !!playerId,
    retry: false,
  });
};

export const useCreatePlayer = (clubId: number | null) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (player: Omit<Player, 'id' | 'club_id' | 'fecha_creacion'>) => {
      if (!clubId) throw new Error('Club ID is required');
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

export const useUpdatePlayer = () => {
  const queryClient = useQueryClient();

  return useMutation(
    async ({ id, player }: { id: number; player: Partial<Player> }) => {
      const api = getApi();
      const { data } = await api.patch<Player>(`/players/${id}`, player);
      return data;
    },
    {
      onSuccess: (data) => {
        queryClient.invalidateQueries(['players']);
        queryClient.invalidateQueries(['player', data.id]);
      },
    }
  );
};

export const useDeletePlayer = (clubId: number | null) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (playerId: number) => {
      const api = getApi();
      await api.delete(`/players/${playerId}`);
    },
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['players', clubId]);
      },
    }
  );
};

// ===== PLAYER PROGRESS =====
export const usePlayerProgress = (playerId: number | null) => {
  return useQuery(['progress', playerId], async () => {
    if (!playerId) return [];
    const api = getApi();
    const { data } = await api.get<PlayerProgress[]>(`/players/${playerId}/progress`);
    return data;
  }, {
    enabled: !!playerId,
    retry: false,
  });
};

export const useCreatePlayerProgress = (playerId: number | null) => {
  const queryClient = useQueryClient();

  return useMutation(
    async (progress: Omit<PlayerProgress, 'id' | 'jugador_id' | 'entrenador_id' | 'fecha_creacion'>) => {
      if (!playerId) throw new Error('Player ID is required');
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
