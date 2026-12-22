import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div>
      <h1>Witaj na blogu!</h1>
      <p>Zapraszamy do przeglądania i dodawania artykułów.</p>
      <Link to="/blog">Przejdź do bloga</Link>
    </div>
  );
}
