import {
  Box,
  Card,
  Stack,
  TextField,
  Button,
  Avatar,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Select,
  MenuItem,
  InputAdornment,
  Typography,
} from '@mui/material';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import UploadFileRoundedIcon from '@mui/icons-material/UploadFileRounded';
import AssignmentIndRoundedIcon from '@mui/icons-material/AssignmentIndRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { PageHeader } from '../../components/PageHeader';
import { employees } from '../../mocks/employees';
import { useLang } from '../../context/LangContext';
import { loc } from '../../types';

export default function AdminEmployees() {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [role, setRole] = useState('all');

  const filtered = useMemo(
    () =>
      employees.filter(
        (e) => !q || loc(e.fullName, lang).toLowerCase().includes(q.toLowerCase()),
      ),
    [q, lang],
  );

  return (
    <Box>
      <PageHeader
        title={t('nav_employees')}
        subtitle={t('admin_employees_subtitle')}
        actions={
          <>
            <Button variant="outlined" startIcon={<UploadFileRoundedIcon />}>
              {t('import_csv')}
            </Button>
            <Button variant="contained" startIcon={<AddRoundedIcon />}>
              {t('employee')}
            </Button>
          </>
        }
      />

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
          <Select value={role} onChange={(e) => setRole(e.target.value)} sx={{ minWidth: 200 }}>
            <MenuItem value="all">{t('all_roles')}</MenuItem>
            <MenuItem value="employee">{t('role_employee')}</MenuItem>
            <MenuItem value="manager">{t('role_manager')}</MenuItem>
            <MenuItem value="admin">{t('role_admin_short')}</MenuItem>
          </Select>
        </Stack>
      </Card>

      <Card sx={{ p: 0 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>{t('employee')}</TableCell>
              <TableCell>{t('department')}</TableCell>
              <TableCell>{t('position')}</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>{t('required_short')}</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map((e) => (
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
                        width: 36,
                        height: 36,
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      {e.initials}
                    </Avatar>
                    <Typography sx={{ fontWeight: 700, fontSize: 14 }}>
                      {loc(e.fullName, lang)}
                    </Typography>
                  </Stack>
                </TableCell>
                <TableCell>{loc(e.department, lang)}</TableCell>
                <TableCell>{loc(e.position, lang)}</TableCell>
                <TableCell>{e.email}</TableCell>
                <TableCell>
                  <Chip
                    label={`${e.mandatoryCompleted}/${e.mandatoryTotal}`}
                    size="small"
                    color={e.mandatoryCompleted === e.mandatoryTotal ? 'success' : 'warning'}
                    sx={{ fontWeight: 700 }}
                  />
                </TableCell>
                <TableCell align="right">
                  <IconButton size="small" onClick={(ev) => ev.stopPropagation()}>
                    <AssignmentIndRoundedIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" onClick={(ev) => ev.stopPropagation()}>
                    <EditRoundedIcon fontSize="small" />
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
