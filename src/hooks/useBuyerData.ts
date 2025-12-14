import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface PrivateBuyer {
  id: string;
  name: string;
  firm: string;
  target_genre: string;
  max_budget: number;
  email?: string;
  phone?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface NewBuyerData {
  name: string;
  firm: string;
  target_genre: string;
  max_budget: number;
  email?: string;
  phone?: string;
  notes?: string;
}

export function useBuyerData() {
  const [buyers, setBuyers] = useState<PrivateBuyer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBuyers = async () => {
    try {
      setLoading(true);

      if (!supabase) {
        setBuyers([]);
        setError(null);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('private_buyers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBuyers(data || []);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch buyers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBuyers();
  }, []);

  const addBuyer = async (buyerData: NewBuyerData): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!supabase) {
        return { success: false, error: 'Database not configured' };
      }

      const { error } = await supabase
        .from('private_buyers')
        .insert([buyerData]);

      if (error) throw error;

      await fetchBuyers();
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to add buyer',
      };
    }
  };

  const updateBuyer = async (
    id: string,
    updates: Partial<NewBuyerData>
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!supabase) {
        return { success: false, error: 'Database not configured' };
      }

      const { error } = await supabase
        .from('private_buyers')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;

      await fetchBuyers();
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to update buyer',
      };
    }
  };

  const deleteBuyer = async (id: string): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!supabase) {
        return { success: false, error: 'Database not configured' };
      }

      const { error } = await supabase
        .from('private_buyers')
        .delete()
        .eq('id', id);

      if (error) throw error;

      await fetchBuyers();
      return { success: true };
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to delete buyer',
      };
    }
  };

  return {
    buyers,
    loading,
    error,
    addBuyer,
    updateBuyer,
    deleteBuyer,
    refetch: fetchBuyers,
  };
}
