import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

const w = window as unknown as {
  __APP_MOUNTED__?: boolean;
  __bootFail?: (m: string) => void;
  __BOOT_STEP__?: (t: string) => void;
};

/* The bundle parsed and all modules evaluated — mark it immediately */
w.__APP_MOUNTED__ = true;
w.__BOOT_STEP__?.("برنامه دریافت شد — در حال ساخت صحنه…");

class Boot extends React.Component<{ children: React.ReactNode }, { err: boolean }> {
  state = { err: false };
  static getDerivedStateFromError() {
    return { err: true };
  }
  componentDidCatch(err: unknown) {
    console.error("app error:", err);
  }
  render() {
    if (this.state.err) {
      return (
        <div
          dir="rtl"
          style={{
            minHeight: "100vh",
            background: "#05070d",
            color: "#e9eef7",
            display: "grid",
            placeItems: "center",
            fontFamily: "Vazirmatn, Tahoma, sans-serif",
            textAlign: "center",
            padding: "2rem",
          }}
        >
          <div>
            <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>اتصال به کهکشان قطع شد!</h1>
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
                borderRadius: "8px",
                fontFamily: "inherit",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              تلاش دوباره
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

try {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <Boot>
      <App />
    </Boot>
  );
  /* React finished its first render — remove loader and any static fallback */
  document.getElementById("boot")?.remove();
  document.getElementById("fallback")?.remove();
} catch (err) {
  w.__bootFail?.("خطا در رندر اولیه: " + String(err));
}
