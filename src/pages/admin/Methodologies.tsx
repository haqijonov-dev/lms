import { Box, Card, Stack, Typography, Button, Chip } from '@mui/material';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import ComputerRoundedIcon from '@mui/icons-material/ComputerRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import LayersRoundedIcon from '@mui/icons-material/LayersRounded';
import SmartToyRoundedIcon from '@mui/icons-material/SmartToyRounded';
import { PageHeader } from '../../components/PageHeader';
import { useLang } from '../../context/LangContext';
import type { DictKey } from '../../i18n/locales';

interface Pack {
  icon: React.ElementType;
  titleKey: DictKey;
  courses: number;
  color: string;
}

const packs: Pack[] = [
  { icon: ComputerRoundedIcon, titleKey: 'meth_computer', courses: 8, color: '#0F766E' },
  { icon: SmartToyRoundedIcon, titleKey: 'meth_ai', courses: 6, color: '#4F46E5' },
  { icon: LayersRoundedIcon, titleKey: 'meth_office', courses: 11, color: '#0284C7' },
  { icon: ShieldRoundedIcon, titleKey: 'meth_security', courses: 5, color: '#DC2626' },
];

export default function AdminMethodologies() {
  const { t } = useLang();
  return (
    <Box>
      <PageHeader title={t('nav_methodologies')} subtitle={t('methodologies_subtitle')} />
      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
        }}
      >
        {packs.map((p, i) => (
          <Card key={i} sx={{ p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 2,
                  background: `${p.color}1F`,
                  color: p.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <p.icon sx={{ fontSize: 28 }} />
              </Box>
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {t(p.titleKey)}
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <Chip label={`${p.courses} ${t('nav_courses').toLowerCase()}`} size="small" />
                  <Chip
                    icon={<AutoAwesomeRoundedIcon sx={{ fontSize: 14 }} />}
                    label="AI-ready"
                    size="small"
                    variant="outlined"
                  />
                </Stack>
                <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                  <Button variant="contained" size="small" startIcon={<DownloadRoundedIcon />}>
                    {t('install_pack')}
                  </Button>
                  <Button size="small">{t('more')}</Button>
                </Stack>
              </Box>
            </Stack>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
