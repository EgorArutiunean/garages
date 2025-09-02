import Section from './components/layout/Section';
import { Card, CardContent, Typography, CardMedia } from '@mui/material';

const base = process.env.PUBLIC_URL || '';

// Подставляем существующие изображения как cover
const newsData = [
  {
    id: 1,
    title: 'Запуск сайта УК «Гаражёнок»',
    date: '20.08.2025',
    text: 'Официальный сайт открыт: новости, контакты, карта объектов и обратная связь.',
    cover: `${base}/gallery/01.jpg`,
  },
  {
    id: 2,
    title: 'Онлайн-оплата',
    date: '19.08.2025',
    text: 'Скоро появится безопасная онлайн-оплата парковочных мест.',
    cover: `${base}/gallery/02.jpg`,
  },
  {
    id: 3,
    title: 'Telegram-каналы',
    date: '18.08.2025',
    text: 'Запускаем каналы с оперативными уведомлениями по каждому объекту.',
    cover: `${base}/gallery/03.jpg`,
  },
];

export default function News() {
  return (
    <Section id="news" title="Новости">
      <div style={{ display: 'grid', gap: 16 }}>
        {newsData.map((n) => (
          <Card key={n.id}>
            {n.cover && (
              <CardMedia
                component="img"
                height="180"
                image={n.cover}
                alt={`Обложка: ${n.title}`}
                onError={(e)=>{ e.currentTarget.src = `${base}/placeholder.jpg`; }}
                style={{ objectFit: 'cover' }}
              />
            )}
            <CardContent>
              <Typography variant="caption" sx={{ color:'text.secondary' }}>{n.date}</Typography>
              <Typography variant="h4" sx={{ mt: 0.5 }}>{n.title}</Typography>
              <Typography variant="body2" sx={{ mt: 1, color:'text.secondary' }}>{n.text}</Typography>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}
