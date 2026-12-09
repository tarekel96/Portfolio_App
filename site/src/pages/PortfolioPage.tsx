import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Seo } from '../components/Seo';
import { portfolioPage } from '../content';
import { projectGroups } from '../content/projects';

export default function PortfolioPage() {
  return (
    <>
      <Seo {...portfolioPage} />
      <Container sx={{ py: { xs: 5, md: 8 } }}>
        <Button
          component={RouterLink}
          to="/#work"
          startIcon={<ArrowBackIcon />}
          sx={{ ml: -1.5, mb: 3, color: 'text.secondary' }}
        >
          Selected work
        </Button>
        <Stack component="header" spacing={2} sx={{ mb: { xs: 5, md: 7 } }}>
          <Typography variant="h1">{portfolioPage.title}</Typography>
          <Typography variant="subtitle1" color="text.secondary">
            {portfolioPage.description}
          </Typography>
          <Stack
            component="nav"
            aria-label="Project categories"
            direction="row"
            sx={{ flexWrap: 'wrap', columnGap: 2.5, rowGap: 1 }}
          >
            {projectGroups.map((group) => (
              <Link key={group.id} href={`#${group.id}`}>
                {group.title}
              </Link>
            ))}
          </Stack>
        </Stack>

        <Stack spacing={{ xs: 5, md: 8 }}>
          {projectGroups.map((group) => (
            <Box key={group.id} component="section" aria-labelledby={group.id}>
              <Typography id={group.id} variant="h2" sx={{ mb: 2.5 }}>
                {group.title}
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gap: 2.5,
                  gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
                }}
              >
                {group.projects.map((project) => (
                  <Paper
                    key={project.repository}
                    component="article"
                    variant="outlined"
                    sx={{ p: { xs: 2.5, md: 3 } }}
                  >
                    <Stack spacing={1.75} useFlexGap sx={{ height: '100%' }}>
                      <Typography variant="h4" component="h3">{project.title}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {project.description}
                      </Typography>
                      <Stack
                        component="ul"
                        role="list"
                        direction="row"
                        sx={{ flexWrap: 'wrap', gap: 0.75, listStyle: 'none', p: 0, m: 0 }}
                      >
                        {project.stack.map((tech) => (
                          <Chip key={tech} component="li" label={tech} size="small" variant="outlined" />
                        ))}
                      </Stack>
                      <Stack direction="row" spacing={2} sx={{ mt: 'auto' }}>
                        <Link
                          href={project.repository}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub repository for ${project.title}`}
                        >
                          GitHub
                        </Link>
                        {project.demo && (
                          <Link
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Live demo for ${project.title}`}
                          >
                            Live demo
                          </Link>
                        )}
                      </Stack>
                    </Stack>
                  </Paper>
                ))}
              </Box>
            </Box>
          ))}
        </Stack>
      </Container>
    </>
  );
}
