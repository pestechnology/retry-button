"use client";

import React from "react";

type RetryButtonProps = {
  size?: number;
  color?: string;
  loading?: boolean;
  disabled?: boolean;
  onRetry: () => void;
  ariaLabel?: string;
};

export default function RetryButton({
  size = 24,
  color = "#2563EB",
  loading = false,
  disabled = false,
  onRetry,
  ariaLabel = "Retry",
}: RetryButtonProps) {
  return (
    <button
      onClick={onRetry}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      style={{
        width: size + 16,
        height: size + 16,
        borderRadius: "50%",
        border: "none",
        background: "transparent",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {loading ? (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          style={{ animation: "spin 1s linear infinite" }}
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke={color}
            strokeWidth="2"
            fill="none"
            strokeDasharray="60"
            strokeDashoffset="20"
          />
        </svg>
      ) : (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M21 12a9 9 0 1 1-2.64-6.36"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <polyline
            points="21 3 21 9 15 9"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </button>
  );
}
