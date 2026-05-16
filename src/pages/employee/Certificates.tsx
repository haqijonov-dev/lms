import { Box, Card, Stack, Typography, Button, Chip, Avatar } from '@mui/material';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import { PageHeader } from '../../components/PageHeader';
import { useLang } from '../../context/LangContext';
import { useAuth } from '../../context/AuthContext';
import { loc } from '../../types';
import type { L } from '../../types';

interface Cert {
  id: string;
  title: L;
  issuedAt: string;
  score: number;
  number: string;
}

// TODO[backend]: GET /api/me/certificates
const certs: Cert[] = [
  {
    id: 'c1',
    title: { ru: 'Безопасность труда на участке', uz: 'Uchastkada mehnat xavfsizligi' },
    issuedAt: '2026-03-02',
    score: 95,
    number: 'MF-2026-00451',
  },
  {
    id: 'c2',
    title: { ru: 'Microsoft Excel — базовый', uz: 'Microsoft Excel — asosiy' },
    issuedAt: '2026-02-14',
    score: 78,
    number: 'MF-2026-00322',
  },
  {
    id: 'c3',
    title: { ru: 'Регламент приёмки сырья', uz: 'Xomashyo qabul reglamenti' },
    issuedAt: '2026-02-21',
    score: 88,
    number: 'MF-2026-00389',
  },
];

export default function Certificates() {
  const { t, lang } = useLang();
  const { user } = useAuth();

  return (
    <Box>
      <PageHeader title={t('nav_certificates')} subtitle={t('certificates_subtitle')} />
      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
        }}
      >
        {certs.map((c) => (
          <Card key={c.id} sx={{ overflow: 'hidden' }}>
            <Box
              sx={{
                p: 3,
                background:
                  'radial-gradient(circle at 10% 10%, rgba(20,184,166,0.18), transparent 50%), radial-gradient(circle at 90% 90%, rgba(79,70,229,0.16), transparent 60%), #0F172A',
                color: '#fff',
                position: 'relative',
                minHeight: 220,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                <Box>
                  <Typography variant="caption" sx={{ opacity: 0.7, letterSpacing: '0.1em' }}>
                    LMS · CERTIFICATE
                  </Typography>
                  <Typography sx={{ fontWeight: 800, mt: 0.5, fontSize: 18, lineHeight: 1.3 }}>
                    {loc(c.title, lang)}
                  </Typography>
                </Box>
                <Avatar sx={{ background: 'linear-gradient(135deg, #14B8A6, #4F46E5)' }}>
                  <WorkspacePremiumRoundedIcon />
                </Avatar>
              </Stack>
              <Stack direction="row" spacing={3} sx={{ mt: 3 }}>
                <Box>
                  <Typography variant="caption" sx={{ opacity: 0.6 }}>
                    {t('issued_at')}
                  </Typography>
                  <Typography sx={{ fontWeight: 700 }}>{c.issuedAt}</Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ opacity: 0.6 }}>
                    {t('score')}
                  </Typography>
                  <Typography sx={{ fontWeight: 700 }}>{c.score}/100</Typography>
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ opacity: 0.6 }}>
                    №
                  </Typography>
                  <Typography sx={{ fontWeight: 700, fontFamily: 'monospace' }}>{c.number}</Typography>
                </Box>
              </Stack>
            </Box>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ p: 2 }}>
              <Avatar
                sx={{ background: user?.avatarColor, width: 32, height: 32, fontSize: 13 }}
              >
                {user?.initials}
              </Avatar>
              <Box sx={{ flexGrow: 1 }}>
                <Typography sx={{ fontWeight: 700, fontSize: 14 }}>
                  {user ? loc(user.fullName, lang) : ''}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {user ? loc(user.department, lang) : ''}
                </Typography>
              </Box>
              <Chip label={t('passed')} color="success" size="small" />
              <Button size="small" startIcon={<DownloadRoundedIcon />}>
                PDF
              </Button>
            </Stack>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
