import { Link } from 'react-router-dom';
import { getArticles } from '../articlesStorage';

export function Blog() {
  const articles = getArticles();

  return (
    <div>
      <h1>Blog</h1>
      <p>
        <Link to="/dodaj">Dodaj nowy artykuł</Link>
      </p>

      {articles.length === 0 ? (
        <p>Brak artykułów.</p>
      ) : (
        <ul>
          {articles.map((article) => (
            <li key={article.id}>
              <Link to={`/article/${article.id}`}>{article.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
