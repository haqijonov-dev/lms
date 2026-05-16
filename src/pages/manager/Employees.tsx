import {
  Box,
  Card,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Avatar,
  Typography,
  Stack,
  TextField,
  Chip,
  LinearProgress,
  InputAdornment,
  Select,
  MenuItem,
  IconButton,
} from '@mui/material';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { PageHeader } from '../../components/PageHeader';
import { employees } from '../../mocks/employees';
import { departments } from '../../mocks/departments';
import { brandColors } from '../../theme';
import { useLang } from '../../context/LangContext';
import { loc } from '../../types';

function getColor(pct: number) {
  if (pct >= 80) return brandColors.success;
  if (pct >= 60) return brandColors.primary;
  if (pct >= 40) return brandColors.warning;
  return brandColors.error;
}

export default function ManagerEmployees() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [dept, setDept] = useState<string>('all');

  const filtered = useMemo(
    () =>
      employees.filter(
        (e) =>
          (dept === 'all' || loc(e.department, lang).includes(dept)) &&
          (!q || loc(e.fullName, lang).toLowerCase().includes(q.toLowerCase())),
      ),
    [q, dept, lang],
  );

  return (
    <Box>
      <PageHeader title={t('nav_employees')} subtitle={t('manager_employees_subtitle')} />

      <Card sx={{ p: 2, mb: 2 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <TextField
            placeholder={t('search')}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            sx={{ flexGrow: 1, maxWidth: 360 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon />
                </InputAdornment>
              ),
            }}
          />
          <Select value={dept} onChange={(e) => setDept(e.target.value)} sx={{ minWidth: 240 }}>
            <MenuItem value="all">{t('all_departments')}</MenuItem>
            {departments
              .filter((d) => d.id !== 'hq')
              .map((d) => (
                <MenuItem key={d.id} value={loc(d.name, lang)}>
                  {loc(d.name, lang)}
                </MenuItem>
              ))}
          </Select>
        </Stack>
      </Card>

      <Card sx={{ p: 0, overflow: 'hidden' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>{t('employee')}</TableCell>
              <TableCell>{t('department')}</TableCell>
              <TableCell>{t('required_short')}</TableCell>
              <TableCell sx={{ width: 200 }}>{t('progress')}</TableCell>
              <TableCell>{t('average_score')}</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map((e) => {
              const pct = Math.round((e.completedTotal / e.assignedTotal) * 100);
              const color = getColor(pct);
              return (
                <TableRow
                  key={e.id}
                  hover
                  sx={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/manager/employees/${e.id}`)}
                >
                  <TableCell>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Avatar
                        sx={{
                          background: e.avatarColor,
                          width: 38,
                          height: 38,
                          fontSize: 13,
                          fontWeight: 700,
                        }}
                      >
                        {e.initials}
                      </Avatar>
                      <Box>
                        <Typography sx={{ fontWeight: 700, fontSize: 14 }}>
                          {loc(e.fullName, lang)}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {loc(e.position, lang)}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{loc(e.department, lang)}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={`${e.mandatoryCompleted}/${e.mandatoryTotal}`}
                      size="small"
                      color={e.mandatoryCompleted === e.mandatoryTotal ? 'success' : 'warning'}
                      sx={{ fontWeight: 700 }}
                    />
                  </TableCell>
                  <TableCell>
                    <Stack spacing={0.5}>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {e.completedTotal}/{e.assignedTotal}
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={pct}
                        sx={{
                          height: 6,
                          background: `${color}22`,
                          '& .MuiLinearProgress-bar': { background: color },
                        }}
                      />
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontWeight: 800, color: getColor(e.averageScore) }}>
                      {e.averageScore}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small">
                      <ArrowForwardRoundedIcon fontSize="small" />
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
