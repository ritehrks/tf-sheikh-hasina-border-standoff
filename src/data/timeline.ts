import { CanvasMode } from "../theme/tokens";

export type SfxKind = "soft_pop" | "subtle_click" | "paper_slide" | "highlighter_swipe";

export interface TimelineBeat {
  id: number;
  from: number;
  durationInFrames: number;
  mode: CanvasMode;
  template: string;
  subtitle: string;
  source: string;
  sfx: SfxKind;
}

export const VIDEO_FPS = 30;
export const TOTAL_FRAMES = 9365;

export const TIMELINE_BEATS: TimelineBeat[] = [
  { "id": 1, "from": 0, "durationInFrames": 281, "mode": "dark", "template": "ColdOpenHookBeat", "subtitle": "Morning of Dec 28, 2026 at West Bengal's Petrapole border — a scene that shook South Asian diplomacy.", "source": "Source: The Hindu, Dec 2026", "sfx": "soft_pop" },
  { "id": 2, "from": 281, "durationInFrames": 266, "mode": "light", "template": "SplitCompareBeat", "subtitle": "Former Bangladesh PM Sheikh Hasina stood at the border to return home — and Dhaka shut the gates.", "source": "Source: The Hindu, Dec 2026", "sfx": "subtle_click" },
  { "id": 3, "from": 547, "durationInFrames": 258, "mode": "light", "template": "FactCheckCardBeat", "subtitle": "For a year, Bangladesh demanded India hand her over. So why block her when she showed up?", "source": "Source: Indian Express, Dec 2026", "sfx": "soft_pop" },
  { "id": 4, "from": 805, "durationInFrames": 302, "mode": "dark", "template": "MultiCardCollage", "subtitle": "And why are 800 stranded Indian truckers and 19,000 Indians in Bangladesh paying the price?", "source": "Source: Daily Jagran / MEA, Dec 2026", "sfx": "subtle_click" },
  { "id": 5, "from": 1107, "durationInFrames": 310, "mode": "light", "template": "ArticleHighlightBeat", "subtitle": "First public appearance in 28 months: Hasina's convoy reached Petrapole Immigration Centre around 11 AM.", "source": "Source: The Daily Star, Dec 2026", "sfx": "paper_slide" },
  { "id": 6, "from": 1417, "durationInFrames": 268, "mode": "dark", "template": "YouTubePlayerBeat", "subtitle": "Around noon, she approached the zero line — facing 10,000 troops, containers, and sandbags on Benapole's side.", "source": "Source: ANI News, Dec 2026", "sfx": "subtle_click" },
  { "id": 7, "from": 1685, "durationInFrames": 312, "mode": "light", "template": "MapSpotlightBeat", "subtitle": "Stone-pelting and crude bombs erupted across the border; Indian security escorted Hasina back to Bongaon.", "source": "Source: Hindustan Times, Dec 2026", "sfx": "soft_pop" },
  { "id": 8, "from": 1997, "durationInFrames": 261, "mode": "dark", "template": "YouTubePlayerBeat", "subtitle": "Hasina told reporters Dhaka locked the border and threw bombs — vowing to try again next month.", "source": "Source: The Hindu, Dec 2026", "sfx": "subtle_click" },
  { "id": 9, "from": 2258, "durationInFrames": 290, "mode": "light", "template": "SocialThreadBeat", "subtitle": "Her son Sajeeb Wazed Joy told Reuters another try is pointless, as clashes left 7–10+ dead.", "source": "Source: Reuters / The Daily Star, Dec 2026", "sfx": "soft_pop" },
  { "id": 10, "from": 2548, "durationInFrames": 267, "mode": "light", "template": "TimelineRibbonBeat", "subtitle": "How did it start? On Aug 5, 2024, a student uprising ended Hasina's 15-year rule and she fled to India.", "source": "Source: New Indian Express, Dec 2026", "sfx": "subtle_click" },
  { "id": 11, "from": 2815, "durationInFrames": 332, "mode": "light", "template": "PopulationWaffleBeat", "subtitle": "A Feb 2025 UN Human Rights report estimated up to 1,400 people were killed during the 2024 unrest.", "source": "Source: UN OHCHR, Feb 2025", "sfx": "soft_pop" },
  { "id": 12, "from": 3147, "durationInFrames": 342, "mode": "dark", "template": "YouTubePlayerBeat", "subtitle": "On Nov 17, 2025, Bangladesh's ICT sentenced Hasina to death in absentia for crimes against humanity.", "source": "Source: AP Archive, Nov 2025", "sfx": "subtle_click" },
  { "id": 13, "from": 3489, "durationInFrames": 216, "mode": "light", "template": "CourtVerdictDossierBeat", "subtitle": "Charges covered killings in Rangpur, Chankharpul, and Ashulia; ex-Home Minister Kamal also got death.", "source": "Source: The Daily Star, Nov 2025", "sfx": "soft_pop" },
  { "id": 14, "from": 3705, "durationInFrames": 352, "mode": "light", "template": "NewspaperClippingBeat", "subtitle": "Plus 36 years across graft cases and a missed appeal deadline. Hasina called the trial politically motivated.", "source": "Source: The Guardian / NIE, 2025–2026", "sfx": "subtle_click" },
  { "id": 15, "from": 4057, "durationInFrames": 240, "mode": "dark", "template": "ArticleHighlightBeat", "subtitle": "The UN called the verdict important for victims, but flagged fair-trial concerns and opposed the death penalty.", "source": "Source: UN OHCHR, Nov 2025", "sfx": "highlighter_swipe" },
  { "id": 16, "from": 4297, "durationInFrames": 425, "mode": "light", "template": "ParliamentHemicycleBeat", "subtitle": "In Feb 2026, with Awami League barred, BNP won 212 seats and Tarique Rahman became Prime Minister.", "source": "Source: Fitch BMI / Election Commission, Feb 2026", "sfx": "soft_pop" },
  { "id": 17, "from": 4722, "durationInFrames": 243, "mode": "light", "template": "KineticQuoteBeat", "subtitle": "Now the legal twist: when Hasina arrived at the border, why didn't Dhaka simply arrest her?", "source": "Source: Editorial Analysis, Dec 2026", "sfx": "paper_slide" },
  { "id": 18, "from": 4965, "durationInFrames": 260, "mode": "dark", "template": "AudioWaveformBeat", "subtitle": "Bangladesh's Shama Obaed Islam said Hasina's passport is revoked — she must return via the extradition treaty.", "source": "Source: The Business Standard, Dec 2026", "sfx": "subtle_click" },
  { "id": 19, "from": 5225, "durationInFrames": 298, "mode": "light", "template": "MoneyPolicyFlowBeat", "subtitle": "Analysts say Dhaka feared an uncontrolled return would mobilize banned Awami League cadres and trigger unrest.", "source": "Source: TBS / ORF, Dec 2026", "sfx": "soft_pop" },
  { "id": 20, "from": 5523, "durationInFrames": 365, "mode": "dark", "template": "YouTubePlayerBeat", "subtitle": "India's MEA spokesperson Randhir Jaiswal said voluntary return is separate from extradition — Dhaka issues travel papers.", "source": "Source: India Today Global / MEA, Dec 2026", "sfx": "subtle_click" },
  { "id": 21, "from": 5888, "durationInFrames": 272, "mode": "light", "template": "PolicyDocumentRedlineBeat", "subtitle": "Under the 2013 Extradition Treaty, Article 6 bars political-offence refusal for murder and serious crimes.", "source": "Source: MEA 2013 Extradition Treaty", "sfx": "highlighter_swipe" },
  { "id": 22, "from": 6160, "durationInFrames": 277, "mode": "light", "template": "ScorecardMatrixBeat", "subtitle": "Yet Article 8 lets India refuse if extradition seems unjust, oppressive, or not made in good faith.", "source": "Source: MEA Treaty / Extradition Act 1962", "sfx": "soft_pop" },
  { "id": 23, "from": 6437, "durationInFrames": 286, "mode": "dark", "template": "TrendLineChartBeat", "subtitle": "Ordinary people pay the real cost: India–Bangladesh bilateral trade stands at $12.36 billion a year.", "source": "Source: DGCI&S, FY 2025–26", "sfx": "paper_slide" },
  { "id": 24, "from": 6723, "durationInFrames": 350, "mode": "light", "template": "RupeeStatBarsBeat", "subtitle": "~70% of land trade passes through Petrapole–Benapole; 800+ trucks stalled, halting ₹178 crore in 2 days.", "source": "Source: The Daily Jagran, Dec 2026", "sfx": "soft_pop" },
  { "id": 25, "from": 7073, "durationInFrames": 278, "mode": "light", "template": "PriceReceiptBreakdownBeat", "subtitle": "Trucks of tomatoes, chillies, and ginger sat stranded; suspended rail freight held up 20,000 tonnes of exports.", "source": "Source: Maritime Gateway / TBS, Dec 2026", "sfx": "subtle_click" },
  { "id": 26, "from": 7351, "durationInFrames": 293, "mode": "dark", "template": "DonutBreakdownBeat", "subtitle": "Roughly 19,000 Indians — including 9,000 students — live in Bangladesh; MEA issued an urgent safety advisory.", "source": "Source: MEA, Dec 2026", "sfx": "soft_pop" },
  { "id": 27, "from": 7644, "durationInFrames": 376, "mode": "light", "template": "NewspaperClippingBeat", "subtitle": "Dhaka summoned Indian envoy Dinesh Trivedi after a 44-party meet, while NCP's Nahid Islam alleged a 'proxy war.'", "source": "Source: The Business Standard, Dec 29, 2026", "sfx": "subtle_click" },
  { "id": 28, "from": 8020, "durationInFrames": 204, "mode": "light", "template": "MapSpotlightBeat", "subtitle": "Bigger stakes lie beyond one gate: India's 4,096 km Bangladesh border is a lifeline for Northeast connectivity.", "source": "Source: Drishti IAS / Vajiram IAS, 2026", "sfx": "soft_pop" },
  { "id": 29, "from": 8224, "durationInFrames": 432, "mode": "dark", "template": "YouTubePlayerBeat", "subtitle": "The 1996 Ganga Water Treaty expired Dec 12 unrenewed — and on Dec 24 Dhaka signed a $2.3B China J-10CE jet deal.", "source": "Source: WION / ThePrint, Dec 2026", "sfx": "subtle_click" },
  { "id": 30, "from": 8656, "durationInFrames": 417, "mode": "light", "template": "TakeawayChecklistBeat", "subtitle": "India must protect strategic autonomy and legal norms — without letting one leader's case hold workers hostage.", "source": "Source: ORF / Editorial Synthesis", "sfx": "soft_pop" },
  { "id": 31, "from": 9073, "durationInFrames": 292, "mode": "dark", "template": "KineticQuoteBeat", "subtitle": "Governments come and go, but the livelihoods and peace of millions on both sides remain intertwined.", "source": "Source: Three-Five Editorial", "sfx": "paper_slide" }
];
