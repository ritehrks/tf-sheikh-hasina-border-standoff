import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Video } from "@remotion/media";
import { BeatShell } from "../components/BeatShell";
import { LockIconSvg, SaffronBracket } from "../svgs/EditorialCalloutMarks";
import { CanvasMode, FONTS, getTheme, PALETTE, SPRINGS } from "../theme/tokens";

export interface ColdOpenHookProps {
  mode: CanvasMode;
  dateTag: string;
  headline: string;
  subline: string;
  imageFile: string;
  badgeText: string;
}

export const ColdOpenHookBeat: React.FC<ColdOpenHookProps> = ({
  mode,
  dateTag,
  headline,
  subline,
  imageFile,
  badgeText,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const p = spring({ frame, fps, config: SPRINGS.gentle });
  const imgScale = interpolate(frame, [0, 260], [1.0, 1.02], { extrapolateRight: "clamp" });

  return (
    <BeatShell mode={mode}>
      <div style={{ display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 44, height: "100%", alignItems: "center" }}>
        <div style={{ transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`, opacity: p }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "8px 16px", borderRadius: 999, backgroundColor: "rgba(232, 93, 63, 0.16)", border: `1.5px solid ${PALETTE.accent.saffron}`, color: PALETTE.accent.saffron, fontFamily: FONTS.mono, fontWeight: 600, fontSize: 16, letterSpacing: "0.1em", marginBottom: 24 }}>
            {dateTag}
          </div>
          <h1 style={{ margin: 0, fontFamily: FONTS.headline, fontWeight: 700, fontSize: 64, lineHeight: 1.06, letterSpacing: "-0.025em", color: theme.ink, marginBottom: 22 }}>
            {headline}
          </h1>
          <p style={{ margin: 0, fontSize: 24, lineHeight: 1.45, color: theme.muted, maxWidth: 760 }}>
            {subline}
          </p>
        </div>
        <div style={{ position: "relative", height: 540, borderRadius: 18, overflow: "hidden", border: `2px solid ${theme.border}`, backgroundColor: theme.surface, opacity: p }}>
          <Img src={staticFile(`assets/images/${imageFile}`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${imgScale})` }} />
          <div style={{ position: "absolute", bottom: 18, left: 18, right: 18, backgroundColor: "rgba(20, 23, 31, 0.88)", border: `1px solid ${PALETTE.accent.saffron}`, color: "#F3F1EB", fontFamily: FONTS.mono, fontSize: 15, padding: "10px 14px", borderRadius: 10 }}>
            {badgeText}
          </div>
        </div>
      </div>
    </BeatShell>
  );
};

export interface SplitCompareProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  leftTag: string;
  leftTitle: string;
  leftBody: string;
  leftImage: string;
  rightTag: string;
  rightTitle: string;
  rightBody: string;
  rightImage: string;
  showSaffronBrackets?: boolean;
}

