import { Box, Stack, Typography, Chip, ToggleButtonGroup, ToggleButton, Card } from '@mui/material';
import { useMemo, useState } from 'react';
import FilterAltRoundedIcon from '@mui/icons-material/FilterAltRounded';
import { PageHeader } from '../../components/PageHeader';
import { CourseCard } from '../../components/CourseCard';
import { courses } from '../../mocks/courses';
import { useLang } from '../../context/LangContext';
import { useAuth } from '../../context/AuthContext';
import { loc } from '../../types';

type Filter = 'all' | 'required' | 'in_progress' | 'completed';

export default function MyCourses() {
  const { t, lang } = useLang();
  const { user } = useAuth();
  const [filter, setFilter] = useState<Filter>('all');

  // TODO[backend]: GET /api/me/courses?filter=:filter
  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (filter === 'all') return true;
      if (filter === 'required') return c.isMandatory;
      if (filter === 'in_progress')
        return c.status === 'in_progress' || (c.progressPct > 0 && c.progressPct < 100);
      if (filter === 'completed') return c.status === 'completed';
      return true;
    });
  }, [filter]);

  const required = courses.filter((c) => c.isMandatory).length;
  const inProgress = courses.filter(
    (c) => c.status === 'in_progress' || (c.progressPct > 0 && c.progressPct < 100),
  ).length;
  const done = courses.filter((c) => c.status === 'completed').length;

  const firstName = user ? loc(user.fullName, lang).split(' ')[1] ?? '' : '';

  return (
    <Box>
      <PageHeader
        title={`${t('welcome_back')}, ${firstName}`}
        subtitle={t('my_courses_subtitle')}
      />

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mb: 3 }}>
        <SummaryCard label={t('summary_mandatory')} value={required} color="primary.main" />
        <SummaryCard label={t('summary_in_progress')} value={inProgress} color="warning.main" />
        <SummaryCard label={t('summary_completed')} value={done} color="success.main" />
        <SummaryCard label={t('summary_total')} value={courses.length} color="secondary.main" />
      </Stack>

      <Stack
        direction="row"
        spacing={1.5}
        alignItems="center"
        sx={{ mb: 2, flexWrap: 'wrap', rowGap: 1 }}
      >
        <FilterAltRoundedIcon sx={{ color: 'text.secondary', fontSize: 18 }} />
        <ToggleButtonGroup
          size="small"
          exclusive
          value={filter}
          onChange={(_, v: Filter | null) => v && setFilter(v)}
          sx={{
            '& .MuiToggleButton-root': { textTransform: 'none', fontWeight: 600, fontSize: 13 },
          }}
        >
          <ToggleButton value="all">{t('all')}</ToggleButton>
          <ToggleButton value="required">{t('filter_required')}</ToggleButton>
          <ToggleButton value="in_progress">{t('filter_in_progress')}</ToggleButton>
          <ToggleButton value="completed">{t('filter_completed')}</ToggleButton>
        </ToggleButtonGroup>
        <Chip label={`${filtered.length} ${t('courses_count_short')}`} size="small" />
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(3, 1fr)',
            xl: 'repeat(4, 1fr)',
          },
        }}
      >
        {filtered.map((c) => (
          <CourseCard key={c.id} course={c} to={`/employee/courses/${c.id}`} />
        ))}
      </Box>

      {filtered.length === 0 && (
        <Card sx={{ p: 4, textAlign: 'center', color: 'text.secondary', mt: 2 }}>
          {t('empty_courses')}
        </Card>
      )}
    </Box>
  );
}

function SummaryCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <Card sx={{ p: 2, flex: 1, display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box
        sx={{
          width: 8,
          alignSelf: 'stretch',
          borderRadius: 4,
          background: color,
        }}
      />
      <Box>
        <Typography
          variant="caption"
          sx={{
            color: 'text.secondary',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          {label}
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 800 }}>
          {value}
        </Typography>
      </Box>
    </Card>
  );
}
