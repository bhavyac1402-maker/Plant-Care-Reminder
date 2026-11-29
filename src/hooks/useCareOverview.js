import { useEffect, useState } from 'react';
import { base44 } from '@/api/base44Client';
import { asItems } from '@/lib/records';

export default function useCareOverview() {
  const [completed, setCompleted] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    base44.entities.CareLog.aggregate({ query: {}, groupBy: 'careType' })
      .then((result) => {
        if (active) setCompleted(asItems(result?.rows ?? result));
      })
      .catch(() => {
        if (active) setCompleted([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { completed, loading };
}