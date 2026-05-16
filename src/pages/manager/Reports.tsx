import { Box, Card, Stack, Typography, Button, Select, MenuItem } from '@mui/material';
import { useState } from 'react';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import InsertChartRoundedIcon from '@mui/icons-material/InsertChartRounded';
import AssignmentTurnedInRoundedIcon from '@mui/icons-material/AssignmentTurnedInRounded';
import GroupRoundedIcon from '@mui/icons-material/GroupRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import { PageHeader } from '../../components/PageHeader';
import { useLang } from '../../context/LangContext';
import type { DictKey } from '../../i18n/locales';

interface ReportDef {
  id: string;
  icon: React.ElementType;
  titleKey: DictKey;
  descKey: DictKey;
}

const reports: ReportDef[] = [
  { id: 'r1', icon: AssignmentTurnedInRoundedIcon, titleKey: 'report_completion', descKey: 'report_completion_desc' },
  { id: 'r2', icon: WarningAmberRoundedIcon, titleKey: 'report_overdue', descKey: 'report_overdue_desc' },
  { id: 'r3', icon: InsertChartRoundedIcon, titleKey: 'report_scores', descKey: 'report_scores_desc' },
  { id: 'r4', icon: GroupRoundedIcon, titleKey: 'report_summary', descKey: 'report_summary_desc' },
];

export default function ManagerReports() {
  const { t } = useLang();
  const [period, setPeriod] = useState('q3-2026');
  return (
    <Box>
      <PageHeader
        title={t('nav_reports')}
        subtitle={t('reports_subtitle')}
        actions={
          <Select size="small" value={period} onChange={(e) => setPeriod(e.target.value)}>
            <MenuItem value="q3-2026">{t('period_q3_2026')}</MenuItem>
            <MenuItem value="q2-2026">{t('period_q2_2026')}</MenuItem>
            <MenuItem value="year-2026">{t('period_year_2026')}</MenuItem>
          </Select>
        }
      />

      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
        }}
      >
        {reports.map((r) => (
          <Card key={r.id} sx={{ p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  background:
                    'linear-gradient(135deg, rgba(15,118,110,0.12), rgba(79,70,229,0.12))',
                  color: 'primary.main',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <r.icon />
              </Box>
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  {t(r.titleKey)}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                  {t(r.descKey)}
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                  <Button variant="outlined" size="small" startIcon={<DownloadRoundedIcon />}>
                    Excel
                  </Button>
                  <Button variant="outlined" size="small" startIcon={<DownloadRoundedIcon />}>
                    CSV
                  </Button>
                </Stack>
              </Box>
            </Stack>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
