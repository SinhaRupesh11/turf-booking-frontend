import { useState } from 'react';
import { supabase } from '../supabase';

interface CreateBookingInput {
  user_id: string;
  court_id: string;
  time_slot_id: string;
  player_count: number;
  total_price: number;
}

export function useBooking() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createBooking = async (input: CreateBookingInput) => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: err } = await supabase
        .from('bookings')
        .insert([
          {
            ...input,
            status: 'pending',
          },
        ])
        .select()
        .single();

      if (err) throw err;
      return { data, error: null };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create booking';
      setError(message);
      return { data: null, error: message };
    } finally {
      setLoading(false);
    }
  };

  const getUserBookings = async (userId: string) => {
    try {
      setLoading(true);
      const { data, error: err } = await supabase
        .from('bookings')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (err) throw err;
      return { data, error: null };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch bookings';
      setError(message);
      return { data: null, error: message };
    } finally {
      setLoading(false);
    }
  };

  return { createBooking, getUserBookings, loading, error };
}
