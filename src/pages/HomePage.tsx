import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Difficulty, DomainId, ExamMode } from '@/types';
import { ALL_DOMAIN_IDS, EXAM_DOMAINS, EXAM_META } from '@/data/blueprint';
import { useExamStore } from '@/store/examStore';
import {
  TEMPLATE_COUNT,
  estimateVariantCapacity,
} from '@/engine/generator';
import { formatDuration } from '@/engine/scoring';

const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard'];

export function HomePage() {
  const navigate = useNavigate();
  const draft = useExamStore((s) => s.draftConfig);
  const setConfig = useExamStore((s) => s.setConfig);
  const regenerateSeed = useExamStore((s) => s.regenerateSeed);
  const startExam = useExamStore((s) => s.startExam);
  const history = useExamStore((s) => s.history);
  const retakeSeed = useExamStore((s) => s.retakeSeed);
  const clearHistory = useExamStore((s) => s.clearHistory);

  const selectedDomains = draft.domains.length ? draft.domains : ALL_DOMAIN_IDS;
  const capacity = useMemo(
    () => estimateVariantCapacity(selectedDomains),
    [selectedDomains],
  );

  const toggleDomain = (id: DomainId) => {
    const set = new Set(draft.domains);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    setConfig({ domains: Array.from(set) });
  };

  const toggleDifficulty = (d: Difficulty) => {
    const set = new Set(draft.difficulties);
    if (set.has(d)) set.delete(d);
    else set.add(d);
    setConfig({ difficulties: Array.from(set) });
  };

  const handleStart = () => {
    startExam();
    navigate('/exam');
  };

  const handleRetake = (seed: number) => {
    retakeSeed(seed);
    navigate('/exam');
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">{EXAM_META.code} &middot; Adobe Commerce</p>
          <h1 className="hero__title">Front-End Developer Mock Exam Simulator</h1>
          <p className="hero__lede">
            Practice for the <strong>{EXAM_META.title}</strong> certification with an
            unlimited, blueprint-weighted question generator. Every exam is composed on
            demand from templates and topic pools across Themes, Layout XML, RequireJS,
            KnockoutJS, LESS, UI Components, Static Content Deployment, and Developer Tools.
          </p>
          <div className="hero__stats">
            <Stat label="Question templates" value={TEMPLATE_COUNT.toLocaleString()} />
            <Stat label="Unique variants (est.)" value={`${capacity.toLocaleString()}+`} />
            <Stat label="Objective domains" value={String(EXAM_DOMAINS.length)} />
            <Stat label="Passing score" value={`${EXAM_META.defaultPassingScore}%`} />
          </div>
        </div>
      </section>

      <div className="home__grid">
        <section className="panel config">
          <h2 className="panel__title">Configure your exam</h2>

          <div className="field">
            <span className="field__label">Mode</span>
            <div className="segmented">
              {(['practice', 'timed'] as ExamMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`segmented__btn ${draft.mode === m ? 'is-active' : ''}`}
                  onClick={() => setConfig({ mode: m })}
                >
                  {m === 'practice' ? 'Practice' : 'Timed'}
                </button>
              ))}
            </div>
            <p className="field__hint">
              {draft.mode === 'practice'
                ? 'Untimed. Optionally reveal explanations as you answer.'
                : `Simulates the real exam clock (${draft.timeLimitMinutes} min).`}
            </p>
          </div>

          <div className="field field--row">
            <label className="field__col">
              <span className="field__label">Questions: {draft.questionCount}</span>
              <input
                type="range"
                min={5}
                max={120}
                step={5}
                value={draft.questionCount}
                onChange={(e) => setConfig({ questionCount: Number(e.target.value) })}
              />
            </label>
            <label className="field__col">
              <span className="field__label">Passing score: {draft.passingScore}%</span>
              <input
                type="range"
                min={50}
                max={90}
                step={1}
                value={draft.passingScore}
                onChange={(e) => setConfig({ passingScore: Number(e.target.value) })}
              />
            </label>
          </div>

          {draft.mode === 'timed' && (
            <label className="field">
              <span className="field__label">
                Time limit: {draft.timeLimitMinutes} min ({formatDuration(draft.timeLimitMinutes * 60)})
              </span>
              <input
                type="range"
                min={10}
                max={180}
                step={5}
                value={draft.timeLimitMinutes}
                onChange={(e) => setConfig({ timeLimitMinutes: Number(e.target.value) })}
              />
            </label>
          )}

          {draft.mode === 'practice' && (
            <label className="toggle">
              <input
                type="checkbox"
                checked={draft.instantFeedback}
                onChange={(e) => setConfig({ instantFeedback: e.target.checked })}
              />
              <span>Reveal explanation immediately after answering</span>
            </label>
          )}

          <div className="field">
            <span className="field__label">Objective domains</span>
            <p className="field__hint">
              None selected = full blueprint mix (weighted automatically).
            </p>
            <div className="chips">
              {EXAM_DOMAINS.map((d) => {
                const active = draft.domains.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    className={`chip ${active ? 'is-active' : ''}`}
                    onClick={() => toggleDomain(d.id)}
                    title={d.description}
                  >
                    {d.name}
                    <span className="chip__weight">{d.weight}%</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="field">
            <span className="field__label">Difficulty</span>
            <p className="field__hint">None selected = all difficulties.</p>
            <div className="chips">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`chip chip--diff ${draft.difficulties.includes(d) ? 'is-active' : ''}`}
                  onClick={() => toggleDifficulty(d)}
                >
                  {d[0].toUpperCase() + d.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <span className="field__label">Seed</span>
            <p className="field__hint">
              The same seed + settings always generates the same exam (great for retakes).
            </p>
            <div className="seed">
              <input
                type="number"
                className="seed__input"
                value={draft.seed}
                onChange={(e) => setConfig({ seed: Number(e.target.value) >>> 0 })}
              />
              <button type="button" className="btn btn--ghost" onClick={regenerateSeed}>
                Randomize
              </button>
            </div>
          </div>

          <button type="button" className="btn btn--primary btn--lg" onClick={handleStart}>
            Generate &amp; start exam
          </button>
        </section>

        <aside className="home__aside">
          <section className="panel">
            <h2 className="panel__title">Exam blueprint</h2>
            <ul className="blueprint">
              {EXAM_DOMAINS.map((d) => (
                <li key={d.id} className="blueprint__row">
                  <div className="blueprint__head">
                    <span className="blueprint__name">{d.blueprintTitle}</span>
                    <span className="blueprint__weight">{d.weight}%</span>
                  </div>
                  <div className="blueprint__bar">
                    <span
                      className={`blueprint__fill badge--${d.id}`}
                      style={{ width: `${d.weight * 4}%` }}
                    />
                  </div>
                  <p className="blueprint__desc">{d.description}</p>
                </li>
              ))}
            </ul>
          </section>

          {history.length > 0 && (
            <section className="panel">
              <div className="panel__header">
                <h2 className="panel__title">Recent attempts</h2>
                <button type="button" className="btn btn--ghost btn--sm" onClick={clearHistory}>
                  Clear
                </button>
              </div>
              <ul className="history">
                {history.slice(0, 8).map((h) => (
                  <li key={h.sessionId} className="history__row">
                    <span className={`history__badge ${h.passed ? 'is-pass' : 'is-fail'}`}>
                      {h.passed ? 'PASS' : 'FAIL'}
                    </span>
                    <span className="history__score">{h.percentage}%</span>
                    <span className="history__meta">
                      {h.correct}/{h.total} &middot; {h.mode}
                    </span>
                    <span className="history__date">
                      {new Date(h.finishedAt).toLocaleDateString()}
                    </span>
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={() => handleRetake(h.seed)}
                    >
                      Retake
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="stat">
      <span className="stat__value">{value}</span>
      <span className="stat__label">{label}</span>
    </div>
  );
}
