import { CareTypeIcon } from '@/components/CareTypeBadge';
import { careTypeLabel, dueLabel, formatDate } from '@/lib/plantCare';

export default function UpcomingRow({ task }) {
  return (
    <div className="flex items-center gap-3 py-2.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-primary/20">
        <CareTypeIcon careType={task.careType} className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">{task.plantName}</p>
        <p className="truncate text-xs text-muted-foreground">{careTypeLabel(task.careType)}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-xs font-semibold text-foreground">{formatDate(task.nextDueAt, 'MMM d')}</p>
        <p className="text-[11px] text-muted-foreground">{dueLabel(task.nextDueAt)}</p>
      </div>
    </div>
  );
}