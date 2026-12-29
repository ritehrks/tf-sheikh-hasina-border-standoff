import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { CanvasMode, FONTS, PALETTE } from "../theme/tokens";

export interface ChannelChromeProps {
  mode: CanvasMode;
  source: string;
  subtitle: string;
  channelName?: string;
}

export const ChannelChrome: React.FC<ChannelChromeProps> = ({
  mode,
  source,
  subtitle,
  channelName = "THREE·FIVE",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames - 1)));
  const ink = mode === "dark" ? PALETTE.dark.ink : PALETTE.light.ink;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 28,
          right: 44,
          fontFamily: FONTS.headline,
          fontWeight: 700,
          fontSize: 17,
          letterSpacing: "0.18em",
          color: ink,
          opacity: 0.35,
          textTransform: "uppercase",
        }}
      >
        {channelName}
      </div>

      {subtitle ? (
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: 160,
            right: 160,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(16, 19, 27, 0.84)",
              color: "#F6F3EC",
              fontFamily: FONTS.body,
              fontWeight: 500,
              fontSize: 25,
              lineHeight: 1.34,
              padding: "10px 24px",
              borderRadius: 10,
              textAlign: "center",
              maxWidth: 1220,
              border: "1px solid rgba(255,255,255,0.09)",
            }}
          >
            {subtitle}
          </div>
        </div>
      ) : null}

      {source ? (
        <div
          style={{
            position: "absolute",
            bottom: 14,
            left: 44,
            fontFamily: FONTS.mono,
            fontWeight: 400,
            fontSize: 13,
            color: ink,
            opacity: 0.65,
            letterSpacing: "0.02em",
          }}
        >
          {source}
        </div>
      ) : null}

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 3,
          backgroundColor: mode === "dark" ? "rgba(255,255,255,0.08)" : "rgba(24,26,31,0.08)",
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            backgroundColor: PALETTE.accent.saffron,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
