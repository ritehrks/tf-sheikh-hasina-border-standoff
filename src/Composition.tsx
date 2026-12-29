import React from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { ChannelChrome } from "./components/ChannelChrome";
import { TIMELINE_BEATS, TimelineBeat } from "./data/timeline";
import {
  ArticleHighlightBeat,
  AudioWaveformBeat,
  ColdOpenHookBeat,
  CourtVerdictDossierBeat,
  DonutBreakdownBeat,
  FactCheckCardBeat,
  KineticQuoteBeat,
  MapSpotlightBeat,
  MoneyPolicyFlowBeat,
  MultiCardCollage,
  NewspaperClippingBeat,
  ParliamentHemicycleBeat,
  PolicyDocumentRedlineBeat,
  PopulationWaffleBeat,
  PriceReceiptBreakdownBeat,
  RupeeStatBarsBeat,
  ScorecardMatrixBeat,
  SocialThreadBeat,
  SplitCompareBeat,
  TakeawayChecklistBeat,
  TimelineRibbonBeat,
  TrendLineChartBeat,
  YouTubePlayerBeat,
} from "./templates";

const renderBeat = (beat: TimelineBeat): React.ReactNode => {
  switch (beat.id) {
    case 1:
      return <ColdOpenHookBeat mode={beat.mode} dateTag="28 DECEMBER 2026 · PETRAPOLE–BENAPOLE" headline="Sheikh Hasina Walked Up to the Border — And Dhaka Locked the Gate." subline="Why the same government demanding her extradition for a year blocked her voluntary return at Zero Point." imageFile="petrapole_bsf_2025.jpg" badgeText="NORTH 24 PARGANAS, WEST BENGAL · FIRST PUBLIC APPEARANCE IN 28 MONTHS" />;
    case 2:
      return <SplitCompareBeat mode={beat.mode} eyebrow="THE BORDER PARADOX" title="Two Sides of the Zero Line on December 28" leftTag="PETRAPOLE (INDIA SIDE)" leftTitle="Sheikh Hasina Ready to Cross" leftBody="Arrived at Petrapole Immigration Centre around 11 AM, attempting a voluntary homecoming despite a death sentence." leftImage="hasina_portrait_2024.jpg" rightTag="BENAPOLE (BANGLADESH SIDE)" rightTitle="Gates Locked, Entry Refused" rightBody="Bangladesh sealed the crossing with containers, sandbags, and border guards — insisting on formal extradition only." rightImage="bgb_personnel_2026.jpg" showSaffronBrackets />;
    case 3:
      return <FactCheckCardBeat mode={beat.mode} eyebrow="DIPLOMATIC IRONY" title="Why Demand Extradition — Yet Block Voluntary Return?" claimLabel="DHAKA'S DEMAND (DEC 2024 – DEC 2026)" claimText="Repeatedly pressed New Delhi to hand over Sheikh Hasina under the bilateral extradition treaty." realityLabel="WHAT HAPPENED AT ZERO POINT (DEC 28, 2026)" realityText="When Hasina arrived voluntarily at Petrapole, Dhaka refused entry, revoked travel papers, and sealed the gate." stampText="PARADOX: EXTRADITION ONLY, NO VOLUNTARY ENTRY" imageFile="modi_hasina_2024.jpg" />;
    case 4:
      return <MultiCardCollage mode={beat.mode} eyebrow="THE HUMAN COST" title="Ordinary Citizens Caught in High-Level Geopolitics" cards={[{ metric: "800+", label: "Trucks Stranded", detail: "Stalled along Jessore Road at Petrapole ICP", accent: "saffron" }, { metric: "₹178 Cr", label: "2-Day Trade Hit", detail: "Perishables & daily border livelihoods halted", accent: "mustard" }, { metric: "19,000", label: "Indians in Bangladesh", detail: "Including 9,000 students under MEA safety alert", accent: "teal" }]} bannerImage="petrapole_trucks_queue.jpg" />;
    case 5:
      return <ArticleHighlightBeat mode={beat.mode} eyebrow="GROUND ZERO · 28 DEC 2026" outlet="The Daily Star" date="28 DECEMBER 2026" headline="Hasina's Petrapole appearance: The facts and the claims" beforeText="On Monday, Sheikh Hasina made her first public appearance in 28 months, arriving at the Petrapole border in India. Her return bid" highlightText="ended at the zero line, without setting foot on Bangladeshi soil" afterText="after standing beside an iron barricade for roughly five minutes." takeawayNote="Convoy left Kolkata at 9:58 AM -> Petrapole Immigration Centre by 11:26 AM" />;
    case 6:
      return <YouTubePlayerBeat mode={beat.mode} eyebrow="ZERO POINT FORTIFICATION" title="Heavy Barricades & 10,000 Troops on the Benapole Side" videoFile="petrapole_zero_point_barricades.mp4" channel="ANI News" uploadDate="28 DEC 2026" clipHeadline="Trucks & containers block Zero Point as Bangladesh seals the border" calloutBadge="10,000 TROOPS · 135 BGB PLATOONS DEPLOYED" />;
    case 7:
      return <MapSpotlightBeat mode={beat.mode} eyebrow="BORDER FLASHPOINT" title="Stone-Pelting, Crude Bombs & Retreat to Bongaon" markers={[{ id: "kol", label: "Kolkata", sublabel: "9:58 AM Depart", x: 265, y: 365, accent: "teal" }, { id: "pet", label: "Petrapole–Benapole", sublabel: "12:00 PM Standoff", x: 345, y: 342, accent: "saffron" }, { id: "dha", label: "Dhaka", sublabel: "All-Party Meet", x: 455, y: 295, accent: "mustard" }]} routes={[{ fromX: 265, fromY: 365, toX: 345, toY: 342, label: "85 KM CONVOY", color: "#E85D3F" }]} stats={[{ value: "3 Bombs", label: "Homemade blasts & stone-pelting reported on Benapole side" }, { value: "3:32 PM", label: "BSF helicopter returned Hasina from Bongaon to Kolkata" }]} sideImage="petrapole_bsf_2025.jpg" />;
    case 8:
      return <YouTubePlayerBeat mode={beat.mode} eyebrow="HASINA'S RESPONSE" title="“They Put Everything Under Lock and Key”" videoFile="hasina_petrapole_speech.mp4" channel="The Hindu" uploadDate="28 DEC 2026" clipHeadline="Sheikh Hasina addresses reporters at Petrapole and vows to try again next month" calloutBadge="“I WILL TRY AGAIN AND AGAIN” · LIVE BITE" featuredAudioClip />;
    case 9:
      return <SocialThreadBeat mode={beat.mode} eyebrow="MIXED SIGNALS & UNREST" title="Hasina Vows Another Bid — Her Son Calls It Pointless" posts={[{ author: "Sheikh Hasina", handle: "Petrapole Press Gaggle", date: "28 Dec 2026", body: "“They put everything under lock and key and started throwing bombs. I will announce another date and try again next month.”", tag: "VOWS RETURN" }, { author: "Sajeeb Wazed Joy", handle: "Phone Interview with Reuters", date: "28 Dec 2026", body: "“This was her main attempt to get back, and they have clearly gone all out to stop her. Another attempt soon would be pointless.”", tag: "REALITY CHECK" }]} bottomAlert="CLASHES ACROSS BANGLADESH (GOPALGANJ, MADARIPUR, DHAKA): 7–10+ KILLED, 60+ INJURED" />;
    case 10:
      return <TimelineRibbonBeat mode={beat.mode} eyebrow="HOW IT STARTED" title="From 15 Years in Power to Exile in New Delhi" nodes={[{ date: "5 AUG 2024", heading: "Ouster & Flight to India", detail: "Student-led uprising ends Sheikh Hasina's 15-year rule; she flees to India." }, { date: "8 AUG 2024", heading: "Interim Government", detail: "Muhammad Yunus sworn in as Chief Adviser; diplomatic passport revoked Aug 22." }, { date: "23 DEC 2024", heading: "First Extradition Demand", detail: "Dhaka formally asks New Delhi to return Hasina under the 2013 treaty." }]} imageFile="dhaka_student_uprising_2024.jpg" />;
    case 11:
      return <PopulationWaffleBeat mode={beat.mode} eyebrow="UN FACT-FINDING REPORT · FEB 2025" title="Scale of the July–August 2024 Crackdown" bigNumber="~1,400" unitLabel="Estimated Lives Lost in 46 Days" filledCells={88} caption="The UN Human Rights Office (OHCHR) found reasonable grounds that former security forces and ruling-party elements committed serious, systematic violations." />;
    case 12:
      return <YouTubePlayerBeat mode={beat.mode} eyebrow="THE VERDICT · 17 NOV 2025" title="ICT-1 Sentences Sheikh Hasina to Death in Absentia" videoFile="ict_verdict_dhaka_2025.mp4" channel="AP Archive" uploadDate="17 NOV 2025" clipHeadline="453-page judgment delivered live from Dhaka's International Crimes Tribunal" calloutBadge="VERDICT: DEATH SENTENCE IN ABSENTIA" />;
    case 13:
      return <CourtVerdictDossierBeat mode={beat.mode} eyebrow="CASE DOSSIER · ICT-1 DHAKA" caseId="ICT BD CASE NO. 02 OF 2025" courtName="International Crimes Tribunal-1 Verdict" verdictDate="17 NOV 2025" charges={["Killing of student Abu Sayed (Begum Rokeya University, Rangpur)", "Shooting of 6 protesters in Chankharpul, Dhaka", "Burning of 6 people to death in Ashulia + command responsibility"]} sentences={[{ person: "Sheikh Hasina", role: "Former PM (In Absentia)", outcome: "DEATH SENTENCE" }, { person: "Asaduzzaman Khan Kamal", role: "Ex-Home Minister", outcome: "DEATH SENTENCE" }, { person: "Chowdhury A. Al-Mamun", role: "Ex-IGP (State Witness)", outcome: "5 YRS PRISON" }]} imageFile="ict_dhaka_gate.jpg" />;
    case 14:
      return <NewspaperClippingBeat mode={beat.mode} eyebrow="STACKED CONVICTIONS" masthead="LEGAL RECORD · 2025–2026" date="NOV 2025 – NOV 2026" headline="36 Years in Graft Sentences & Missed Appeal Deadline" bullets={["Nov–Dec 2025: 26 years total across 4 Purbachal plot corruption cases.", "Feb 2, 2026: 10 additional years in 2 more Dhaka graft cases.", "Nov 10, 2026: ICT prosecutor declares statutory appeal deadline expired.", "Hasina's response: Dismissed proceedings as a “politically motivated charade.”"]} imageFile="hasina_portrait_2024.jpg" stamp="APPEAL WINDOW CLOSED" />;
    case 15:
      return <ArticleHighlightBeat mode={beat.mode} eyebrow="GLOBAL HUMAN RIGHTS STANCE" outlet="UN Human Rights Office (OHCHR)" date="17 NOVEMBER 2025" headline="Bangladesh: Hasina verdict is important moment for victims" beforeText="While welcoming accountability for victims, the UN stressed that proceedings must unquestionably meet" highlightText="international standards of due process and fair trial" afterText="— especially in an in-absentia capital case — adding: “We regret the imposition of the death penalty.”" takeawayNote="Human Rights Watch also flagged lack of defense representation of choice" />;
    case 16:
      return <ParliamentHemicycleBeat mode={beat.mode} eyebrow="POLITICAL SHIFT · 12 FEB 2026" title="13th Jatiya Sangsad Election: BNP Landslide" totalSeats={299} parties={[{ name: "BNP (PM Tarique Rahman)", seats: 212, color: "#2A8C82" }, { name: "Jamaat / NCP Opposition", seats: 77, color: "#F2C14E" }, { name: "Others / Independents", seats: 10, color: "#9AA2B1" }]} note="Awami League remained barred from contesting. Tarique Rahman was sworn in as Prime Minister on February 17, 2026." />;
    case 17:
      return <KineticQuoteBeat mode={beat.mode} eyebrow="THE CORE LEGAL TWIST" quote="If Dhaka wants Sheikh Hasina in custody, why didn't Bangladesh simply arrest her at the border?" attribution="The December 28 Extradition Paradox" accentNote="The answer lies in revoked travel papers, domestic street politics, and the 2013 treaty." />;
    case 18:
      return <AudioWaveformBeat mode={beat.mode} eyebrow="DHAKA'S OFFICIAL LINE" speaker="Shama Obaed Islam" role="State Minister for Foreign Affairs, Bangladesh · 27 Dec 2026" quote="Sheikh Hasina and other convicts must come through the legal process under the extradition treaty. There is no alternative." imageFile="tarique_rahman_2026.jpg" />;
    case 19:
      return <MoneyPolicyFlowBeat mode={beat.mode} eyebrow="WHY DHAKA BLOCKED THE GATE" title="Voluntary Homecoming vs. Formal Extradition" paths={[{ label: "SCENARIO A · VOLUNTARY BORDER ENTRY (DHAKA'S FEAR)", accent: "saffron", steps: ["Uncontrolled border arrival", "Mobilizes banned Awami League cadres", "Nationwide clashes & political instability"] }, { label: "SCENARIO B · FORMAL EXTRADITION (DHAKA'S DEMAND)", accent: "teal", steps: ["Government-to-government handover", "Immediate secure custody at airport", "Zero street mobilization or rally"] }]} />;
    case 20:
      return <YouTubePlayerBeat mode={beat.mode} eyebrow="NEW DELHI'S LEGAL STANCE" title="MEA Separates Voluntary Return from Extradition" videoFile="mea_jaiswal_briefing.mp4" channel="India Today Global / MEA" uploadDate="DEC 2026" clipHeadline="Randhir Jaiswal: Extradition is under legal review; travel documents are Dhaka's decision" calloutBadge="VOLUNTARY RETURN ≠ EXTRADITION" />;
    case 21:
      return <PolicyDocumentRedlineBeat mode={beat.mode} eyebrow="2013 INDIA–BANGLADESH EXTRADITION TREATY" documentTitle="Article 6: The Political Offence Limit" clauseTag="ARTICLE 6(1) & 6(2) · AMENDED 2016" struckClause="Extradition may be refused if the offence is of a political character." activeClause="EXCEPTION: Murder, incitement to murder, enforced disappearance, and serious violent offences CANNOT be shielded as political offences." legalNote="Why Article 6 alone does not give India a blanket refusal — pushing focus to Article 8." />;
    case 22:
      return <ScorecardMatrixBeat mode={beat.mode} eyebrow="INDIA'S LEGAL SHIELD · ARTICLE 8" title="Where New Delhi Retains Treaty Discretion" rows={[{ criterion: "Article 8(1) Good Faith", status: "KEY LEVER", detail: "Allows refusal if extradition appears 'unjust or oppressive' or not made in good faith.", accent: "saffron" }, { criterion: "In-Absentia Death Sentence", status: "UN FLAGGED", detail: "OHCHR & HRW raised due-process concerns over an absentia capital trial.", accent: "mustard" }, { criterion: "Extradition Act, 1962", status: "EXECUTIVE CALL", detail: "Requires magistrate inquiry and preserves Central Government final discretion.", accent: "teal" }]} />;
    case 23:
      return <TrendLineChartBeat mode={beat.mode} eyebrow="ECONOMIC FALLOUT · DGCI&S DATA" title="India–Bangladesh Bilateral Trade Is Already Cooling" points={[{ label: "FY 2021–22 (Peak)", value: 18.11, display: "$18.11B" }, { label: "FY 2024–25", value: 13.51, display: "$13.51B" }, { label: "FY 2025–26", value: 12.36, display: "$12.36B" }]} dualCurrencyTag="FY26: $12.36B (~₹1.16 LAKH CRORE) · INDIA EXPORTS $10.58B | IMPORTS $1.78B" />;
    case 24:
      return <RupeeStatBarsBeat mode={beat.mode} eyebrow="PETRAPOLE–BENAPOLE SHOCK" title="When One Border Gate Locks, West Bengal Pays Immediately" bars={[{ label: "Share of India–Bangladesh Land Trade", valueText: "~70%", pct: 70, accent: "teal" }, { label: "Average Daily Trade via Petrapole ICP", valueText: "₹89 Cr / day", pct: 62, accent: "mustard" }, { label: "Direct 2-Day Halt Loss (Dec 27–28, 2026)", valueText: "₹178 Cr ($1.90M)", pct: 88, accent: "saffron" }]} dualCurrencyNote="800+ GOODS TRUCKS STRANDED · MINIMUM 1-WEEK CLEARANCE BACKLOG AFTER REOPENING" />;
    case 25:
      return <PriceReceiptBreakdownBeat mode={beat.mode} eyebrow="WORKERS, FARMERS & RAIL FREIGHT" title="Who Bears the Real Cost of the Standoff?" receiptHeader="BORDER LIVELIHOOD IMPACT LEDGER · 27–28 DEC 2026" lines={[{ item: "Perishable Trucks (Tomatoes, Green Chillies, Ginger)", impact: "STRANDED AT BHOMRA & PETRAPOLE" }, { item: "Darshana–Gede Rail Freight Suspension", impact: "8 TRAINS · 20,000 TONNES STUCK" }, { item: "Bilateral Passenger Trains (Maitree / Bandhan / Mitali)", impact: "SUSPENDED SINCE JULY 2024" }, { item: "Daily Wage Loaders & Clearing Agents", impact: "ZERO INCOME DURING CLOSURE" }]} totalLabel="2-DAY DIRECT TRADE DISRUPTION" totalValue="₹178 CR ($1.90M)" />;
    case 26:
      return <DonutBreakdownBeat mode={beat.mode} eyebrow="CITIZEN SAFETY FIRST" title="19,000 Indians Living & Studying in Bangladesh" centerBig="19,000" centerLabel="INDIAN NATIONALS" primaryPct={47} primaryLabel="9,000 Indian Students (Medical & University Campuses)" secondaryLabel="~10,000 Workers, Professionals & Residents" advisoryBox="MEA urged all Indians to restrict movement and avoid protests; students advised not to leave campus/hostel premises if unrest escalates. 24×7 helplines active across 5 posts." />;
    case 27:
      return <NewspaperClippingBeat mode={beat.mode} eyebrow="DIPLOMATIC ESCALATION · 28–29 DEC 2026" masthead="DHAKA–NEW DELHI FLASHPOINT" date="29 DECEMBER 2026" headline="Dhaka Summons Indian Envoy; 44 Parties Criticize New Delhi" bullets={["Dec 29: Bangladesh MoFA summons Indian High Commissioner Dinesh Trivedi over Petrapole.", "Dec 28: PM Tarique Rahman chairs 44-party meet condemning alleged facilitation.", "NCP Convener Nahid Islam warns of a 'proxy war'; Islamist group threatens Dec 31 mission siege."]} imageFile="tarique_rahman_2026.jpg" stamp="TIES UNDER STRAIN" />;
    case 28:
      return <MapSpotlightBeat mode={beat.mode} eyebrow="STRATEGIC GEOGRAPHY" title="4,096 KM Border & India's Northeast Lifeline" highlightCorridor markers={[{ id: "kol2", label: "Kolkata", x: 265, y: 365, accent: "teal" }, { id: "sil", label: "Siliguri Corridor", sublabel: "22 km bottleneck", x: 388, y: 138, accent: "saffron" }, { id: "agt", label: "Agartala (Tripura)", sublabel: "450 km via BD", x: 565, y: 295, accent: "mustard" }]} routes={[{ fromX: 265, fromY: 365, toX: 565, toY: 295, label: "TRANSIT: 450 KM vs 1,600 KM", color: "#2A8C82" }]} stats={[{ value: "4,096 km", label: "India's longest international land border (561 km unfenced in WB)" }, { value: "$8 Billion", label: "Indian Lines of Credit & transit infrastructure invested in Bangladesh" }]} sideImage="india_bangladesh_fence.jpg" />;
    case 29:
      return <YouTubePlayerBeat mode={beat.mode} eyebrow="REGIONAL SHIFTS · DEC 2026" title="Ganga Treaty Expires — China Signs $2.3B Jet Deal" videoFile="wion_bangladesh_j10ce.mp4" channel="WION Defence Pulse" uploadDate="24 DEC 2026" clipHeadline="1996 Ganga Water Treaty expired Dec 12 unrenewed; Dhaka signs $2.3B deal for 20 Chinese J-10CE jets" calloutBadge="DEC 12: GANGA TREATY EXPIRED · DEC 24: 20 J-10CE JETS" />;
    case 30:
      return <TakeawayChecklistBeat mode={beat.mode} eyebrow="THE WAY FORWARD" title="Three Grounded Priorities for India" items={[{ number: "01", heading: "Protect Strategic Autonomy & Rule of Law", detail: "Keep the extradition review strictly legal under Treaty Article 8 without diplomatic theatrics." }, { number: "02", heading: "Shield Workers, Farmers & 19,000 Indians", detail: "Keep Petrapole–Benapole trade, rail freight, and student safety insulated from political standoffs." }, { number: "03", heading: "Engage 17 Crore Neighbors Beyond One Leader", detail: "Rebuild sober working ties with Dhaka on water sharing, Northeast transit, and regional stability." }]} />;
    default:
      return <KineticQuoteBeat mode={beat.mode} eyebrow="FINAL THOUGHT" quote="Governments come and go, but the livelihoods and peace of millions on both sides of the border remain forever intertwined." attribution="THREE·FIVE" accentNote="Subscribe for grounded, chill breakdowns of Indian & South Asian affairs." />;
  }
};

export const SheikhHasinaStandoff: React.FC = () => {
  const frame = useCurrentFrame();
  const activeBeat =
    TIMELINE_BEATS.find((b) => frame >= b.from && frame < b.from + b.durationInFrames) ||
    TIMELINE_BEATS[TIMELINE_BEATS.length - 1];

  return (
    <AbsoluteFill>
      <Audio src={staticFile("audio/voiceover.mp3")} volume={1.0} />
      <Audio src={staticFile("audio/music_score.mp3")} volume={0.14} />

      {TIMELINE_BEATS.map((beat) => (
        <Sequence key={beat.id} from={beat.from} durationInFrames={beat.durationInFrames}>
          {renderBeat(beat)}
          <Audio src={staticFile(`audio/sfx/${beat.sfx}.wav`)} volume={0.22} />
        </Sequence>
      ))}

      <ChannelChrome mode={activeBeat.mode} source={activeBeat.source} subtitle={activeBeat.subtitle} />
    </AbsoluteFill>
  );
};
