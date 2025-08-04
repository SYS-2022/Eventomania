import { Link } from "react-router-dom";
import Lottie from "lottie-react";
import ErrorAnimation from "../assets/Error 404.json";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "black",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "1rem",
        textAlign: "center"
      }}
    >
      <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
        <div>
          <Lottie
            animationData={ErrorAnimation}
            loop={true}
            style={{ width: "100%", height: "100%" }}
          />
          <Link to="/" style={{ textDecoration: "none" }}>
            <button
              style={{
                marginTop: "1.5rem",
                padding: "0.5rem 1.5rem",
                borderRadius: "9999px",
                backgroundColor: "#ec4899", // pink-600
                color: "white",
                fontWeight: "600",
                border: "2px solid #ec4899",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "#f472b6"; // pink-500
                e.target.style.borderColor = "#f472b6";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "#ec4899"; // revert
                e.target.style.borderColor = "#ec4899";
              }}
            >
              Go Back Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
