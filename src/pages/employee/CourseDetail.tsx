import {
  Box,
  Stack,
  Typography,
  Card,
  Chip,
  Button,
  LinearProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Avatar,
  Rating,
  Tabs,
  Tab,
} from '@mui/material';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import PlayCircleRoundedIcon from '@mui/icons-material/PlayCircleRounded';
import ArticleRoundedIcon from '@mui/icons-material/ArticleRounded';
import QuizRoundedIcon from '@mui/icons-material/QuizRounded';
import ExtensionRoundedIcon from '@mui/icons-material/ExtensionRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import { courseById } from '../../mocks/courses';
import { PageHeader } from '../../components/PageHeader';
import { CourseCover } from '../../components/CourseCover';
import { StatusChip } from '../../components/StatusChip';
import { useLang } from '../../context/LangContext';
import { loc } from '../../types';
import type { LessonType } from '../../types';

const lessonIcon: Record<LessonType, React.ElementType> = {
  video: PlayCircleRoundedIcon,
  text: ArticleRoundedIcon,
  quiz: QuizRoundedIcon,
  scorm: ExtensionRoundedIcon,
};

export default function CourseDetail() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const [tab, setTab] = useState(0);
  const course = useMemo(() => (courseId ? courseById(courseId) : undefined), [courseId]);

  if (!course) {
    return <Typography>{t('empty_courses')}</Typography>;
  }

  const totalLessons =
    course.modules.reduce((acc, m) => acc + m.lessons.length, 0) || course.lessonsCount;
  const doneLessons = course.modules.reduce(
    (acc, m) => acc + m.lessons.filter((l) => l.completed).length,
    0,
  );
  const nextLesson = course.modules.flatMap((m) => m.lessons).find((l) => !l.completed);
  const courseTitle = loc(course.title, lang);
  const authorName = loc(course.authorName, lang);

  return (
    <Box>
      <PageHeader
        title={courseTitle}
        crumbs={[
          { label: t('nav_my_courses'), to: '/employee/my-courses' },
          { label: courseTitle },
        ]}
      />

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', md: '1fr 320px' },
        }}
      >
        <Box>
          <Card sx={{ overflow: 'hidden', mb: 3 }}>
            <Box sx={{ position: 'relative' }}>
              <CourseCover cover={course.cover} category={course.category.ru} size="lg" />
              <Stack direction="row" spacing={1} sx={{ position: 'absolute', top: 16, left: 16 }}>
                <StatusChip kind={course.status} />
                {course.isMandatory && <Chip label={t('required')} color="primary" size="small" />}
              </Stack>
            </Box>
            <Box sx={{ p: 3 }}>
              <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 2, rowGap: 1 }}>
                {course.tags[lang].map((tg) => (
                  <Chip key={tg} label={tg} size="small" variant="outlined" />
                ))}
              </Stack>
              <Stack direction="row" spacing={3} sx={{ color: 'text.secondary', mb: 2 }}>
                <InfoItem
                  icon={<ArticleRoundedIcon fontSize="small" />}
                  label={`${course.modulesCount} ${t('modules')}`}
                />
                <InfoItem
                  icon={<PlayCircleRoundedIcon fontSize="small" />}
                  label={`${course.lessonsCount} ${t('lessons')}`}
                />
                <InfoItem
                  icon={<AccessTimeRoundedIcon fontSize="small" />}
                  label={`~${course.durationHours} ${t('hours')}`}
                />
                <InfoItem icon={<PeopleRoundedIcon fontSize="small" />} label={`${course.enrolled}`} />
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <Rating value={course.rating} readOnly precision={0.1} size="small" />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {course.rating}
                  </Typography>
                </Stack>
              </Stack>

              <Tabs
                value={tab}
                onChange={(_, v) => setTab(v)}
                sx={{ mb: 2, borderBottom: 1, borderColor: 'divider' }}
              >
                <Tab label={t('about_course')} sx={{ textTransform: 'none', fontWeight: 700 }} />
                <Tab label={t('program')} sx={{ textTransform: 'none', fontWeight: 700 }} />
              </Tabs>

              {tab === 0 && (
                <Stack spacing={2}>
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                    {loc(course.description, lang)}
                  </Typography>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Avatar sx={{ bgcolor: 'primary.main' }}>{authorName[0]}</Avatar>
                    <Box>
                      <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{authorName}</Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {t('course_author')}
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>
              )}

              {tab === 1 && (
                <Stack spacing={2}>
                  {course.modules.length === 0 && (
                    <Typography sx={{ color: 'text.secondary' }}>
                      {t('program_after_publish')}
                    </Typography>
                  )}
                  {course.modules.map((m, idx) => (
                    <Card key={m.id} sx={{ p: 0, overflow: 'hidden' }}>
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={2}
                        sx={{ p: 2, background: '#F8FAFC' }}
                      >
                        <Box
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: 1,
                            bgcolor: 'primary.main',
                            color: '#fff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 800,
                          }}
                        >
                          {idx + 1}
                        </Box>
                        <Typography sx={{ fontWeight: 700 }}>{loc(m.title, lang)}</Typography>
                        <Box sx={{ flexGrow: 1 }} />
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {m.lessons.length} {t('lessons')}
                        </Typography>
                      </Stack>
                      <List dense disablePadding>
                        {m.lessons.map((l) => {
                          const Icon = lessonIcon[l.type];
                          return (
                            <ListItem key={l.id} disablePadding>
                              <ListItemButton
                                onClick={() =>
                                  navigate(`/employee/courses/${course.id}/lessons/${l.id}`)
                                }
                                sx={{ py: 1.25 }}
                              >
                                <ListItemIcon sx={{ minWidth: 36 }}>
                                  {l.completed ? (
                                    <CheckCircleRoundedIcon sx={{ color: 'success.main' }} />
                                  ) : (
                                    <Icon sx={{ color: 'text.secondary' }} />
                                  )}
                                </ListItemIcon>
                                <ListItemText
                                  primary={loc(l.title, lang)}
                                  secondary={`${l.type.toUpperCase()} · ${l.durationMin} ${t('minutes_short')}`}
                                  primaryTypographyProps={{ fontWeight: 600, fontSize: 14 }}
                                  secondaryTypographyProps={{ fontSize: 12 }}
                                />
                              </ListItemButton>
                            </ListItem>
                          );
                        })}
                      </List>
                    </Card>
                  ))}
                </Stack>
              )}
            </Box>
          </Card>
        </Box>

        <Stack spacing={2}>
          <Card sx={{ p: 2.5 }}>
            <Stack spacing={2}>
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
                  {t('progress')}
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, mt: 0.5 }}>
                  {course.progressPct}%
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {doneLessons}/{totalLessons} {t('lessons')}
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={course.progressPct}
                  sx={{ mt: 1.5 }}
                  color={course.status === 'overdue' ? 'error' : 'primary'}
                />
              </Box>
              <Divider />
              {nextLesson ? (
                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  startIcon={<PlayCircleRoundedIcon />}
                  onClick={() =>
                    navigate(`/employee/courses/${course.id}/lessons/${nextLesson.id}`)
                  }
                >
                  {course.progressPct > 0 ? t('continue') : t('start')}
                </Button>
              ) : (
                <Button
                  variant="outlined"
                  size="large"
                  fullWidth
                  startIcon={<QuizRoundedIcon />}
                  component={Link}
                  to={`/employee/courses/${course.id}/quiz`}
                >
                  {t('take_test')}
                </Button>
              )}

              {course.deadline && (
                <Stack
                  direction="row"
                  spacing={1}
                  alignItems="center"
                  sx={{
                    color: course.status === 'overdue' ? 'error.main' : 'text.secondary',
                  }}
                >
                  <AccessTimeRoundedIcon sx={{ fontSize: 18 }} />
                  <Typography variant="body2">
                    {t('deadline')}: <strong>{course.deadline}</strong>
                  </Typography>
                </Stack>
              )}

              {course.score != null && (
                <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'success.main' }}>
                  <VerifiedRoundedIcon sx={{ fontSize: 18 }} />
                  <Typography variant="body2">
                    {t('score')}: <strong>{course.score}</strong> · {course.completedAt}
                  </Typography>
                </Stack>
              )}
            </Stack>
          </Card>

          <Card sx={{ p: 2.5 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              {t('whats_inside')}
            </Typography>
            <Stack spacing={1.5}>
              <FeatureRow icon={<PlayCircleRoundedIcon />} label={t('feat_videos')} />
              <FeatureRow icon={<ArticleRoundedIcon />} label={t('feat_materials')} />
              <FeatureRow icon={<QuizRoundedIcon />} label={t('feat_quiz')} />
              <FeatureRow icon={<VerifiedRoundedIcon />} label={t('feat_certificate')} />
            </Stack>
          </Card>
        </Stack>
      </Box>
    </Box>
  );
}

function InfoItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <Stack direction="row" spacing={0.5} alignItems="center">
      {icon}
      <Typography variant="body2">{label}</Typography>
    </Stack>
  );
}

function FeatureRow({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="center">
      <Box sx={{ color: 'primary.main', display: 'flex' }}>{icon}</Box>
      <Typography variant="body2">{label}</Typography>
    </Stack>
  );
}
