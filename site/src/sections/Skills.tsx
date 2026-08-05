import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Collapse from '@mui/material/Collapse';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Section } from '../components/Section';
import { skillGroups } from '../content';

function SkillCard({ group }: { group: (typeof skillGroups)[number] }) {
  const [expanded, setExpanded] = useState(false);
  const hasSupporting = Boolean(group.supporting?.length);

  return (
    <Paper variant="outlined" sx={{ p: 3, height: '100%' }}>
      <Stack spacing={2}>
        <Typography variant="h4" component="h3">
          {group.name}
        </Typography>

        <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', gap: 0.75 }}>
          {group.primary.map((skill) => (
            <Chip
              key={skill}
              label={skill}
              size="small"
              sx={{
                bgcolor: 'action.hover',
                fontWeight: 550,
              }}
            />
          ))}
        </Stack>

        {hasSupporting && (
          <>
            <Collapse in={expanded} unmountOnExit>
              <Stack spacing={1}>
                <Typography variant="overline" color="text.secondary">
                  Also worked with
                </Typography>
                <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', gap: 0.75 }}>
                  {group.supporting!.map((skill) => (
                    <Chip key={skill} label={skill} size="small" variant="outlined" />
                  ))}
                </Stack>
              </Stack>
            </Collapse>

            <Box>
              <Button
                size="small"
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
                endIcon={
                  <ExpandMoreIcon
                    sx={{
                      transition: 'transform 160ms ease',
                      transform: expanded ? 'rotate(180deg)' : 'none',
                    }}
                  />
                }
                sx={{ px: 0, '&:hover': { backgroundColor: 'transparent' } }}
              >
                {expanded ? 'Show less' : `Show ${group.supporting!.length} more`}
              </Button>
            </Box>
          </>
        )}
      </Stack>
    </Paper>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Toolkit"
      intro="Grouped by how I use them. The primary set is where I work day to day; the rest is real experience I can pick back up."
    >
      <Box
        sx={{
          display: 'grid',
          gap: 2.5,
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            lg: 'repeat(3, 1fr)',
          },
          alignItems: 'start',
        }}
      >
        {skillGroups.map((group) => (
          <SkillCard key={group.name} group={group} />
        ))}
      </Box>
    </Section>
  );
}
