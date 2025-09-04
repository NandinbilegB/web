'use client';

import React, { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import './AdminInsertNews.css';

export default function AdminInsertNews() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const [team, setTeam] = useState('team1'); // default баг
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await axios.post('/api/news', {
        title,
        content,
        image,
        team,
      });

      router.push('/admin-news-dashboard');
    } catch (err) {
      console.error('Оруулахад алдаа:', err);
    }
  };

  return (
    <div className="insert-news-container">
      <h2 className="insert-news-title">➕ Мэдээ оруулах</h2>

      <form onSubmit={handleSubmit} className="insert-news-form">
        <div className="form-group">
          <label>Гарчиг</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Агуулга</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={5}
            required
          />
        </div>

        <div className="form-group">
          <label>Зургийн URL</label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="/picture-source/news1.jpg"
          />
        </div>

        <div className="form-group">
          <label>Баг (team)</label>
          <input
            type="text"
            value={team}
            onChange={(e) => setTeam(e.target.value)}
          />
        </div>

        <button type="submit">Хадгалах</button>
      </form>
    </div>
  );
}
