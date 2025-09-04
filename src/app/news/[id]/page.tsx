'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import axios from 'axios';

type NewsItem = {
  _id: string;
  title: string;
  content: string;
  image: string;
  createdAt: string;
};

export default function NewsDetailPage() {
  const { id } = useParams();
  const [news, setNews] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    axios
      .get(`/api/news/${id}`)
      .then((res) => setNews(res.data))
      .catch((err) => console.error('Failed to fetch news:', err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p style={{ padding: '20px' }}>Уншиж байна...</p>;
  }

  if (!news) {
    return <p style={{ padding: '20px' }}>Мэдээлэл олдсонгүй.</p>;
  }

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px' }}>{news.title}</h1>
      <img
        src={news.image || '/picture-source/logo.png'}
        alt={news.title}
        style={{ width: '100%', borderRadius: '10px', marginBottom: '20px' }}
      />
      <p style={{ color: '#888', fontSize: '14px', marginBottom: '20px' }}>
        Нийтэлсэн: {new Date(news.createdAt).toLocaleDateString('mn-MN')}
      </p>
      <div style={{ fontSize: '16px', lineHeight: '1.7', color: '#333' }}>
        {news.content}
      </div>
    </div>
  );
}
