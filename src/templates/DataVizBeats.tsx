import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BeatShell } from "../components/BeatShell";
import { CanvasMode, FONTS, getTheme, PALETTE, SPRINGS } from "../theme/tokens";

export interface PopulationWaffleProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  bigNumber: string;
  unitLabel: string;
  filledCells: number;
  caption: string;
}

export const PopulationWaffleBeat: React.FC<PopulationWaffleProps> = ({ mode, eyebrow, title, bigNumber, unitLabel, filledCells, caption }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const reveal = interpolate(frame, [6, 54], [0, filledCells], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p = spring({ frame, fps, config: SPRINGS.card });

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 44, flex: 1, alignItems: "center" }}>
        <div style={{ opacity: p }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 82, fontWeight: 600, color: PALETTE.accent.saffron, fontVariantNumeric: "tabular-nums" }}>{bigNumber}</div>
          <div style={{ fontFamily: FONTS.headline, fontSize: 30, marginBottom: 14 }}>{unitLabel}</div>
          <div style={{ fontSize: 21, color: theme.muted, lineHeight: 1.48 }}>{caption}</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 10, backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderRadius: 16, padding: 28 }}>
          {Array.from({ length: 100 }, (_, i) => {
            const active = i < reveal;
            return <div key={i} style={{ aspectRatio: "1 / 1", borderRadius: 6, backgroundColor: active ? PALETTE.accent.saffron : theme.border, opacity: active ? 1 : 0.45 }} />;
          })}
        </div>
      </div>
    </BeatShell>
  );
};

export interface ParliamentHemicycleProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  totalSeats: number;
  parties: { name: string; seats: number; color: string }[];
  note: string;
}

export const ParliamentHemicycleBeat: React.FC<ParliamentHemicycleProps> = ({ mode, eyebrow, title, totalSeats, parties, note }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const prog = interpolate(frame, [4, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const dots: { x: number; y: number; color: string }[] = [];
  const totalDots = 120;
  const partyCounts = parties.map((pt) => Math.round((pt.seats / totalSeats) * totalDots));
  const dotColors: string[] = [];
  parties.forEach((pt, i) => {
    for (let k = 0; k < partyCounts[i]; k++) dotColors.push(pt.color);
  });
  while (dotColors.length < totalDots) dotColors.push(theme.border);

  const rows = [16, 20, 24, 28, 32];
  let idx = 0;
  rows.forEach((count, rIdx) => {
    const radius = 140 + rIdx * 36;
    for (let j = 0; j < count; j++) {
      const angle = Math.PI - (j / (count - 1)) * Math.PI;
      dots.push({ x: 420 + Math.cos(angle) * radius, y: 355 - Math.sin(angle) * radius, color: dotColors[idx] || theme.border });
      idx++;
    }
  });

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ display: "grid", gridTemplateColumns: "1.25fr 0.75fr", gap: 36, flex: 1, alignItems: "center" }}>
        <div style={{ backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderRadius: 16, padding: 20 }}>
          <svg viewBox="0 0 840 390" style={{ width: "100%", height: "auto", display: "block" }}>
            {dots.map((d, i) => (
              <circle key={i} cx={d.x} cy={d.y} r={7} fill={d.color} opacity={i / dots.length <= prog ? 1 : 0.12} />
            ))}
            <text x={420} y={330} textAnchor="middle" fill={theme.ink} fontFamily={FONTS.mono} fontSize={30} fontWeight={600}>
              {totalSeats} SEATS
            </text>
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {parties.map((pt, i) => {
            const p = spring({ frame: Math.max(0, frame - i * 8), fps, config: SPRINGS.card });
            return (
              <div key={i} style={{ backgroundColor: theme.surface, border: `1.5px solid ${theme.border}`, borderLeft: `6px solid ${pt.color}`, borderRadius: 12, padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", opacity: p }}>
                <span style={{ fontSize: 20, fontWeight: 700 }}>{pt.name}</span>
                <span style={{ fontFamily: FONTS.mono, fontSize: 24, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{pt.seats}</span>
              </div>
            );
          })}
          <div style={{ fontSize: 18, color: theme.muted, lineHeight: 1.45, marginTop: 6 }}>{note}</div>
        </div>
      </div>
    </BeatShell>
  );
};

export interface ScorecardMatrixProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  rows: { criterion: string; status: string; detail: string; accent: "saffron" | "teal" | "mustard" }[];
}

export const ScorecardMatrixBeat: React.FC<ScorecardMatrixProps> = ({ mode, eyebrow, title, rows }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, flex: 1, justifyContent: "center" }}>
        {rows.map((r, i) => {
          const p = spring({ frame: Math.max(0, frame - i * 8), fps, config: SPRINGS.card });
          const col = PALETTE.accent[r.accent];
          return (
            <div key={i} style={{ display: "grid", gridTemplateColumns: "0.32fr 0.2fr 0.48fr", gap: 20, alignItems: "center", backgroundColor: theme.surface, border: `1.5px solid ${theme.border}`, borderRadius: 14, padding: "20px 26px", opacity: p }}>
              <div style={{ fontFamily: FONTS.headline, fontSize: 23, fontWeight: 700 }}>{r.criterion}</div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 600, padding: "6px 12px", borderRadius: 8, textAlign: "center", backgroundColor: `${col}22`, color: col }}>{r.status}</div>
              <div style={{ fontSize: 19, color: theme.muted, lineHeight: 1.38 }}>{r.detail}</div>
            </div>
          );
        })}
      </div>
    </BeatShell>
  );
};

