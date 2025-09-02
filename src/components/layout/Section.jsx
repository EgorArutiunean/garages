import { Box, Typography } from '@mui/material';
import MaxContainer from './MaxContainer';

export default function Section({ id, title, subtitle, children }) {
  return (
    <Box component="section" data-section id={id} sx={{ scrollMarginTop: 84, py: { xs: 5, md: 7 } }}>
      <MaxContainer>
        {(title || subtitle) && (
          <Box sx={{ mb: 3 }}>
            {title && <Typography variant="h2">{title}</Typography>}
            {subtitle && <Typography variant="body1" sx={{ color: 'text.secondary', mt: 1 }}>{subtitle}</Typography>}
          </Box>
        )}
        {children}
      </MaxContainer>
    </Box>
  );
}
