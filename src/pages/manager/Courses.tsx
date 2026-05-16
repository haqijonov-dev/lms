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
  LinearProgress,
  IconButton,
} from '@mui/material';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import { PageHeader } from '../../components/PageHeader';
import { courses } from '../../mocks/courses';
import { useLang } from '../../context/LangContext';
import { loc } from '../../types';

export default function ManagerCourses() {
  const { t, lang } = useLang();
  return (
    <Box>
      <PageHeader title={t('nav_courses')} subtitle={t('manager_courses_subtitle')} />
      <Card sx={{ p: 0 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>{t('course')}</TableCell>
              <TableCell>{t('category')}</TableCell>
              <TableCell>{t('assigned_total')}</TableCell>
              <TableCell sx={{ width: 200 }}>{t('avg_completion')}</TableCell>
              <TableCell>{t('rating')}</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {courses.map((c) => (
              <TableRow hover key={c.id}>
                <TableCell>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography sx={{ fontWeight: 700 }}>{loc(c.title, lang)}</Typography>
                    {c.isMandatory && (
                      <Chip
                        label={t('mandatory_short')}
                        size="small"
                        color="primary"
                        sx={{ fontSize: 10, height: 18 }}
                      />
                    )}
                  </Stack>
                </TableCell>
                <TableCell>{loc(c.category, lang)}</TableCell>
                <TableCell>{c.enrolled}</TableCell>
                <TableCell>
                  <Stack spacing={0.5}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {Math.max(c.progressPct, 30)}%
                    </Typography>
                    <LinearProgress variant="determinate" value={Math.max(c.progressPct, 30)} />
                  </Stack>
                </TableCell>
                <TableCell>⭐ {c.rating}</TableCell>
                <TableCell align="right">
                  <IconButton size="small">
                    <VisibilityRoundedIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </Box>
  );
}
