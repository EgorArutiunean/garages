import { useEffect, useState } from 'react';
import Section from './components/layout/Section';
import { Box, Dialog, IconButton, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const base = process.env.PUBLIC_URL || '';
const images = [
  { src: `${base}/gallery/01.jpg`, title: 'Парковочный комплекс №1' },
  { src: `${base}/gallery/02.jpg`, title: 'Освещение и разметка' },
  { src: `${base}/gallery/03.jpg`, title: 'Въездная группа' },
  { src: `${base}/gallery/04.jpg`, title: 'Система видеонаблюдения' },
  { src: `${base}/gallery/05.jpg`, title: 'Территория с разметкой' },
  { src: `${base}/gallery/06.jpg`, title: 'Парковочные места' },
];

function GalleryImage({ src, alt }) {
  const [loaded, setLoaded] = useState(false);
  const handleError = (e) => { e.currentTarget.src = `${base}/placeholder.jpg`; };
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={()=>setLoaded(true)}
      onError={handleError}
      style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        objectFit: 'cover', filter: loaded ? 'none' : 'blur(8px)', transition: 'filter 250ms ease'
      }}
    />
  );
}

export default function Gallery() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const prev = (e) => { e?.stopPropagation?.(); setIndex(i => (i - 1 + images.length) % images.length); };
  const next = (e) => { e?.stopPropagation?.(); setIndex(i => (i + 1) % images.length); };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') next(); if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <Section id="gallery" title="Галерея">
      <Box sx={{ display:'grid', gridTemplateColumns:{ xs:'1fr', sm:'repeat(2,1fr)', md:'repeat(3,1fr)'}, gap: 2 }}>
        {images.map((img, i) => (
          <button key={img.src}
            onClick={() => { setIndex(i); setOpen(true); }}
            style={{ padding: 0, border: 'none', background: 'transparent', cursor: 'pointer',
                     borderRadius: 12, overflow: 'hidden',
                     boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
                     transition:'transform .15s ease, box-shadow .15s ease' }}
            onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 20px rgba(0,0,0,.08)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 2px 10px rgba(0,0,0,.06)'; }}
            aria-label={`Открыть: ${img.title}`}
          >
            <div style={{ width: '100%', aspectRatio: '4 / 3', position: 'relative', background: '#f5f5f5' }}>
              <GalleryImage src={img.src} alt={img.title} />
            </div>
            <Typography sx={{ fontSize: 14, color: 'text.secondary', padding: 8 }}>{img.title}</Typography>
          </button>
        ))}
      </Box>

      <Dialog open={open} onClose={()=>setOpen(false)} fullWidth maxWidth="lg">
        <Box sx={{ position: 'relative', background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={next}>
          <Box sx={{ position: 'absolute', top: 8, left: 8, right: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#fff', zIndex: 2 }}>
            <Typography sx={{ fontSize: 14 }}>{images[index]?.title}</Typography>
            <IconButton aria-label="Закрыть" onClick={(e)=>{ e.stopPropagation(); setOpen(false); }} sx={{ color: '#fff' }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <IconButton aria-label="Предыдущее" onClick={prev} sx={{ position: 'absolute', left: 8, color: '#fff', zIndex: 2, background: 'rgba(255,255,255,0.08)', '&:hover': { background: 'rgba(255,255,255,0.18)' } }}>
            <ChevronLeftIcon />
          </IconButton>
          <IconButton aria-label="Следующее" onClick={next} sx={{ position: 'absolute', right: 8, color: '#fff', zIndex: 2, background: 'rgba(255,255,255,0.08)', '&:hover': { background: 'rgba(255,255,255,0.18)' } }}>
            <ChevronRightIcon />
          </IconButton>
          <Box component="img" src={images[index]?.src} alt={images[index]?.title} sx={{ width: '100%', maxHeight: '80vh', objectFit: 'contain', display: 'block' }} />
        </Box>
      </Dialog>
    </Section>
  );
}
