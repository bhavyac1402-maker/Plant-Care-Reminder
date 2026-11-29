import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';
import { careTypeLabel, formatDate } from '@/lib/plantCare';

function deviceTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

export default function useCompleteTask(onDone) {
  const { toast } = useToast();
  const [busyId, setBusyId] = useState(null);

  async function complete(task) {
    // Single in-flight submission per task: the guard plus the busy state stop double taps.
    if (!task?.id || busyId) return;
    setBusyId(task.id);
    try {
      const response = await base44.functions.invoke('completeCareTask', {
        scheduleId: task.id,
        dueAt: task.nextDueAt,
        timezone: deviceTimeZone(),
      });
      const data = response?.data ?? response;
      if (data?.error) throw new Error(data.error);
      toast({
        title: 'Care logged',
        description: `${task.plantName} · ${careTypeLabel(task.careType)} · next on ${formatDate(data?.nextDueAt, 'MMM d')}`,
      });
      await onDone?.();
    } catch (err) {
      const payload = err?.response?.data ?? {};
      const message = payload.error || err?.message || 'Please try again.';
      toast({
        title: payload.alreadyCompleted ? 'Already completed' : 'Could not complete this task',
        description: message,
        variant: payload.alreadyCompleted ? undefined : 'destructive',
      });
      if (payload.alreadyCompleted) await onDone?.();
    } finally {
      setBusyId(null);
    }
  }

  return { complete, busyId };
}