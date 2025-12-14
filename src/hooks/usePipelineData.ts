import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export type PipelineStage = 'lead' | 'negotiation' | 'diligence' | 'closed';

export interface CatalogItemFromDB {
  id: number;
  title: string;
  artist: string;
  valuation: number;
  streams: number;
  image_url: string | null;
  label: string;
  release_year: number;
  genres: string[];
  producers: any[];
  co_writers: any[];
  risk_flags: any[];
  opportunities: any[];
  spotify_id: string | null;
  isrc: string | null;
  status: string;
  created_at: string;
}

export interface PipelineItem {
  id: string;
  catalog_item_id: number;
  stage: PipelineStage;
  position: number;
  created_at: string;
  updated_at: string;
  catalogItem?: CatalogItemFromDB;
}

export function usePipelineData() {
  const [data, setData] = useState<PipelineItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);

      if (!supabase) {
        setData([]);
        setLoading(false);
        return;
      }

      const { data: pipelineData, error: pipelineError } = await supabase
        .from('pipeline_items')
        .select('*')
        .order('position', { ascending: true });

      if (pipelineError) throw pipelineError;

      if (!pipelineData || pipelineData.length === 0) {
        setData([]);
        setLoading(false);
        return;
      }

      const catalogItemIds = pipelineData.map(item => item.catalog_item_id);
      const { data: catalogItems, error: catalogError } = await supabase
        .from('catalog_items')
        .select('*')
        .in('id', catalogItemIds);

      if (catalogError) throw catalogError;

      const pipelineWithCatalog = pipelineData.map(pipelineItem => {
        const catalogItem = catalogItems?.find(ci => ci.id === pipelineItem.catalog_item_id);
        return {
          ...pipelineItem,
          catalogItem: catalogItem || null
        };
      });

      setData(pipelineWithCatalog as PipelineItem[]);
    } catch (error) {
      console.error('Error fetching pipeline data:', error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addToPipeline = async (catalogItemId: number, stage: PipelineStage = 'lead') => {
    try {
      if (!supabase) {
        return { success: false, error: 'Database not configured' };
      }

      const existingItem = data.find(item => item.catalog_item_id === catalogItemId);
      if (existingItem) {
        return { success: false, error: 'Item already in pipeline' };
      }

      const maxPosition = Math.max(
        ...data.filter(item => item.stage === stage).map(item => item.position),
        -1
      );

      const { data: newItem, error } = await supabase
        .from('pipeline_items')
        .insert([
          {
            catalog_item_id: catalogItemId,
            stage,
            position: maxPosition + 1,
          },
        ])
        .select()
        .single();

      if (error) throw error;

      setData([...data, newItem]);
      return { success: true, data: newItem };
    } catch (error) {
      console.error('Error adding to pipeline:', error);
      return { success: false, error };
    }
  };

  const updateStage = async (id: string, newStage: PipelineStage) => {
    try {
      if (!supabase) {
        return { success: false, error: 'Database not configured' };
      }

      const { error } = await supabase
        .from('pipeline_items')
        .update({ stage: newStage, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;

      setData(
        data.map(item =>
          item.id === id ? { ...item, stage: newStage, updated_at: new Date().toISOString() } : item
        )
      );
      return { success: true };
    } catch (error) {
      console.error('Error updating pipeline stage:', error);
      return { success: false, error };
    }
  };

  const removeFromPipeline = async (id: string) => {
    try {
      if (!supabase) {
        return { success: false, error: 'Database not configured' };
      }

      const { error } = await supabase.from('pipeline_items').delete().eq('id', id);

      if (error) throw error;

      setData(data.filter(item => item.id !== id));
      return { success: true };
    } catch (error) {
      console.error('Error removing from pipeline:', error);
      return { success: false, error };
    }
  };

  const updateStatus = async (catalogItemId: number, newStatus: string) => {
    try {
      if (!supabase) {
        return { success: false, error: 'Database not configured' };
      }

      const { error } = await supabase
        .from('catalog_items')
        .update({ status: newStatus })
        .eq('id', catalogItemId);

      if (error) throw error;

      setData(
        data.map(item =>
          item.catalogItem && item.catalogItem.id === catalogItemId
            ? { ...item, catalogItem: { ...item.catalogItem, status: newStatus } }
            : item
        )
      );
      return { success: true };
    } catch (error) {
      console.error('Error updating status:', error);
      return { success: false, error };
    }
  };

  return {
    data,
    loading,
    refetch: fetchData,
    addToPipeline,
    updateStage,
    removeFromPipeline,
    updateStatus,
  };
}
