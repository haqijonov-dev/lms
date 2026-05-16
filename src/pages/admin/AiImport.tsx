import {
  Box,
  Card,
  Stack,
  Typography,
  Button,
  LinearProgress,
  TextField,
  Chip,
  IconButton,
  Stepper,
  Step,
  StepLabel,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  Tooltip,
} from '@mui/material';
import { useRef, useState } from 'react';
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded';
import PictureAsPdfRoundedIcon from '@mui/icons-material/PictureAsPdfRounded';
import SlideshowRoundedIcon from '@mui/icons-material/SlideshowRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import { PageHeader } from '../../components/PageHeader';
import { useLang } from '../../context/LangContext';
import { brandColors } from '../../theme';
import { loc } from '../../types';
import type { ImportedFile, L } from '../../types';

interface DraftModule {
  id: string;
  title: L;
  status: 'draft' | 'processing' | 'published';
  lessons: number;
}

const initialFiles: ImportedFile[] = [
  { id: 'f1', name: 'ERP-warehouse.pdf', sizeKB: 4200, status: 'parsed' },
  { id: 'f2', name: 'Reglament-priyomki.docx', sizeKB: 182, status: 'parsed' },
  { id: 'f3', name: 'Prezentatsiya-sklad.pptx', sizeKB: 8700, status: 'parsed' },
];

const initialModules: DraftModule[] = [
  { id: 'm1', title: { ru: 'Введение в систему', uz: 'Tizimga kirish' }, status: 'draft', lessons: 3 },
  {
    id: 'm2',
    title: { ru: 'Создание заявок на приём', uz: 'Qabul qilish uchun arizalar yaratish' },
    status: 'draft',
    lessons: 4,
  },
  {
    id: 'm3',
    title: { ru: 'Оформление документов', uz: 'Hujjatlarni rasmiylashtirish' },
    status: 'draft',
    lessons: 3,
  },
  { id: 'm4', title: { ru: 'Инвентаризация', uz: 'Inventarizatsiya' }, status: 'processing', lessons: 5 },
  {
    id: 'm5',
    title: { ru: '12 проверочных вопросов', uz: '12 ta tekshiruv savoli' },
    status: 'draft',
    lessons: 1,
  },
];

function fileIcon(name: string) {
  const ext = name.split('.').pop()?.toLowerCase();
  if (ext === 'pdf') return PictureAsPdfRoundedIcon;
  if (ext === 'pptx' || ext === 'ppt') return SlideshowRoundedIcon;
  return DescriptionRoundedIcon;
}

function formatSize(kb: number) {
  return kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
}

