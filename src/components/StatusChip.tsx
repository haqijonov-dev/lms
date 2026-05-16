import { Chip, alpha } from '@mui/material';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import PriorityHighRoundedIcon from '@mui/icons-material/PriorityHighRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import RestartAltRoundedIcon from '@mui/icons-material/RestartAltRounded';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import AssignmentRoundedIcon from '@mui/icons-material/AssignmentRounded';
import { brandColors } from '../theme';
import { useLang } from '../context/LangContext';
import type { DictKey } from '../i18n/locales';

type Tone = 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'primary';

const toneMap: Record<Tone, { bg: string; fg: string }> = {
  success: { bg: alpha(brandColors.success, 0.12), fg: brandColors.success },
  warning: { bg: alpha(brandColors.warning, 0.16), fg: '#B45309' },
  error: { bg: alpha(brandColors.error, 0.12), fg: brandColors.error },
  info: { bg: alpha(brandColors.info, 0.12), fg: brandColors.info },
  primary: { bg: alpha(brandColors.primary, 0.12), fg: brandColors.primary },
  neutral: { bg: '#E2E8F0', fg: '#334155' },
};

interface Props {
  kind:
    | 'required'
    | 'assigned'
    | 'recommended'
    | 'completed'
    | 'overdue'
    | 'in_progress'
    | 'done'
    | 'retake'
    | 'not_started'
    | 'exam';
  size?: 'small' | 'medium';
}

const config: Record<Props['kind'], { tone: Tone; key: DictKey; icon: React.ElementType }> = {
  required: { tone: 'primary', key: 'required', icon: PriorityHighRoundedIcon },
  assigned: { tone: 'neutral', key: 'assigned', icon: AssignmentRoundedIcon },
  recommended: { tone: 'info', key: 'recommended', icon: StarBorderRoundedIcon },
  completed: { tone: 'success', key: 'completed', icon: CheckRoundedIcon },
  done: { tone: 'success', key: 'passed', icon: CheckRoundedIcon },
  overdue: { tone: 'error', key: 'overdue', icon: PriorityHighRoundedIcon },
  in_progress: { tone: 'warning', key: 'in_progress', icon: PlayArrowRoundedIcon },
  retake: { tone: 'error', key: 'retake', icon: RestartAltRoundedIcon },
  not_started: { tone: 'neutral', key: 'not_started', icon: AssignmentRoundedIcon },
  exam: { tone: 'warning', key: 'exam', icon: PriorityHighRoundedIcon },
};

export function StatusChip({ kind, size = 'small' }: Props) {
  const { t } = useLang();
  const c = config[kind];
  const tone = toneMap[c.tone];
  const Icon = c.icon;
  return (
    <Chip
      size={size}
      icon={<Icon sx={{ fontSize: 14, color: `${tone.fg} !important` }} />}
      label={t(c.key)}
      sx={{
        background: tone.bg,
        color: tone.fg,
        fontWeight: 700,
        textTransform: 'uppercase',
        fontSize: 11,
        letterSpacing: '0.04em',
        '& .MuiChip-icon': { ml: 0.5 },
      }}
    />
  );
}
