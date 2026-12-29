# Step 3: Visual Format & Animation Plan (`three-five-studio-bank`)

## Bank & Design Architecture
- **Component Source:** Live catalog verified from `ritehrks/three-five-studio-bank` (`main` branch).
- **Templates Used:** **22 distinct Remotion v4 templates** + `IndiaMapSvg.tsx`, `IndianContextIcons.tsx`, `EditorialCalloutMarks.tsx` + locked `tokens.ts` and `ChannelChrome.tsx`.
- **Custom One-Off Templates Needed:** **0** (every beat maps cleanly to a verified bank template).
- **Back-to-Back Repeats:** **0** across all 31 beats.
- **Canvas Balance (60 / 35 / 5 Rule):** **19 Light (`#F6F3EC`, 61%)** / **12 Dark (`#14171F`, 39%)** alternating every 1 to 2 beats.
- **Motion Discipline:** Strict `30fps`, damped springs (`SPRINGS` from `tokens.ts`), zero screen shake, zero random zoom, zero heavy SVG turbulence/blur filters.

---

## Beat-by-Beat Visual Plan (31 Beats)

| Beat | Time | Canvas | Bank Template (`src/templates/...`) | Assets / SVGs | Visual Focus & Animation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **01** | 0:00–0:08 | Dark | `ColdOpenHookBeat.tsx` | `petrapole_bsf_2025.jpg` | Date stamp (`28 DEC 2026`), Petrapole border headline, subtle editorial framing |
| **02** | 0:08–0:16 | Light | `SplitCompareBeat.tsx` | `hasina_portrait_2024.jpg`, `bgb_personnel_2026.jpg` | Left: Hasina at border ready to cross; Right: Bangladesh shuts the gates |
| **03** | 0:16–0:24 | Light | `FactCheckCardBeat.tsx` | `modi_hasina_2024.jpg` | Paradox card: "Demanded extradition for 1 yr" vs. "Blocked voluntary entry" |
| **04** | 0:24–0:32 | Dark | `MultiCardCollage.tsx` | `petrapole_trucks_queue.jpg`, `south_block_delhi.jpg` | 3-card human-cost hook: 800+ trucks, ₹178 Cr halted, 19,000 Indians |
| **05** | 0:32–0:40 | Light | `ArticleHighlightBeat.tsx` | `daily_star_petrapole` | *The Daily Star* (Dec 28) mustard highlighter wipe on "ended at the zero line" |
| **06** | 0:40–0:49 | Dark | `YouTubePlayerBeat.tsx` | `petrapole_zero_point_barricades.mp4` | *ANI News* Zero Point barricades clip + 10,000 troops / 135 BGB platoons pill |
| **07** | 0:49–0:58 | Light | `MapSpotlightBeat.tsx` | `IndiaMapSvg.tsx`, `petrapole_bsf_2025.jpg` | Petrapole–Benapole border marker -> retreat path to Bongaon & Kolkata |
| **08** | 0:58–1:06 | Dark | `YouTubePlayerBeat.tsx` | `hasina_petrapole_speech.mp4` | *The Hindu* Dec 28 speech clip + Hasina quote badge ("will try again next month") |
| **09** | 1:06–1:15 | Light | `SocialThreadBeat.tsx` | `daily_star_petrapole` | Two-post contrast: Hasina vow vs. Sajeeb Wazed Joy ("pointless") + 7–10+ dead |
| **10** | 1:15–1:24 | Light | `TimelineRibbonBeat.tsx` | `dhaka_student_uprising_2024.jpg`, `aug5_pmo_crowd_2024.jpg` | 3-node ribbon: Aug 5, 2024 Ouster -> Aug 8 Interim Govt -> Dec 23 Extradition Request |
| **11** | 1:24–1:33 | Light | `PopulationWaffleBeat.tsx` | `dhaka_student_uprising_2024.jpg` | UN OHCHR (Feb 2025) 10×10 waffle grid highlighting up to 1,400 killed in 46 days |
| **12** | 1:33–1:42 | Dark | `YouTubePlayerBeat.tsx` | `ict_verdict_dhaka_2025.mp4` | *AP Archive* Nov 17, 2025 Dhaka ICT verdict clip + "IN ABSENTIA" stamp |
| **13** | 1:42–1:51 | Light | `CourtVerdictDossierBeat.tsx` | `ict_dhaka_gate.jpg` | ICT-1 Case Dossier: Abu Sayed, Chankharpul (6), Ashulia (6); Hasina & Kamal death; Mamun 5 yrs |
| **14** | 1:51–2:00 | Light | `NewspaperClippingBeat.tsx` | `hasina_portrait_2024.jpg` | Stacked graft sentences (36 yrs total) + missed Nov 10 appeal deadline + Hasina rebuttal |
| **15** | 2:00–2:09 | Dark | `ArticleHighlightBeat.tsx` | `ohchr_verdict_2025` | UN OHCHR press release: "important moment for victims" vs. fair-trial & death-penalty concern |
| **16** | 2:09–2:18 | Light | `ParliamentHemicycleBeat.tsx` | `jatiya_sangsad_dhaka.jpg` | Feb 12, 2026 Election Hemicycle: BNP 212 seats, Opposition 77, AL Barred -> PM Tarique Rahman |
| **17** | 2:18–2:27 | Light | `KineticQuoteBeat.tsx` | `petrapole_checkpost.jpg` | Clean kinetic pivot question: "Why didn't Dhaka just arrest her at the border?" |
| **18** | 2:27–2:36 | Dark | `AudioWaveformBeat.tsx` | `tarique_rahman_2026.jpg` | Shama Obaed Islam quote waveform: revoked passport, "must come via extradition treaty" |
| **19** | 2:36–2:45 | Light | `MoneyPolicyFlowBeat.tsx` | `jatiya_sangsad_dhaka.jpg` | Political Risk Flow: Voluntary Entry -> Street Mobilization vs. Extradition -> Controlled Custody |
| **20** | 2:45–2:54 | Dark | `YouTubePlayerBeat.tsx` | `mea_jaiswal_briefing.mp4` | *India Today Global* Randhir Jaiswal clip: voluntary return != extradition; travel docs = Dhaka |
| **21** | 2:54–3:03 | Light | `PolicyDocumentRedlineBeat.tsx` | `south_block_delhi.jpg` | 2013 Treaty **Article 6** redline: political-offence exception struck out for murder/serious crimes |
| **22** | 3:03–3:12 | Light | `ScorecardMatrixBeat.tsx` | `south_block_delhi.jpg` | 2013 Treaty **Article 8** legal matrix: Good Faith, Unjust/Oppressive, In-Absentia Fair Trial |
| **23** | 3:12–3:21 | Dark | `TrendLineChartBeat.tsx` | — | Bilateral Trade Line Chart: FY22 $18.11B -> FY25 $13.51B -> FY26 $12.36B |
| **24** | 3:21–3:30 | Light | `RupeeStatBarsBeat.tsx` | `petrapole_trucks_queue.jpg` | Petrapole–Benapole Shock Bars: 70% land share, ₹89 Cr/day, ₹178 Cr 2-day loss, 800+ trucks |
| **25** | 3:30–3:39 | Light | `PriceReceiptBreakdownBeat.tsx` | `petrapole_trucks_queue.jpg` | Border Worker & Farmer Loss Receipt: tomatoes/chillies/ginger + 20,000t rail cargo stuck |
| **26** | 3:39–3:48 | Dark | `DonutBreakdownBeat.tsx` | `mea_advisory_dec28` | 19,000 Indians in Bangladesh (9,000 students + 10,000 workers/residents) + MEA Advisory badge |
| **27** | 3:48–3:57 | Light | `NewspaperClippingBeat.tsx` | `tarique_rahman_2026.jpg` | Dec 28–29 Escalation: 44-party meet, envoy Dinesh Trivedi summoned, Nahid Islam "proxy war" |
| **28** | 3:57–4:06 | Light | `MapSpotlightBeat.tsx` | `IndiaMapSvg.tsx`, `india_bangladesh_fence.jpg` | 4,096 km border, Siliguri Corridor, Northeast connectivity (1,600 km -> 450 km transit) |
| **29** | 4:06–4:15 | Dark | `YouTubePlayerBeat.tsx` | `wion_bangladesh_j10ce.mp4`, `farakka_barrage_ganga.jpg`, `j10ce_fighter_jet.jpg` | *WION* J-10CE clip + side chips: Dec 12 Ganga Treaty expiry & Dec 24 $2.3B 20-jet China deal |
| **30** | 4:15–4:24 | Light | `TakeawayChecklistBeat.tsx` | `modi_hasina_2024.jpg` | 3-point policy takeaway: Strategic autonomy, worker protection, people-to-people ties |
| **31** | 4:24–4:33 | Dark | `KineticQuoteBeat.tsx` | `india_bangladesh_fence.jpg` | Closing editorial takeaway over subtle dark slate canvas |

