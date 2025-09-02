import { Box, Typography, Link } from '@mui/material';
import MaxContainer from './components/layout/MaxContainer';

export function Footer(){
  return (
    <Box component="footer" sx={{ borderTop: '1px solid', borderColor: 'divider', py: 3, mt: 6 }}>
      <MaxContainer>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          © {new Date().getFullYear()} Гаражёнок • <Link href="#contacts">Контакты</Link>
        </Typography>
      </MaxContainer>
    </Box>
  );
}
