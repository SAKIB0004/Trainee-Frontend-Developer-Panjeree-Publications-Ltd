import { useState, useRef, useEffect } from "react";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const CQ = {
  subject: "পদার্থবিজ্ঞান",
  chapter: "অধ্যায় ৪ · কাজ, শক্তি ও ক্ষমতা",
  stem: {
    bangla: `আরিফ একটি ৫ কেজি ভরের বাক্স মেঝে থেকে ২ মিটার উপরে তুলল। তারপর বাক্সটিকে ঐ উচ্চতায় ধরে রেখে ৩ মিটার সামনে হেঁটে গেল। অবশেষে সে বাক্সটি আলতো করে মেঝেতে নামিয়ে রাখল।`,
    english: "Arif lifted a 5 kg box 2 metres from the floor, then walked 3 metres forward while holding it at that height, and finally gently placed it back on the floor.",
  },
  parts: [
    {
      id: "ka", label: "ক", marks: 1,
      type: "জ্ঞানমূলক", typeEn: "Knowledge",
      color: "#0d9488", bg: "#f0fdfa", border: "#99f6e4",
      badge: "ধারণা স্পষ্ট", badgeEn: "Concept Clear",
      question: "কাজের সংজ্ঞা লেখো।",
      questionEn: "Write the definition of work.",
      scaffolds: [
        { label: "মূল শব্দ", icon: "🔑", content: "বল, সরণ, কোণ — এই তিনটি শব্দ অবশ্যই থাকতে হবে।" },
        { label: "সূত্র", icon: "📐", content: "W = F × d × cos θ" },
        { label: "উদ্দীপকের লাইন", icon: "📖", content: "আরিফ বাক্স তুলল — এখানে বল ও সরণ একই দিকে।" },
      ],
      keyPoints: [
        "বল প্রয়োগের ফলে বস্তুর সরণ হলে কাজ সম্পন্ন হয়।",
        "কাজ = বল × সরণ × cos θ",
        "কাজের SI একক হলো জুল (J)।",
      ],
      modelAnswer: "কোনো বস্তুর উপর বল প্রয়োগ করলে যদি বলের দিকে বস্তুর সরণ ঘটে, তবে বলটি কাজ করে বলা হয়। কাজ = F · d · cosθ। এর একক জুল।",
      structure: ["সংজ্ঞা বাক্য", "গাণিতিক সূত্র", "একক উল্লেখ"],
    },
    {
      id: "kha", label: "খ", marks: 2,
      type: "অনুধাবনমূলক", typeEn: "Comprehension",
      color: "#d97706", bg: "#fffbeb", border: "#fde68a",
      badge: "বুঝে লিখেছ", badgeEn: "Understood Well",
      question: "আরিফ বাক্সটি হাতে ধরে হাঁটলে কি কাজ সম্পন্ন হয়? ব্যাখ্যা করো।",
      questionEn: "Did Arif do work while walking with the box? Explain.",
      scaffolds: [
        { label: "মূল শব্দ", icon: "🔑", content: "লম্বভাবে, অনুভূমিকভাবে, বলের দিক, সরণের দিক।" },
        { label: "উদ্দীপকের লাইন", icon: "📖", content: "বাক্স ধরে ৩ মিটার সামনে হেঁটে গেল — বল উপরমুখী, সরণ সামনে।" },
        { label: "কী লিখতে হবে?", icon: "✏️", content: "প্রথমে বলো কাজ হয়েছে কি না, তারপর θ=৯০° হওয়ার কারণটি ব্যাখ্যা করো।" },
      ],
      keyPoints: [
        "বাক্স ধরে হাঁটার সময় বল উপরমুখী, সরণ অনুভূমিক।",
        "বল ও সরণের মধ্যে কোণ θ = 90°।",
        "cos 90° = 0, তাই কাজ = 0।",
        "সুতরাং হাঁটার সময় বাক্সের উপর কোনো কাজ হয়নি।",
      ],
      modelAnswer: "আরিফ বাক্সটি ধরে হাঁটার সময় তার প্রযুক্ত বল উপরমুখী কিন্তু সরণ অনুভূমিক। বল ও সরণের মধ্যে কোণ ৯০°। যেহেতু W = Fd cosθ = Fd cos90° = 0, তাই এই ক্ষেত্রে কোনো কাজ সম্পন্ন হয়নি।",
      structure: ["বলের দিক বলো", "সরণের দিক বলো", "কোণ নির্ণয়", "W সূত্রে বসিয়ে উত্তর"],
    },
    {
      id: "ga", label: "গ", marks: 3,
      type: "প্রয়োগমূলক", typeEn: "Application",
      color: "#7c3aed", bg: "#faf5ff", border: "#ddd6fe",
      badge: "প্রয়োগ দক্ষ", badgeEn: "Applied Well",
      question: "আরিফ বাক্সটি মেঝে থেকে ২ মিটার উপরে তুলতে কতটুকু কাজ করেছে? (g = 10 m/s²)",
      questionEn: "How much work did Arif do lifting the box 2 m? (g = 10 m/s²)",
      scaffolds: [
        { label: "সূত্র", icon: "📐", content: "W = mgh (বিরুদ্ধে মাধ্যাকর্ষণ কাজ)\nm = 5 kg, g = 10 m/s², h = 2 m" },
        { label: "মূল শব্দ", icon: "🔑", content: "ভর, উচ্চতা, অভিকর্ষজ ত্বরণ, বিভব শক্তি।" },
        { label: "কী লিখতে হবে?", icon: "✏️", content: "দেওয়া তথ্য → সূত্র লেখো → মান বসাও → একক সহ উত্তর।" },
      ],
      keyPoints: [
        "m = 5 kg, g = 10 m/s², h = 2 m দেওয়া আছে।",
        "W = mgh সূত্র ব্যবহার করতে হবে।",
        "W = 5 × 10 × 2 = 100 J।",
        "একক জুল (J) উল্লেখ করতে হবে।",
      ],
      modelAnswer: "দেওয়া: m = 5 kg, g = 10 m/s², h = 2 m।\nW = mgh = 5 × 10 × 2 = 100 J।\nআরিফ বাক্সটি তুলতে 100 জুল কাজ করেছে।",
      structure: ["দেওয়া তথ্য লেখো", "সূত্র উল্লেখ", "মান প্রতিস্থাপন", "উত্তর + একক"],
    },
    {
      id: "gha", label: "ঘ", marks: 4,
      type: "উচ্চতর দক্ষতামূলক", typeEn: "Higher Ability",
      color: "#be123c", bg: "#fff1f2", border: "#fecdd3",
      badge: "বিশ্লেষণ শক্তিশালী", badgeEn: "Strong Analysis",
      question: `"শক্তির রূপান্তর ছাড়া জীবন অচল" — উদ্দীপকের আলোকে এই উক্তিটি বিশ্লেষণ করো।`,
      questionEn: `Analyze: "Life is impossible without energy transformation" — in the context of the stem.`,
      scaffolds: [
        { label: "মূল শব্দ", icon: "🔑", content: "গতিশক্তি, বিভবশক্তি, রাসায়নিক শক্তি, তাপশক্তি, শক্তির সংরক্ষণ সূত্র।" },
        { label: "উদ্দীপকের লাইন", icon: "📖", content: "তোলা → বিভব শক্তি অর্জন। হাঁটা → রাসায়নিক থেকে গতি। নামানো → বিভব থেকে তাপ।" },
        { label: "কী লিখতে হবে?", icon: "✏️", content: "উদ্দীপকের তিনটি ধাপে শক্তির রূপান্তর চিহ্নিত করো, তারপর উক্তিটি মূল্যায়ন করো।" },
      ],
      keyPoints: [
        "বাক্স তোলার সময়: রাসায়নিক শক্তি → বিভব শক্তি।",
        "হাঁটার সময়: রাসায়নিক শক্তি → গতিশক্তি + তাপশক্তি।",
        "বাক্স নামানোর সময়: বিভব শক্তি → গতিশক্তি → তাপশক্তি (ঘর্ষণে)।",
        "শক্তির সংরক্ষণ সূত্র: শক্তি তৈরি বা নষ্ট হয় না, কেবল রূপ বদলায়।",
        "উক্তিটি সঠিক — জীবনের প্রতিটি কাজই শক্তির রূপান্তরের ফল।",
      ],
      modelAnswer: `আরিফের কার্যক্রমে তিনটি ধাপে শক্তির রূপান্তর দেখা যায়। বাক্স তোলায় পেশির রাসায়নিক শক্তি বিভব শক্তিতে রূপ নেয়। হাঁটার সময় রাসায়নিক শক্তি গতিশক্তি ও তাপে পরিণত হয়। নামানোর সময় বিভব শক্তি তাপে রূপান্তরিত হয়। শক্তির সংরক্ষণ সূত্র অনুযায়ী শক্তি সর্বদা রূপ পরিবর্তন করে — নষ্ট হয় না। তাই উক্তিটি সম্পূর্ণ যুক্তিসঙ্গত।`,
      structure: ["উদ্দীপক বিশ্লেষণ (৩ ধাপ)", "শক্তির নাম + রূপান্তর", "সংরক্ষণ সূত্র উল্লেখ", "উক্তির মূল্যায়ন"],
    },
  ],
};

