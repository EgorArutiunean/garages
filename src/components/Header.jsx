import { useState } from 'react';
import { AppBar, Toolbar, Typography, IconButton, Button, Drawer, List, ListItemButton, ListItemText, Box, useTheme, useMediaQuery, Tooltip } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

const navItems = [
  { label: 'О нас', href: '#about' },
  { label: 'Галерея', href: '#gallery' },
  { label: 'Новости', href: '#news' },
  { label: 'Контакты', href: '#contacts' },
];

export default function Header({ mode = 'light', onToggleMode = () => {} }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const logoSrc = `${process.env.PUBLIC_URL || ''}/logo.jpg`;

  const drawer = (
    <Box onClick={() => setMobileOpen(false)} sx={{ textAlign: 'center', width: 280 }}>
      <Box component="a" href="#top" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.2, my: 2, textDecoration: 'none', color: 'inherit' }}>
        <Box component="img" src={logoSrc} alt="Логотип Гаражёнок" sx={{ width: 30, height: 30, borderRadius: '50%' }} />
        <Typography variant="h6">Гаражёнок</Typography>
      </Box>
      <List>
        {navItems.map((item) => (
          <ListItemButton key={item.href} component="a" href={item.href} sx={{ borderRadius: 2, mx: 1 }}>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <AppBar position="sticky" color="default" elevation={1}>
      <Toolbar sx={{ gap: 1.5, minHeight: 64 }}>
        <Box component="a" href="#top" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, textDecoration: 'none', color: 'inherit', flexGrow: 1 }}>
          <Box component="img" src={logoSrc} alt="Логотип Гаражёнок" sx={{ width: 30, height: 30, borderRadius: '50%' }} />
          <Typography variant="h6" sx={{ letterSpacing: 0.2 }}>Гаражёнок</Typography>
        </Box>

        {!isMobile && (
          <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
            {navItems.map((item) => (
              <Button key={item.href} color="inherit" href={item.href} sx={{ borderRadius: 2, px: 1.5, '&:hover': { bgcolor: 'action.hover' } }}>
                {item.label}
              </Button>
            ))}
            <Tooltip title={mode === 'light' ? 'Тёмная тема' : 'Светлая тема'}>
              <IconButton onClick={onToggleMode} color="inherit" aria-label="Переключить тему">
                {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
              </IconButton>
            </Tooltip>
          </Box>
        )}

        {isMobile && (
          <>
            <Tooltip title={mode === 'light' ? 'Тёмная тема' : 'Светлая тема'}>
              <IconButton onClick={onToggleMode} color="inherit" aria-label="Переключить тему" sx={{ mr: 1 }}>
                {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
              </IconButton>
            </Tooltip>
            <IconButton color="inherit" edge="end" aria-label="Открыть меню" onClick={() => setMobileOpen(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer anchor="right" open={mobileOpen} onClose={() => setMobileOpen(false)}>
              {drawer}
            </Drawer>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}
