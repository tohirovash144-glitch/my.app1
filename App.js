import React, { useState } from "react";

function App() {
  const flowers = [
    { name: "Rose", emoji: "🌹", color: "#ffb6c1" },
    { name: "Sunflower", emoji: "🌻", color: "#fff176" },
    { name: "Tulip", emoji: "🌷", color: "#f48fb1" },
    { name: "Daisy", emoji: "🌼", color: "#fff59d" },
    { name: "Lavender", emoji: "💜", color: "#ce93d8" },
    { name: "Cherry Blossom", emoji: "🌸", color: "#f8bbd0" },
    { name: "Hibiscus", emoji: "🌺", color: "#f06292" },
    { name: "Lotus", emoji: "🪷", color: "#ba68c8" },
  ];

  const [flower, setFlower] = useState(flowers[0]);

  const getRandomFlower = () => {
    const random = Math.floor(Math.random() * flowers.length);
    setFlower(flowers[random]);
  };

  return (
    <div
      style={{
        height: "100vh",
        background: `linear-gradient(135deg, ${flower.color}, #ffffff)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        transition: "0.6s ease",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>
        {flower.emoji}
      </h1>
      <h2 style={{ color: "#444", marginBottom: "1rem" }}>{flower.name}</h2>
      <button
        onClick={getRandomFlower}
        style={{
          background: "#4caf50",
          border: "none",
          color: "white",
          padding: "10px 20px",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "1rem",
          transition: "0.3s ease",
        }}
        onMouseOver={(e) => (e.target.style.background = "#388e3c")}
        onMouseOut={(e) => (e.target.style.background = "#4caf50")}
      >
        Show Random Flower 🌼
      </button>
    </div>
  );
}

export default App;
