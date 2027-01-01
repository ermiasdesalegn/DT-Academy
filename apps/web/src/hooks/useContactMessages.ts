import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { IContactMessage } from '@dt-academy/types';
import { api } from '../services/api';

export type MessageFilter = 'open' | 'handled' | 'all';

/** Unanswered messages, for the menu badge. Only call for office roles. */
export function useOpenMessageCount(enabled: boolean) {
  return useQuery({
    queryKey: ['contact-messages', 'count'],
    queryFn: async () => (await api.get<{ open: number }>('/contact/messages/count')).data.open,
    enabled,
    refetchInterval: 2 * 60_000,
    staleTime: 60_000,
  });
}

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

export type TelegramStatus =
  | { configured: false }
  | { configured: true; ok: true; botName: string; chatTitle: string }
  | { configured: true; ok: false; problem: string };

export function useTelegramStatus() {
  return useQuery({
    queryKey: ['telegram-status'],
    queryFn: async () => (await api.get<TelegramStatus>('/contact/telegram')).data,
    staleTime: 5 * 60_000,
  });
}

export function useTelegramTest() {
  return useMutation({
    mutationFn: async () => (await api.post<{ ok: true }>('/contact/telegram/test')).data,
  });
}
