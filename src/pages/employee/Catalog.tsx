import { Box, TextField, Stack, Chip, InputAdornment } from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import { useMemo, useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { CourseCard } from '../../components/CourseCard';
import { courses } from '../../mocks/courses';
import { useLang } from '../../context/LangContext';
import { loc } from '../../types';

export default function Catalog() {
  const { t, lang } = useLang();
  const [q, setQ] = useState('');
  const [tag, setTag] = useState<string | null>(null);

  const tags = useMemo(() => {
    const set = new Set<string>();
    courses.forEach((c) => c.tags[lang].forEach((tg) => set.add(tg)));
    return Array.from(set);
  }, [lang]);

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const title = loc(c.title, lang).toLowerCase();
      const matchQ = !q || title.includes(q.toLowerCase());
      const matchT = !tag || c.tags[lang].includes(tag);
      return matchQ && matchT;
    });
  }, [q, tag, lang]);

  return (
    <Box>
      <PageHeader title={t('catalog_title')} subtitle={t('catalog_subtitle')} />

      <Stack spacing={2} sx={{ mb: 3 }}>
        <TextField
          placeholder={t('search_courses')}
          size="medium"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          sx={{ maxWidth: 480 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon />
              </InputAdornment>
            ),
          }}
        />
        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ rowGap: 1 }}>
          <Chip
            label={t('all')}
            onClick={() => setTag(null)}
            color={tag === null ? 'primary' : 'default'}
            variant={tag === null ? 'filled' : 'outlined'}
          />
          {tags.map((tg) => (
            <Chip
              key={tg}
              label={tg}
              onClick={() => setTag(tg)}
              color={tag === tg ? 'primary' : 'default'}
              variant={tag === tg ? 'filled' : 'outlined'}
            />
          ))}
        </Stack>
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(3, 1fr)',
            xl: 'repeat(4, 1fr)',
          },
        }}
      >
        {filtered.map((c) => (
          <CourseCard key={c.id} course={c} to={`/employee/courses/${c.id}`} />
        ))}
      </Box>
    </Box>
  );
}
