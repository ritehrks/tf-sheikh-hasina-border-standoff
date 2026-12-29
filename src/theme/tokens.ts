import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const spaceGrotesk = loadSpaceGrotesk("normal", {
  weights: ["700"],
  subsets: ["latin"],
});

const plusJakartaSans = loadPlusJakartaSans("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const jetBrainsMono = loadJetBrainsMono("normal", {
  weights: ["400", "600"],
  subsets: ["latin"],
});

export const FONTS = {
  headline: spaceGrotesk.fontFamily,
  body: plusJakartaSans.fontFamily,
  mono: jetBrainsMono.fontFamily,
} as const;

export const PALETTE = {
  light: {
    canvas: "#F6F3EC",
    surface: "#FFFFFF",
    border: "#E2DDD3",
    ink: "#181A1F",
    muted: "#5E6472",
    gridDot: "rgba(24, 26, 31, 0.06)",
  },
  dark: {
    canvas: "#14171F",
    surface: "#1E222D",
    border: "#2E3444",
    ink: "#F3F1EB",
    muted: "#9AA2B1",
    gridDot: "rgba(243, 241, 235, 0.06)",
  },
  accent: {
    saffron: "#E85D3F",
    mustard: "#F2C14E",
    teal: "#2A8C82",
    crimson: "#C93B3B",
  },
} as const;

export type CanvasMode = "light" | "dark";

export const getTheme = (mode: CanvasMode) =>
  mode === "dark" ? PALETTE.dark : PALETTE.light;

export const SPRINGS = {
  gentle: { damping: 24, stiffness: 110, mass: 1 },
  crisp: { damping: 22, stiffness: 160, mass: 0.9 },
  card: { damping: 26, stiffness: 130, mass: 1 },
  bar: { damping: 28, stiffness: 95, mass: 1.1 },
} as const;

export const LAYOUT = {
  width: 1920,
  height: 1080,
  fps: 30,
  padX: 96,
  padTop: 88,
  padBottom: 146,
} as const;
