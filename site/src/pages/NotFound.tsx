import { Link as RouterLink } from 'react-router-dom';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Seo } from '../components/Seo';

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" path="/404" />
      <Container sx={{ py: { xs: 12, md: 18 } }}>
        <Stack spacing={3} sx={{ maxWidth: 520 }}>
          <Typography variant="overline" color="primary">
            404
          </Typography>
          <Typography variant="h2" component="h1">
            This page doesn’t exist
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            The link may be out of date, or the page may have moved.
          </Typography>
          <Stack direction="row" spacing={1.5}>
            <Button component={RouterLink} to="/" variant="contained" size="large">
              Back home
            </Button>
            <Button component={RouterLink} to="/#work" variant="outlined" size="large">
              Selected work
            </Button>
          </Stack>
        </Stack>
      </Container>
    </>
  );
}
