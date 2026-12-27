import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { IContactMessage } from '@dt-academy/types';
import { api } from '../services/api';

export type MessageFilter = 'open' | 'handled' | 'all';

export function useContactMessages(status: MessageFilter) {
  return useQuery({
    queryKey: ['contact-messages', status],
    queryFn: async () => {
      const { data } = await api.get<{ messages: IContactMessage[] }>('/contact/messages', {
        params: { status },
      });
      return data.messages;
    },
    refetchInterval: 60_000,
  });
}

export function useSetMessageHandled() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (input: { id: string; handled: boolean }) => {
      const { data } = await api.post<{ message: IContactMessage }>(
        `/contact/messages/${input.id}/handled`,
        { handled: input.handled },
      );
      return data.message;
    },
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ['contact-messages'] });
    },
  });
}