export default function AdminAiImport() {
  const { t, lang } = useLang();
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<ImportedFile[]>(initialFiles);
  const [modules, setModules] = useState<DraftModule[]>(initialModules);
  const [dragOver, setDragOver] = useState(false);
  const [title, setTitle] = useState(
    lang === 'ru' ? 'ERP — модуль склада' : 'ERP — ombor moduli',
  );
  const [processing, setProcessing] = useState(false);

  const onFilesAdded = (newFiles: FileList | File[]) => {
    const added: ImportedFile[] = Array.from(newFiles).map((f, i) => ({
      id: `up-${Date.now()}-${i}`,
      name: f.name,
      sizeKB: Math.round(f.size / 1024),
      status: 'uploading',
    }));
    setFiles((prev) => [...prev, ...added]);
    // TODO[backend]: POST /api/admin/uploads (multipart) → file id + parse status
    added.forEach((af) => {
      setTimeout(() => {
        setFiles((prev) => prev.map((f) => (f.id === af.id ? { ...f, status: 'parsed' } : f)));
      }, 1200);
    });
  };

  const regenerate = () => {
    setProcessing(true);
    // TODO[backend]: POST /api/admin/ai/course-generate { fileIds, title, lang }
    setTimeout(() => {
      setModules((prev) => prev.map((m) => ({ ...m, status: 'draft' })));
      setProcessing(false);
    }, 1500);
  };

  const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id));
  const removeModule = (id: string) => setModules((prev) => prev.filter((m) => m.id !== id));

  return (
    <Box>
      <PageHeader
        title={t('import_doc_title')}
        subtitle={t('import_doc_subtitle')}
        actions={
          <>
            <Button
              variant="outlined"
              startIcon={<RefreshRoundedIcon />}
              onClick={regenerate}
              disabled={processing}
            >
              {t('regenerate')}
            </Button>
            <Button variant="contained" startIcon={<RocketLaunchRoundedIcon />}>
              {t('publish')}
            </Button>
          </>
        }
      />

      <Card sx={{ p: 3, mb: 3 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} alignItems="center" spacing={3}>
          <Stepper activeStep={2} alternativeLabel sx={{ flexGrow: 1, width: '100%' }}>
            <Step><StepLabel>{t('step_upload')}</StepLabel></Step>
            <Step><StepLabel>{t('step_ai_parse')}</StepLabel></Step>
            <Step><StepLabel>{t('step_edit')}</StepLabel></Step>
            <Step><StepLabel>{t('step_assign')}</StepLabel></Step>
            <Step><StepLabel>{t('step_publish')}</StepLabel></Step>
          </Stepper>
        </Stack>
      </Card>

      <Card sx={{ p: 3, mb: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 1.5,
              background: 'linear-gradient(135deg, #0F766E, #4F46E5)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AutoAwesomeRoundedIcon />
          </Box>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {t('new_course')}
            </Typography>
            <TextField
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              size="small"
              fullWidth
              sx={{ mt: 0.5 }}
              InputProps={{ sx: { fontSize: 18, fontWeight: 700 } }}
            />
          </Box>
          <Chip label="α AI Course Generation" color="primary" sx={{ fontWeight: 700 }} />
        </Stack>
      </Card>

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
        }}
      >
        <Card sx={{ p: 3 }}>
          <Box
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              onFilesAdded(e.dataTransfer.files);
            }}
            onClick={() => inputRef.current?.click()}
            sx={{
              border: '2px dashed',
              borderColor: dragOver ? 'primary.main' : 'divider',
              borderRadius: 3,
              p: 4,
              textAlign: 'center',
              cursor: 'pointer',
              background: dragOver ? 'rgba(15,118,110,0.05)' : '#FAFAFA',
              transition: 'all 0.2s',
              '&:hover': { background: 'rgba(15,118,110,0.04)', borderColor: 'primary.main' },
            }}
          >
            <input
              ref={inputRef}
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.ppt,.pptx,.html"
              hidden
              onChange={(e) => e.target.files && onFilesAdded(e.target.files)}
            />
            <CloudUploadRoundedIcon sx={{ fontSize: 56, color: 'primary.main', mb: 1 }} />
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {t('drop_documents')}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {t('supported_formats')}
            </Typography>
            <Button sx={{ mt: 2 }} variant="outlined" startIcon={<AddRoundedIcon />}>
              {t('upload_more')}
            </Button>
          </Box>

          <Stack spacing={1.5} sx={{ mt: 3 }}>
            {files.map((f) => {
              const Icon = fileIcon(f.name);
              return (
                <Stack
                  key={f.id}
                  direction="row"
                  spacing={1.5}
                  alignItems="center"
                  sx={{ p: 1.25, border: 1, borderColor: 'divider', borderRadius: 1.5 }}
                >
                  <Icon sx={{ color: 'primary.main' }} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography sx={{ fontSize: 14, fontWeight: 600 }}>{f.name}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {formatSize(f.sizeKB)}
                    </Typography>
                    {f.status === 'uploading' && <LinearProgress sx={{ mt: 0.5 }} />}
                  </Box>
                  {f.status === 'parsed' && (
                    <CheckCircleRoundedIcon sx={{ color: 'success.main' }} />
                  )}
                  <IconButton size="small" onClick={() => removeFile(f.id)}>
                    <DeleteOutlineRoundedIcon fontSize="small" />
                  </IconButton>
                </Stack>
              );
            })}
          </Stack>
        </Card>

        <Card sx={{ p: 3 }}>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
            <AutoAwesomeRoundedIcon sx={{ color: 'primary.main' }} />
            <Typography variant="h6" sx={{ fontWeight: 700, flexGrow: 1 }}>
              {t('ai_extracted_structure')}
            </Typography>
            {processing && <Chip label={t('processing')} color="warning" size="small" />}
          </Stack>
          <Stack spacing={1}>
            {modules.map((m, i) => (
              <Card key={m.id} sx={{ p: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: 1,
                    background: brandColors.primary,
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                  }}
                >
                  {i + 1}
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: 14 }}>
                    {loc(m.title, lang)}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {m.lessons} {t('lessons')}
                  </Typography>
                </Box>
                {m.status === 'draft' && (
                  <Chip
                    label={t('draft')}
                    color="success"
                    size="small"
                    sx={{ textTransform: 'uppercase', fontWeight: 700 }}
                  />
                )}
                {m.status === 'processing' && (
                  <Chip
                    label={t('processing')}
                    color="warning"
                    size="small"
                    sx={{ textTransform: 'uppercase', fontWeight: 700 }}
                  />
                )}
                <Tooltip title={t('delete')}>
                  <IconButton size="small" onClick={() => removeModule(m.id)}>
                    <DeleteOutlineRoundedIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Card>
            ))}
          </Stack>
          <Button startIcon={<AddRoundedIcon />} sx={{ mt: 2 }}>
            {t('add_module')}
          </Button>

          <Alert
            severity="info"
            icon={<AutoAwesomeRoundedIcon />}
            sx={{
              mt: 3,
              background: 'rgba(15,118,110,0.06)',
              border: 1,
              borderColor: 'primary.main',
              color: 'text.primary',
            }}
          >
            <Typography sx={{ fontWeight: 700, mb: 0.5 }}>
              {t('publish_one_click_title')}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {t('publish_one_click_body')}
            </Typography>
          </Alert>

          <Card sx={{ p: 2, mt: 2, background: '#F8FAFC' }}>
            <Typography
              variant="caption"
              sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}
            >
              AI Features
            </Typography>
            <List dense disablePadding sx={{ mt: 0.5 }}>
              {[
                'α AI Course Generation',
                'β AI Knowledge Checks · 6',
                'γ AI Tutor',
                'δ AI Translation & Voiceover · UZ/RU/EN',
              ].map((label) => (
                <ListItem key={label} sx={{ py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 28 }}>
                    <CheckCircleRoundedIcon sx={{ fontSize: 16, color: 'success.main' }} />
                  </ListItemIcon>
                  <Typography variant="caption">{label}</Typography>
                </ListItem>
              ))}
            </List>
          </Card>
        </Card>
      </Box>
    </Box>
  );
}
