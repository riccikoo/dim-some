import { useState, useEffect } from 'react';
import { supabase } from '../integrations/supabase/client';

export function useTodos() {
  const [todos, setTodos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from('todos').select('*').then(({ data }) => {
      setTodos(data || []);
      setLoading(false);
    });
  }, []);

  return { todos, loading };
}
