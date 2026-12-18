import { useEffect } from "react";
import { ArrowDown, Sparkles } from "lucide-react";
import { Reveal } from "../components/common/Reveal";
import { AppBadgeRow } from "../components/common/AppBadges";
import StudySimulator from "../components/interactive/StudySimulator";
import { Tag, AccuracyRing, Heatmap, Bars } from "../components/holo/Mini";
import { STUDY_STEPS, MASTERY } from "../data/content";

const scrollToSim = () => {
  document.getElementById("simulator")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const AiStudyPage = () => {
  useEffect(() => {
    document.title = "AI Study Feature — Blackboard AI";
  }, []);

  return (
    <>
      <section className="page-hero study-hero">
        <div className="wrap study-hero-grid">
          <Reveal className="study-hero-copy">
            <span className="overline">The flagship · only on Blackboard AI</span>
            <h1 data-testid="ai-study-heading">
              Turn Any Past Paper Into Your Own <span className="grad-text">AI Study Session.</span>
            </h1>
            <p className="lead">
              Select a past paper → AI asks questions one by one → You answer → AI analyzes → You ask
              follow-up questions → Continue. Until the topic is yours. Every answer is marked
              against the official CAIE mark scheme — exam-room-grade accuracy.
            </p>
            <div className="hero-cta">
              <button className="btn btn-primary" onClick={scrollToSim} data-testid="ai-study-start-session-button">
                Start an AI Study Session <ArrowDown size={16} />
              </button>
            </div>
            <AppBadgeRow context="study-hero" caption />
          </Reveal>

          <Reveal delay={0.15}>
            <div className="study-stage" data-testid="ai-study-hero-visual">
              <div className="hv-orb hv-orb-a" />
              <div className="hv-orb hv-orb-b" />
              <div className="hv-ring" />
              <div className="hv-panel holo scan">
                <div className="hv-panel-head">
                  <Tag tone="lavender">Physics 5054/22 · May/June 2024</Tag>
                  <span className="live-dot">
                    <i /> AI marking
                  </span>
                </div>
                <p className="hv-q">
                  3 (a) A ball is thrown vertically upwards. Describe the energy changes from the
                  moment it leaves the hand until it reaches its highest point. [3]
                </p>
                <div className="paper-answer">
                  <span className="paper-answer-label">Your answer — write here</span>
                  <p>
                    Its kinetic energy is converted into gravitational potential energy as it rises
                    <span className="mk-tick">✓ M1</span> …at the highest point, all of the kinetic
                    energy has become potential energy<span className="mk-tick">✓ B1</span>
                  </p>
                  <i className="paper-line" />
                  <i className="paper-line short" />
                </div>
                <div className="mk-side">
                  <span className="mk-note">✓ M1 · energy transfer stated</span>
                  <span className="mk-note">✓ B1 · highest point identified</span>
                  <span className="mk-note miss">✗ A1 · “no air resistance” missing</span>
                </div>
                <div className="hv-foot">
                  <span>Checked against CAIE mark scheme 5054</span>
                  <div className="hv-bar">
                    <i style={{ width: "67%" }} />
                  </div>
                  <b>2/3</b>
                </div>
              </div>
              <div className="hv-chip holo hv-chip-a">
                <AccuracyRing value={97} label="Scheme match" size={84} />
              </div>
              <div className="hv-chip holo hv-chip-c">
                <span className="pulse" /> Mark scheme 5054/22 loaded
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="overline">How a session flows</span>
            <h2 data-testid="steps-heading">Six steps. Zero guesswork.</h2>
          </Reveal>
          <div className="steps" data-testid="study-steps">
            {STUDY_STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 0.07} className="step-cell">
                  <div className="step holo">
                    <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
                    <div className="eco-icon">
                      <Icon size={20} strokeWidth={1.8} />
                    </div>
                    <h4>{s.title}</h4>
                    <p>{s.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="simulator">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="overline">Try it right here</span>
            <h2 data-testid="simulator-heading">A taste of a live session.</h2>
            <p className="lead">
              Pick a real past paper and let the AI question you — a miniature of the full in-app
              experience.
            </p>
          </Reveal>
          <Reveal>
            <StudySimulator />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap mastery-grid">
          <Reveal className="mastery-copy">
            <span className="overline">After every session</span>
            <h2 data-testid="mastery-heading">Your mastery, visualized.</h2>
            <p className="lead">
              Each answer feeds your personal dashboard — topic scores, knowledge-gap heatmaps and a
              revision queue that updates itself. You always know exactly what to study next.
            </p>
            <ul className="tick-list">
              <li>Topic-by-topic score tracking across every subject</li>
              <li>Knowledge-gap heatmaps after each session</li>
              <li>Weak spots auto-queued into tomorrow's flashcards</li>
            </ul>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mastery-board holo scan" data-testid="mastery-dashboard">
              <div className="hv-panel-head">
                <Tag>Mastery dashboard</Tag>
                <span className="live-dot">
                  <i /> syncing
                </span>
              </div>
              <Bars items={MASTERY} />
              <div className="mastery-heat">
                <span className="hv-mini-label">Knowledge gaps · this month</span>
                <Heatmap cells={48} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section cta-final">
        <Reveal className="wrap cta-box holo">
          <Sparkles size={22} className="cta-spark" />
          <h2 data-testid="study-cta-heading">The future of exam preparation is a session away.</h2>
          <p className="lead">
            AI-powered learning. Built around real past papers. Designed for the future of studying.
          </p>
          <div className="cta-actions">
            <button className="btn btn-primary" onClick={scrollToSim} data-testid="study-cta-start-button">
              Start an AI Study Session
            </button>
            <AppBadgeRow context="study-cta" caption />
          </div>
        </Reveal>
      </section>
    </>
  );
};

export default AiStudyPage;
