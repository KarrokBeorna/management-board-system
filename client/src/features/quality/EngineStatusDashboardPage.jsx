import React from "react";

// Separate document keeps the scanner keyboard handlers and full-screen CSS local.
export default function EngineStatusDashboardPage() {
  return (
    <iframe
      title="Engine Status"
      src="/engine-cp71/index.html"
      allowFullScreen
      onLoad={(event) => event.currentTarget.contentWindow?.focus()}
      style={{
        width: "100%",
        height: "calc(100dvh - 60px)",
        display: "block",
        border: 0,
      }}
    />
  );
}
