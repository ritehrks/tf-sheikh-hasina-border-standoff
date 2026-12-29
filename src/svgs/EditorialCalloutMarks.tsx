import React from "react";
import { PALETTE } from "../theme/tokens";

export const SaffronBracket: React.FC<{
  side: "left" | "right";
  height?: number;
  color?: string;
}> = ({ side, height = 120, color = PALETTE.accent.saffron }) => {
  const path =
    side === "left"
      ? `M 18 4 L 4 4 L 4 ${height - 4} L 18 ${height - 4}`
      : `M 4 4 L 18 4 L 18 ${height - 4} L 4 ${height - 4}`;
  return (
    <svg width={22} height={height} viewBox={`0 0 22 ${height}`} fill="none">
      <path d={path} stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const LockIconSvg: React.FC<{ size?: number; color?: string }> = ({
  size = 22,
  color = PALETTE.accent.saffron,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="4" y="10" width="16" height="11" rx="2.5" stroke={color} strokeWidth="2.2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="12" cy="15.5" r="1.5" fill={color} />
  </svg>
);

export const EditorialUnderline: React.FC<{ width?: number; progress?: number; color?: string }> = ({
  width = 240,
  progress = 1,
  color = PALETTE.accent.saffron,
}) => (
  <svg width={width} height={10} viewBox={`0 0 ${width} 10`} fill="none">
    <line
      x1={2}
      y1={5}
      x2={Math.max(2, (width - 2) * progress)}
      y2={5}
      stroke={color}
      strokeWidth={4}
      strokeLinecap="round"
    />
  </svg>
);
