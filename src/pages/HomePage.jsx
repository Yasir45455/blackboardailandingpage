import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { AppBadgeRow } from "../components/common/AppBadges";
import { Reveal } from "../components/common/Reveal";
import { AccuracyRing, Tag } from "../components/holo/Mini";
import { FEATURES, STATS } from "../data/content";

const HeroVisual = () => (
  <div className="hv-stage" data-testid="hero-visual">
    <div className="hv-orb hv-orb-a" />
    <div className="hv-orb hv-orb-b" />
    <div className="hv-ring" />
    <div className="hv-gridfloor" />

    <div className="hv-panel holo scan deck-main">
      <div className="hv-panel-head">
        <Tag>MCQ Bubble Sheet · Physics 5054/12</Tag>
        <span className="live-dot">
          <i /> LIVE
        </span>
      </div>
      <div className="deck-cols">
        <div className="deck-paper">
          <p className="hv-q">Q14 · A car accelerates uniformly from rest to 20 m/s in 5.0 s. What is its acceleration?</p>
          <div className="mini-opts">
            <span>A · 2 m/s²</span>
            <span className="hit">B · 4 m/s²</span>
            <span>C · 5 m/s²</span>
            <span>D · 10 m/s²</span>
          </div>
        </div>
        <div className="deck-sheet">
          <span className="sheet-title">Bubble sheet</span>
          <div className="brow">
            <span className="sheet-q">Q12</span>
            <i className="bub on">A</i>
            <i className="bub">B</i>
            <i className="bub">C</i>
            <i className="bub">D</i>
          </div>
          <div className="brow">
            <span className="sheet-q">Q13</span>
            <i className="bub">A</i>
            <i className="bub on">B</i>
            <i className="bub">C</i>
            <i className="bub">D</i>
          </div>
          <div className="brow">
            <span className="sheet-q">Q14</span>
            <i className="bub bad">A</i>
            <i className="bub good">B</i>
            <i className="bub">C</i>
            <i className="bub">D</i>
          </div>
          <div className="brow">
            <span className="sheet-q">Q15</span>
            <i className="bub">A</i>
            <i className="bub">B</i>
            <i className="bub">C</i>
            <i className="bub">D</i>
          </div>
        </div>
      </div>
      <div className="deck-review">
        <span>Review wrong answers</span>
        <span>Q14 · why B is correct →</span>
      </div>
      <div className="hv-foot">
        <span>Paper progress</span>
        <div className="hv-bar">
          <i style={{ width: "68%" }} />
        </div>
        <b>68%</b>
      </div>
    </div>

    <div className="hv-panel-back holo">
      <span className="hv-mini-label">Mark Scheme · 5054/12</span>
      <div className="ms-lines">
        <span>
          <b>B1</b> correct option identified
        </span>
        <span>
          <b>M1</b> reasoning matched
        </span>
        <span>
          <b>✓</b> CAIE verified
        </span>
      </div>
    </div>

    <div className="hv-chip holo hv-chip-a">
      <AccuracyRing value={98} label="Accuracy" size={84} />
    </div>
    <div className="hv-chip holo hv-chip-b">
      <span className="hv-chip-num">+24</span>
      <span className="hv-chip-label">flashcards mastered today</span>
    </div>
    <div className="hv-chip holo hv-chip-c">
      <span className="pulse" /> AI Study Session · active
    </div>
    <div className="hv-chip holo hv-chip-d">
      <span className="pulse" /> CAIE mark scheme verified
    </div>
  </div>
);

