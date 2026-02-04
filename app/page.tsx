"use client";

import { useState } from "react";
import RetryButton from "@/components/RetryButton";
export default function Home() {
  const [loading, setLoading] = useState(false);

  function handleRetry() {
    setLoading(true);

    // simulate retry action
    setTimeout(() => {
      setLoading(false);
      alert("Retry completed successfully!");
    }, 2000);
  }

  return (
    <main style={{ padding: 40 }}>
      <h1>Retry Button Demo</h1>
      <p>Click the button to simulate a retry action.</p>

      <RetryButton
        size={32}
        loading={loading}
        onRetry={handleRetry}
      />
    </main>
  );
}

