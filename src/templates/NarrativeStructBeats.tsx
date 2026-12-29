import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BeatShell } from "../components/BeatShell";
import { SaffronBracket } from "../svgs/EditorialCalloutMarks";
import { IndiaMapSvg, MapMarker, MapRoute } from "../svgs/IndiaMapSvg";
import { CanvasMode, FONTS, getTheme, PALETTE, SPRINGS } from "../theme/tokens";

export interface MapSpotlightProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  markers: MapMarker[];
  routes?: MapRoute[];
  highlightCorridor?: boolean;
  stats: { value: string; label: string }[];
  sideImage?: string;
}

export const MapSpotlightBeat: React.FC<MapSpotlightProps> = ({ mode, eyebrow, title, markers, routes = [], highlightCorridor = false, stats, sideImage }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const mapProgress = interpolate(frame, [6, 54], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ display: "grid", gridTemplateColumns: "1.35fr 0.65fr", gap: 30, flex: 1, minHeight: 0 }}>
        <div style={{ borderRadius: 16, overflow: "hidden", border: `2px solid ${theme.border}`, backgroundColor: theme.surface }}>
          <IndiaMapSvg mode={mode} markers={markers} routes={routes} progress={mapProgress} highlightCorridor={highlightCorridor} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {stats.map((s, idx) => {
            const p = spring({ frame: Math.max(0, frame - idx * 8), fps, config: SPRINGS.card });
            return (
              <div key={idx} style={{ backgroundColor: theme.surface, border: `1.5px solid ${theme.border}`, borderLeft: `5px solid ${idx % 2 === 0 ? PALETTE.accent.saffron : PALETTE.accent.teal}`, borderRadius: 12, padding: "18px 20px", opacity: p }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 32, fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>{s.value}</div>
                <div style={{ fontSize: 17, color: theme.muted, marginTop: 4 }}>{s.label}</div>
              </div>
            );
          })}
          {sideImage && (
            <div style={{ flex: 1, borderRadius: 12, overflow: "hidden", border: `1.5px solid ${theme.border}` }}>
              <Img src={staticFile(`assets/images/${sideImage}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          )}
        </div>
      </div>
    </BeatShell>
  );
};

export interface SocialThreadProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  posts: { author: string; handle: string; date: string; body: string; tag: string }[];
  bottomAlert: string;
}

export const SocialThreadBeat: React.FC<SocialThreadProps> = ({ mode, eyebrow, title, posts, bottomAlert }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 1280, margin: "0 auto", width: "100%", flex: 1, justifyContent: "center" }}>
        {posts.map((post, idx) => {
          const p = spring({ frame: Math.max(0, frame - idx * 14), fps, config: SPRINGS.card });
          return (
            <div key={idx} style={{ backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderRadius: 16, padding: "24px 28px", opacity: p, transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div>
                  <span style={{ fontFamily: FONTS.headline, fontSize: 22, fontWeight: 700 }}>{post.author}</span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 15, color: theme.muted, marginLeft: 12 }}>{post.handle} · {post.date}</span>
                </div>
                <span style={{ fontFamily: FONTS.mono, fontSize: 13, fontWeight: 600, padding: "4px 10px", borderRadius: 6, backgroundColor: idx === 0 ? "rgba(232,93,63,0.14)" : "rgba(42,140,130,0.14)", color: idx === 0 ? PALETTE.accent.saffron : PALETTE.accent.teal }}>
                  {post.tag}
                </span>
              </div>
              <div style={{ fontSize: 24, lineHeight: 1.42 }}>{post.body}</div>
            </div>
          );
        })}
        <div style={{ backgroundColor: "rgba(232, 93, 63, 0.14)", border: `1.5px solid ${PALETTE.accent.saffron}`, borderRadius: 12, padding: "16px 24px", fontFamily: FONTS.mono, fontSize: 18, fontWeight: 600, color: PALETTE.accent.saffron }}>
          {bottomAlert}
        </div>
      </div>
    </BeatShell>
  );
};

export interface TimelineRibbonProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  nodes: { date: string; heading: string; detail: string }[];
  imageFile: string;
}

export const TimelineRibbonBeat: React.FC<TimelineRibbonProps> = ({ mode, eyebrow, title, nodes, imageFile }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const lineW = interpolate(frame, [6, 48], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ display: "flex", flexDirection: "column", gap: 26, flex: 1 }}>
        <div style={{ position: "relative", paddingTop: 20 }}>
          <div style={{ height: 4, width: `${lineW}%`, backgroundColor: PALETTE.accent.saffron, borderRadius: 4, marginBottom: 22 }} />
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${nodes.length}, 1fr)`, gap: 22 }}>
            {nodes.map((n, i) => {
              const p = spring({ frame: Math.max(0, frame - 8 - i * 10), fps, config: SPRINGS.card });
              return (
                <div key={i} style={{ backgroundColor: theme.surface, border: `1.5px solid ${theme.border}`, borderRadius: 14, padding: "20px 22px", opacity: p, transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)` }}>
                  <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 600, color: PALETTE.accent.saffron, marginBottom: 6 }}>{n.date}</div>
                  <div style={{ fontFamily: FONTS.headline, fontSize: 22, fontWeight: 700, marginBottom: 6 }}>{n.heading}</div>
                  <div style={{ fontSize: 17, color: theme.muted, lineHeight: 1.4 }}>{n.detail}</div>
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ flex: 1, borderRadius: 16, overflow: "hidden", border: `1.5px solid ${theme.border}` }}>
          <Img src={staticFile(`assets/images/${imageFile}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
    </BeatShell>
  );
};

export interface CourtVerdictDossierProps {
  mode: CanvasMode;
  eyebrow: string;
  caseId: string;
  courtName: string;
  verdictDate: string;
  charges: string[];
  sentences: { person: string; role: string; outcome: string }[];
  imageFile: string;
}

export const CourtVerdictDossierBeat: React.FC<CourtVerdictDossierProps> = ({ mode, eyebrow, caseId, courtName, verdictDate, charges, sentences, imageFile }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const p = spring({ frame, fps, config: SPRINGS.card });

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={courtName}>
      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 30, flex: 1, opacity: p }}>
        <div style={{ backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderRadius: 16, padding: "26px 30px", display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: FONTS.mono, fontSize: 15, color: PALETTE.accent.saffron, fontWeight: 600 }}>
            <span>{caseId}</span>
            <span>{verdictDate}</span>
          </div>
          <div style={{ fontFamily: FONTS.headline, fontSize: 22 }}>KEY CHARGES CITED</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {charges.map((ch, i) => (
              <div key={i} style={{ fontSize: 19, color: theme.muted, paddingLeft: 14, borderLeft: `3px solid ${PALETTE.accent.mustard}` }}>{ch}</div>
            ))}
          </div>
          <div style={{ fontFamily: FONTS.headline, fontSize: 22, marginTop: 6 }}>SENTENCES DELIVERED</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {sentences.map((s, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", borderRadius: 10, backgroundColor: mode === "dark" ? "#14171F" : "#F6F3EC" }}>
                <div>
                  <span style={{ fontWeight: 700, fontSize: 18 }}>{s.person}</span>
                  <span style={{ color: theme.muted, fontSize: 15, marginLeft: 10 }}>{s.role}</span>
                </div>
                <span style={{ fontFamily: FONTS.mono, fontWeight: 600, fontSize: 15, color: PALETTE.accent.saffron }}>{s.outcome}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderRadius: 16, overflow: "hidden", border: `2px solid ${theme.border}` }}>
          <Img src={staticFile(`assets/images/${imageFile}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
    </BeatShell>
  );
};

export interface KineticQuoteProps {
  mode: CanvasMode;
  eyebrow: string;
  quote: string;
  attribution: string;
  accentNote?: string;
}

export const KineticQuoteBeat: React.FC<KineticQuoteProps> = ({ mode, eyebrow, quote, attribution, accentNote }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const p = spring({ frame, fps, config: SPRINGS.gentle });

  return (
    <BeatShell mode={mode} eyebrow={eyebrow}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 1320, margin: "0 auto", opacity: p, transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)` }}>
        <div style={{ borderLeft: `6px solid ${PALETTE.accent.saffron}`, paddingLeft: 38 }}>
          <div style={{ fontFamily: FONTS.headline, fontSize: 54, fontWeight: 700, lineHeight: 1.18, color: theme.ink, marginBottom: 24 }}>“{quote}”</div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 19, color: PALETTE.accent.saffron, fontWeight: 600 }}>— {attribution}</div>
          {accentNote && <div style={{ fontSize: 20, color: theme.muted, marginTop: 14 }}>{accentNote}</div>}
        </div>
      </div>
    </BeatShell>
  );
};

export interface AudioWaveformProps {
  mode: CanvasMode;
  eyebrow: string;
  speaker: string;
  role: string;
  quote: string;
  imageFile: string;
}

export const AudioWaveformBeat: React.FC<AudioWaveformProps> = ({ mode, eyebrow, speaker, role, quote, imageFile }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const p = spring({ frame, fps, config: SPRINGS.card });
  const bars = Array.from({ length: 32 }, (_, i) => Math.round(18 + (0.35 + 0.65 * Math.abs(Math.sin(frame * 0.14 + i * 0.45))) * 56));

  return (
    <BeatShell mode={mode} eyebrow={eyebrow}>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "0.7fr 1.3fr", gap: 40, alignItems: "center", opacity: p }}>
        <div style={{ height: 420, borderRadius: 18, overflow: "hidden", border: `2px solid ${theme.border}` }}>
          <Img src={staticFile(`assets/images/${imageFile}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div>
            <div style={{ fontFamily: FONTS.headline, fontSize: 34, fontWeight: 700 }}>{speaker}</div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 16, color: PALETTE.accent.mustard, marginTop: 4 }}>{role}</div>
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.4, fontWeight: 600 }}>“{quote}”</div>
          <div style={{ display: "flex", alignItems: "center", gap: 7, height: 84 }}>
            {bars.map((h, i) => (
              <div key={i} style={{ width: 9, height: h, borderRadius: 99, backgroundColor: i % 3 === 0 ? PALETTE.accent.saffron : PALETTE.accent.teal }} />
            ))}
          </div>
        </div>
      </div>
    </BeatShell>
  );
};

export interface MoneyPolicyFlowProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  paths: { label: string; accent: "saffron" | "teal"; steps: string[] }[];
}

export const MoneyPolicyFlowBeat: React.FC<MoneyPolicyFlowProps> = ({ mode, eyebrow, title, paths }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ display: "flex", flexDirection: "column", gap: 28, flex: 1, justifyContent: "center" }}>
        {paths.map((path, pIdx) => {
          const col = PALETTE.accent[path.accent];
          return (
            <div key={pIdx} style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <SaffronBracket side="left" height={116} color={col} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 15, fontWeight: 600, color: col, letterSpacing: "0.08em" }}>{path.label}</div>
                <div style={{ display: "grid", gridTemplateColumns: `repeat(${path.steps.length}, 1fr)`, gap: 18 }}>
                  {path.steps.map((st, sIdx) => {
                    const sp = spring({ frame: Math.max(0, frame - pIdx * 12 - sIdx * 8), fps, config: SPRINGS.card });
                    return (
                      <div key={sIdx} style={{ backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderTop: `4px solid ${col}`, borderRadius: 12, padding: "18px 20px", fontSize: 20, fontWeight: 600, lineHeight: 1.35, opacity: sp }}>
                        {st}
                      </div>
                    );
                  })}
                </div>
              </div>
              <SaffronBracket side="right" height={116} color={col} />
            </div>
          );
        })}
      </div>
    </BeatShell>
  );
};

export interface PolicyDocumentRedlineProps {
  mode: CanvasMode;
  eyebrow: string;
  documentTitle: string;
  clauseTag: string;
  struckClause: string;
  activeClause: string;
  legalNote: string;
}

export const PolicyDocumentRedlineBeat: React.FC<PolicyDocumentRedlineProps> = ({ mode, eyebrow, documentTitle, clauseTag, struckClause, activeClause, legalNote }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const p = spring({ frame, fps, config: SPRINGS.card });
  const strikeW = interpolate(frame, [20, 48], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={documentTitle}>
      <div style={{ flex: 1, backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderRadius: 16, padding: "36px 46px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 24, opacity: p }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 600, color: PALETTE.accent.saffron }}>{clauseTag}</div>
        <div style={{ position: "relative", fontSize: 27, lineHeight: 1.45, color: theme.muted }}>
          <span>{struckClause}</span>
          <div style={{ position: "absolute", left: 0, top: "50%", height: 4, width: `${strikeW}%`, backgroundColor: PALETTE.accent.crimson, borderRadius: 2 }} />
        </div>
        <div style={{ backgroundColor: "rgba(42, 140, 130, 0.12)", borderLeft: `5px solid ${PALETTE.accent.teal}`, padding: "20px 24px", borderRadius: 10, fontSize: 25, fontWeight: 600, lineHeight: 1.45 }}>
          {activeClause}
        </div>
        <div style={{ fontFamily: FONTS.mono, fontSize: 16, color: theme.muted }}>{legalNote}</div>
      </div>
    </BeatShell>
  );
};

export interface TakeawayChecklistProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  items: { number: string; heading: string; detail: string }[];
}

export const TakeawayChecklistBeat: React.FC<TakeawayChecklistProps> = ({ mode, eyebrow, title, items }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, flex: 1, justifyContent: "center" }}>
        {items.map((it, i) => {
          const p = spring({ frame: Math.max(0, frame - i * 10), fps, config: SPRINGS.card });
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 26, backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderRadius: 16, padding: "24px 30px", opacity: p, transform: `translateX(${interpolate(p, [0, 1], [-18, 0])}px)` }}>
              <div style={{ width: 58, height: 58, borderRadius: 14, backgroundColor: i === 0 ? PALETTE.accent.saffron : i === 1 ? PALETTE.accent.teal : PALETTE.accent.mustard, color: i === 2 ? "#181A1F" : "#FFFFFF", fontFamily: FONTS.mono, fontSize: 24, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {it.number}
              </div>
              <div>
                <div style={{ fontFamily: FONTS.headline, fontSize: 27, fontWeight: 700, marginBottom: 4 }}>{it.heading}</div>
                <div style={{ fontSize: 20, color: theme.muted, lineHeight: 1.4 }}>{it.detail}</div>
              </div>
            </div>
          );
        })}
      </div>
    </BeatShell>
  );
};
