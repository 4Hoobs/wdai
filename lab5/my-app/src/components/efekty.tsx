import { useEffect, useState } from "react";

export function LicznikEffect() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log("Hello world");
  }, []);
  useEffect(() => {
    console.log(`Licznik zwiększył się do ${count}`);
  }, [count]);
  return (
    <div>
      <div>{count}</div>
      <button onClick={() => setCount(count + 1)}>Dodaj</button>
    </div>
  );
}
export function Tytul() {
  const [title, setTitle] = useState("");

  useEffect(() => {
    document.title = title;
  }, [title]);
  return (
    <input
      type="text"
      placeholder="Wpisz tytuł strony..."
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />
  );
}

export function Odliczanie() {
  const [count, setCount] = useState(15);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev === 0.1) {
          setRunning(false);
          return 0;
        }
        return Number((prev - 0.1).toFixed(1));
      });
    }, 100);
    return () => clearInterval(interval);
  }, [running]);
  const isOver = count === 0;
  let btntxt = "Start";
  if (isOver) {
    btntxt = "Odliczanie zakończone";
  } else if (running) {
    btntxt = "Stop";
  }
  return (
    <div>
      <div>{count.toFixed(1)} sek</div>
      <button disabled={isOver} onClick={() => setRunning((prev) => !prev)}>
        {btntxt}
      </button>
    </div>
  );
}
