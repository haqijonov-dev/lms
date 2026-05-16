import { Box, Card, Stack, Typography, LinearProgress, Chip, Button, Avatar, alpha } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import AssignmentTurnedInRoundedIcon from '@mui/icons-material/AssignmentTurnedInRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { PageHeader } from '../../components/PageHeader';
import { KpiCard } from '../../components/KpiCard';
import { departments } from '../../mocks/departments';
import { employees } from '../../mocks/employees';
import { brandColors } from '../../theme';
import { useLang } from '../../context/LangContext';
import { loc } from '../../types';
import type { DictKey } from '../../i18n/locales';

function getPctColor(pct: number) {
  if (pct >= 80) return brandColors.success;
  if (pct >= 60) return brandColors.primary;
  if (pct >= 40) return brandColors.warning;
  return brandColors.error;
}

export default function ManagerDashboard() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const subDepartments = departments.filter(
    (d) => d.parentId === 'hq' || d.id === 'prod-1' || d.id === 'prod-2',
  );

  return (
    <Box>
      <PageHeader
        title={t('enterprise_overview')}
        subtitle={t('manager_subtitle')}
        actions={
          <>
            <Chip
              label={`III ${t('quarter_short')} 2026`}
              color="primary"
              sx={{ fontWeight: 700 }}
            />
            <Button variant="outlined" startIcon={<DownloadRoundedIcon />}>
              Excel
            </Button>
          </>
        }
      />

      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
          mb: 3,
        }}
      >
        <KpiCard
          label={t('active_courses')}
          value="42"
          hint={`+8 ${t('per_quarter')}`}
          tone="brand"
          icon={<SchoolRoundedIcon />}
        />
        <KpiCard
          label={t('assigned_total')}
          value="1 248"
          hint={`94% ${t('staff_pct')}`}
          tone="good"
          icon={<AssignmentTurnedInRoundedIcon />}
        />
        <KpiCard
          label={t('completion_rate')}
          value="68%"
          hint="+11 pp"
          tone="good"
          icon={<TrendingUpRoundedIcon />}
        />
        <KpiCard
          label={t('failed_count')}
          value="37"
          hint={t('attention')}
          tone="bad"
          icon={<WarningAmberRoundedIcon />}
        />
      </Box>

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', lg: '1.5fr 1fr' },
        }}
      >
        <Card sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {t('completion_by_department')}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {t('all_courses_quarter')}
            </Typography>
          </Stack>
          <Stack spacing={2.5}>
            {subDepartments.map((d) => {
              const color = getPctColor(d.completionPct);
              return (
                <Box key={d.id}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="baseline"
                    sx={{ mb: 0.5 }}
                  >
                    <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
                      {loc(d.name, lang)}
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="baseline">
                      <Typography sx={{ fontWeight: 800, color }}>{d.completionPct}%</Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: 'text.secondary', minWidth: 56, textAlign: 'right' }}
                      >
                        {d.headcount} {t('people_short')}
                      </Typography>
                    </Stack>
                  </Stack>
                  <Box
                    sx={{
                      height: 10,
                      background: alpha(color, 0.15),
                      borderRadius: 5,
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      sx={{
                        height: '100%',
                        width: `${d.completionPct}%`,
                        background: `linear-gradient(90deg, ${color}, ${alpha(color, 0.7)})`,
                        transition: 'width 0.4s',
                      }}
                    />
                  </Box>
                </Box>
              );
            })}
          </Stack>
        </Card>

        <Stack spacing={3}>
          <Card sx={{ p: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {t('top_employees')}
              </Typography>
              <Button
                size="small"
                endIcon={<ArrowForwardRoundedIcon />}
                onClick={() => navigate('/manager/employees')}
              >
                {t('all')}
              </Button>
            </Stack>
            <Stack spacing={1.5}>
              {[...employees]
                .sort((a, b) => b.averageScore - a.averageScore)
                .slice(0, 5)
                .map((e) => (
                  <Stack
                    key={e.id}
                    direction="row"
                    alignItems="center"
                    spacing={1.5}
                    sx={{
                      p: 1,
                      borderRadius: 1.5,
                      cursor: 'pointer',
                      '&:hover': { background: '#F1F5F9' },
                    }}
                    onClick={() => navigate(`/manager/employees/${e.id}`)}
                  >
                    <Avatar
                      sx={{
                        background: e.avatarColor,
                        width: 36,
                        height: 36,
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      {e.initials}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
                        {loc(e.fullName, lang)}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {loc(e.department, lang)}
                      </Typography>
                    </Box>
                    <Typography sx={{ fontWeight: 800, color: getPctColor(e.averageScore) }}>
                      {e.averageScore}
                    </Typography>
                  </Stack>
                ))}
            </Stack>
          </Card>

          <Card sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              {t('assigned_this_week')}
            </Typography>
            <Stack spacing={1.5}>
              {([
                ['d_safety', 92],
                ['d_erp', 64],
                ['d_computer', 48],
                ['d_ai', 21],
              ] as [DictKey, number][]).map(([key, value]) => (
                <ProgressBar key={key} label={t(key)} value={value} />
              ))}
            </Stack>
          </Card>
        </Stack>
      </Box>
    </Box>
  );
}

function ProgressBar({ label, value }: { label: string; value: number }) {
  const color = getPctColor(value);
  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
        <Typography variant="body2">{label}</Typography>
        <Typography variant="body2" sx={{ fontWeight: 700, color }}>
          {value}%
        </Typography>
      </Stack>
      <LinearProgress
        variant="determinate"
        value={value}
        sx={{
          height: 6,
          background: alpha(color, 0.15),
          '& .MuiLinearProgress-bar': { background: color },
        }}
      />
    </Box>
  );
}
