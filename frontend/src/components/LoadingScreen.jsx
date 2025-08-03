import React, { useEffect, useState } from "react";
import Lottie from "lottie-react";
import hand from "../assets/hand.json"; // Make sure the path is correct

function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev < 100) return prev + 1;
        clearInterval(interval);
        return 100;
      });
    }, 20);

    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Responsive sizing for animation
  const animationSize =
    windowWidth <= 480
      ? 250
      : windowWidth <= 768
      ? 400
      : 700;

  return (
    <div style={styles.container}>
      <Lottie
        animationData={hand}
        loop={true}
        style={{ width: animationSize, height: animationSize }}
      />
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
};

export default LoadingScreen;
