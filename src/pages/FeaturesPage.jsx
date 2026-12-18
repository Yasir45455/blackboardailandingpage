import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";
import { Reveal } from "../components/common/Reveal";
import { AppBadgeRow } from "../components/common/AppBadges";
import { Tag, Heatmap } from "../components/holo/Mini";
import { COMPARISON } from "../data/content";

const SHEET_ROWS = [
  { q: "Q11", filled: 0 },
  { q: "Q12", filled: 2 },
  { q: "Q13", filled: 0, wrong: true, correct: 1 },
  { q: "Q14", filled: 3 },
  { q: "Q15", filled: null },
];

const VisualMcq = () => (
  <div className="fv holo scan fv-sheet">
    <div className="hv-panel-head">
      <Tag>MCQ Solver · Physics 5054/12</Tag>
      <span className="hv-mini-flip">May/June 2024</span>
    </div>
    <div className="sheet">
      {SHEET_ROWS.map((r) => (
        <div className="brow" key={r.q}>
          <span className="sheet-q">{r.q}</span>
          {["A", "B", "C", "D"].map((l, i) => {
            let cls = "bub";
            if (r.filled === i) cls += r.wrong ? " bad" : " on";
            if (r.wrong && r.correct === i) cls += " good";
            return (
              <i className={cls} key={l}>
                {l}
              </i>
            );
          })}
        </div>
      ))}
    </div>
    <div className="sheet-foot">
      <span className="chip-btn active" data-testid="mcq-review-wrong-chip">
        Review Wrong Answers · 1
      </span>
    </div>
    <div className="fv-reason">
      <b>Q13 · Why B?</b> a = (v − u) ÷ t = (20 − 0) ÷ 5 = 4 m/s² — option B. Your choice A skipped the ÷ t step.
    </div>
  </div>
);

const VisualFlashcards = () => (
  <div className="fv fv-cards">
    <div className="fcard holo fc-1">
      <span className="hv-mini-label">Deck · Biology</span>
      <p>Function of the mitochondria?</p>
      <span className="hv-mini-flip">Tap to flip</span>
    </div>
    <div className="fcard holo fc-2">
      <span className="hv-mini-label">Quiz · streak 7</span>
      <div className="hv-bar"><i style={{ width: "82%" }} /></div>
      <span className="hv-mini-flip">82% retention</span>
    </div>
  </div>
);

const VisualChat = () => (
  <div className="fv holo">
    <div className="hv-panel-head">
      <Tag tone="lavender">AI Chat</Tag>
      <span className="live-dot"><i /> text-only</span>
    </div>
    <div className="chat-bubble you">
      <span className="at-tag">@Chemistry 5070 · 2023</span>
      Solve Q1(b) from this paper
    </div>
    <div className="chat-bubble ai">
      From 5070 · 2023, Q1(b): isotopes are atoms of the same element with different numbers of
      neutrons. Here's the full mark-scheme working…
    </div>
    <div className="chat-input">
      <span>Type @ to tag a past paper…</span>
      <ArrowRight size={14} />
    </div>
  </div>
);

const VisualChecker = () => (
  <div className="fv holo scan">
    <div className="hv-panel-head">
      <Tag tone="coral">AI Checker</Tag>
      <span className="hv-mini-flip">CAIE scheme · 8/10</span>
    </div>
    <p className="fv-line">Photosynthesis occurs in the <mark className="ok">chloroplast</mark>…</p>
    <p className="fv-line">
      …where <mark className="bad">oxygen is absorbed</mark> <span className="fv-fix">← oxygen is released</span>
    </p>
    <div className="fv-reason">
      <b>Examiner note:</b> One factual slip — otherwise a full-mark structured answer.
    </div>
  </div>
);

const VisualPastPaper = () => (
  <div className="fv holo fv-paper">
    <div className="hv-panel-head">
      <Tag tone="yellow">Past Paper Checker</Tag>
      <span className="hv-mini-flip">CAIE 2024</span>
    </div>
    <div className="paper-lines">
      <i style={{ width: "92%" }} />
      <i style={{ width: "78%" }} className="mark" />
      <i style={{ width: "85%" }} />
      <i style={{ width: "64%" }} className="mark2" />
      <i style={{ width: "90%" }} />
      <i style={{ width: "72%" }} />
    </div>
    <div className="fv-reason">
      <b>Diagnostic:</b> 4 marks lost in Section B — all on definition wording.
    </div>
  </div>
);

const VisualStudy = () => (
  <div className="fv holo scan fv-study">
    <div className="hv-panel-head">
      <Tag tone="lavender">AI Study Feature</Tag>
      <span className="live-dot"><i /> Q3 / 12</span>
    </div>
    <p className="hv-q">Define electromagnetic induction with one everyday example.</p>
    <div className="spot-answer">
      <span className="spot-who ai">AI</span>
      <p>Good start — now anchor it to Faraday's law for the full 3 marks.</p>
    </div>
    <Heatmap cells={35} />
    <span className="hv-mini-flip">Topic heatmap · updating live</span>
  </div>
);

