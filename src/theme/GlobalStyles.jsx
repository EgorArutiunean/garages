import { GlobalStyles as MUIGlobalStyles } from '@mui/material';

export function GlobalStyles() {
  return (
    <MUIGlobalStyles styles={{
      'html, body, #root': { height: '100%', background: '#F8FAFC' },
      'section[data-section]': { padding: '48px 0' },
      img: { maxWidth: '100%', display: 'block' },
    }} />
  );
}
