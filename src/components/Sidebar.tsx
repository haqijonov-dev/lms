import { Drawer, Box, Typography, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Stack, Divider } from '@mui/material';
import { NavLink } from 'react-router-dom';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import GroupRoundedIcon from '@mui/icons-material/GroupRounded';
import AssessmentRoundedIcon from '@mui/icons-material/AssessmentRounded';
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import LibraryBooksRoundedIcon from '@mui/icons-material/LibraryBooksRounded';
import QuizRoundedIcon from '@mui/icons-material/QuizRounded';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../context/LangContext';
import type { Role } from '../types';
import type { DictKey } from '../i18n/locales';

export const SIDEBAR_WIDTH = 252;

interface NavItem {
  to: string;
  icon: React.ElementType;
  labelKey: DictKey;
  end?: boolean;
}

interface NavSection {
  titleKey: DictKey;
  items: NavItem[];
}

const navs: Record<Role, NavSection[]> = {
  employee: [
    {
      titleKey: 'section_main',
      items: [
        { to: '/employee/my-courses', icon: HomeRoundedIcon, labelKey: 'nav_my_courses', end: true },
        { to: '/employee/catalog', icon: LibraryBooksRoundedIcon, labelKey: 'nav_catalog' },
        { to: '/employee/certificates', icon: WorkspacePremiumRoundedIcon, labelKey: 'nav_certificates' },
      ],
    },
  ],
  manager: [
    {
      titleKey: 'section_main',
      items: [
        { to: '/manager/dashboard', icon: DashboardRoundedIcon, labelKey: 'nav_dashboard' },
        { to: '/manager/employees', icon: GroupRoundedIcon, labelKey: 'nav_employees' },
        { to: '/manager/courses', icon: SchoolRoundedIcon, labelKey: 'nav_courses' },
        { to: '/manager/reports', icon: AssessmentRoundedIcon, labelKey: 'nav_reports' },
      ],
    },
  ],
  admin: [
    {
      titleKey: 'section_content',
      items: [
        { to: '/admin/import', icon: CloudUploadRoundedIcon, labelKey: 'nav_ai_import' },
        { to: '/admin/courses', icon: LibraryBooksRoundedIcon, labelKey: 'nav_courses' },
        { to: '/admin/methodologies', icon: AutoAwesomeRoundedIcon, labelKey: 'nav_methodologies' },
        { to: '/admin/questions', icon: QuizRoundedIcon, labelKey: 'nav_question_bank' },
      ],
    },
    {
      titleKey: 'section_management',
      items: [
        { to: '/admin/employees', icon: GroupRoundedIcon, labelKey: 'nav_employees' },
        { to: '/admin/org', icon: AccountTreeRoundedIcon, labelKey: 'nav_org_structure' },
      ],
    },
  ],
};

export function Sidebar() {
  const { role } = useAuth();
  const { t } = useLang();
  const sections = navs[role];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: SIDEBAR_WIDTH,
          boxSizing: 'border-box',
          background: '#fff',
        },
      }}
    >
      <Stack sx={{ p: 2.5, gap: 0.25 }}>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 1.5,
              background: 'linear-gradient(135deg, #0F766E 0%, #4F46E5 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 800,
              fontSize: 13,
              letterSpacing: '0.04em',
            }}
          >
            LMS
          </Box>
          <Stack>
            <Typography sx={{ fontWeight: 800, fontSize: 15, lineHeight: 1.1 }}>{t('brand')}</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {t('brandSubtitle')}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
      <Divider />
      <Box sx={{ p: 1.5, flexGrow: 1, overflowY: 'auto' }}>
        {sections.map((section) => (
          <Box key={section.titleKey} sx={{ mb: 2 }}>
            <Typography
              variant="caption"
              sx={{
                color: 'text.secondary',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontWeight: 700,
                px: 1.5,
                fontSize: 11,
              }}
            >
              {t(section.titleKey)}
            </Typography>
            <List dense sx={{ mt: 0.5 }}>
              {section.items.map((item) => (
                <ListItem key={item.to} disablePadding sx={{ mb: 0.5 }}>
                  <ListItemButton
                    component={NavLink}
                    to={item.to}
                    end={item.end}
                    sx={{
                      borderRadius: 2,
                      px: 1.5,
                      py: 1,
                      color: 'text.primary',
                      '& .MuiListItemIcon-root': { color: 'text.secondary', minWidth: 36 },
                      '&.active': {
                        background: (theme) => theme.palette.primary.main,
                        color: '#fff',
                        '& .MuiListItemIcon-root': { color: '#fff' },
                        '& .MuiListItemText-primary': { fontWeight: 700 },
                      },
                      '&:hover:not(.active)': {
                        background: '#F1F5F9',
                      },
                    }}
                  >
                    <ListItemIcon>
                      <item.icon />
                    </ListItemIcon>
                    <ListItemText primaryTypographyProps={{ fontSize: 14, fontWeight: 600 }}>
                      {t(item.labelKey)}
                    </ListItemText>
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        ))}
      </Box>
      <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
        <Stack
          direction="row"
          spacing={1.25}
          alignItems="center"
          sx={{
            p: 1.25,
            borderRadius: 2,
            background: 'linear-gradient(135deg, rgba(15,118,110,0.08), rgba(79,70,229,0.08))',
          }}
        >
          <AutoAwesomeRoundedIcon sx={{ color: 'primary.main', fontSize: 22 }} />
          <Box>
            <Typography sx={{ fontSize: 12, fontWeight: 700 }}>AI Course Generation</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {t('sidebar_ai_widget')}
            </Typography>
          </Box>
        </Stack>
      </Box>
    </Drawer>
  );
}
