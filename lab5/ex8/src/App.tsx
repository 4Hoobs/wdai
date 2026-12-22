import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Home } from './pages/Home';
import { Blog } from './pages/Blog';
import { ArticlePage } from './pages/ArticlePage';
import { AddArticle } from './pages/AddArticle';

function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: '12px', padding: '12px' }}>
        <Link to="/">Strona główna</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/dodaj">Dodaj artykuł</Link>
      </nav>

      <main style={{ padding: '12px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/article/:id" element={<ArticlePage />} />
          <Route path="/dodaj" element={<AddArticle />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