---

## 4 Concrete Upgrade Ideas Before Step 4 Build
1. **Live Audio Bite on Beat 08 (`hasina_petrapole_speech.mp4`):** Instead of muting all 5 YouTube clips, we can keep a clean 2.5-second ducked audio snippet of Sheikh Hasina's own voice at Petrapole (*"Definitely, I will go back"*) right before the Hindi narrator resumes — it adds huge documentary authenticity without breaking chill pacing.
2. **Animated "Locked Gate" Visual Cue in Beat 02 & Beat 19:** Use `EditorialCalloutMarks.tsx` saffron highlight brackets on the left/right split cards so the viewer immediately sees the contrast between *"Extradition Demand"* and *"Border Denied"* in under 2 seconds.
3. **Dual-Currency Callouts (`₹` + `$`) on Beats 23–25:** Show both INR (`₹178 Cr` 2-day loss, `₹1.16 Lakh Cr` annual trade) and USD (`$12.36B`) cleanly in `JetBrains Mono` so Indian viewers immediately feel the real-world scale.
4. **Silent 0.35s Breath Buffers Between Act Pivots (Beats 04→05, 16→17, 22→23):** Keep zero chapter cards, but let a crisp soft paper-slide SFX bridge the 3 natural narrative turns (Standoff -> Backstory -> Legal Paradox -> Economic & Strategic Fallout) so the 4.5-minute runtime feels effortless to watch.