const HomePage = () => {
  useEffect(() => {
    document.title = "Blackboard AI — Study Smarter. Score Higher.";
  }, []);

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <Reveal className="hero-copy">
            <span className="overline" data-testid="hero-overline">
              Pakistan's first AI learning platform for O &amp; A Levels
            </span>
            <h1 data-testid="hero-headline">
              Study Smarter.
              <br />
              Score Higher.
              <br />
              <span className="grad-text">Powered by AI.</span>
            </h1>
            <p className="lead">
              Blackboard AI turns real Cambridge past papers into intelligent practice — bubble-sheet
              MCQ solving, written answers marked against official CAIE marking schemes, and an AI
              that studies with you like a personal examiner.
            </p>
            <div className="hero-cta">
              <Link to="/ai-study" className="btn btn-primary" data-testid="hero-start-learning-button">
                Start Learning <ArrowRight size={16} />
              </Link>
              <Link to="/features" className="btn btn-ghost" data-testid="hero-explore-button">
                Explore the ecosystem
              </Link>
            </div>
            <AppBadgeRow context="home-hero" caption />
            <span className="hero-trust" data-testid="hero-caie-trust">
              <span className="pulse" /> Answers checked against official CAIE marking schemes
            </span>
          </Reveal>
          <Reveal delay={0.15}>
            <HeroVisual />
          </Reveal>
        </div>
      </section>

      <div className="marquee" data-testid="feature-marquee">
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <div className="marquee-group" key={n} aria-hidden={n === 1}>
              {FEATURES.map((f) => (
                <span key={`${n}-${f.slug}`} className="marquee-item">
                  {f.title} <i className="diamond" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="overline">The ecosystem</span>
            <h2 data-testid="ecosystem-heading">Six instruments. One intelligent platform.</h2>
            <p className="lead">
              Every tool shares one brain — what you miss in a quiz tonight shapes your flashcards
              tomorrow.
            </p>
          </Reveal>
          <div className="eco-grid">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal key={f.slug} delay={i * 0.06} className={`eco-cell${f.flagship ? " flagship" : ""}`}>
                  <Link
                    to={f.flagship ? "/ai-study" : "/features"}
                    className={`eco-card holo accent-${f.accent}`}
                    data-testid={`eco-card-${f.slug}`}
                  >
                    <div className="eco-icon">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                    {f.flagship && <span className="eco-flag">Flagship</span>}
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                    {f.flagship && (
                      <div className="eco-mini" aria-hidden="true">
                        <span className="eco-mini-q">AI asks · Q3 of 12</span>
                        <div className="eco-mini-bar">
                          <i />
                        </div>
                        <span className="eco-mini-a">Analyzing your answer…</span>
                      </div>
                    )}
                    <span className="eco-more">
                      {f.flagship ? "See the flagship" : "Explore"} <ArrowUpRight size={14} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section spotlight">
        <div className="wrap spot-grid">
          <Reveal className="spot-copy">
            <span className="overline">Flagship capability</span>
            <h2 data-testid="spotlight-heading">The AI Study Feature</h2>
            <p className="lead">
              Pick any past paper and it becomes a live study session. The AI asks questions one by
              one, analyzes every answer, answers your follow-ups — and doesn't stop until the topic
              is yours.
            </p>
            <ul className="tick-list">
              <li>Built on real Cambridge O &amp; A Level past papers</li>
              <li>Every answer checked against official CAIE mark schemes</li>
              <li>Follow-up questions, answered in context</li>
            </ul>
            <Link to="/ai-study" className="btn btn-primary" data-testid="spotlight-cta-button">
              See it in action <ArrowRight size={16} />
            </Link>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="spot-visual holo scan" data-testid="spotlight-visual">
              <div className="hv-panel-head">
                <Tag tone="lavender">AI Study Session</Tag>
                <span className="live-dot">
                  <i /> Q3 / 12
                </span>
              </div>
              <p className="hv-q">Explain why the rate of reaction doubles when temperature rises 10°C.</p>
              <div className="spot-answer">
                <span className="spot-who you">You</span>
                <p>Particles gain kinetic energy, so collisions are more frequent and more energetic…</p>
              </div>
              <div className="spot-answer">
                <span className="spot-who ai">AI</span>
                <p>
                  Strong answer — add “activation energy” and the collision theory reference for full
                  marks. Want the mark-scheme wording?
                </p>
              </div>
              <div className="hv-foot">
                <span>Session mastery</span>
                <div className="hv-bar">
                  <i style={{ width: "74%" }} />
                </div>
                <b>74%</b>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section stats-band">
        <div className="wrap stats-grid">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="stat" >
              <div data-testid={`stat-${s.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section cta-final">
        <Reveal className="wrap cta-box holo">
          <span className="overline">The future of studying is here</span>
          <h2 data-testid="cta-heading">Ready to transform your exam scores?</h2>
          <p className="lead">Download Blackboard AI and make every past paper work for you.</p>
          <div className="cta-actions">
            <Link to="/pricing" className="btn btn-primary" data-testid="cta-start-learning-button">
              Start Learning <ArrowRight size={16} />
            </Link>
            <AppBadgeRow context="home-cta" caption />
          </div>
        </Reveal>
      </section>
    </>
  );
};

export default HomePage;
