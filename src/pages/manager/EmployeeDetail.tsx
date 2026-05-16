import {
  Box,
  Card,
  Stack,
  Typography,
  Avatar,
  Chip,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  LinearProgress,
  Button,
  Divider,
} from '@mui/material';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import WorkRoundedIcon from '@mui/icons-material/WorkRounded';
import BusinessRoundedIcon from '@mui/icons-material/BusinessRounded';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import { PageHeader } from '../../components/PageHeader';
import { StatusChip } from '../../components/StatusChip';
import { employeeById } from '../../mocks/employees';
import { useLang } from '../../context/LangContext';
import { loc } from '../../types';
import { brandColors } from '../../theme';

function colorFor(pct: number) {
  if (pct >= 80) return brandColors.success;
  if (pct >= 60) return brandColors.primary;
  if (pct >= 40) return brandColors.warning;
  return brandColors.error;
}

export default function ManagerEmployeeDetail() {
  const { id } = useParams<{ id: string }>();
  const { t, lang } = useLang();
  const [tab, setTab] = useState(0);
  const employee = id ? employeeById(id) : undefined;

  if (!employee) return <Typography>{t('empty_courses')}</Typography>;

  const fullName = loc(employee.fullName, lang);

  return (
    <Box>
      <PageHeader
        title={fullName}
        crumbs={[
          { label: t('nav_employees'), to: '/manager/employees' },
          { label: fullName },
        ]}
        actions={
          <>
            <Button variant="outlined" startIcon={<EmailRoundedIcon />}>
              {t('write')}
            </Button>
            <Button variant="outlined" startIcon={<DownloadRoundedIcon />}>
              Excel
            </Button>
          </>
        }
      />

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', md: '320px 1fr' },
        }}
      >
        <Stack spacing={2}>
          <Card sx={{ p: 3, textAlign: 'center' }}>
            <Avatar
              sx={{
                background: employee.avatarColor,
                width: 96,
                height: 96,
                mx: 'auto',
                fontSize: 32,
                fontWeight: 700,
                mb: 2,
              }}
            >
              {employee.initials}
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              {fullName}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {loc(employee.position, lang)}
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Stack spacing={1.5} sx={{ textAlign: 'left' }}>
              <InfoRow icon={<BusinessRoundedIcon />} label={loc(employee.department, lang)} />
              <InfoRow
                icon={<WorkRoundedIcon />}
                label={`${t('experience_label')}: ${loc(employee.experience, lang)}`}
              />
              <InfoRow icon={<MailOutlineRoundedIcon />} label={employee.email} />
            </Stack>
          </Card>

          <Card sx={{ p: 3 }}>
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              {t('average_score')}
            </Typography>
            <Typography
              variant="h2"
              sx={{ fontWeight: 800, color: colorFor(employee.averageScore), mt: 1 }}
            >
              {employee.averageScore}
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Stack spacing={1.5}>
              <StatRow
                label={t('required_short')}
                value={`${employee.mandatoryCompleted}/${employee.mandatoryTotal}`}
              />
              <StatRow label={t('assigned_total')} value={employee.assignedTotal} />
              <StatRow label={t('completed')} value={employee.completedTotal} />
            </Stack>
          </Card>
        </Stack>

        <Card sx={{ p: 0 }}>
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v)}
            sx={{ px: 3, borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label={t('assignments')} sx={{ textTransform: 'none', fontWeight: 700 }} />
            <Tab label={t('tab_progress')} sx={{ textTransform: 'none', fontWeight: 700 }} />
            <Tab label={t('tab_tests')} sx={{ textTransform: 'none', fontWeight: 700 }} />
            <Tab label={t('nav_certificates')} sx={{ textTransform: 'none', fontWeight: 700 }} />
          </Tabs>
          {tab === 0 && (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>{t('course')}</TableCell>
                  <TableCell sx={{ width: 200 }}>{t('progress')}</TableCell>
                  <TableCell>{t('score')}</TableCell>
                  <TableCell>{t('finished')}</TableCell>
                  <TableCell>{t('status')}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employee.assignments.map((a) => (
                  <TableRow key={a.courseId} hover>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography sx={{ fontWeight: 600 }}>
                          {loc(a.courseTitle, lang)}
                        </Typography>
                        {a.isMandatory && (
                          <Chip
                            size="small"
                            label={t('mandatory_short')}
                            color="primary"
                            sx={{ fontSize: 10, height: 18 }}
                          />
                        )}
                        {a.isExam && (
                          <Chip
                            size="small"
                            label={t('exam_short')}
                            color="warning"
                            sx={{ fontSize: 10, height: 18 }}
                          />
                        )}
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <LinearProgress
                        variant="determinate"
                        value={a.progressPct}
                        color={
                          a.status === 'done'
                            ? 'success'
                            : a.status === 'overdue' || a.status === 'retake'
                              ? 'error'
                              : a.status === 'in_progress'
                                ? 'warning'
                                : 'primary'
                        }
                      />
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontWeight: 700 }}>{a.score ?? '—'}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        {a.completedAt ??
                          a.deadline ??
                          (a.status === 'assigned' ? t('not_started') : t('in_progress'))}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <StatusChip kind={a.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
          {tab > 0 && (
            <Box sx={{ p: 5, textAlign: 'center', color: 'text.secondary' }}>
              <Typography>{t('backend_pending')}</Typography>
            </Box>
          )}
        </Card>
      </Box>
    </Box>
  );
}

function InfoRow({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="center">
      <Box sx={{ color: 'text.secondary', display: 'flex' }}>{icon}</Box>
      <Typography variant="body2">{label}</Typography>
    </Stack>
  );
}

function StatRow({ label, value }: { label: string; value: number | string }) {
  return (
    <Stack direction="row" justifyContent="space-between">
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        {label}
      </Typography>
      <Typography sx={{ fontWeight: 700 }}>{value}</Typography>
    </Stack>
  );
}
