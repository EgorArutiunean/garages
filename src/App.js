import { useMemo, useState, useEffect } from 'react';
import { ThemeProvider, CssBaseline, Typography } from '@mui/material';
import { makeTheme } from './theme';
import { GlobalStyles } from './theme/GlobalStyles';

import Header from './components/Header';
import Hero from './Hero';
import Section from './components/layout/Section';
import MaxContainer from './components/layout/MaxContainer';
import News from './News';
import { Footer } from './Footer';

export default function App() {
  const [mode, setMode] = useState(() => localStorage.getItem('ui-mode') || 'light');
  useEffect(() => { localStorage.setItem('ui-mode', mode); }, [mode]);
  const theme = useMemo(() => makeTheme(mode), [mode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles />
      <Header mode={mode} onToggleMode={() => setMode(m => m === 'light' ? 'dark' : 'light')} />

      <Hero />

      <Section id="about" title="О нас" subtitle="Коротко о компании.">
        <MaxContainer><Typography>Описание компании и услуги.</Typography></MaxContainer>
      </Section>

      <News />

      <Section id="contacts" title="Контакты">
        <MaxContainer><Typography>Телефон, адрес, форма обратной связи.</Typography></MaxContainer>
      </Section>

      <Footer />
    </ThemeProvider>
  );
}

