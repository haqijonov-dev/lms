import {
  Box,
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Stack,
  Typography,
  Chip,
  IconButton,
  Button,
  Avatar,
} from '@mui/material';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import { Link, useNavigate } from 'react-router-dom';
import { PageHeader } from '../../components/PageHeader';
import { courses } from '../../mocks/courses';
import { useLang } from '../../context/LangContext';
import { loc } from '../../types';

export default function AdminCourses() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  return (
    <Box>
      <PageHeader
        title={t('nav_courses')}
        subtitle={t('admin_courses_subtitle')}
        actions={
          <>
            <Button
              variant="outlined"
              startIcon={<CloudUploadRoundedIcon />}
              component={Link}
              to="/admin/import"
            >
              {t('nav_ai_import')}
            </Button>
            <Button variant="contained" startIcon={<AddRoundedIcon />}>
              {t('new_course')}
            </Button>
          </>
        }
      />
      <Card sx={{ p: 0 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>{t('course')}</TableCell>
              <TableCell>{t('category')}</TableCell>
              <TableCell>{t('modules_lessons')}</TableCell>
              <TableCell>{t('assigned_total')}</TableCell>
              <TableCell>{t('author')}</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {courses.map((c) => {
              const title = loc(c.title, lang);
              const author = loc(c.authorName, lang);
              return (
                <TableRow
                  key={c.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/admin/courses/${c.id}/edit`)}
                >
                  <TableCell>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          width: 38,
                          height: 38,
                          borderRadius: 1.5,
                          background: 'linear-gradient(135deg, #0F766E, #4F46E5)',
                          color: '#fff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 800,
                          fontSize: 14,
                        }}
                      >
                        {title[0]}
                      </Box>
                      <Box>
                        <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{title}</Typography>
                        <Stack direction="row" spacing={0.5} sx={{ mt: 0.5 }}>
                          {c.tags[lang].slice(0, 2).map((tg) => (
                            <Chip
                              key={tg}
                              label={tg}
                              size="small"
                              variant="outlined"
                              sx={{ height: 18, fontSize: 10 }}
                            />
                          ))}
                        </Stack>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>{loc(c.category, lang)}</TableCell>
                  <TableCell>
                    {c.modulesCount} / {c.lessonsCount}
                  </TableCell>
                  <TableCell>{c.enrolled}</TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Avatar sx={{ width: 24, height: 24, bgcolor: 'primary.main', fontSize: 11 }}>
                        {author[0]}
                      </Avatar>
                      <Typography variant="caption">{author}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small">
                      <EditRoundedIcon fontSize="small" />
                    </IconButton>
                    <IconButton size="small" color="error">
                      <DeleteOutlineRoundedIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </Box>
  );
}
