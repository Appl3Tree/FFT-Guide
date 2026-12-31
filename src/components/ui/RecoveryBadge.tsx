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
    label: 'Permanent Missable',
    shortLabel: 'Missable',
    className: 'recovery-permanent-missable',
    title: 'One-time battle, steal, or permanent unit retention check — cannot be recovered on this save if missed.',
  },
  'episode-gated': {
    label: 'Chapter / Soft-Lock Gate',
    shortLabel: 'Gated',
    className: 'recovery-episode-gated',
    title: 'Multi-battle castle sequence or seasonal/chapter trigger requiring preparation.',
  },
  revisitable: {
    label: 'Revisitable',
    shortLabel: 'Revisitable',
    className: 'recovery-revisitable',
    title: 'Accessible across Chapter 4 until entering the final Orbonne/Mullonde Point of No Return.',
  },
  automatic: {
    label: 'Automatic',
    shortLabel: 'Automatic',
    className: 'recovery-automatic',
    title: 'Earned automatically through main storyline progression.',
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
