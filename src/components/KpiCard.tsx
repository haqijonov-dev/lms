import { Card, Stack, Typography, Box, alpha } from '@mui/material';
import { brandColors } from '../theme';

interface Props {
  label: string;
  value: number | string;
  hint?: string;
  tone?: 'neutral' | 'good' | 'warn' | 'bad' | 'brand';
  icon?: React.ReactNode;
}

const toneColors: Record<NonNullable<Props['tone']>, string> = {
  neutral: brandColors.textSecondary,
  good: brandColors.success,
  warn: brandColors.warning,
  bad: brandColors.error,
  brand: brandColors.primary,
};

export function KpiCard({ label, value, hint, tone = 'neutral', icon }: Props) {
  const color = toneColors[tone];
  return (
    <Card sx={{ p: 2.5, height: '100%' }}>
      <Stack spacing={1.5}>
        <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="space-between">
          <Typography
            variant="overline"
            sx={{ color: 'text.secondary', fontWeight: 700, letterSpacing: '0.06em' }}
          >
            {label}
          </Typography>
          {icon && (
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: alpha(color, 0.12),
                color,
              }}
            >
              {icon}
            </Box>
          )}
        </Stack>
        <Typography variant="h3" sx={{ fontWeight: 800, color: 'text.primary' }}>
          {value}
        </Typography>
        {hint && (
          <Typography variant="body2" sx={{ color, fontWeight: 600 }}>
            {hint}
          </Typography>
        )}
      </Stack>
    </Card>
  );
}
