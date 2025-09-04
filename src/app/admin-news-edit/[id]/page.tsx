'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdminNewsEdiit.css';

type News = {
  _id: string;
  title: string;
  content: string;
  createdAt: string;
  image: string;
};

export default function AdminNewsEdit({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params); // ✅ params-ийг Promise-оос гаргаж авна

  const [news, setNews] = useState<News | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [createdAt, setCreatedAt] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get<News>(`/api/news/${id}`);
        setNews(res.data);
        setTitle(res.data.title);
        setContent(res.data.content);
        setImage(res.data.image);
        setCreatedAt(new Date(res.data.createdAt).toISOString().substring(0, 10));
      } catch (err) {
        console.error('Edit news fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.put(`/api/news/${id}`, {
        title,
        content,
        image,
        createdAt,
      });
      router.push('/admin-news-dashboard');
    } catch (err) {
      console.error('Update error:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 text-gray-600">
        Уншиж байна...
      </div>
    );
  }

  return (
    <div className="edit-news-container">
    <form onSubmit={handleSubmit} className="edit-news-form">
      <div className="edit-news-top">
        <div className="edit-news-image">
          <img
            src={image || '/placeholder.jpg'}
            alt="Preview"
            onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
          />
        </div>
  
        <div className="edit-news-form-fields">
          <h2>✏️ Мэдээ засах</h2>
  
          <div>
            <label>Гарчиг</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
  
          <div>
            <label>Огноо</label>
            <input
              type="date"
              value={createdAt}
              onChange={(e) => setCreatedAt(e.target.value)}
            />
          </div>
  
          <div>
            <label>Зургийн URL</label>
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://..."
            />
          </div>
  
          <div>
            <label>Агуулга</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            ></textarea>
          </div>
  
          <div className="edit-news-buttons">
            <button type="button" className="btn-cancel" onClick={() => router.push('/admin-news-dashboard')}>
              Цуцлах
            </button>
            <button type="submit" className="btn-save">
              Хадгалах
            </button>
          </div>
        </div>
      </div>
    </form>
  </div>
)}  