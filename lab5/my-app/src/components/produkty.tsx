import { useEffect, useState } from "react";

interface User {
  id: number;
  username: string;
  fullName: string;
}

interface KomentarzProps {
  id: number;
  body: string;
  postId: number;
  likes: number;
  user: User;
}

export function Komentarz({ id, body, postId, likes, user }: KomentarzProps) {
  const [likeCount, setLikeCount] = useState(likes);
  return (
    <div
      style={{
        border: "1px solid #e0e0e0",
        borderRadius: "10px",
        padding: "16px",
        marginBottom: "12px",
        maxWidth: "500px",
        backgroundColor: "#fafafa",
        fontFamily: "sans-serif",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.05)",
      }}
    >
      {/* Nagłówek z autorem i metadanymi */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "8px",
        }} // { javascript {css object}}
      >
        <div>
          <strong style={{ fontSize: "15px", color: "#222" }}>
            {user.fullName}
          </strong>{" "}
          <span style={{ color: "#666", fontSize: "13px" }}>
            @{user.username}
          </span>
        </div>
        <span style={{ color: "#999", fontSize: "12px" }}>
          Post #{postId} • ID: {id}
        </span>
      </div>

      {/* Treść komentarza */}
      <p style={{ margin: "10px 0", color: "#333", lineHeight: "1.5" }}>
        {body}
      </p>

      {/* Sekcja polubień */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginTop: "12px",
        }}
      >
        <button
          onClick={() => setLikeCount((prev) => prev + 1)}
          style={{
            cursor: "pointer",
            padding: "4px 10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: "#fff",
          }}
        >
          👍
        </button>

        <strong
          style={{ minWidth: "24px", textAlign: "center", color: "#222" }}
        >
          {likeCount}
        </strong>

        <button
          onClick={() => setLikeCount((prev) => prev - 1)}
          style={{
            cursor: "pointer",
            padding: "4px 10px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: "#fff",
          }}
        >
          👎
        </button>
      </div>
    </div>
  );
}

interface CommentsResponse {
  comments: KomentarzProps[];
}

export function Komentarze() {
  const [comments, setComments] = useState<KomentarzProps[]>([]);
  useEffect(() => {
    fetch("https://dummyjson.com/comments")
      .then((res) => res.json())
      .then((data: CommentsResponse) => setComments(data.comments))
      .catch((err) =>
        console.error("Błąd podczas pobierania komentarzy:", err),
      );
  }, []);
  return (
    <div>
      <h2>Komentarze</h2>
      {comments.map((comment) => (
        <Komentarz
          key={comment.id}
          id={comment.id}
          body={comment.body}
          postId={comment.postId}
          likes={comment.likes}
          user={comment.user}
        />
      ))}
    </div>
  );
}
