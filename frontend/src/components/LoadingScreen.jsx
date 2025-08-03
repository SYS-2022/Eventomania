import React, { useEffect, useState } from "react";

function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev < 100) return prev + 1;
        clearInterval(interval);
        return 100;
      });
    }, 20); // Adjust speed as needed
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.text}>Loading... {progress}%</h2>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    background: "linear-gradient(to bottom right, #1b1326, #2c1a40)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
    boxSizing: "border-box",
  },
  text: {
    fontSize: "clamp(1.5rem, 5vw, 3rem)",
    fontWeight: 700,
    color: "#f0e6ff",
    textAlign: "center",
    textShadow: "1px 1px 8px rgba(0,0,0,0.4)",
    fontFamily: "'Segoe UI', sans-serif",
  },
};

export default LoadingScreen;