// ─── STAGES ───────────────────────────────────────────────────────────────────
// read → recall → build → compare → reflect → done
const STAGES = ["read", "recall", "build", "compare", "reflect"];

const STAGE_LABELS = {
  read: "পড়ো",
  recall: "মনে করো",
  build: "গড়ো",
  compare: "তুলনা করো",
  reflect: "মূল্যায়ন",
};

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Chevron = ({ dir = "down", size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path
      d={dir === "down" ? "M3 6l5 5 5-5" : dir === "right" ? "M6 3l5 5-5 5" : "M13 10L8 5l-5 5"}
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
    />
  </svg>
);

const Check = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M2.5 7l3.5 3.5L11.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function CQStudio() {
  const [partIdx, setPartIdx] = useState(0);
  const [stage, setStage] = useState("read");
  const [completed, setCompleted] = useState(new Set());
  const [earnedBadges, setEarnedBadges] = useState([]);
  const [userAnswer, setUserAnswer] = useState("");
  const [openScaffolds, setOpenScaffolds] = useState(new Set());
  const [checkedPoints, setCheckedPoints] = useState(new Set());
  const [reflection, setReflection] = useState(null);
  const [revealStep, setRevealStep] = useState(0); // 0=nothing, 1=structure, 2=keypoints, 3=model
  const [stemOpen, setStemOpen] = useState(false);
  const [allDone, setAllDone] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [savedAnswers, setSavedAnswers] = useState({});
  const textareaRef = useRef(null);

  const part = CQ.parts[partIdx];

  // reset per-part state when moving forward
  function initPart(idx) {
    setPartIdx(idx);
    setStage("recall");
    setUserAnswer(savedAnswers[idx] || "");
    setOpenScaffolds(new Set());
    setCheckedPoints(new Set());
    setReflection(null);
    setRevealStep(0);
    setStemOpen(false);
  }

  function toggleScaffold(i) {
    setOpenScaffolds(prev => {
      const n = new Set(prev);
      n.has(i) ? n.delete(i) : n.add(i);
      return n;
    });
  }

  function goStage(s) {
    if (s === "build") setSavedAnswers(prev => ({ ...prev, [partIdx]: userAnswer }));
    setStage(s);
  }

  function finishPart() {
    const newCompleted = new Set(completed);
    newCompleted.add(partIdx);
    setCompleted(newCompleted);
    setEarnedBadges(prev => [...prev, { ...part, reflection }]);
    setCelebrating(true);
    setTimeout(() => {
      setCelebrating(false);
      if (partIdx < CQ.parts.length - 1) {
        initPart(partIdx + 1);
      } else {
        setAllDone(true);
      }
    }, 1600);
  }

  function togglePoint(i) {
    setCheckedPoints(prev => {
      const n = new Set(prev);
      n.has(i) ? n.delete(i) : n.add(i);
      return n;
    });
  }

  const reflectOptions = [
    { key: "knew", label: "ভালো মনে ছিল", en: "Knew it well", emoji: "✅" },
    { key: "partly", label: "আংশিক মনে ছিল", en: "Knew it partly", emoji: "🟡" },
    { key: "stuck", label: "আটকে গিয়েছিলাম", en: "Got stuck", emoji: "⚠️" },
    { key: "revise", label: "আবার পড়তে হবে", en: "Need revision", emoji: "📌" },
  ];

  const progressPct = Math.round(
    ((completed.size + (stage !== "read" && stage !== "recall" ? 0.5 : 0)) / CQ.parts.length) * 100
  );

  // ── ALL DONE ─────────────────────────────────────────────────────────────
  if (allDone) {
    const wellCount = earnedBadges.filter(b => b.reflection === "knew").length;
    return (
      <div style={s.root}>
        <div style={s.doneWrap}>
          <div style={s.doneTop}>
            <div style={s.doneTrophy}>🎓</div>
            <h1 style={s.doneTitle}>CQ সম্পন্ন!</h1>
            <p style={s.doneSub}>তুমি সবগুলো অংশ অনুশীলন করেছ।</p>
          </div>
          <div style={s.badgeGrid}>
            {earnedBadges.map((b, i) => (
              <div key={i} style={{ ...s.doneBadge, borderColor: b.color, background: b.bg }}>
                <span style={{ fontSize: 28 }}>
                  {b.reflection === "knew" ? "🏅" : b.reflection === "partly" ? "📘" : b.reflection === "stuck" ? "⚠️" : "📌"}
                </span>
                <span style={{ ...s.doneBadgeLabel, color: b.color }}>{b.label} · {b.badge}</span>
                <span style={{ fontSize: 11, color: "#888", fontFamily: fEn }}>{b.badgeEn}</span>
                <span style={{ fontSize: 11, color: "#aaa", fontFamily: fBn }}>{b.marks} নম্বর</span>
              </div>
            ))}
          </div>
          <div style={s.doneSummary}>
            <div style={s.doneStat}>
              <span style={s.doneStatNum}>{wellCount}</span>
              <span style={s.doneStatLabel}>অংশ ভালো মনে ছিল</span>
            </div>
            <div style={s.doneStat}>
              <span style={s.doneStatNum}>{CQ.parts.reduce((a, p) => a + p.marks, 0)}</span>
              <span style={s.doneStatLabel}>মোট নম্বর অনুশীলন</span>
            </div>
          </div>
          <div style={s.doneNext}>
            <p style={s.doneNextTitle}>পরবর্তী পদক্ষেপ</p>
            {wellCount < 2 && <p style={s.doneNextText}>📌 ক ও খ অংশ আবার অনুশীলন করো।</p>}
            {wellCount >= 2 && <p style={s.doneNextText}>🚀 গ ও ঘ অংশে মনোযোগ দাও — উচ্চতর দক্ষতাই পার্থক্য তৈরি করে!</p>}
          </div>
          <button style={s.restartBtn} onClick={() => {
            setPartIdx(0); setStage("read"); setCompleted(new Set());
            setEarnedBadges([]); setAllDone(false); setSavedAnswers({});
            setUserAnswer(""); setReflection(null); setRevealStep(0);
          }}>আবার শুরু করো</button>
        </div>
        <style>{globalCSS}</style>
      </div>
    );
  }

  // ── MAIN UI ──────────────────────────────────────────────────────────────
  return (
    <div style={s.root}>
      {/* Celebration */}
      {celebrating && (
        <div style={s.celebOverlay}>
          <div style={{ ...s.celebCard, borderColor: part.color, background: part.bg }}>
            <div style={{ fontSize: 52 }}>🎉</div>
            <div style={{ ...s.celebTitle, color: part.color }}>অংশ {part.label} সম্পন্ন!</div>
            <div style={s.celebBadge}>{part.badge}</div>
          </div>
        </div>
      )}

      {/* Header */}
      <header style={s.header}>
        <div style={s.headerLeft}>
          <div style={s.logoMark}>CQ<span style={{ color: part.color }}>Studio</span></div>
          <div style={s.headerMeta}>
            <span style={s.subjectTag}>{CQ.subject}</span>
            <span style={s.chapterTag}>{CQ.chapter}</span>
          </div>
        </div>
        <div style={s.headerRight}>
          <div style={s.progressLabel}>{completed.size} / {CQ.parts.length} সম্পন্ন</div>
          <div style={s.progressTrack}>
            <div style={{ ...s.progressFill, width: `${(completed.size / CQ.parts.length) * 100}%`, background: part.color }} />
          </div>
        </div>
      </header>

      {/* Journey strip */}
      <div style={s.journeyStrip}>
        {CQ.parts.map((p, i) => {
          const done = completed.has(i);
          const active = i === partIdx;
          const locked = !done && i > partIdx;
          return (
            <button
              key={p.id}
              style={{
                ...s.journeyNode,
                background: done ? p.color : active ? "#fff" : "#f5f4f2",
                borderColor: done || active ? p.color : "#e0ddd8",
                color: done ? "#fff" : active ? p.color : "#aaa",
                cursor: locked ? "default" : "pointer",
                boxShadow: active ? `0 0 0 3px ${p.color}33` : "none",
                opacity: locked ? 0.5 : 1,
              }}
              onClick={() => !locked && !active && done && initPart(i)}
              disabled={locked || active}
            >
              <span style={s.nodeLabel}>{p.label}</span>
              <span style={{ ...s.nodeType, color: done ? "#ffffffcc" : active ? p.color : "#bbb" }}>{p.type.split("মূলক")[0]}</span>
              <span style={{ ...s.nodeMarks, color: done ? "#ffffffaa" : "#ccc" }}>{p.marks}নম্বর</span>
              {done && <div style={s.nodeDone}><Check /></div>}
            </button>
          );
        })}
        {/* Stage indicator */}
        <div style={s.stageIndicator}>
          {STAGES.map((st, i) => (
            <div key={st} style={s.stageStep}>
              {i > 0 && <div style={{ ...s.stageConnector, background: STAGES.indexOf(stage) > i ? part.color : "#e0ddd8" }} />}
              <div style={{
                ...s.stageDot,
                background: stage === st ? part.color : STAGES.indexOf(stage) > i ? part.color + "88" : "#e0ddd8",
              }} />
              <span style={{ ...s.stageLabel, color: stage === st ? part.color : "#bbb", fontWeight: stage === st ? 700 : 400 }}>
                {STAGE_LABELS[st]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Body */}
      <div style={s.body}>
        {/* STAGE: READ */}
        {stage === "read" && (
          <div style={s.readStage}>
            <div style={s.stemFull}>
              <div style={s.stemHeader}>
                <span style={s.stemHeaderLabel}>📖 উদ্দীপক পড়ো</span>
                <span style={s.stemHeaderEn}>Read the stem carefully before answering</span>
              </div>
              <p style={s.stemTextFull}>{CQ.stem.bangla}</p>
              <p style={s.stemTextEn}>{CQ.stem.english}</p>
              <div style={s.stemMeta}>
                <span style={s.metaChip}>বিষয়: {CQ.subject}</span>
                <span style={s.metaChip}>৪টি অংশ · মোট {CQ.parts.reduce((a, p) => a + p.marks, 0)} নম্বর</span>
              </div>
            </div>
            <div style={s.partsPreview}>
              <p style={s.previewTitle}>এই CQ-তে যা থাকবে:</p>
              {CQ.parts.map((p, i) => (
                <div key={p.id} style={{ ...s.previewItem, borderLeft: `3px solid ${p.color}` }}>
                  <span style={{ ...s.previewLabel, color: p.color }}>{p.label} ({p.marks} নম্বর)</span>
                  <span style={s.previewQ}>{p.question}</span>
                </div>
              ))}
            </div>
            <button style={{ ...s.ctaBtn, background: part.color }} onClick={() => goStage("recall")}>
              শুরু করো → অংশ ক
            </button>
          </div>
        )}

        {/* STAGE: RECALL */}
        {stage === "recall" && (
          <div style={s.workStage}>
            <div style={s.questionCard}>
              <div style={{ ...s.partTag, background: part.bg, color: part.color, borderColor: part.border }}>
                <span style={s.partTagLabel}>{part.label}</span>
                <span style={{ fontFamily: fBn, fontSize: 13 }}>{part.type} · {part.marks} নম্বর</span>
              </div>
              <p style={s.questionText}>{part.question}</p>
              <p style={s.questionEn}>{part.questionEn}</p>
            </div>

            {/* Stem peek */}
            <div style={s.stemPeek}>
              <button style={s.stemPeekToggle} onClick={() => setStemOpen(v => !v)}>
                <span style={{ fontFamily: fBn, fontSize: 13, color: "#888" }}>📖 উদ্দীপক দেখো</span>
                <span style={{ color: "#bbb", transform: stemOpen ? "rotate(180deg)" : "none", transition: ".2s" }}><Chevron /></span>
              </button>
              {stemOpen && <p style={s.stemPeekText}>{CQ.stem.bangla}</p>}
            </div>

            <div style={s.recallLabel}>✏️ প্রথমে নিজে মনে করে লেখো — কোনো সাহায্য ছাড়া।</div>
            <textarea
              ref={textareaRef}
              style={s.textarea}
              placeholder="তোমার উত্তর এখানে লেখো..."
              value={userAnswer}
              rows={5}
              onChange={e => setUserAnswer(e.target.value)}
            />
            <div style={s.recallActions}>
              <span style={s.charCount}>{userAnswer.length} অক্ষর</span>
              <button
                style={{ ...s.ctaBtn, background: part.color, opacity: userAnswer.trim().length >= 5 ? 1 : 0.4 }}
                onClick={() => goStage("build")}
              >
                সাহায্য নাও →
              </button>
            </div>
          </div>
        )}

        {/* STAGE: BUILD */}
        {stage === "build" && (
          <div style={s.buildStage}>
            <div style={s.buildLeft}>
              <div style={s.questionCard}>
                <div style={{ ...s.partTag, background: part.bg, color: part.color, borderColor: part.border }}>
                  <span style={s.partTagLabel}>{part.label}</span>
                  <span style={{ fontFamily: fBn, fontSize: 13 }}>{part.type} · {part.marks} নম্বর</span>
                </div>
                <p style={s.questionText}>{part.question}</p>
              </div>
              <div style={s.scaffoldLabel}>💡 নিচের চিপসগুলো ট্যাপ করে ইঙ্গিত নাও:</div>
              <div style={s.chipRow}>
                {part.scaffolds.map((sc, i) => (
                  <button
                    key={i}
                    style={{
                      ...s.chip,
                      background: openScaffolds.has(i) ? part.color : part.bg,
                      color: openScaffolds.has(i) ? "#fff" : part.color,
                      borderColor: part.color,
                    }}
                    onClick={() => toggleScaffold(i)}
                  >
                    <span>{sc.icon}</span> {sc.label}
                  </button>
                ))}
              </div>
              {part.scaffolds.map((sc, i) => openScaffolds.has(i) && (
                <div key={i} style={{ ...s.scaffoldCard, borderColor: part.border, background: part.bg }}>
                  <span style={{ ...s.scaffoldTitle, color: part.color }}>{sc.icon} {sc.label}</span>
                  <p style={s.scaffoldContent}>{sc.content}</p>
                </div>
              ))}
            </div>
            <div style={s.buildRight}>
              <div style={s.buildAnswerLabel}>তোমার উত্তর আরও ভালো করো:</div>
              <textarea
                style={{ ...s.textarea, minHeight: 200 }}
                value={userAnswer}
                rows={8}
                onChange={e => setUserAnswer(e.target.value)}
                placeholder="ইঙ্গিত দেখে উত্তর সম্পূর্ণ করো..."
              />
              <button style={{ ...s.ctaBtn, background: part.color, marginTop: 12 }} onClick={() => goStage("compare")}>
                তুলনা করো →
              </button>
            </div>
          </div>
        )}

        {/* STAGE: COMPARE */}
        {stage === "compare" && (
          <div style={s.workStage}>
            <div style={s.compareGrid}>
              <div style={s.compareLeft}>
                <div style={s.compareSectionTitle}>তোমার উত্তর</div>
                <div style={s.compareAnswerBox}>{userAnswer || <span style={{ color: "#bbb" }}>কিছু লেখোনি।</span>}</div>
              </div>
              <div style={s.compareRight}>
                <div style={s.revealControls}>
                  {[
                    { step: 1, label: "কাঠামো দেখো", icon: "🗂️" },
                    { step: 2, label: "মূল পয়েন্ট", icon: "🎯" },
                    { step: 3, label: "নমুনা উত্তর", icon: "📄" },
                  ].map(({ step, label, icon }) => (
                    <button
                      key={step}
                      style={{
                        ...s.revealBtn,
                        background: revealStep >= step ? part.color : part.bg,
                        color: revealStep >= step ? "#fff" : part.color,
                        borderColor: part.color,
                        opacity: revealStep >= step - 1 ? 1 : 0.4,
                      }}
                      onClick={() => setRevealStep(v => Math.max(v, step))}
                      disabled={revealStep < step - 1}
                    >
                      {icon} {label}
                    </button>
                  ))}
                </div>

                {revealStep >= 1 && (
                  <div style={{ ...s.revealCard, borderColor: part.border, background: part.bg }}>
                    <div style={{ ...s.revealCardTitle, color: part.color }}>🗂️ উত্তরের কাঠামো</div>
                    {part.structure.map((s_, i) => (
                      <div key={i} style={s.structureItem}>
                        <span style={{ ...s.structureNum, background: part.color }}>{i + 1}</span>
                        <span style={s.structureText}>{s_}</span>
                      </div>
                    ))}
                  </div>
                )}
                {revealStep >= 2 && (
                  <div style={{ ...s.revealCard, borderColor: part.border }}>
                    <div style={{ ...s.revealCardTitle, color: part.color }}>🎯 মূল পয়েন্টসমূহ</div>
                    {part.keyPoints.map((kp, i) => (
                      <div key={i} style={s.keyPointItem}>
                        <span style={{ ...s.kpDot, background: part.color }} />
                        <span style={s.kpText}>{kp}</span>
                      </div>
                    ))}
                  </div>
                )}
                {revealStep >= 3 && (
                  <div style={{ ...s.revealCard, borderColor: part.border, background: part.bg }}>
                    <div style={{ ...s.revealCardTitle, color: part.color }}>📄 নমুনা উত্তর</div>
                    <p style={s.modelText}>{part.modelAnswer}</p>
                  </div>
                )}
              </div>
            </div>
            {revealStep >= 2 && (
              <button style={{ ...s.ctaBtn, background: part.color, marginTop: 16 }} onClick={() => goStage("reflect")}>
                মূল্যায়ন করো →
              </button>
            )}
          </div>
        )}

        {/* STAGE: REFLECT */}
        {stage === "reflect" && (
          <div style={s.workStage}>
            <div style={s.reflectTitle}>নিজেকে প্রশ্ন করো:</div>
            <div style={s.checklistBox}>
              <p style={s.checklistQ}>তুমি কি এই পয়েন্টগুলো লিখেছিলে?</p>
              {part.keyPoints.map((kp, i) => (
                <label key={i} style={{ ...s.checkItem, borderColor: checkedPoints.has(i) ? part.color : "#e0ddd8", background: checkedPoints.has(i) ? part.bg : "#faf9f7" }}>
                  <div style={{ ...s.checkBox, borderColor: checkedPoints.has(i) ? part.color : "#ccc", background: checkedPoints.has(i) ? part.color : "transparent" }}
                    onClick={() => togglePoint(i)}>
                    {checkedPoints.has(i) && <span style={{ color: "#fff", fontSize: 11 }}>✓</span>}
                  </div>
                  <span style={{ fontFamily: fBn, fontSize: 14, color: checkedPoints.has(i) ? "#1a1a1a" : "#888", lineHeight: 1.6 }}>{kp}</span>
                </label>
              ))}
              <p style={{ ...s.checkScore, color: part.color }}>
                {checkedPoints.size} / {part.keyPoints.length} পয়েন্ট মনে ছিল
              </p>
            </div>

            <div style={s.reflectQ}>এই অংশটি সম্পর্কে তোমার মনে হলো:</div>
            <div style={s.reflectRow}>
              {reflectOptions.map(opt => (
                <button key={opt.key}
                  style={{
                    ...s.reflectBtn,
                    borderColor: reflection === opt.key ? part.color : "#e0ddd8",
                    background: reflection === opt.key ? part.bg : "#faf9f7",
                    color: reflection === opt.key ? part.color : "#888",
                  }}
                  onClick={() => setReflection(opt.key)}>
                  <span style={{ fontSize: 20 }}>{opt.emoji}</span>
                  <span style={s.reflectBtnLabel}>{opt.label}</span>
                  <span style={s.reflectBtnEn}>{opt.en}</span>
                </button>
              ))}
            </div>

            <button
              style={{ ...s.ctaBtn, background: part.color, opacity: reflection ? 1 : 0.4, marginTop: 20 }}
              disabled={!reflection}
              onClick={finishPart}
            >
              {partIdx < CQ.parts.length - 1 ? `পরবর্তী অংশ (${CQ.parts[partIdx + 1]?.label}) →` : "CQ সম্পন্ন করো 🎓"}
            </button>
          </div>
        )}
      </div>

      <style>{globalCSS}</style>
    </div>
  );
}

// ─── FONTS & GLOBAL ───────────────────────────────────────────────────────────
const fBn = "'Noto Serif Bengali', serif";
const fEn = "'Fraunces', serif";
const fUI = "'Instrument Sans', sans-serif";

const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+Bengali:wght@400;600;700&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;0,9..144,700;1,9..144,300&family=Instrument+Sans:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #f7f5f0; }
  textarea:focus { outline: none; border-color: #888 !important; }
  button { font-family: '${fUI}'; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-thumb { background: #d0cdc8; border-radius: 2px; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  @keyframes popIn { from { opacity: 0; transform: scale(0.92); } to { opacity: 1; transform: scale(1); } }
`;

// ─── STYLES ───────────────────────────────────────────────────────────────────
const s = {
  root: {
    fontFamily: fUI,
    background: "#f7f5f0",
    minHeight: "100vh",
    color: "#1a1a1a",
    display: "flex",
    flexDirection: "column",
  },
  // HEADER
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 24px",
    background: "#fff",
    borderBottom: "1px solid #ede9e3",
    flexWrap: "wrap",
    gap: 12,
    flexShrink: 0,
  },
  headerLeft: { display: "flex", alignItems: "center", gap: 16 },
  logoMark: { fontSize: 20, fontWeight: 800, fontFamily: fEn, color: "#1a1a1a", letterSpacing: -0.5 },
  headerMeta: { display: "flex", flexDirection: "column", gap: 2 },
  subjectTag: { fontSize: 13, fontWeight: 600, color: "#444" },
  chapterTag: { fontSize: 11, color: "#999" },
  headerRight: { display: "flex", alignItems: "center", gap: 10 },
  progressLabel: { fontSize: 12, color: "#888", fontFamily: fBn },
  progressTrack: { width: 100, height: 6, background: "#ede9e3", borderRadius: 3, overflow: "hidden" },
  progressFill: { height: "100%", borderRadius: 3, transition: "width 0.5s ease, background 0.3s" },
  // JOURNEY STRIP
  journeyStrip: {
    background: "#fff",
    borderBottom: "1px solid #ede9e3",
    padding: "12px 24px",
    display: "flex",
    gap: 10,
    alignItems: "flex-start",
    overflowX: "auto",
    flexShrink: 0,
    flexWrap: "wrap",
  },
  journeyNode: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 2,
    padding: "8px 14px",
    border: "1.5px solid",
    borderRadius: 12,
    minWidth: 76,
    transition: "all 0.2s",
    position: "relative",
    cursor: "pointer",
  },
  nodeLabel: { fontSize: 20, fontFamily: fBn, fontWeight: 700, lineHeight: 1 },
  nodeType: { fontSize: 10, fontFamily: fBn, fontWeight: 600 },
  nodeMarks: { fontSize: 10 },
  nodeDone: { position: "absolute", top: 5, right: 5 },
  // Stage progress mini
  stageIndicator: {
    display: "flex",
    alignItems: "center",
    gap: 0,
    marginLeft: "auto",
    flexShrink: 0,
    padding: "4px 0",
  },
  stageStep: { display: "flex", flexDirection: "column", alignItems: "center", gap: 3, position: "relative" },
  stageConnector: { position: "absolute", top: 6, right: "100%", width: 24, height: 2 },
  stageDot: { width: 12, height: 12, borderRadius: "50%", transition: "background 0.3s" },
  stageLabel: { fontSize: 10, fontFamily: fBn, whiteSpace: "nowrap", transition: "color 0.2s" },
  // BODY
  body: {
    flex: 1,
    padding: "28px 24px",
    overflowY: "auto",
    maxWidth: 900,
    width: "100%",
    margin: "0 auto",
    animation: "fadeIn 0.3s ease",
  },
  // READ STAGE
  readStage: { display: "flex", flexDirection: "column", gap: 20 },
  stemFull: {
    background: "#fff",
    border: "1px solid #ede9e3",
    borderRadius: 16,
    padding: "24px",
    animation: "popIn 0.3s ease",
  },
  stemHeader: { display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 16, flexWrap: "wrap", gap: 8 },
  stemHeaderLabel: { fontSize: 13, fontWeight: 700, color: "#888", letterSpacing: 0.5, textTransform: "uppercase" },
  stemHeaderEn: { fontSize: 12, color: "#bbb", fontStyle: "italic" },
  stemTextFull: { fontFamily: fBn, fontSize: 17, lineHeight: 1.9, color: "#2a2a2a", marginBottom: 10 },
  stemTextEn: { fontSize: 13, color: "#999", fontStyle: "italic", lineHeight: 1.7, marginBottom: 16 },
  stemMeta: { display: "flex", gap: 8, flexWrap: "wrap" },
  metaChip: { background: "#f5f4f2", border: "1px solid #ede9e3", borderRadius: 20, padding: "3px 12px", fontSize: 12, color: "#888" },
  partsPreview: {
    background: "#fff",
    border: "1px solid #ede9e3",
    borderRadius: 16,
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  previewTitle: { fontSize: 12, color: "#888", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4, fontFamily: fUI },
  previewItem: { paddingLeft: 12, display: "flex", flexDirection: "column", gap: 2 },
  previewLabel: { fontSize: 13, fontWeight: 700, fontFamily: fBn },
  previewQ: { fontSize: 14, color: "#555", fontFamily: fBn, lineHeight: 1.6 },
  ctaBtn: {
    padding: "13px 28px",
    borderRadius: 12,
    border: "none",
    color: "#fff",
    fontWeight: 700,
    fontSize: 14,
    cursor: "pointer",
    fontFamily: fBn,
    alignSelf: "flex-start",
    transition: "all 0.2s",
    letterSpacing: 0.2,
  },
  // RECALL / WORK STAGE
  workStage: { display: "flex", flexDirection: "column", gap: 16 },
  questionCard: {
    background: "#fff",
    border: "1px solid #ede9e3",
    borderRadius: 16,
    padding: "20px",
  },
  partTag: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    border: "1px solid",
    borderRadius: 8,
    padding: "4px 12px",
    marginBottom: 14,
    fontSize: 13,
  },
  partTagLabel: { fontFamily: fBn, fontSize: 20, fontWeight: 700, lineHeight: 1 },
  questionText: { fontFamily: fBn, fontSize: 18, lineHeight: 1.8, color: "#1a1a1a", fontWeight: 600 },
  questionEn: { fontSize: 13, color: "#aaa", marginTop: 6, fontStyle: "italic" },
  stemPeek: {
    background: "#fff",
    border: "1px solid #ede9e3",
    borderRadius: 12,
    overflow: "hidden",
  },
  stemPeekToggle: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 16px",
    background: "none",
    border: "none",
    cursor: "pointer",
  },
  stemPeekText: { padding: "0 16px 14px", fontFamily: fBn, fontSize: 14, color: "#555", lineHeight: 1.8 },
  recallLabel: { fontSize: 13, color: "#888", fontFamily: fBn },
  textarea: {
    width: "100%",
    background: "#fff",
    border: "1.5px solid #ede9e3",
    borderRadius: 12,
    color: "#1a1a1a",
    padding: "14px 16px",
    fontSize: 15,
    fontFamily: fBn,
    lineHeight: 1.8,
    resize: "vertical",
    transition: "border-color 0.2s",
  },
  recallActions: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  charCount: { fontSize: 12, color: "#bbb", fontFamily: fBn },
  // BUILD STAGE
  buildStage: {
    display: "flex",
    gap: 20,
    flexWrap: "wrap",
  },
  buildLeft: { flex: 1.2, minWidth: 280, display: "flex", flexDirection: "column", gap: 14 },
  buildRight: { flex: 1, minWidth: 260, display: "flex", flexDirection: "column" },
  scaffoldLabel: { fontSize: 13, color: "#888", fontFamily: fBn },
  chipRow: { display: "flex", gap: 8, flexWrap: "wrap" },
  chip: {
    display: "flex",
    alignItems: "center",
    gap: 5,
    padding: "6px 14px",
    border: "1.5px solid",
    borderRadius: 20,
    fontSize: 13,
    fontFamily: fBn,
    cursor: "pointer",
    fontWeight: 600,
    transition: "all 0.15s",
  },
  scaffoldCard: {
    border: "1px solid",
    borderRadius: 12,
    padding: "14px",
    animation: "fadeIn 0.2s ease",
  },
  scaffoldTitle: { fontSize: 12, fontWeight: 700, display: "block", marginBottom: 6, letterSpacing: 0.3 },
  scaffoldContent: { fontFamily: fBn, fontSize: 14, color: "#555", lineHeight: 1.7, whiteSpace: "pre-line" },
  buildAnswerLabel: { fontSize: 12, color: "#888", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 },
  // COMPARE STAGE
  compareGrid: { display: "flex", gap: 20, flexWrap: "wrap" },
  compareLeft: { flex: 1, minWidth: 240 },
  compareRight: { flex: 1.4, minWidth: 280, display: "flex", flexDirection: "column", gap: 10 },
  compareSectionTitle: { fontSize: 11, fontWeight: 700, color: "#aaa", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 },
  compareAnswerBox: {
    background: "#fff",
    border: "1px solid #ede9e3",
    borderRadius: 12,
    padding: "14px",
    fontFamily: fBn,
    fontSize: 14,
    color: "#333",
    lineHeight: 1.8,
    minHeight: 120,
    whiteSpace: "pre-wrap",
  },
  revealControls: { display: "flex", gap: 8, flexWrap: "wrap" },
  revealBtn: {
    flex: 1,
    minWidth: 100,
    padding: "8px 12px",
    border: "1.5px solid",
    borderRadius: 10,
    fontSize: 12,
    fontFamily: fBn,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  revealCard: {
    border: "1px solid",
    borderRadius: 12,
    padding: "14px",
    animation: "fadeIn 0.25s ease",
  },
  revealCardTitle: { fontSize: 12, fontWeight: 700, marginBottom: 10, letterSpacing: 0.3 },
  structureItem: { display: "flex", alignItems: "center", gap: 8, marginBottom: 6 },
  structureNum: { width: 20, height: 20, borderRadius: "50%", color: "#fff", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  structureText: { fontFamily: fBn, fontSize: 13, color: "#555" },
  keyPointItem: { display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 6 },
  kpDot: { width: 6, height: 6, borderRadius: "50%", marginTop: 6, flexShrink: 0 },
  kpText: { fontFamily: fBn, fontSize: 13, color: "#444", lineHeight: 1.6 },
  modelText: { fontFamily: fBn, fontSize: 13, color: "#555", lineHeight: 1.8, whiteSpace: "pre-line" },
  // REFLECT STAGE
  reflectTitle: { fontFamily: fBn, fontSize: 16, fontWeight: 700, color: "#333" },
  checklistBox: {
    background: "#fff",
    border: "1px solid #ede9e3",
    borderRadius: 14,
    padding: "18px",
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  checklistQ: { fontSize: 12, color: "#888", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.4, fontFamily: fUI },
  checkItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    border: "1px solid",
    borderRadius: 10,
    padding: "10px 14px",
    cursor: "pointer",
    transition: "all 0.15s",
  },
  checkBox: {
    width: 20, height: 20, borderRadius: 5,
    border: "1.5px solid",
    display: "flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0, marginTop: 2, cursor: "pointer", transition: "all 0.15s",
  },
  checkScore: { fontSize: 14, fontWeight: 700, fontFamily: fBn, marginTop: 4 },
  reflectQ: { fontFamily: fBn, fontSize: 14, color: "#666" },
  reflectRow: { display: "flex", gap: 10, flexWrap: "wrap" },
  reflectBtn: {
    flex: 1, minWidth: 120,
    display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
    padding: "12px 10px",
    border: "1.5px solid",
    borderRadius: 12,
    background: "none",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  reflectBtnLabel: { fontSize: 13, fontFamily: fBn, fontWeight: 600 },
  reflectBtnEn: { fontSize: 10, color: "#bbb" },
  // CELEBRATE
  celebOverlay: {
    position: "fixed", inset: 0,
    background: "#00000044",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 999, backdropFilter: "blur(4px)",
  },
  celebCard: {
    background: "#fff",
    border: "2px solid",
    borderRadius: 20,
    padding: "40px 56px",
    textAlign: "center",
    animation: "popIn 0.3s ease",
    display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
  },
  celebTitle: { fontSize: 26, fontFamily: fBn, fontWeight: 700 },
  celebBadge: { fontSize: 14, color: "#888", fontFamily: fBn },
  // DONE SCREEN
  doneWrap: {
    flex: 1,
    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    gap: 24, padding: "40px 24px",
    maxWidth: 700, margin: "0 auto", width: "100%",
  },
  doneTop: { textAlign: "center" },
  doneTrophy: { fontSize: 64 },
  doneTitle: { fontFamily: fEn, fontSize: 36, fontWeight: 700, color: "#1a1a1a", marginTop: 8 },
  doneSub: { fontFamily: fBn, fontSize: 16, color: "#888", marginTop: 6 },
  badgeGrid: { display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" },
  doneBadge: {
    border: "2px solid",
    borderRadius: 16,
    padding: "16px 20px",
    display: "flex", flexDirection: "column", alignItems: "center", gap: 5,
    minWidth: 140,
    animation: "fadeIn 0.4s ease",
  },
  doneBadgeLabel: { fontFamily: fBn, fontSize: 14, fontWeight: 700 },
  doneSummary: {
    display: "flex", gap: 30,
    background: "#fff", border: "1px solid #ede9e3", borderRadius: 16,
    padding: "20px 32px",
  },
  doneStat: { display: "flex", flexDirection: "column", alignItems: "center", gap: 4 },
  doneStatNum: { fontSize: 36, fontWeight: 800, fontFamily: fEn, color: "#1a1a1a" },
  doneStatLabel: { fontSize: 12, color: "#888", fontFamily: fBn, textAlign: "center" },
  doneNext: {
    background: "#fff8f0",
    border: "1px solid #fde68a",
    borderRadius: 14,
    padding: "16px 20px",
    width: "100%",
    maxWidth: 480,
  },
  doneNextTitle: { fontSize: 12, fontWeight: 700, color: "#b45309", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 },
  doneNextText: { fontFamily: fBn, fontSize: 14, color: "#444", lineHeight: 1.7 },
  restartBtn: {
    padding: "13px 32px",
    background: "#1a1a1a",
    border: "none",
    borderRadius: 12,
    color: "#fff",
    fontWeight: 700,
    fontSize: 15,
    cursor: "pointer",
    fontFamily: fBn,
  },
};
