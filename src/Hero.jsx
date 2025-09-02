import { Box, Button, Typography, Grid, Paper, Stack } from '@mui/material';
import DirectionsCarFilledIcon from '@mui/icons-material/DirectionsCarFilled';
import SecurityIcon from '@mui/icons-material/Security';
import ScheduleIcon from '@mui/icons-material/Schedule';
import LocalParkingIcon from '@mui/icons-material/LocalParking';
import MaxContainer from './components/layout/MaxContainer';

const facts = [
  { icon: <LocalParkingIcon fontSize="inherit" />, value: '12+', label: 'Объектов' },
  { icon: <SecurityIcon fontSize="inherit" />, value: '24/7', label: 'Безопасность' },
  { icon: <DirectionsCarFilledIcon fontSize="inherit" />, value: '1 200', label: 'Мест' },
  { icon: <ScheduleIcon fontSize="inherit" />, value: '< 3 мин', label: 'Средний въезд' },
];

export default function Hero(){
  const base = process.env.PUBLIC_URL || '';
  const cover = `${base}/placeholder.jpg`; // плейсхолдер как обложка

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: { xs: 360, md: 480 },
        display: 'flex',
        alignItems: 'center',
        // фон-обложка
        backgroundImage: (t)=> `
          linear-gradient( to bottom, ${t.palette.mode==='light' ? 'rgba(248,250,252,0.5)' : 'rgba(16,24,38,0.6)'} , rgba(0,0,0,0.35) ),
          url("${cover}")
        `,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: (t)=> t.palette.mode==='light' ? 'inherit' : t.palette.text.primary,
      }}
    >
      <MaxContainer>
        <Typography variant="h1" sx={{ fontSize:{ xs:34, md:46 }, fontWeight:800, mb:2 }}>
          Паркинги и боксы под управлением «Гаражёнок»
        </Typography>
        <Typography variant="body1" sx={{ color:'text.secondary', maxWidth: 720, mb:3, mixBlendMode: 'normal' }}>
          Освещённые, чистые и безопасные пространства. Объявления, обратная связь и онлайн-оплата — всё в одном месте.
        </Typography>
        <Stack direction="row" spacing={1.5} sx={{ mb: 4 }}>
          <Button variant="contained" href="#contacts">Оставить заявку</Button>
          <Button variant="outlined" href="#news">Читать новости</Button>
        </Stack>

        <Grid container spacing={2}>
          {facts.map((f)=>(
            <Grid key={f.label} item xs={12} sm={6} md={3}>
              <Paper elevation={0} sx={{ p: 2.5, border: '1px solid', borderColor: 'divider', borderRadius: 3, backdropFilter: 'saturate(160%) blur(2px)', background: 'rgba(255,255,255,0.6)' }}>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Box sx={{ fontSize: 28, lineHeight: 1, color: 'primary.main' }}>{f.icon}</Box>
                  <Box>
                    <Typography sx={{ fontSize: 24, fontWeight: 800, lineHeight: 1 }}>{f.value}</Typography>
                    <Typography sx={{ color: 'text.secondary' }}>{f.label}</Typography>
                  </Box>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </MaxContainer>
    </Box>
  );
}
