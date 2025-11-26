import { useState, useEffect } from 'react';
import { supabase } from '../supabase';

interface Turf {
  id: string;
  name: string;
  address: string;
  rating: number;
  total_ratings: number;
  about: string;
  verified: boolean;
}

export function useTurfs() {
  const [turfs, setTurfs] = useState<Turf[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTurfs();
  }, []);

  const fetchTurfs = async () => {
    try {
      setLoading(true);
      const { data, error: err } = await supabase
        .from('turfs')
        .select('*')
        .limit(10);

      if (err) throw err;
      setTurfs(data || []);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch turfs');
      setTurfs([]);
    } finally {
      setLoading(false);
    }
  };

  return { turfs, loading, error, refetch: fetchTurfs };
}
