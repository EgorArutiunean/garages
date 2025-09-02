import { Container } from '@mui/material';
export default function MaxContainer({ children, sx }) {
  return <Container maxWidth="lg" sx={{ px: { xs: 2, md: 3 }, ...sx }}>{children}</Container>;
}