export interface TrendLineChartProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  points: { label: string; value: number; display: string }[];
  dualCurrencyTag: string;
}

export const TrendLineChartBeat: React.FC<TrendLineChartProps> = ({ mode, eyebrow, title, points, dualCurrencyTag }) => {
  const frame = useCurrentFrame();
  const theme = getTheme(mode);
  const draw = interpolate(frame, [6, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const maxV = Math.max(...points.map((pt) => pt.value)) * 1.15;
  const coords = points.map((pt, i) => ({ ...pt, x: 120 + (i / Math.max(1, points.length - 1)) * 960, y: 370 - (pt.value / maxV) * 290 }));
  const d = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ flex: 1, backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderRadius: 16, padding: 24 }}>
          <svg viewBox="0 0 1200 430" style={{ width: "100%", height: "100%" }}>
            {[0.25, 0.5, 0.75, 1].map((g, idx) => (
              <line key={idx} x1={80} x2={1120} y1={370 - g * 290} y2={370 - g * 290} stroke={theme.border} strokeDasharray="6 6" />
            ))}
            <path d={d} fill="none" stroke={PALETTE.accent.saffron} strokeWidth={5} strokeLinecap="round" strokeDasharray={1400} strokeDashoffset={1400 * (1 - draw)} />
            {coords.map((c, i) => (
              <g key={i} opacity={draw > i * 0.25 ? 1 : 0}>
                <circle cx={c.x} cy={c.y} r={9} fill={PALETTE.accent.mustard} stroke={theme.surface} strokeWidth={3} />
                <text x={c.x} y={c.y - 20} textAnchor="middle" fill={theme.ink} fontFamily={FONTS.mono} fontSize={22} fontWeight={600}>{c.display}</text>
                <text x={c.x} y={408} textAnchor="middle" fill={theme.muted} fontFamily={FONTS.mono} fontSize={18}>{c.label}</text>
              </g>
            ))}
          </svg>
        </div>
        <div style={{ alignSelf: "flex-start", fontFamily: FONTS.mono, fontSize: 18, fontWeight: 600, color: PALETTE.accent.mustard, backgroundColor: theme.surface, border: `1.5px solid ${theme.border}`, padding: "10px 20px", borderRadius: 10 }}>
          {dualCurrencyTag}
        </div>
      </div>
    </BeatShell>
  );
};

export interface RupeeStatBarsProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  bars: { label: string; valueText: string; pct: number; accent: "saffron" | "teal" | "mustard" }[];
  dualCurrencyNote: string;
}

export const RupeeStatBarsBeat: React.FC<RupeeStatBarsProps> = ({ mode, eyebrow, title, bars, dualCurrencyNote }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, flex: 1, justifyContent: "center" }}>
        {bars.map((b, i) => {
          const p = spring({ frame: Math.max(0, frame - i * 8), fps, config: SPRINGS.bar });
          const col = PALETTE.accent[b.accent];
          return (
            <div key={i} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontSize: 22, fontWeight: 700 }}>{b.label}</span>
                <span style={{ fontFamily: FONTS.mono, fontSize: 26, fontWeight: 600, color: col, fontVariantNumeric: "tabular-nums" }}>{b.valueText}</span>
              </div>
              <div style={{ height: 24, borderRadius: 99, backgroundColor: theme.border, overflow: "hidden" }}>
                <div style={{ width: `${b.pct * p}%`, height: "100%", borderRadius: 99, backgroundColor: col }} />
              </div>
            </div>
          );
        })}
        <div style={{ marginTop: 10, fontFamily: FONTS.mono, fontSize: 17, color: theme.muted, padding: "12px 18px", backgroundColor: theme.surface, border: `1.5px solid ${theme.border}`, borderRadius: 10 }}>
          {dualCurrencyNote}
        </div>
      </div>
    </BeatShell>
  );
};

export interface PriceReceiptBreakdownProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  receiptHeader: string;
  lines: { item: string; impact: string }[];
  totalLabel: string;
  totalValue: string;
}

export const PriceReceiptBreakdownBeat: React.FC<PriceReceiptBreakdownProps> = ({ mode, eyebrow, title, receiptHeader, lines, totalLabel, totalValue }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const p = spring({ frame, fps, config: SPRINGS.card });

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ maxWidth: 1020, margin: "0 auto", width: "100%", backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderRadius: 16, padding: "32px 42px", opacity: p }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 600, letterSpacing: "0.1em", color: PALETTE.accent.saffron, borderBottom: `2px dashed ${theme.border}`, paddingBottom: 14, marginBottom: 18 }}>
          {receiptHeader}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {lines.map((l, i) => {
            const lp = spring({ frame: Math.max(0, frame - 8 - i * 8), fps, config: SPRINGS.gentle });
            return (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 22, opacity: lp }}>
                <span>{l.item}</span>
                <span style={{ fontFamily: FONTS.mono, fontWeight: 600, color: theme.ink }}>{l.impact}</span>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 24, paddingTop: 18, borderTop: `2px solid ${theme.ink}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: FONTS.headline, fontSize: 26 }}>{totalLabel}</span>
          <span style={{ fontFamily: FONTS.mono, fontSize: 30, fontWeight: 600, color: PALETTE.accent.saffron }}>{totalValue}</span>
        </div>
      </div>
    </BeatShell>
  );
};

export interface DonutBreakdownProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  centerBig: string;
  centerLabel: string;
  primaryPct: number;
  primaryLabel: string;
  secondaryLabel: string;
  advisoryBox: string;
}

export const DonutBreakdownBeat: React.FC<DonutBreakdownProps> = ({ mode, eyebrow, title, centerBig, centerLabel, primaryPct, primaryLabel, secondaryLabel, advisoryBox }) => {
  const frame = useCurrentFrame();
  const theme = getTheme(mode);
  const draw = interpolate(frame, [6, 48], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const r = 138;
  const circ = 2 * Math.PI * r;
  const arc = circ * (primaryPct / 100) * draw;

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 40, flex: 1, alignItems: "center" }}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <svg width={360} height={360} viewBox="0 0 360 360">
            <circle cx={180} cy={180} r={r} fill="none" stroke={PALETTE.accent.teal} strokeWidth={34} opacity={0.35} />
            <circle cx={180} cy={180} r={r} fill="none" stroke={PALETTE.accent.saffron} strokeWidth={34} strokeDasharray={`${arc} ${circ}`} transform="rotate(-90 180 180)" strokeLinecap="round" />
            <text x={180} y={176} textAnchor="middle" fill={theme.ink} fontFamily={FONTS.mono} fontSize={44} fontWeight={600}>{centerBig}</text>
            <text x={180} y={208} textAnchor="middle" fill={theme.muted} fontFamily={FONTS.mono} fontSize={16}>{centerLabel}</text>
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 23, fontWeight: 600 }}>
            <span style={{ width: 16, height: 16, borderRadius: 4, backgroundColor: PALETTE.accent.saffron, display: "inline-block" }} />
            {primaryLabel}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 23, fontWeight: 600 }}>
            <span style={{ width: 16, height: 16, borderRadius: 4, backgroundColor: PALETTE.accent.teal, display: "inline-block" }} />
            {secondaryLabel}
          </div>
          <div style={{ marginTop: 12, backgroundColor: theme.surface, border: `2px solid ${PALETTE.accent.mustard}`, borderRadius: 14, padding: "22px 26px", fontSize: 20, lineHeight: 1.45 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 600, color: PALETTE.accent.mustard, marginBottom: 8 }}>MEA OFFICIAL ADVISORY · 28 DEC 2026</div>
            {advisoryBox}
          </div>
        </div>
      </div>
    </BeatShell>
  );
};
