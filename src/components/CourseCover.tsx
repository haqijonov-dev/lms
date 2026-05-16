import { Box } from '@mui/material';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded';
import InventoryRoundedIcon from '@mui/icons-material/InventoryRounded';
import HealthAndSafetyRoundedIcon from '@mui/icons-material/HealthAndSafetyRounded';
import LayersRoundedIcon from '@mui/icons-material/LayersRounded';

const gradients: Record<string, string> = {
  'gradient-1': 'linear-gradient(135deg, #0F766E 0%, #4F46E5 100%)',
  'gradient-2': 'linear-gradient(135deg, #DC2626 0%, #F59E0B 100%)',
  'gradient-3': 'linear-gradient(135deg, #4F46E5 0%, #9333EA 100%)',
  'gradient-4': 'linear-gradient(135deg, #16A34A 0%, #0F766E 100%)',
  'gradient-5': 'linear-gradient(135deg, #F59E0B 0%, #DC2626 100%)',
  'gradient-6': 'linear-gradient(135deg, #0284C7 0%, #4F46E5 100%)',
};

const iconMap: Record<string, React.ElementType> = {
  ERP: BoltRoundedIcon,
  Безопасность: HealthAndSafetyRoundedIcon,
  Грамотность: SchoolRoundedIcon,
  Офис: LayersRoundedIcon,
  Логистика: InventoryRoundedIcon,
  '1С': InventoryRoundedIcon,
  AI: ScienceRoundedIcon,
};

interface Props {
  cover: string;
  category: string;
  size?: 'sm' | 'md' | 'lg';
}

export function CourseCover({ cover, category, size = 'md' }: Props) {
  const Icon = iconMap[category] ?? SchoolRoundedIcon;
  const dims = size === 'sm' ? 64 : size === 'lg' ? 180 : 110;
  return (
    <Box
      sx={{
        width: '100%',
        height: dims,
        borderRadius: 2,
        background: gradients[cover] ?? gradients['gradient-1'],
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 20% 10%, rgba(255,255,255,0.25), transparent 50%), radial-gradient(circle at 80% 90%, rgba(0,0,0,0.2), transparent 60%)',
        }}
      />
      <Icon sx={{ fontSize: size === 'lg' ? 64 : 40, opacity: 0.92, zIndex: 1 }} />
    </Box>
  );
}
