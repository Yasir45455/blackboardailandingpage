import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, RotateCcw, ArrowRight, Sparkles } from "lucide-react";
import { PAPERS } from "../../data/content";
import { Tag } from "../holo/Mini";

const StudySimulator = () => {
  const [paper, setPaper] = useState(null);
  const [qi, setQi] = useState(0);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(null);
  const [totalAwarded, setTotalAwarded] = useState(0);
  const [followup, setFollowup] = useState(null);
  const [done, setDone] = useState(false);

  const reset = (p = null) => {
    setPaper(p);
    setQi(0);
    setAnswer("");
    setResult(null);
    setTotalAwarded(0);
    setFollowup(null);
    setDone(false);
  };

  const question = paper ? paper.questions[qi] : null;
  const totalQ = paper ? paper.questions.length : 0;
  const totalMarks = paper ? paper.questions.reduce((a, q) => a + q.marks, 0) : 0;
  const progress = paper ? ((done ? totalQ : qi + (result ? 1 : 0)) / totalQ) * 100 : 0;
  const schemeCode = paper ? paper.subject.split(" ").pop() : "";

  const submit = () => {
    if (!answer.trim() || result) return;
    const a = answer.toLowerCase();
    const hits = question.points.map((p) => p.tokens.some((t) => a.includes(t)));
    const per = question.marks / question.points.length;
    const awarded = Math.round(hits.filter(Boolean).length * per);
    setResult({ hits, awarded });
    setTotalAwarded((s) => s + awarded);
  };

  const next = () => {
    setFollowup(null);
    setAnswer("");
    setResult(null);
    if (qi + 1 >= totalQ) setDone(true);
    else setQi((v) => v + 1);
  };

  return (
    <div className="sim holo" data-testid="ai-study-simulator">
      <div className="sim-head">
        <Tag>Live session simulator</Tag>
        <div className="sim-progress" data-testid="sim-progress">
          <div className="sim-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="sim-count">
          {paper ? (done ? `${totalQ}/${totalQ}` : `${qi + 1}/${totalQ}`) : "0/0"}
        </span>
      </div>

      <div className="sim-body">
        <aside className="sim-side">
          <span className="sim-side-label">1 · Select a past paper</span>
          {PAPERS.map((p) => (
            <button
              key={p.id}
              className={`sim-paper${paper?.id === p.id ? " active" : ""}`}
              onClick={() => reset(p)}
              data-testid={`sim-paper-${p.id}`}
            >
              <strong>{p.subject}</strong>
              <span>
                {p.board} · {p.year}
              </span>
            </button>
          ))}
        </aside>

        <div className="sim-stage">
          <AnimatePresence mode="wait">
            {!paper && (
              <motion.div
                key="empty"
                className="sim-empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Sparkles size={26} />
                <p>
                  Choose a real CAIE past paper on the left. The AI will ask you theory questions one
                  by one — and mark each answer against the official mark scheme.
                </p>
              </motion.div>
            )}

            {paper && !done && (
              <motion.div
                key={`${paper.id}-${qi}`}
                className="sim-question"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
              >
                <span className="sim-topic">
                  {paper.subject} · {question.topic} · {paper.year}
                </span>
                <h4 data-testid="sim-question-text">
                  {question.q}
                  <span className="sim-marks">[{question.marks}]</span>
                </h4>
                <textarea
                  className="sim-answer"
                  rows={4}
                  placeholder="Write your answer exactly as you would in the exam…"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  disabled={!!result}
                  data-testid="sim-answer-input"
                />
                {!result && (
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={submit}
                    disabled={!answer.trim()}
                    data-testid="sim-submit-button"
                  >
                    Submit answer <ArrowRight size={14} />
                  </button>
                )}

                <AnimatePresence>
                  {result && (
                    <motion.div
                      className="sim-feedback"
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="sim-verdict" data-testid="sim-verdict">
                        {result.awarded >= question.marks ? (
                          <>
                            <Check size={16} className="ok" /> {result.awarded}/{question.marks} marks
                            · matched CAIE mark scheme {schemeCode}
                          </>
                        ) : (
                          <>
                            <X size={16} className="bad" /> {result.awarded}/{question.marks} marks ·
                            checked against CAIE mark scheme {schemeCode}
                          </>
                        )}
                      </div>
                      <ul className="mp-list" data-testid="sim-marking-points">
                        {question.points.map((p, i) => (
                          <li key={p.text} className={result.hits[i] ? "hit" : "miss"} data-testid={`sim-mp-${i}`}>
                            {result.hits[i] ? <Check size={14} /> : <X size={14} />}
                            {p.text}
                          </li>
                        ))}
                      </ul>
                      <p className="sim-ai-note" data-testid="sim-feedback-text">
                        {question.feedback}
                      </p>
                      <div className="sim-followups">
                        {question.followups.map((f) => (
                          <button
                            key={f}
                            className={`chip-btn${followup === f ? " active" : ""}`}
                            onClick={() => setFollowup(f)}
                            data-testid={`sim-followup-${f.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                      {followup && (
                        <p className="sim-followup-reply" data-testid="sim-followup-reply">
                          <Sparkles size={13} /> Great question — in a real session the AI expands
                          “{followup}” with mark-scheme examples before moving on.
                        </p>
                      )}
                      <button className="btn btn-primary btn-sm" onClick={next} data-testid="sim-next-button">
                        {qi + 1 >= totalQ ? "Finish session" : "Next question"} <ArrowRight size={14} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {paper && done && (
              <motion.div
                key="done"
                className="sim-done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <span className="sim-done-score" data-testid="sim-score">
                  {totalAwarded}/{totalMarks}
                </span>
                <h4>Session complete — marks awarded to CAIE scheme</h4>
                <p>
                  The AI logged your mastery for {paper.subject} and queued your missed marking
                  points into flashcards for tomorrow's revision.
                </p>
                <div className="sim-done-actions">
                  <button className="btn btn-ghost btn-sm" onClick={() => reset(paper)} data-testid="sim-restart-button">
                    <RotateCcw size={14} /> Restart paper
                  </button>
                  <button className="btn btn-primary btn-sm" onClick={() => reset(null)} data-testid="sim-newpaper-button">
                    New paper <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default StudySimulator;