export const SplitCompareBeat: React.FC<SplitCompareProps> = ({
  mode,
  eyebrow,
  title,
  leftTag,
  leftTitle,
  leftBody,
  leftImage,
  rightTag,
  rightTitle,
  rightBody,
  rightImage,
  showSaffronBrackets = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const leftP = spring({ frame: Math.max(0, frame - 4), fps, config: SPRINGS.card });
  const rightP = spring({ frame: Math.max(0, frame - 14), fps, config: SPRINGS.card });

  const renderCard = (tag: string, cardTitle: string, body: string, img: string, accent: string, p: number, isLocked: boolean) => (
    <div style={{ flex: 1, backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderTop: `5px solid ${accent}`, borderRadius: 16, overflow: "hidden", display: "flex", flexDirection: "column", opacity: p, transform: `translateY(${interpolate(p, [0, 1], [20, 0])}px)` }}>
      <div style={{ height: 320, overflow: "hidden", position: "relative" }}>
        <Img src={staticFile(`assets/images/${img}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", top: 16, left: 16, display: "inline-flex", alignItems: "center", gap: 8, backgroundColor: "rgba(20,23,31,0.88)", color: "#F3F1EB", fontFamily: FONTS.mono, fontSize: 14, fontWeight: 600, padding: "6px 12px", borderRadius: 8 }}>
          {isLocked && <LockIconSvg size={16} color={PALETTE.accent.saffron} />}
          {tag}
        </div>
      </div>
      <div style={{ padding: "22px 26px", flex: 1 }}>
        <div style={{ fontFamily: FONTS.headline, fontSize: 28, fontWeight: 700, marginBottom: 10 }}>{cardTitle}</div>
        <div style={{ fontSize: 20, lineHeight: 1.45, color: theme.muted }}>{body}</div>
      </div>
    </div>
  );

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ display: "flex", alignItems: "stretch", gap: 22, flex: 1 }}>
        {showSaffronBrackets && <div style={{ display: "flex", alignItems: "center" }}><SaffronBracket side="left" height={240} color={PALETTE.accent.teal} /></div>}
        {renderCard(leftTag, leftTitle, leftBody, leftImage, PALETTE.accent.teal, leftP, false)}
        {renderCard(rightTag, rightTitle, rightBody, rightImage, PALETTE.accent.saffron, rightP, true)}
        {showSaffronBrackets && <div style={{ display: "flex", alignItems: "center" }}><SaffronBracket side="right" height={240} color={PALETTE.accent.saffron} /></div>}
      </div>
    </BeatShell>
  );
};

export interface FactCheckCardProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  claimLabel: string;
  claimText: string;
  realityLabel: string;
  realityText: string;
  stampText: string;
  imageFile: string;
}

export const FactCheckCardBeat: React.FC<FactCheckCardProps> = ({
  mode,
  eyebrow,
  title,
  claimLabel,
  claimText,
  realityLabel,
  realityText,
  stampText,
  imageFile,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const p1 = spring({ frame: Math.max(0, frame - 4), fps, config: SPRINGS.card });
  const p2 = spring({ frame: Math.max(0, frame - 16), fps, config: SPRINGS.card });
  const stampP = spring({ frame: Math.max(0, frame - 28), fps, config: SPRINGS.crisp });

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 36, flex: 1 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, justifyContent: "center" }}>
          <div style={{ backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderLeft: `6px solid ${PALETTE.accent.mustard}`, borderRadius: 14, padding: "24px 28px", opacity: p1, transform: `translateY(${interpolate(p1, [0, 1], [16, 0])}px)` }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 600, color: PALETTE.accent.saffron, marginBottom: 8 }}>{claimLabel}</div>
            <div style={{ fontSize: 25, fontWeight: 600, lineHeight: 1.35 }}>{claimText}</div>
          </div>
          <div style={{ backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderLeft: `6px solid ${PALETTE.accent.saffron}`, borderRadius: 14, padding: "24px 28px", opacity: p2, transform: `translateY(${interpolate(p2, [0, 1], [16, 0])}px)` }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 600, color: PALETTE.accent.teal, marginBottom: 8 }}>{realityLabel}</div>
            <div style={{ fontSize: 25, fontWeight: 600, lineHeight: 1.35 }}>{realityText}</div>
          </div>
          <div style={{ alignSelf: "flex-start", backgroundColor: PALETTE.accent.saffron, color: "#FFFFFF", fontFamily: FONTS.mono, fontWeight: 600, fontSize: 16, letterSpacing: "0.1em", padding: "10px 20px", borderRadius: 8, opacity: stampP, transform: `scale(${interpolate(stampP, [0, 1], [0.92, 1])})` }}>
            {stampText}
          </div>
        </div>
        <div style={{ borderRadius: 16, overflow: "hidden", border: `2px solid ${theme.border}`, height: "100%", opacity: p1 }}>
          <Img src={staticFile(`assets/images/${imageFile}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
    </BeatShell>
  );
};

export interface MultiCardCollageProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  cards: { metric: string; label: string; detail: string; accent: "saffron" | "mustard" | "teal" }[];
  bannerImage: string;
}

export const MultiCardCollage: React.FC<MultiCardCollageProps> = ({ mode, eyebrow, title, cards, bannerImage }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24, flex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${cards.length}, 1fr)`, gap: 22 }}>
          {cards.map((c, idx) => {
            const p = spring({ frame: Math.max(0, frame - idx * 8), fps, config: SPRINGS.card });
            const col = PALETTE.accent[c.accent];
            return (
              <div key={idx} style={{ backgroundColor: theme.surface, border: `1.5px solid ${theme.border}`, borderTop: `4px solid ${col}`, borderRadius: 14, padding: "24px 26px", opacity: p, transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)` }}>
                <div style={{ fontFamily: FONTS.mono, fontSize: 44, fontWeight: 600, color: col, fontVariantNumeric: "tabular-nums", marginBottom: 8 }}>{c.metric}</div>
                <div style={{ fontFamily: FONTS.headline, fontSize: 22, fontWeight: 700, marginBottom: 6 }}>{c.label}</div>
                <div style={{ fontSize: 17, color: theme.muted, lineHeight: 1.4 }}>{c.detail}</div>
              </div>
            );
          })}
        </div>
        <div style={{ flex: 1, borderRadius: 16, overflow: "hidden", border: `1.5px solid ${theme.border}`, minHeight: 220 }}>
          <Img src={staticFile(`assets/images/${bannerImage}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
    </BeatShell>
  );
};

export interface ArticleHighlightProps {
  mode: CanvasMode;
  eyebrow: string;
  outlet: string;
  date: string;
  headline: string;
  beforeText: string;
  highlightText: string;
  afterText: string;
  takeawayNote: string;
}

export const ArticleHighlightBeat: React.FC<ArticleHighlightProps> = ({
  mode,
  eyebrow,
  outlet,
  date,
  headline,
  beforeText,
  highlightText,
  afterText,
  takeawayNote,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const cardP = spring({ frame, fps, config: SPRINGS.card });
  const wipe = interpolate(frame, [24, 62], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <BeatShell mode={mode} eyebrow={eyebrow}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 1360, margin: "0 auto", width: "100%", opacity: cardP, transform: `translateY(${interpolate(cardP, [0, 1], [18, 0])}px)` }}>
        <div style={{ backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderRadius: 18, padding: "42px 52px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1.5px solid ${theme.border}`, paddingBottom: 16, marginBottom: 24, fontFamily: FONTS.mono, fontSize: 16 }}>
            <span style={{ fontWeight: 600, color: PALETTE.accent.saffron, letterSpacing: "0.08em" }}>{outlet.toUpperCase()}</span>
            <span style={{ color: theme.muted }}>{date}</span>
          </div>
          <h2 style={{ margin: "0 0 24px 0", fontFamily: FONTS.headline, fontSize: 38, lineHeight: 1.18, color: theme.ink }}>{headline}</h2>
          <p style={{ margin: 0, fontSize: 27, lineHeight: 1.55, color: theme.ink }}>
            {beforeText}{" "}
            <span style={{ backgroundImage: `linear-gradient(90deg, ${PALETTE.accent.mustard} ${wipe}%, transparent ${wipe}%)`, color: wipe > 30 ? "#181A1F" : theme.ink, padding: "2px 6px", borderRadius: 4, fontWeight: 600 }}>
              {highlightText}
            </span>{" "}
            {afterText}
          </p>
          <div style={{ marginTop: 28, paddingTop: 18, borderTop: `1px dashed ${theme.border}`, fontFamily: FONTS.mono, fontSize: 16, color: PALETTE.accent.teal }}>
            KEY SIGNAL: {takeawayNote}
          </div>
        </div>
      </div>
    </BeatShell>
  );
};

