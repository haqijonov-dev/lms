import {
  Box,
  Stack,
  Typography,
  TextField,
  Button,
  Divider,
  Card,
  IconButton,
  InputAdornment,
  Tooltip,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import VpnKeyRoundedIcon from '@mui/icons-material/VpnKeyRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import type { Role, Lang } from '../types';
import type { DictKey } from '../i18n/locales';

export default function Login() {
  const { loginAs } = useAuth();
  const { t, lang, setLang } = useLang();
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [role, setRole] = useState<Role>('employee');
  const [email, setEmail] = useState('hakijanov.m@company.uz');
  const [password, setPassword] = useState('demo12345');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO[backend]: POST /api/auth/login { email, password }
    loginAs(role);
    redirectByRole(role);
  };

  const demo = () => {
    loginAs(role);
    redirectByRole(role);
  };

  const redirectByRole = (r: Role) => {
    if (r === 'employee') navigate('/employee/my-courses');
    else if (r === 'manager') navigate('/manager/dashboard');
    else navigate('/admin/import');
  };

  const features: { icon: React.ElementType; key: DictKey }[] = [
    { icon: AutoAwesomeRoundedIcon, key: 'login_feat_a' },
    { icon: BoltRoundedIcon, key: 'login_feat_b' },
    { icon: ShieldRoundedIcon, key: 'login_feat_c' },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          background:
            'radial-gradient(circle at 15% 15%, #14B8A6 0%, transparent 50%), radial-gradient(circle at 90% 80%, #4F46E5 0%, transparent 55%), linear-gradient(135deg, #0F766E 0%, #1E1B4B 100%)',
          color: '#fff',
          p: { xs: 4, md: 8 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflow: 'hidden',
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 1.5,
              background: 'rgba(255,255,255,0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 16,
              letterSpacing: '0.04em',
            }}
          >
            LMS
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: 18 }}>{t('brand')}</Typography>
            <Typography sx={{ opacity: 0.7, fontSize: 13 }}>{t('brandSubtitle')}</Typography>
          </Box>
        </Stack>

        <Stack spacing={3} sx={{ maxWidth: 480, zIndex: 1 }}>
          <Typography
            sx={{
              fontSize: { xs: 32, md: 44 },
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
            }}
          >
            {t('login_hero_title_a')}{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(90deg, #14B8A6, #818CF8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {t('login_hero_title_b')}
            </Box>
          </Typography>
          <Typography sx={{ opacity: 0.8, fontSize: 16, lineHeight: 1.6 }}>
            {t('login_hero_body')}
          </Typography>

          <Stack spacing={1.5} sx={{ pt: 2 }}>
            {features.map((f) => (
              <Stack key={f.key} direction="row" spacing={1.5} alignItems="center">
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 1.5,
                    background: 'rgba(255,255,255,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <f.icon sx={{ fontSize: 18 }} />
                </Box>
                <Typography sx={{ opacity: 0.9, fontSize: 14 }}>{t(f.key)}</Typography>
              </Stack>
            ))}
          </Stack>
        </Stack>

        <Typography sx={{ opacity: 0.5, fontSize: 12 }}>{t('brand_footer')}</Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 3, md: 6 },
        }}
      >
        <Card sx={{ width: '100%', maxWidth: 440, p: { xs: 3, md: 4 } }}>
          <Stack direction="row" justifyContent="flex-end" sx={{ mb: 2 }}>
            <ToggleButtonGroup
              size="small"
              exclusive
              value={lang}
              onChange={(_, v: Lang | null) => v && setLang(v)}
            >
              <ToggleButton value="ru" sx={{ px: 1.2, fontSize: 12, fontWeight: 700 }}>
                RU
              </ToggleButton>
              <ToggleButton value="uz" sx={{ px: 1.2, fontSize: 12, fontWeight: 700 }}>
                UZ
              </ToggleButton>
            </ToggleButtonGroup>
          </Stack>

          <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5 }}>
            {t('login_title')}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
            {t('login_subtitle')}
          </Typography>

          <Stack component="form" onSubmit={submit} spacing={2}>
            <ToggleButtonGroup
              fullWidth
              exclusive
              value={role}
              onChange={(_, v: Role | null) => v && setRole(v)}
              sx={{
                '& .MuiToggleButton-root': {
                  fontWeight: 700,
                  fontSize: 13,
                  textTransform: 'none',
                  color: 'text.secondary',
                  '&.Mui-selected': {
                    color: 'primary.main',
                    borderColor: 'primary.main',
                    bgcolor: 'rgba(15,118,110,0.08)',
                  },
                },
              }}
            >
              <ToggleButton value="employee">{t('role_employee')}</ToggleButton>
              <ToggleButton value="manager">{t('role_manager')}</ToggleButton>
              <ToggleButton value="admin">{t('role_admin_short')}</ToggleButton>
            </ToggleButtonGroup>

            <TextField
              label={t('email')}
              type="email"
              fullWidth
              size="medium"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              label={t('password')}
              type={show ? 'text' : 'password'}
              fullWidth
              size="medium"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShow((s) => !s)} edge="end" size="small">
                      {show ? <VisibilityOffRoundedIcon /> : <VisibilityRoundedIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              startIcon={<LoginRoundedIcon />}
              sx={{ py: 1.3 }}
            >
              {t('sign_in')}
            </Button>

            <Stack direction="row" alignItems="center" spacing={1}>
              <Divider sx={{ flexGrow: 1 }} />
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {t('or')}
              </Typography>
              <Divider sx={{ flexGrow: 1 }} />
            </Stack>

            <Stack direction="row" spacing={1.5}>
              <Tooltip title="SSO · TODO[backend]">
                <Button variant="outlined" startIcon={<VpnKeyRoundedIcon />} fullWidth>
                  Active Directory
                </Button>
              </Tooltip>
              <Tooltip title="SSO · TODO[backend]">
                <Button variant="outlined" fullWidth>
                  OAuth / OIDC
                </Button>
              </Tooltip>
            </Stack>

            <Button onClick={demo} fullWidth size="small" sx={{ mt: 1 }}>
              {t('continue_as_demo')} →
            </Button>
          </Stack>
        </Card>
      </Box>
    </Box>
  );
}
