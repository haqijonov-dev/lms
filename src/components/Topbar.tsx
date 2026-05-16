import {
  AppBar,
  Toolbar,
  Box,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  ListItemIcon,
  Divider,
  Typography,
  Tooltip,
  InputBase,
  alpha,
  Badge,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import HelpOutlineRoundedIcon from '@mui/icons-material/HelpOutlineRounded';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import type { Role, Lang } from '../types';
import { loc } from '../types';
import { SIDEBAR_WIDTH } from './Sidebar';

export function Topbar() {
  const { user, role, setRole, logout } = useAuth();
  const { lang, setLang, t } = useLang();
  const navigate = useNavigate();
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);

  const onRoleChange = (_: unknown, val: Role | null) => {
    if (!val) return;
    setRole(val);
    if (val === 'employee') navigate('/employee/my-courses');
    if (val === 'manager') navigate('/manager/dashboard');
    if (val === 'admin') navigate('/admin/import');
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        ml: `${SIDEBAR_WIDTH}px`,
        width: `calc(100% - ${SIDEBAR_WIDTH}px)`,
      }}
    >
      <Toolbar sx={{ gap: 2, px: { xs: 2, md: 3 } }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            px: 1.5,
            py: 0.5,
            borderRadius: 2,
            background: '#F1F5F9',
            flexGrow: 1,
            maxWidth: 460,
          }}
        >
          <SearchRoundedIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
          <InputBase placeholder={t('search')} sx={{ fontSize: 14, flexGrow: 1 }} />
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {/* Dev role switcher. TODO[backend]: убрать после подключения авторизации. */}
        <Tooltip title={t('dev_role_switch')}>
          <ToggleButtonGroup
            value={role}
            exclusive
            onChange={onRoleChange}
            size="small"
            sx={{
              background: alpha('#0F766E', 0.06),
              borderRadius: 2,
              '& .MuiToggleButton-root': {
                border: 0,
                px: 1.5,
                fontSize: 12,
                fontWeight: 700,
                textTransform: 'none',
                color: 'text.secondary',
                '&.Mui-selected': {
                  background: '#fff',
                  color: 'primary.main',
                  boxShadow: '0 1px 3px rgba(15,23,42,0.1)',
                },
                '&.Mui-selected:hover': { background: '#fff' },
              },
            }}
          >
            <ToggleButton value="employee">{t('role_employee')}</ToggleButton>
            <ToggleButton value="manager">{t('role_manager')}</ToggleButton>
            <ToggleButton value="admin">{t('role_admin_short')}</ToggleButton>
          </ToggleButtonGroup>
        </Tooltip>

        <ToggleButtonGroup
          exclusive
          value={lang}
          onChange={(_, v: Lang | null) => v && setLang(v)}
          size="small"
          sx={{
            '& .MuiToggleButton-root': {
              px: 1.2,
              py: 0.6,
              fontSize: 12,
              fontWeight: 700,
              border: '1px solid',
              borderColor: 'divider',
              color: 'text.secondary',
              '&.Mui-selected': {
                color: 'primary.main',
                borderColor: 'primary.main',
                background: (theme) => alpha(theme.palette.primary.main, 0.08),
              },
            },
          }}
        >
          <ToggleButton value="ru">
            <LanguageRoundedIcon sx={{ fontSize: 14, mr: 0.5 }} />
            RU
          </ToggleButton>
          <ToggleButton value="uz">UZ</ToggleButton>
        </ToggleButtonGroup>

        <Tooltip title={t('notifications')}>
          <IconButton>
            <Badge color="error" badgeContent={3}>
              <NotificationsNoneRoundedIcon />
            </Badge>
          </IconButton>
        </Tooltip>

        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{
            cursor: 'pointer',
            p: 0.5,
            pr: 1.5,
            borderRadius: 2,
            '&:hover': { background: '#F1F5F9' },
          }}
          onClick={(e) => setAnchor(e.currentTarget)}
        >
          <Avatar sx={{ width: 32, height: 32, background: user?.avatarColor, fontSize: 13, fontWeight: 700 }}>
            {user?.initials}
          </Avatar>
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <Typography sx={{ fontSize: 13, fontWeight: 700, lineHeight: 1.1 }}>
              {user ? loc(user.fullName, lang) : ''}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {user ? loc(user.position, lang) : ''}
            </Typography>
          </Box>
        </Stack>

        <Menu
          anchorEl={anchor}
          open={Boolean(anchor)}
          onClose={() => setAnchor(null)}
          slotProps={{ paper: { sx: { minWidth: 220, mt: 0.5 } } }}
        >
          <Box sx={{ px: 2, py: 1 }}>
            <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
              {user ? loc(user.fullName, lang) : ''}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {user?.email}
            </Typography>
          </Box>
          <Divider />
          <MenuItem onClick={() => setAnchor(null)}>
            <ListItemIcon>
              <PersonRoundedIcon fontSize="small" />
            </ListItemIcon>
            {t('profile')}
          </MenuItem>
          <MenuItem onClick={() => setAnchor(null)}>
            <ListItemIcon>
              <HelpOutlineRoundedIcon fontSize="small" />
            </ListItemIcon>
            {t('help')}
          </MenuItem>
          <Divider />
          <MenuItem
            onClick={() => {
              setAnchor(null);
              logout();
              navigate('/login');
            }}
          >
            <ListItemIcon>
              <LogoutRoundedIcon fontSize="small" />
            </ListItemIcon>
            {t('logout')}
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