export interface YouTubePlayerProps {
  mode: CanvasMode;
  eyebrow: string;
  title: string;
  videoFile: string;
  channel: string;
  uploadDate: string;
  clipHeadline: string;
  calloutBadge: string;
  featuredAudioClip?: boolean;
}

export const YouTubePlayerBeat: React.FC<YouTubePlayerProps> = ({
  mode,
  eyebrow,
  title,
  videoFile,
  channel,
  uploadDate,
  clipHeadline,
  calloutBadge,
  featuredAudioClip = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const p = spring({ frame, fps, config: SPRINGS.card });

  return (
    <BeatShell mode={mode} eyebrow={eyebrow} title={title}>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.35fr 0.65fr", gap: 32, alignItems: "center", opacity: p }}>
        <div style={{ backgroundColor: "#0B0D12", borderRadius: 16, overflow: "hidden", border: `2px solid ${theme.border}`, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 18px", backgroundColor: "#141821", borderBottom: "1px solid #262C3B", fontFamily: FONTS.mono, fontSize: 14, color: "#9AA2B1" }}>
            <span>▶ {channel}</span>
            <span>{uploadDate}</span>
          </div>
          <div style={{ width: "100%", aspectRatio: "16 / 9", backgroundColor: "#000000" }}>
            <Video src={staticFile(`assets/videos/${videoFile}`)} muted={!featuredAudioClip} volume={featuredAudioClip ? 0.42 : 0} loop style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
        <div style={{ backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderLeft: `5px solid ${PALETTE.accent.saffron}`, borderRadius: 16, padding: "28px 28px", display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 600, color: PALETTE.accent.mustard, letterSpacing: "0.08em" }}>
            {featuredAudioClip ? "LIVE NEWS CLIP · AUDIO BITE" : "VERIFIED NEWS FOOTAGE"}
          </div>
          <div style={{ fontFamily: FONTS.headline, fontSize: 28, lineHeight: 1.25 }}>{clipHeadline}</div>
          <div style={{ padding: "12px 16px", borderRadius: 10, backgroundColor: mode === "dark" ? "#14171F" : "#F6F3EC", border: `1px solid ${theme.border}`, fontFamily: FONTS.mono, fontSize: 16, color: PALETTE.accent.saffron, fontWeight: 600 }}>
            {calloutBadge}
          </div>
        </div>
      </div>
    </BeatShell>
  );
};

export interface NewspaperClippingProps {
  mode: CanvasMode;
  eyebrow: string;
  masthead: string;
  date: string;
  headline: string;
  bullets: string[];
  imageFile: string;
  stamp: string;
}

export const NewspaperClippingBeat: React.FC<NewspaperClippingProps> = ({
  mode,
  eyebrow,
  masthead,
  date,
  headline,
  bullets,
  imageFile,
  stamp,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = getTheme(mode);
  const p = spring({ frame, fps, config: SPRINGS.card });

  return (
    <BeatShell mode={mode} eyebrow={eyebrow}>
      <div style={{ flex: 1, backgroundColor: theme.surface, border: `2px solid ${theme.border}`, borderRadius: 16, padding: "34px 44px", display: "flex", flexDirection: "column", opacity: p, transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `3px double ${theme.ink}`, paddingBottom: 14, marginBottom: 24 }}>
          <span style={{ fontFamily: FONTS.headline, fontSize: 28, letterSpacing: "0.06em" }}>{masthead}</span>
          <span style={{ fontFamily: FONTS.mono, fontSize: 15, color: theme.muted }}>{date}</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 36, flex: 1, alignItems: "center" }}>
          <div>
            <h2 style={{ margin: "0 0 20px 0", fontFamily: FONTS.headline, fontSize: 36, lineHeight: 1.15 }}>{headline}</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {bullets.map((b, i) => {
                const bp = spring({ frame: Math.max(0, frame - 10 - i * 8), fps, config: SPRINGS.gentle });
                return (
                  <div key={i} style={{ fontSize: 21, lineHeight: 1.4, color: theme.muted, paddingLeft: 16, borderLeft: `3px solid ${PALETTE.accent.saffron}`, opacity: bp }}>
                    {b}
                  </div>
                );
              })}
            </div>
            <div style={{ display: "inline-block", marginTop: 22, padding: "8px 16px", border: `2px solid ${PALETTE.accent.saffron}`, color: PALETTE.accent.saffron, fontFamily: FONTS.mono, fontWeight: 600, fontSize: 15, borderRadius: 6 }}>
              {stamp}
            </div>
          </div>
          <div style={{ height: 390, borderRadius: 12, overflow: "hidden", border: `1.5px solid ${theme.border}` }}>
            <Img src={staticFile(`assets/images/${imageFile}`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>
      </div>
    </BeatShell>
  );
};
