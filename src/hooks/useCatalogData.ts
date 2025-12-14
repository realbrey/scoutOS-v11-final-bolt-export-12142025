import { useState, useEffect } from 'react';
import { catalogData, CatalogItem } from '../data/catalogData';

interface UseCatalogDataReturn {
  data: CatalogItem[];
  loading: boolean;
  error: string | null;
  lastUpdated: string;
  refetch: () => Promise<void>;
}

export function useCatalogData(): UseCatalogDataReturn {
  const [data, setData] = useState<CatalogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const fetchCatalog = async () => {
    setLoading(true);
    setError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setData(catalogData);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch catalog');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCatalog();
  }, []);

  return {
    data,
    loading,
    error,
    lastUpdated,
    refetch: fetchCatalog,
  };
}
