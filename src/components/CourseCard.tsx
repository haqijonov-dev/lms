import { Card, CardContent, Typography, Box, LinearProgress, Stack } from '@mui/material';
import { Link } from 'react-router-dom';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import type { Course } from '../types';
import { loc } from '../types';
import { CourseCover } from './CourseCover';
import { StatusChip } from './StatusChip';
import { useLang } from '../context/LangContext';

interface Props {
  course: Course;
  to: string;
}

export function CourseCard({ course, to }: Props) {
  const { t, lang } = useLang();
  const showProgress = course.progressPct > 0 && course.progressPct < 100;
  return (
    <Card
      component={Link}
      to={to}
      sx={{
        textDecoration: 'none',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 12px 30px -12px rgba(15, 23, 42, 0.15)',
          borderColor: 'primary.main',
        },
      }}
    >
      <Box sx={{ p: 1.5, pb: 0 }}>
        <CourseCover cover={course.cover} category={course.category.ru} />
      </Box>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, flexGrow: 1 }}>
        <Stack direction="row" spacing={0.75} flexWrap="wrap" sx={{ rowGap: 0.5 }}>
          <StatusChip kind={course.status} />
          {course.isExam && <StatusChip kind="exam" />}
        </Stack>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.25, color: 'text.primary' }}>
          {loc(course.title, lang)}
        </Typography>
        <Stack direction="row" spacing={2} sx={{ color: 'text.secondary', fontSize: 13 }}>
          <Stack direction="row" spacing={0.5} alignItems="center">
            <MenuBookRoundedIcon sx={{ fontSize: 16 }} />
            <span>
              {course.modulesCount} {t('modules')} · {course.lessonsCount} {t('lessons')}
            </span>
          </Stack>
        </Stack>
        <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: 'text.secondary', fontSize: 13 }}>
          <AccessTimeRoundedIcon sx={{ fontSize: 16 }} />
          <span>
            ~{course.durationHours} {t('hours')}
          </span>
        </Stack>
        {showProgress && (
          <Box sx={{ mt: 'auto' }}>
            <LinearProgress
              variant="determinate"
              value={course.progressPct}
              color={course.status === 'overdue' ? 'error' : 'primary'}
            />
            <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block' }}>
              {course.progressPct}%
            </Typography>
          </Box>
        )}
        {course.status === 'completed' && course.score != null && (
          <Box sx={{ mt: 'auto' }}>
            <Typography variant="caption" sx={{ color: 'success.main', fontWeight: 700 }}>
              {t('score')}: {course.score} · {course.completedAt}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

