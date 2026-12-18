import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown, Sparkles, ArrowRight } from "lucide-react";
import { Reveal } from "../components/common/Reveal";
import { AppBadgeRow } from "../components/common/AppBadges";
import { PLANS, MATRIX, FAQS } from "../data/content";

const PricingPage = () => {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    document.title = "Pricing — Blackboard AI";
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Reveal>
            <span className="overline">Pricing</span>
            <h1 data-testid="pricing-heading">
              Simple, transparent pricing <span className="grad-text">for every student.</span>
            </h1>
            <p className="lead">
              Start free, then one simple monthly plan — priced by how much AI firepower you use:
              flashcard sets, quizzes, study sessions, chat assistant and wrong-answer reviews.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section plans-section">
        <div className="wrap plans-grid">
          {PLANS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className={`plan-cell${p.flagship ? " flagship" : ""}`}>
              <div className={`plan holo${p.flagship ? " beam" : ""}`} data-testid={`plan-card-${p.id}`}>
                {p.flagship && (
                  <span className="plan-flag">
                    <Sparkles size={13} /> Flagship · AI Study Feature
                  </span>
                )}
                <h3>{p.name}</h3>
                <p className="plan-blurb">{p.blurb}</p>
                <div className="plan-price" data-testid={`plan-price-${p.id}`}>
                  <span>{p.monthly === 0 ? "Rs 0" : `Rs ${p.monthly.toLocaleString()}`}</span>
                  <small>{p.monthly === 0 ? "forever" : "PKR / month"}</small>
                </div>
                <ul className="plan-list">
                  {p.features.map((f) => (
                    <li key={f}>
                      <Check size={15} /> {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/ai-study"
                  className={`btn ${p.flagship ? "btn-primary" : "btn-ghost"}`}
                  data-testid={`plan-cta-${p.id}`}
                >
                  {p.cta} <ArrowRight size={15} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="wrap plans-note">
          Introductory pricing in PKR, billed monthly — final pricing announced at launch. Every new
          account gets a 7-day Pro Student trial, no card required.
        </p>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="overline">Compare plans</span>
            <h2 data-testid="matrix-heading">Exactly what each plan unlocks.</h2>
          </Reveal>
          <Reveal>
            <div className="cmp holo" data-testid="plan-matrix">
              <div className="cmp-row cmp-head cmp-four">
                <span>AI feature usage</span>
                <span>Starter</span>
                <span className="hl">Pro Student</span>
                <span>Scholar Mastery</span>
              </div>
              {MATRIX.map((m) => (
                <div className="cmp-row cmp-four" key={m.label}>
                  <span className="cmp-aspect">{m.label}</span>
                  {m.values.map((v, vi) => (
                    <span key={vi} className={`cmp-val${m.label === "AI study sessions" ? " glow-cell" : ""}${vi === 1 ? " hl" : ""}`}>
                      {v}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap faq-wrap">
          <Reveal className="sec-head">
            <span className="overline">Questions</span>
            <h2 data-testid="faq-heading">Frequently asked.</h2>
          </Reveal>
          <div className="faq-list">
            {FAQS.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.04}>
                <div className={`faq holo${openFaq === i ? " open" : ""}`} data-testid={`faq-item-${i}`}>
                  <button
                    className="faq-q"
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                    data-testid={`faq-toggle-${i}`}
                    aria-expanded={openFaq === i}
                  >
                    {f.q}
                    <ChevronDown size={17} />
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        className="faq-a"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p>{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-final">
        <Reveal className="wrap cta-box holo">
          <span className="overline">Available on iOS &amp; Android</span>
          <h2>Your highest grade is one download away.</h2>
          <div className="cta-actions">
            <AppBadgeRow context="pricing-cta" />
            <Link to="/ai-study" className="btn btn-ghost" data-testid="pricing-cta-study">
              Preview the AI Study Feature
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
};

export default PricingPage;
