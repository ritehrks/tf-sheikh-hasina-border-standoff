import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CanvasMode, FONTS, getTheme, LAYOUT, PALETTE, SPRINGS } from "../theme/tokens";

export interface BeatShellProps {
  mode: CanvasMode;
  eyebrow?: string;
  title?: string;
  children: React.ReactNode;
}

export const BeatShell: React.FC<BeatShellProps> = ({
  mode,
  eyebrow,
  title,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);

  const headerIn = spring({ frame, fps, config: SPRINGS.gentle });
  const headerY = interpolate(headerIn, [0, 1], [16, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.canvas,
        backgroundImage: `radial-gradient(${theme.gridDot} 1.5px, transparent 1.5px)`,
        backgroundSize: "28px 28px",
        paddingLeft: LAYOUT.padX,
        paddingRight: LAYOUT.padX,
        paddingTop: LAYOUT.padTop,
        paddingBottom: LAYOUT.padBottom,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        color: theme.ink,
        fontFamily: FONTS.body,
      }}
    >
      {(eyebrow || title) && (
        <div
          style={{
            transform: `translateY(${headerY}px)`,
            opacity: headerIn,
            marginBottom: 28,
            flexShrink: 0,
          }}
        >
          {eyebrow && (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                fontFamily: FONTS.mono,
                fontWeight: 600,
                fontSize: 15,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: PALETTE.accent.saffron,
                marginBottom: 8,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 99,
                  backgroundColor: PALETTE.accent.saffron,
                  display: "inline-block",
                }}
              />
              {eyebrow}
            </div>
          )}
          {title && (
            <h1
              style={{
                margin: 0,
                fontFamily: FONTS.headline,
                fontWeight: 700,
                fontSize: 44,
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                color: theme.ink,
              }}
            >
              {title}
            </h1>
          )}
        </div>
      )}
      <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
        {children}
      </div>
    </AbsoluteFill>
  );
};