const ROWS = [
  {
    icon: "mcq",
    title: "MCQ Solver",
    over: "Real paper. Real bubble sheet.",
    copy: "Pick any O or A Level MCQ paper and a digital bubble sheet pops up beside the question paper. Fill it in exactly like exam day — then hit Review Wrong Answers and the AI explains, for every miss, why the correct option is correct.",
    points: ["Question paper + bubble sheet side by side", "Review Wrong Answers with full reasoning", "Timed exam mode"],
    visual: <VisualMcq />,
  },
  {
    icon: "flashcards",
    title: "Flashcards & Quizzes",
    over: "Spaced repetition, automated",
    copy: "Decks build themselves from your mistakes and resurface right before you'd forget. Rapid quizzes adapt difficulty in real time, so revision always sits at the edge of your ability.",
    points: ["Auto-generated decks", "Adaptive quiz difficulty", "Retention tracking"],
    visual: <VisualFlashcards />,
  },
  {
    icon: "chat",
    title: "AI Chat",
    over: "Wired into the past-paper database",
    copy: "Tag any past paper with @ — “@Chemistry 5070 · 2023” — and ask straight from it: “solve Q1 part b from this paper”. A text-only assistant that always answers in CAIE syllabus language.",
    points: ["@ tag any paper & year", "Solve questions from the tagged paper", "Text-only, syllabus-accurate"],
    visual: <VisualChat />,
  },
  {
    icon: "checker",
    title: "AI Checker",
    over: "Marked to official CAIE schemes",
    copy: "Upload your written answer and it is checked line by line against the same marking schemes CAIE issues to its examiners — which is why the checking accuracy is exceptionally high.",
    points: ["Official CAIE marking schemes", "Line-by-line markup", "Handwriting scan"],
    visual: <VisualChecker />,
  },
  {
    icon: "pastpaper",
    title: "Past Paper Checker",
    over: "Real papers, real diagnostics",
    copy: "Check an entire past paper in minutes. Every answer is scored against the official CAIE mark scheme, and every lost mark is mapped to its topic — so you revise what actually loses you marks.",
    points: ["Full-paper checking", "Official CAIE mark schemes", "All O & A Level subjects"],
    visual: <VisualPastPaper />,
  },
  {
    icon: "study",
    title: "AI Study Feature",
    over: "The flagship — a session, not a tool",
    copy: "Select a past paper and it becomes a live study session: the AI questions you one by one, marks each answer against the official CAIE mark scheme, fields your follow-ups, and loops until mastery. Nothing else studies with you like this.",
    points: ["One-by-one questioning", "CAIE mark-scheme analysis", "Live mastery heatmaps"],
    visual: <VisualStudy />,
    flagship: true,
  },
];

const FeaturesPage = () => {
  useEffect(() => {
    document.title = "Features — Blackboard AI";
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="overline">The ecosystem</span>
            <h1 data-testid="features-heading">
              An intelligent learning ecosystem, <span className="grad-text">engineered for excellence.</span>
            </h1>
            <p className="lead">
              Six AI instruments sharing one brain and one goal: your highest possible O &amp; A
              Level grade.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section frows">
        <div className="wrap">
          {ROWS.map((r, i) => (
            <Reveal key={r.title} className={`frow${i % 2 ? " flip" : ""}${r.flagship ? " flagship-row" : ""}`}>
              <div className="frow-copy">
                <span className="overline">{r.over}</span>
                <h2 data-testid={`feature-title-${r.icon}`}>
                  {r.title}
                  {r.flagship && <span className="eco-flag inline">Flagship</span>}
                </h2>
                <p className="lead">{r.copy}</p>
                <ul className="tick-list">
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {r.flagship && (
                  <Link to="/ai-study" className="btn btn-primary btn-sm" data-testid="feature-study-cta">
                    Explore AI Study Feature <ArrowRight size={14} />
                  </Link>
                )}
              </div>
              <div className="frow-visual" data-testid={`feature-visual-${r.icon}`}>
                {r.visual}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="overline">Old way vs Blackboard way</span>
            <h2 data-testid="comparison-heading">Traditional study, upgraded.</h2>
          </Reveal>
          <Reveal>
            <div className="cmp holo" data-testid="comparison-table">
              <div className="cmp-row cmp-head">
                <span />
                <span>Traditional study</span>
                <span>Blackboard AI</span>
              </div>
              {COMPARISON.map((c) => (
                <div className="cmp-row" key={c.aspect}>
                  <span className="cmp-aspect">{c.aspect}</span>
                  <span className="cmp-old">
                    <X size={14} /> {c.old}
                  </span>
                  <span className="cmp-new">
                    <Check size={14} /> {c.bb}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section cta-final">
        <Reveal className="wrap cta-box holo">
          <span className="overline">One app, every instrument</span>
          <h2>Carry the whole ecosystem in your pocket.</h2>
          <p className="lead">Free to start. Built exclusively for Cambridge O &amp; A Levels.</p>
          <div className="cta-actions">
            <Link to="/pricing" className="btn btn-primary" data-testid="features-cta-pricing">
              See pricing <ArrowRight size={16} />
            </Link>
            <AppBadgeRow context="features-cta" caption />
          </div>
        </Reveal>
      </section>
    </>
  );
};
// new comment 
export default FeaturesPage;
