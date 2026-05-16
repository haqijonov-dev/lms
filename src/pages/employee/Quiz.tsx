import {
  Box,
  Card,
  Stack,
  Typography,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  Checkbox,
  LinearProgress,
  Chip,
  Alert,
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import CancelRoundedIcon from '@mui/icons-material/CancelRounded';
import TimerRoundedIcon from '@mui/icons-material/TimerRounded';
import QuestionAnswerRoundedIcon from '@mui/icons-material/QuestionAnswerRounded';
import { sampleQuiz } from '../../mocks/questions';
import { courseById } from '../../mocks/courses';
import { PageHeader } from '../../components/PageHeader';
import { useLang } from '../../context/LangContext';
import { loc } from '../../types';

type Answer = number | number[] | null;

export default function Quiz() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { t, lang } = useLang();
  const course = courseId ? courseById(courseId) : undefined;
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>(() => sampleQuiz.map(() => null));
  const [finished, setFinished] = useState(false);

  const q = sampleQuiz[idx];
  const totalQ = sampleQuiz.length;

  const score = useMemo(() => {
    let correct = 0;
    sampleQuiz.forEach((qq, i) => {
      const a = answers[i];
      if (qq.type === 'multiple_choice' && a === qq.correctIndex) correct++;
      if (qq.type === 'multiple_answer' && Array.isArray(a) && qq.correctIndexes) {
        const sorted = [...a].sort().join(',');
        const correctSorted = [...qq.correctIndexes].sort().join(',');
        if (sorted === correctSorted) correct++;
      }
    });
    return Math.round((correct / totalQ) * 100);
  }, [answers, totalQ]);

  const passed = score >= 70;
  const courseTitle = course ? loc(course.title, lang) : '';

  const next = () => (idx < totalQ - 1 ? setIdx(idx + 1) : setFinished(true));
  const prev = () => idx > 0 && setIdx(idx - 1);

  if (finished) {
    return (
      <Box sx={{ maxWidth: 640, mx: 'auto' }}>
        <Card sx={{ p: 4, textAlign: 'center' }}>
          <Box
            sx={{
              width: 96,
              height: 96,
              borderRadius: '50%',
              background: passed ? 'rgba(22,163,74,0.12)' : 'rgba(220,38,38,0.12)',
              color: passed ? 'success.main' : 'error.main',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mx: 'auto',
              mb: 2,
            }}
          >
            {passed ? (
              <CheckCircleRoundedIcon sx={{ fontSize: 56 }} />
            ) : (
              <CancelRoundedIcon sx={{ fontSize: 56 }} />
            )}
          </Box>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
            {passed ? t('quiz_passed') : t('quiz_failed')}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
            {t('your_score')}
          </Typography>
          <Typography
            variant="h2"
            sx={{ fontWeight: 800, color: passed ? 'success.main' : 'error.main', mb: 3 }}
          >
            {score}%
          </Typography>
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button variant="outlined" onClick={() => navigate(`/employee/courses/${course?.id}`)}>
              {t('back')}
            </Button>
            {!passed && (
              <Button
                variant="contained"
                onClick={() => {
                  setAnswers(sampleQuiz.map(() => null));
                  setIdx(0);
                  setFinished(false);
                }}
              >
                {t('retake_test')}
              </Button>
            )}
          </Stack>
        </Card>
      </Box>
    );
  }

  const options = q.options ? q.options[lang] : [];

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
      <PageHeader
        title={t('quiz_title')}
        subtitle={courseTitle}
        crumbs={[
          { label: t('nav_my_courses'), to: '/employee/my-courses' },
          { label: courseTitle, to: `/employee/courses/${course?.id}` },
          { label: t('quiz_title') },
        ]}
      />

      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
        <Chip icon={<QuestionAnswerRoundedIcon />} label={`${idx + 1} ${t('of')} ${totalQ}`} />
        <Chip icon={<TimerRoundedIcon />} label="60:00" color="warning" variant="outlined" />
        <Chip label={q.difficulty.toUpperCase()} size="small" />
        <Box sx={{ flexGrow: 1 }}>
          <LinearProgress variant="determinate" value={((idx + 1) / totalQ) * 100} />
        </Box>
      </Stack>

      <Card sx={{ p: 4 }}>
        <Typography variant="overline" sx={{ color: 'text.secondary' }}>
          {t('question')} {idx + 1}
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, lineHeight: 1.5 }}>
          {loc(q.title, lang)}
        </Typography>

        {q.type === 'multiple_choice' && (
          <RadioGroup
            value={answers[idx] ?? ''}
            onChange={(_, v) => {
              const arr = [...answers];
              arr[idx] = Number(v);
              setAnswers(arr);
            }}
          >
            {options.map((opt, i) => (
              <Card
                key={i}
                sx={{
                  mb: 1.5,
                  p: 1.5,
                  cursor: 'pointer',
                  borderColor: answers[idx] === i ? 'primary.main' : 'divider',
                  background: answers[idx] === i ? 'rgba(15,118,110,0.04)' : '#fff',
                }}
                onClick={() => {
                  const arr = [...answers];
                  arr[idx] = i;
                  setAnswers(arr);
                }}
              >
                <FormControlLabel
                  value={i}
                  control={<Radio />}
                  label={opt}
                  sx={{ width: '100%', m: 0 }}
                />
              </Card>
            ))}
          </RadioGroup>
        )}

        {q.type === 'multiple_answer' && (
          <Stack>
            <Alert severity="info" sx={{ mb: 2 }}>
              {t('select_all_correct')}
            </Alert>
            {options.map((opt, i) => {
              const current = (answers[idx] as number[] | null) ?? [];
              const checked = current.includes(i);
              return (
                <Card
                  key={i}
                  sx={{
                    mb: 1.5,
                    p: 1.5,
                    cursor: 'pointer',
                    borderColor: checked ? 'primary.main' : 'divider',
                    background: checked ? 'rgba(15,118,110,0.04)' : '#fff',
                  }}
                  onClick={() => {
                    const arr = [...answers];
                    const cur = (arr[idx] as number[] | null) ?? [];
                    arr[idx] = checked ? cur.filter((x) => x !== i) : [...cur, i];
                    setAnswers(arr);
                  }}
                >
                  <FormControlLabel
                    control={<Checkbox checked={checked} />}
                    label={opt}
                    sx={{ width: '100%', m: 0 }}
                  />
                </Card>
              );
            })}
          </Stack>
        )}

        <Stack direction="row" spacing={2} justifyContent="space-between" sx={{ mt: 3 }}>
          <Button startIcon={<ArrowBackRoundedIcon />} onClick={prev} disabled={idx === 0}>
            {t('prev_lesson')}
          </Button>
          <Button
            variant="contained"
            onClick={next}
            disabled={
              answers[idx] === null ||
              (Array.isArray(answers[idx]) && (answers[idx] as number[]).length === 0)
            }
          >
            {idx === totalQ - 1 ? t('finish_quiz') : t('next_lesson')}
          </Button>
        </Stack>
      </Card>
    </Box>
  );
}
