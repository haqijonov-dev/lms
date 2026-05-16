import { Box, Card, Stack, Typography, IconButton, Collapse, Button, Chip } from '@mui/material';
import { useState } from 'react';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import GroupRoundedIcon from '@mui/icons-material/GroupRounded';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import SyncRoundedIcon from '@mui/icons-material/SyncRounded';
import { PageHeader } from '../../components/PageHeader';
import { departments } from '../../mocks/departments';
import { useLang } from '../../context/LangContext';
import { loc } from '../../types';
import type { Department, Lang } from '../../types';

interface TreeNode extends Department {
  children: TreeNode[];
}

function buildTree(): TreeNode[] {
  const map = new Map<string, TreeNode>();
  departments.forEach((d) => map.set(d.id, { ...d, children: [] }));
  const roots: TreeNode[] = [];
  map.forEach((node) => {
    if (node.parentId && map.has(node.parentId)) {
      map.get(node.parentId)!.children.push(node);
    } else {
      roots.push(node);
    }
  });
  return roots;
}

function DeptNode({ node, level = 0, lang, peopleShort }: { node: TreeNode; level?: number; lang: Lang; peopleShort: string }) {
  const [open, setOpen] = useState(level < 2);
  return (
    <Box>
      <Stack
        direction="row"
        alignItems="center"
        spacing={1}
        sx={{
          p: 1.25,
          borderRadius: 1.5,
          pl: level * 3 + 1.25,
          '&:hover': { background: '#F1F5F9' },
          cursor: node.children.length > 0 ? 'pointer' : 'default',
        }}
        onClick={() => node.children.length && setOpen((o) => !o)}
      >
        {node.children.length > 0 ? (
          open ? (
            <ExpandMoreRoundedIcon sx={{ color: 'text.secondary' }} />
          ) : (
            <ChevronRightRoundedIcon sx={{ color: 'text.secondary' }} />
          )
        ) : (
          <Box sx={{ width: 24 }} />
        )}
        <GroupRoundedIcon sx={{ color: 'primary.main', fontSize: 20 }} />
        <Typography sx={{ fontWeight: level === 0 ? 800 : 600, flexGrow: 1 }}>
          {loc(node.name, lang)}
        </Typography>
        <Chip label={`${node.headcount} ${peopleShort}`} size="small" />
        <Chip
          label={`${node.completionPct}%`}
          size="small"
          color={
            node.completionPct >= 70 ? 'success' : node.completionPct >= 50 ? 'warning' : 'error'
          }
        />
        <IconButton size="small" onClick={(e) => e.stopPropagation()}>
          <EditRoundedIcon fontSize="small" />
        </IconButton>
      </Stack>
      <Collapse in={open}>
        {node.children.map((c) => (
          <DeptNode key={c.id} node={c} level={level + 1} lang={lang} peopleShort={peopleShort} />
        ))}
      </Collapse>
    </Box>
  );
}

export default function AdminOrgStructure() {
  const { t, lang } = useLang();
  const tree = buildTree();
  return (
    <Box>
      <PageHeader
        title={t('nav_org_structure')}
        subtitle={t('org_subtitle')}
        actions={
          <>
            <Button variant="outlined" startIcon={<SyncRoundedIcon />}>
              {t('sync_1c')}
            </Button>
            <Button variant="contained" startIcon={<AddRoundedIcon />}>
              {t('add_department')}
            </Button>
          </>
        }
      />
      <Card sx={{ p: 1.5 }}>
        {tree.map((node) => (
          <DeptNode key={node.id} node={node} lang={lang} peopleShort={t('people_short')} />
        ))}
      </Card>
    </Box>
  );
}
