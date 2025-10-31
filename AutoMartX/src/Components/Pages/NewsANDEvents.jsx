import React from "react";
import Navbar from "../Nav/Nav";
import Footer from "../Footer/Footer";
import blogData from "../../data/Blog.json"; // Adjust the path if necessary

export default function NewsAndEvents() {
  return (
    <main
      style={{
        width: "100vw",
        minHeight: "100vh",
        padding: "120px 40px 40px", // ⬅️ space below navbar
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
        News & Events
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", // 3 in a row for wider screens
          gap: "36px",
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
              minHeight: "480px", // ⬅️ taller rectangular card
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img
              src={post.coverImage}
              alt={post.title}
              style={{
                width: "100%",
                height: "240px", // ⬅️ taller image
                objectFit: "cover",
              }}
              loading="lazy"
            />

            <div
              style={{
                padding: "24px",
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <h2
                style={{
                  fontSize: "1.5rem",
                  marginBottom: "12px",
                  color: "#333",
                  flexShrink: 0,
                }}
              >
                {post.title}
              </h2>

              <p
                style={{
                  flexGrow: 1,
                  fontSize: "1rem",
                  color: "#666",
                  marginBottom: "16px",
                  lineHeight: "1.6",
                }}
              >
                {post.excerpt}
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  style={{ width: "40px", height: "40px", borderRadius: "50%" }}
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
