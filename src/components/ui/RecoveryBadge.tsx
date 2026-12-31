import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
  Sparkles,
} from 'lucide-react';
import type { RecoveryStatus } from '../../types/guide';

export interface RecoveryBadgeProps {
  status: RecoveryStatus;
  compact?: boolean;
}

const META: Record<
  RecoveryStatus,
  { label: string; shortLabel: string; className: string; title: string }
> = {
  'permanent-missable': {
    label: 'Can Be Missed Permanently',
    shortLabel: 'Missable',
    className: 'recovery-permanent-missable',
    title: 'If you miss this, you will have to load an earlier save to get it.',
  },
  'episode-gated': {
    label: 'Check Timing',
    shortLabel: 'Check Timing',
    className: 'recovery-episode-gated',
    title: 'Read the guide notes to see when to do this.',
  },
  revisitable: {
    label: 'Revisitable',
    shortLabel: 'Revisitable',
    className: 'recovery-revisitable',
    title: 'You can come back for this later.',
  },
  automatic: {
    label: 'Automatic',
    shortLabel: 'Automatic',
    className: 'recovery-automatic',
    title: 'This happens automatically as you play the story.',
  },
  'version-specific': {
    label: 'Edition-Specific',
    shortLabel: 'Edition',
    className: 'recovery-version-specific',
    title: 'Availability or behavior differs between The Ivalice Chronicles, War of the Lions, and PS1 Classic.',
  },
};

export function RecoveryBadge({ status, compact = false }: RecoveryBadgeProps) {
  const m = META[status];
  const Icon =
    status === 'permanent-missable'
      ? AlertTriangle
      : status === 'episode-gated'
        ? Clock
        : status === 'revisitable'
          ? CheckCircle2
          : status === 'version-specific'
            ? Layers
            : Sparkles;

  return (
    <span className={`fft-pill ${m.className}`} title={m.title}>
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{compact ? m.shortLabel : m.label}</span>
    </span>
  );
}
