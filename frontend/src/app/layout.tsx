import React from "react";

export const metadata = {
  title: "Service Suspended",
  description: "This project is currently blocked and unavailable.",
};

export default function RootLayout() {
  return (
    <html lang="en">
      <body style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0b0f19",
        color: "#f8fafc",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        padding: "24px",
        margin: 0,
        textAlign: "center",
      }}>
        <div style={{
          maxWidth: "480px",
          width: "100%",
          padding: "40px 32px",
          border: "1px solid #1e293b",
          borderRadius: "16px",
          background: "#111827",
          boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
        }}>
          <h1 style={{ fontSize: "1.75rem", marginBottom: "12px", color: "#f87171" }}>
            Service Suspended
          </h1>
          <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "#cbd5e1", margin: 0 }}>
            This project is currently blocked and unavailable.
          </p>
        </div>
      </body>
    </html>
  );
}