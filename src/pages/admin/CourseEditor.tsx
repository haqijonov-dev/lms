import {
  Box,
  Card,
  Stack,
  Typography,
  TextField,
  Button,
  Chip,
  IconButton,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  Switch,
  FormControlLabel,
} from '@mui/material';
import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import DragIndicatorRoundedIcon from '@mui/icons-material/DragIndicatorRounded';
import { PageHeader } from '../../components/PageHeader';
import { courseById } from '../../mocks/courses';
import { useLang } from '../../context/LangContext';
import { loc } from '../../types';

export default function AdminCourseEditor() {
  const { id } = useParams<{ id: string }>();
  const { t, lang } = useLang();
  const course = useMemo(() => (id ? courseById(id) : undefined), [id]);
  const [tab, setTab] = useState(0);

  if (!course) return <Typography>{t('empty_courses')}</Typography>;

  const title = loc(course.title, lang);

  return (
    <Box>
      <PageHeader
        title={title}
        crumbs={[{ label: t('nav_courses'), to: '/admin/courses' }, { label: title }]}
        actions={
          <>
            <Button variant="outlined" startIcon={<SaveRoundedIcon />}>
              {t('save')}
            </Button>
            <Button variant="contained" startIcon={<RocketLaunchRoundedIcon />}>
              {t('publish')}
            </Button>
          </>
        }
      />

      <Card sx={{ p: 0 }}>
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{ px: 3, borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label={t('basic')} sx={{ textTransform: 'none', fontWeight: 700 }} />
          <Tab label={t('modules_and_lessons')} sx={{ textTransform: 'none', fontWeight: 700 }} />
          <Tab label={t('questions')} sx={{ textTransform: 'none', fontWeight: 700 }} />
          <Tab label={t('assignments_tab')} sx={{ textTransform: 'none', fontWeight: 700 }} />
          <Tab label={t('settings')} sx={{ textTransform: 'none', fontWeight: 700 }} />
        </Tabs>

        <Box sx={{ p: 3 }}>
          {tab === 0 && (
            <Stack spacing={2.5} sx={{ maxWidth: 720 }}>
              <TextField label={t('course_title')} defaultValue={loc(course.title, lang)} />
              <TextField
                label={t('short_description')}
                defaultValue={loc(course.shortDescription, lang)}
              />
              <TextField
                label={t('description')}
                defaultValue={loc(course.description, lang)}
                multiline
                minRows={4}
              />
              <Stack direction="row" spacing={2}>
                <TextField label={t('category')} defaultValue={loc(course.category, lang)} fullWidth />
                <TextField
                  label={t('duration_h')}
                  defaultValue={course.durationHours}
                  type="number"
                  fullWidth
                />
              </Stack>
              <Box>
                <Typography
                  variant="caption"
                  sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}
                >
                  {t('tags')}
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ rowGap: 1 }}>
                  {course.tags[lang].map((tg) => (
                    <Chip key={tg} label={tg} onDelete={() => undefined} />
                  ))}
                  <Chip label="+" variant="outlined" onClick={() => undefined} />
                </Stack>
              </Box>
              <FormControlLabel
                control={<Switch defaultChecked={course.isMandatory} />}
                label={t('mandatory_course')}
              />
              <FormControlLabel control={<Switch />} label={t('issue_certificate')} />
            </Stack>
          )}

          {tab === 1 && (
            <Stack spacing={2}>
              <Stack direction="row" spacing={2}>
                <Button startIcon={<AddRoundedIcon />} variant="outlined">
                  {t('add_module')}
                </Button>
                <Button startIcon={<AutoAwesomeRoundedIcon />} variant="contained">
                  {t('ai_generation')}
                </Button>
              </Stack>
              {course.modules.map((m, idx) => (
                <Card key={m.id} sx={{ overflow: 'hidden' }}>
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1.5}
                    sx={{ p: 2, background: '#F8FAFC' }}
                  >
                    <DragIndicatorRoundedIcon sx={{ color: 'text.secondary', cursor: 'grab' }} />
                    <Box
                      sx={{
                        width: 28,
                        height: 28,
                        borderRadius: 1,
                        bgcolor: 'primary.main',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: 12,
                      }}
                    >
                      {idx + 1}
                    </Box>
                    <TextField
                      defaultValue={loc(m.title, lang)}
                      size="small"
                      sx={{ flexGrow: 1, maxWidth: 480 }}
                    />
                    <Chip label={`${m.lessons.length} ${t('lessons')}`} size="small" />
                    <IconButton size="small" color="error">
                      <DeleteOutlineRoundedIcon fontSize="small" />
                    </IconButton>
                  </Stack>
                  <List dense>
                    {m.lessons.map((l) => (
                      <ListItem
                        key={l.id}
                        secondaryAction={
                          <IconButton size="small" edge="end">
                            <DeleteOutlineRoundedIcon fontSize="small" />
                          </IconButton>
                        }
                      >
                        <ListItemText
                          primary={loc(l.title, lang)}
                          secondary={`${l.type.toUpperCase()} · ${l.durationMin} ${t('minutes_short')}`}
                          primaryTypographyProps={{ fontWeight: 600, fontSize: 14 }}
                          secondaryTypographyProps={{ fontSize: 12 }}
                        />
                      </ListItem>
                    ))}
                    <ListItem>
                      <Button startIcon={<AddRoundedIcon />} size="small">
                        {t('add_lesson')}
                      </Button>
                    </ListItem>
                  </List>
                </Card>
              ))}
            </Stack>
          )}

          {tab > 1 && (
            <Box sx={{ textAlign: 'center', py: 8, color: 'text.secondary' }}>
              <AutoAwesomeRoundedIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
              <Typography>{t('backend_pending')}</Typography>
            </Box>
          )}
        </Box>
      </Card>
    </Box>
  );
}
