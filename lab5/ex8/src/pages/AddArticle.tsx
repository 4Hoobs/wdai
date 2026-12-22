import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getArticles, saveArticles } from '../articlesStorage';

export function AddArticle() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      return;
    }

    const articles = getArticles();
    const newArticle = {
      id: articles.length > 0 ? articles[articles.length - 1].id + 1 : 1,
      title: title.trim(),
      content: content.trim(),
    };

    saveArticles([...articles, newArticle]);
    navigate('/blog');
  }

  return (
    <div>
      <h1>Dodaj artykuł</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Tytuł:
            <br />
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </label>
        </div>

        <div>
          <label>
            Treść:
            <br />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
              required
            />
          </label>
        </div>

        <button type="submit">DODAJ</button>
      </form>
    </div>
  );
}
