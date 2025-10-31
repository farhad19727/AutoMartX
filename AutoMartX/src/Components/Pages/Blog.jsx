import React from "react";
import blogData from "../../data/Blog.json"; // adjust path if needed

export default function BlogList() {
  return (
    <main
      style={{
        width: "100vw",
        minHeight: "100vh",
        padding: "80px 40px 40px",
        boxSizing: "border-box",
        fontFamily: "'Roboto', sans-serif",
        backgroundColor: "#f9f9f9",
        color: "#222",
      }}
    >
      <h1
        style={{
          marginBottom: "40px",
          fontWeight: "700",
          fontSize: "2.5rem",
          textAlign: "center",
          maxWidth: "1200px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        Latest Blogs
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "28px",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        {blogData.slice(0, 9).map((post) => (
          <article
            key={post.id}
            style={{
              backgroundColor: "#fff",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              transition: "transform 0.3s ease",
              cursor: "pointer",
              minHeight: "380px",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img
              src={post.coverImage}
              alt={post.title}
              style={{ width: "100%", height: "180px", objectFit: "cover" }}
              loading="lazy"
            />

            <div
              style={{
                padding: "20px",
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <h2
                style={{
                  fontSize: "1.3rem",
                  marginBottom: "10px",
                  color: "#333",
                  flexShrink: 0,
                }}
              >
                {post.title}
              </h2>

              <p
                style={{
                  flexGrow: 1,
                  fontSize: "0.95rem",
                  color: "#666",
                  marginBottom: "15px",
                  lineHeight: "1.4",
                }}
              >
                {post.excerpt}
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  style={{ width: "36px", height: "36px", borderRadius: "50%" }}
                />
                <div style={{ fontSize: "0.85rem", color: "#555" }}>
                  <div style={{ fontWeight: "600" }}>{post.author.name}</div>
                  <div>{new Date(post.datePublished).toLocaleDateString()}</div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
