import { Link, useParams } from 'react-router-dom';
import { getArticles } from '../articlesStorage';

export function ArticlePage() {
  const { id } = useParams();
  const articles = getArticles();
  const article = articles.find((a) => a.id === Number(id));

  if (!article) {
    return (
      <div>
        <h1>Nie znaleziono artykułu</h1>
        <Link to="/blog">Powrót do bloga</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{article.title}</h1>
      <p>{article.content}</p>
      <Link to="/blog">Powrót do bloga</Link>
    </div>
  );
}
