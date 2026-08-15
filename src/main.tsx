import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

/* last line of defense: never show a blank page */
class Boot extends React.Component<{ children: React.ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() {
    return { err: true };
  }
  componentDidCatch(err: unknown) {
    console.error("boot error:", err);
  }
  render() {
    if (this.state.err) {
      return (
        <div
          dir="rtl"
          style={{
            minHeight: "100vh",
            background: "#070d16",
            color: "#e9eef7",
            display: "grid",
            placeItems: "center",
            fontFamily: "Vazirmatn, Tahoma, sans-serif",
            textAlign: "center",
            padding: "2rem",
          }}
        >
          <div>
            <h1 style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>اتصال به کهکشان قطع شد!</h1>
            <p style={{ color: "#8ea3bd", marginBottom: "1.5rem" }}>
              یک خطای غیرمنتظره رخ داد. لطفاً صفحه را رفرش کنید.
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: "0.8rem 2rem",
                background: "#f2a33c",
                color: "#070d16",
                border: "none",
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              رفرش صفحه
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <Boot>
    <App />
  </Boot>
);
