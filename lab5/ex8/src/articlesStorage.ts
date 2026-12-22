export interface Article {
  id: number;
  title: string;
  content: string;
}

const STORAGE_KEY = 'articles';

export function getArticles(): Article[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

export function saveArticles(articles: Article[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
}
