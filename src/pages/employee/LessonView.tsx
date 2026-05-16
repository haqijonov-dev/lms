import {
  Box,
  Card,
  Stack,
  Typography,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  TextField,
  Avatar,
  Chip,
  LinearProgress,
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import PlayCircleRoundedIcon from '@mui/icons-material/PlayCircleRounded';
import ArticleRoundedIcon from '@mui/icons-material/ArticleRounded';
import QuizRoundedIcon from '@mui/icons-material/QuizRounded';
import ExtensionRoundedIcon from '@mui/icons-material/ExtensionRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import VolumeUpRoundedIcon from '@mui/icons-material/VolumeUpRounded';
import { courseById } from '../../mocks/courses';
import { useLang } from '../../context/LangContext';
import { loc } from '../../types';
import type { LessonType } from '../../types';

const lessonIcon: Record<LessonType, React.ElementType> = {
  video: PlayCircleRoundedIcon,
  text: ArticleRoundedIcon,
  quiz: QuizRoundedIcon,
  scorm: ExtensionRoundedIcon,
};

interface ChatMsg {
  from: 'user' | 'ai';
  text: string;
  citation?: string;
}

export default function LessonView() {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const course = courseId ? courseById(courseId) : undefined;

  const allLessons = useMemo(() => course?.modules.flatMap((m) => m.lessons) ?? [], [course]);
  const currentIdx = allLessons.findIndex((l) => l.id === lessonId);
  const current = allLessons[currentIdx];
  const prev = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const next = currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;

  const [tutorOpen, setTutorOpen] = useState(true);
  const [chat, setChat] = useState<ChatMsg[]>(() => [{ from: 'ai', text: '' }]);
  const [draft, setDraft] = useState('');

  // initialize welcome message reactive to lang
  useMemo(() => {
    setChat([{ from: 'ai', text: t('ai_tutor_welcome') }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  if (!course || !current) return <Typography>{t('empty_courses')}</Typography>;

  const courseTitle = loc(course.title, lang);
  const currentTitle = loc(current.title, lang);

  const send = () => {
    if (!draft.trim()) return;
    const userMsg: ChatMsg = { from: 'user', text: draft };
    // TODO[backend]: POST /api/ai/tutor/ask
    const aiMsg: ChatMsg = {
      from: 'ai',
      text: t('ai_tutor_demo_answer'),
      citation: `${courseTitle} · ${currentTitle} · §2.1`,
    };
    setChat((c) => [...c, userMsg, aiMsg]);
    setDraft('');
  };

  return (
    <Box>
      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
        <IconButton onClick={() => navigate(`/employee/courses/${course.id}`)}>
          <ArrowBackRoundedIcon />
        </IconButton>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="overline" sx={{ color: 'text.secondary' }}>
            {courseTitle}
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>
            {currentTitle}
          </Typography>
        </Box>
        <Chip
          icon={<AutoAwesomeRoundedIcon sx={{ fontSize: 16 }} />}
          label={t('ai_tutor')}
          color={tutorOpen ? 'primary' : 'default'}
          onClick={() => setTutorOpen((v) => !v)}
          variant={tutorOpen ? 'filled' : 'outlined'}
          sx={{ cursor: 'pointer' }}
        />
      </Stack>

      <LinearProgress
        variant="determinate"
        value={((currentIdx + 1) / allLessons.length) * 100}
        sx={{ mb: 3 }}
      />

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: tutorOpen
            ? { xs: '1fr', lg: '1fr 360px 320px' }
            : { xs: '1fr', lg: '1fr 320px' },
        }}
      >
        <Box>
          <Card sx={{ overflow: 'hidden' }}>
            {current.type === 'video' && (
              <Box
                sx={{
                  aspectRatio: '16/9',
                  background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  color: '#fff',
                }}
              >
                {/* TODO[backend]: видео-плеер с защищённым stream URL и SCORM tracking */}
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    '&:hover': {
                      background: 'rgba(255,255,255,0.2)',
                      transform: 'scale(1.05)',
                    },
                  }}
                >
                  <PlayCircleRoundedIcon sx={{ fontSize: 56 }} />
                </Box>
                <Typography sx={{ position: 'absolute', bottom: 16, left: 16, opacity: 0.7 }}>
                  {current.durationMin}:00 · video.mp4
                </Typography>
                <IconButton sx={{ position: 'absolute', bottom: 16, right: 16, color: '#fff' }}>
                  <VolumeUpRoundedIcon />
                </IconButton>
              </Box>
            )}

            <Box sx={{ p: 3 }}>
              <Typography variant="overline" sx={{ color: 'text.secondary' }}>
                {current.type.toUpperCase()} · {current.durationMin} {t('minutes_short')}
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, mt: 1, mb: 2 }}>
                {t('lesson_outline')}
              </Typography>
              <Stack spacing={2} sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
                <Typography>{t('lesson_body_intro')}</Typography>
                <Typography sx={{ color: 'text.primary', fontWeight: 700, mt: 2 }}>
                  1. {t('lesson_body_h1')}
                </Typography>
                <Typography>{t('lesson_body_p1')}</Typography>
                <Typography sx={{ color: 'text.primary', fontWeight: 700, mt: 2 }}>
                  2. {t('lesson_body_h2')}
                </Typography>
                <Typography>{t('lesson_body_p2')}</Typography>
              </Stack>
            </Box>

            <Stack
              direction="row"
              sx={{ p: 2, borderTop: 1, borderColor: 'divider', background: '#F8FAFC' }}
              justifyContent="space-between"
            >
              <Button
                disabled={!prev}
                startIcon={<ArrowBackRoundedIcon />}
                onClick={() => prev && navigate(`/employee/courses/${course.id}/lessons/${prev.id}`)}
              >
                {t('prev_lesson')}
              </Button>
              {next ? (
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardRoundedIcon />}
                  onClick={() => navigate(`/employee/courses/${course.id}/lessons/${next.id}`)}
                >
                  {t('next_lesson')}
                </Button>
              ) : (
                <Button
                  variant="contained"
                  endIcon={<QuizRoundedIcon />}
                  onClick={() => navigate(`/employee/courses/${course.id}/quiz`)}
                >
                  {t('take_test')}
                </Button>
              )}
            </Stack>
          </Card>
        </Box>

        {tutorOpen && (
          <Card sx={{ display: 'flex', flexDirection: 'column', maxHeight: '80vh' }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}
            >
              <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                <AutoAwesomeRoundedIcon sx={{ fontSize: 18 }} />
              </Avatar>
              <Box>
                <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{t('ai_tutor')}</Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {t('ai_tutor_hint')}
                </Typography>
              </Box>
            </Stack>
            <Box
              sx={{
                flexGrow: 1,
                overflowY: 'auto',
                p: 2,
                display: 'flex',
                flexDirection: 'column',
                gap: 1.5,
              }}
            >
              {chat.map((m, i) => (
                <Box
                  key={i}
                  sx={{
                    alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '85%',
                    p: 1.25,
                    px: 1.5,
                    borderRadius: 2,
                    bgcolor: m.from === 'user' ? 'primary.main' : '#F1F5F9',
                    color: m.from === 'user' ? '#fff' : 'text.primary',
                    fontSize: 13,
                    lineHeight: 1.5,
                  }}
                >
                  {m.text}
                  {m.citation && (
                    <Typography
                      variant="caption"
                      sx={{ display: 'block', mt: 0.5, color: 'primary.main', fontWeight: 700 }}
                    >
                      → {m.citation}
                    </Typography>
                  )}
                </Box>
              ))}
            </Box>
            <Stack
              direction="row"
              spacing={1}
              sx={{ p: 1.5, borderTop: 1, borderColor: 'divider' }}
            >
              <TextField
                fullWidth
                size="small"
                placeholder={t('ai_tutor_placeholder')}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
              />
              <IconButton color="primary" onClick={send}>
                <SendRoundedIcon />
              </IconButton>
            </Stack>
          </Card>
        )}

        <Card sx={{ p: 0 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, p: 2, pb: 1 }}>
            {t('course_lessons')}
          </Typography>
          <List dense disablePadding sx={{ maxHeight: '70vh', overflowY: 'auto' }}>
            {course.modules.flatMap((m) =>
              m.lessons.map((l) => {
                const Icon = lessonIcon[l.type];
                const isActive = l.id === current.id;
                return (
                  <ListItem key={l.id} disablePadding>
                    <ListItemButton
                      onClick={() => navigate(`/employee/courses/${course.id}/lessons/${l.id}`)}
                      selected={isActive}
                      sx={{
                        py: 1.25,
                        '&.Mui-selected': {
                          background: (theme) => `${theme.palette.primary.main}14`,
                          borderLeft: 3,
                          borderColor: 'primary.main',
                        },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        {l.completed ? (
                          <CheckCircleRoundedIcon
                            sx={{ color: 'success.main', fontSize: 20 }}
                          />
                        ) : (
                          <Icon sx={{ color: 'text.secondary', fontSize: 20 }} />
                        )}
                      </ListItemIcon>
                      <ListItemText
                        primary={loc(l.title, lang)}
                        secondary={`${l.durationMin} ${t('minutes_short')}`}
                        primaryTypographyProps={{ fontSize: 13, fontWeight: isActive ? 700 : 500 }}
                        secondaryTypographyProps={{ fontSize: 11 }}
                      />
                    </ListItemButton>
                  </ListItem>
                );
              }),
            )}
          </List>
        </Card>
      </Box>
    </Box>
  );
}
