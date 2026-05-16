import {
  Box,
  Card,
  Stack,
  Typography,
  Chip,
  TextField,
  Select,
  MenuItem,
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from '@mui/material';
import { useMemo, useState } from 'react';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import { PageHeader } from '../../components/PageHeader';
import { sampleQuiz } from '../../mocks/questions';
import { useLang } from '../../context/LangContext';
import { loc } from '../../types';
import type { QuestionType } from '../../types';

const typeLabel: Record<QuestionType, string> = {
  multiple_choice: 'Multiple Choice',
  multiple_answer: 'Multiple Answer',
  fill_blank: 'Fill in the Blank',
  linear_scale: 'Linear Scale',
  free_form: 'Free Form Response',
  upload_file: 'Upload File',
};

const difficultyColor = {
  easy: 'success',
  medium: 'warning',
  hard: 'error',
} as const;

export default function AdminQuestionBank() {
  const { t, lang } = useLang();
  const [type, setType] = useState<'all' | QuestionType>('all');
  const [q, setQ] = useState('');

  const filtered = useMemo(
    () =>
      sampleQuiz.filter(
        (it) =>
          (type === 'all' || it.type === type) &&
          (!q || loc(it.title, lang).toLowerCase().includes(q.toLowerCase())),
      ),
    [type, q, lang],
  );

  return (
    <Box>
      <PageHeader
        title={t('nav_question_bank')}
        subtitle={t('question_bank_subtitle')}
        actions={
          <>
            <Button variant="outlined" startIcon={<AutoAwesomeRoundedIcon />}>
              {t('ai_generation')}
            </Button>
            <Button variant="contained" startIcon={<AddRoundedIcon />}>
              {t('new_question')}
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
          />
          <Select
            value={type}
            onChange={(e) => setType(e.target.value as 'all' | QuestionType)}
            sx={{ minWidth: 220 }}
          >
            <MenuItem value="all">{t('all_types')}</MenuItem>
            {Object.entries(typeLabel).map(([k, v]) => (
              <MenuItem key={k} value={k}>
                {v}
              </MenuItem>
            ))}
          </Select>
        </Stack>
      </Card>

      <Card sx={{ p: 0 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>{t('question_label')}</TableCell>
              <TableCell>{t('type')}</TableCell>
              <TableCell>{t('difficulty')}</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.map((qq) => (
              <TableRow key={qq.id} hover>
                <TableCell>
                  <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
                    {loc(qq.title, lang)}
                  </Typography>
                  {qq.options && (
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {qq.options[lang].length} {t('options_count_label')}
                    </Typography>
                  )}
                </TableCell>
                <TableCell>
                  <Chip label={typeLabel[qq.type]} size="small" variant="outlined" />
                </TableCell>
                <TableCell>
                  <Chip
                    label={qq.difficulty}
                    color={difficultyColor[qq.difficulty]}
                    size="small"
                    sx={{ textTransform: 'capitalize', fontWeight: 700 }}
                  />
                </TableCell>
                <TableCell align="right">
                  <IconButton size="small">
                    <EditRoundedIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small" color="error">
                    <DeleteOutlineRoundedIcon fontSize="small" />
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
