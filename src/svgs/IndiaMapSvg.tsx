import React from "react";
import { CanvasMode, FONTS, getTheme, PALETTE } from "../theme/tokens";

export interface MapMarker {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  accent?: "saffron" | "teal" | "mustard";
}

export interface MapRoute {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  label?: string;
  dashed?: boolean;
  color?: string;
}

export interface IndiaMapSvgProps {
  mode: CanvasMode;
  markers: MapMarker[];
  routes?: MapRoute[];
  progress: number;
  highlightCorridor?: boolean;
}

export const IndiaMapSvg: React.FC<IndiaMapSvgProps> = ({
  mode,
  markers,
  routes = [],
  progress,
  highlightCorridor = false,
}) => {
  const theme = getTheme(mode);
  const landIndia = mode === "dark" ? "#262C3B" : "#EAE4D7";
  const landBd = mode === "dark" ? "#1E3036" : "#DCEAE7";
  const borderStroke = mode === "dark" ? "#454F66" : "#BDB5A6";

  const accentMap = {
    saffron: PALETTE.accent.saffron,
    teal: PALETTE.accent.teal,
    mustard: PALETTE.accent.mustard,
  };

  return (
    <svg viewBox="0 0 840 560" style={{ width: "100%", height: "100%", display: "block" }}>
      <rect
        x={0}
        y={0}
        width={840}
        height={560}
        rx={16}
        fill={mode === "dark" ? "#10141C" : "#EFECE4"}
      />
      <path
        d="M 40 70 L 310 60 L 360 110 L 395 155 L 330 220 L 315 310 L 340 415 L 285 480 L 140 500 L 40 420 Z"
        fill={landIndia}
        stroke={borderStroke}
        strokeWidth={2}
      />
      <path
        d="M 355 110 L 445 100 L 560 75 L 745 85 L 790 155 L 730 245 L 675 335 L 620 390 L 565 340 L 545 255 L 485 215 L 410 170 Z"
        fill={landIndia}
        stroke={highlightCorridor ? PALETTE.accent.saffron : borderStroke}
        strokeWidth={highlightCorridor ? 2.8 : 2}
      />
      <path
        d="M 365 170 L 430 175 L 515 215 L 555 260 L 575 345 L 595 435 L 540 455 L 480 415 L 420 435 L 355 415 L 330 320 L 345 225 Z"
        fill={landBd}
        stroke={PALETTE.accent.teal}
        strokeWidth={2.5}
      />
      <text x={155} y={255} fill={theme.muted} fontFamily={FONTS.mono} fontSize={16} fontWeight={600} letterSpacing="0.14em">
        WEST BENGAL (INDIA)
      </text>
      <text x={415} y={315} fill={PALETTE.accent.teal} fontFamily={FONTS.mono} fontSize={18} fontWeight={600} letterSpacing="0.16em">
        BANGLADESH
      </text>
      <text x={585} y={165} fill={theme.muted} fontFamily={FONTS.mono} fontSize={15} fontWeight={600} letterSpacing="0.12em">
        NORTHEAST INDIA
      </text>
      {highlightCorridor && (
        <g opacity={Math.min(1, progress * 1.4)}>
          <ellipse cx={388} cy={138} rx={44} ry={24} fill="rgba(232, 93, 63, 0.16)" stroke={PALETTE.accent.saffron} strokeWidth={2.5} strokeDasharray="6 4" />
          <text x={388} y={98} textAnchor="middle" fill={PALETTE.accent.saffron} fontFamily={FONTS.mono} fontSize={13} fontWeight={600}>
            SILIGURI CORRIDOR (22 KM)
          </text>
        </g>
      )}
      {routes.map((rt, idx) => {
        const mx = (rt.fromX + rt.toX) / 2;
        const my = Math.min(rt.fromY, rt.toY) - 42;
        const d = `M ${rt.fromX} ${rt.fromY} Q ${mx} ${my} ${rt.toX} ${rt.toY}`;
        const dashLen = 420;
        const offset = dashLen * (1 - Math.min(1, progress));
        return (
          <g key={idx}>
            <path d={d} fill="none" stroke={rt.color || PALETTE.accent.saffron} strokeWidth={3.5} strokeDasharray={rt.dashed ? "8 6" : `${dashLen}`} strokeDashoffset={rt.dashed ? 0 : offset} strokeLinecap="round" opacity={Math.min(1, progress * 1.5)} />
            {rt.label && (
              <text x={mx} y={my - 8} textAnchor="middle" fill={rt.color || PALETTE.accent.saffron} fontFamily={FONTS.mono} fontSize={13} fontWeight={600} opacity={Math.min(1, Math.max(0, (progress - 0.35) * 2))}>
                {rt.label}
              </text>
            )}
          </g>
        );
      })}
      {markers.map((m, idx) => {
        const col = accentMap[m.accent || "saffron"];
        const p = Math.min(1, Math.max(0, progress * 1.4 - idx * 0.15));
        return (
          <g key={m.id} opacity={p} transform={`translate(${m.x}, ${m.y})`}>
            <circle r={16} fill={col} opacity={0.22} />
            <circle r={7} fill={col} stroke={theme.surface} strokeWidth={2.5} />
            <rect x={14} y={-22} width={Math.max(120, m.label.length * 9.5 + 20)} height={m.sublabel ? 44 : 28} rx={6} fill={theme.surface} stroke={col} strokeWidth={1.6} />
            <text x={24} y={-4} fill={theme.ink} fontFamily={FONTS.body} fontSize={14} fontWeight={700}>
              {m.label}
            </text>
            {m.sublabel && (
              <text x={24} y={14} fill={theme.muted} fontFamily={FONTS.mono} fontSize={11.5}>
                {m.sublabel}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};
