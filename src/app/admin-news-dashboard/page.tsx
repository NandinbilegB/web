'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import './AdminNewsDashboard.css'


type News = {
  _id: string;
  title: string;
  image?: string;
  createdAt: string;
};

export default function AdminNewsDashboard() {
  const [newsList, setNewsList] = useState<News[]>([]);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const res = await axios.get<News[]>('/api/news');
      setNewsList(res.data);
    } catch (err) {
      console.error('Мэдээ татахад алдаа:', err);
    }
  };

  const deleteNews = async (id: string) => {
    try {
      await axios.delete(`/api/news/${id}`);
      fetchNews();
    } catch (err) {
      console.error('Устгах үед алдаа:', err);
    }
  };

  return (
    <div className="admin-news-container">
    <div className="admin-news-wrapper">
      <div className="admin-news-header">
        <h2 className="admin-news-title">Мэдээний удирдлага</h2>
        <Link href="/admin-insert-news">
          <button className="admin-news-add-button">Мэдээ нэмэх</button>
        </Link>
      </div>
  
      <div className="admin-news-grid">
        {newsList.map((item) => (
          <div key={item._id} className="news-card">
            {item.image ? (
              <div className="news-image-container">
                <img src={item.image} alt={item.title} className="news-image" />
              </div>
            ) : (
              <div className="news-no-image">Зураг байхгүй</div>
            )}
  
            <div className="news-content">
              <h3 className="news-title">{item.title}</h3>
              <div className="news-actions">
                <Link href={`/admin-news-edit/${item._id}`}>
                  <button className="news-button">Засах</button>
                </Link>
                <button
                  onClick={() => deleteNews(item._id)}
                  className="news-button"
                >
                  Устгах
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
  )
}  