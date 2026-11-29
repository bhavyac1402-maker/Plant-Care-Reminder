import { useCallback, useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { asItems } from '@/lib/records';

export default function useCareData() {
  const [plants, setPlants] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const [plantsResult, schedulesResult] = await Promise.all([
        base44.entities.Plant.list({ sort: '-created_date', limit: 300 }),
        base44.entities.CareSchedule.list({ sort: 'nextDueAt', limit: 500 }),
      ]);
      setPlants(asItems(plantsResult));
      setSchedules(asItems(schedulesResult));
    } catch (err) {
      setError(err?.message || 'We could not load your plants right now.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { plants, schedules, loading, error, reload: load };
}