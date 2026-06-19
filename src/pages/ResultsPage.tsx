import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExamStore } from '@/store/examStore';
import { DOMAIN_BY_ID } from '@/data/blueprint';
import { QuestionCard } from '@/components/QuestionCard';
import { formatDuration, isAnswerCorrect } from '@/engine/scoring';

type ReviewFilter = 'all' | 'incorrect' | 'flagged';

export function ResultsPage() {
  const navigate = useNavigate();
  const session = useExamStore((s) => s.session);
  const result = useExamStore((s) => s.result);
  const retakeSeed = useExamStore((s) => s.retakeSeed);
  const clearResult = useExamStore((s) => s.clearResult);

  const [filter, setFilter] = useState<ReviewFilter>('all');

  const reviewItems = useMemo(() => {
    if (!session) return [];
    return session.questions
      .map((q) => {
        const answer = session.answers[q.id];
        const selected = answer?.selected ?? [];
        return {
          question: q,
          selected,
          correct: isAnswerCorrect(q, selected),
          flagged: answer?.flagged ?? false,
        };
      })
      .filter((item) => {
        if (filter === 'incorrect') return !item.correct;
        if (filter === 'flagged') return item.flagged;
        return true;
      });
  }, [session, filter]);

  if (!session || !result) return null;

  const pass = result.passed;
  const ringStyle = {
    background: `conic-gradient(${pass ? 'var(--ok)' : 'var(--bad)'} ${result.percentage * 3.6}deg, var(--ring-track) 0deg)`,
  };

  const handleRetake = () => {
    retakeSeed(session.config.seed);
    navigate('/exam');
  };

  const handleNew = () => {
    clearResult();
    navigate('/');
  };

  return (
    <div className="results">
      <section className={`results__hero ${pass ? 'is-pass' : 'is-fail'}`}>
        <div className="score-ring" style={ringStyle}>
          <div className="score-ring__inner">
            <span className="score-ring__pct">{result.percentage}%</span>
            <span className="score-ring__label">{pass ? 'Passed' : 'Not yet'}</span>
          </div>
        </div>

        <div className="results__summary">
          <h1 className="results__title">
            {pass ? 'Congratulations \u2014 you passed!' : 'Keep practicing'}
          </h1>
          <p className="results__sub">
            You scored <strong>{result.correct}</strong> out of <strong>{result.total}</strong>{' '}
            ({result.percentage}%). Passing score is {result.passingScore}%.
          </p>
          <div className="results__facts">
            <span className="fact">
              <span className="fact__label">Time</span>
              <span className="fact__value">{formatDuration(result.durationSeconds)}</span>
            </span>
            <span className="fact">
              <span className="fact__label">Mode</span>
              <span className="fact__value">{session.config.mode}</span>
            </span>
            <span className="fact">
              <span className="fact__label">Seed</span>
              <span className="fact__value">{session.config.seed}</span>
            </span>
          </div>
          <div className="results__actions">
            <button type="button" className="btn btn--primary" onClick={handleRetake}>
              Retake this exam
            </button>
            <button type="button" className="btn btn--ghost" onClick={handleNew}>
              New exam
            </button>
          </div>
        </div>
      </section>

      <section className="panel">
        <h2 className="panel__title">Performance by domain</h2>
        <ul className="domain-scores">
          {result.domainScores.map((ds) => {
            const meta = DOMAIN_BY_ID[ds.domain];
            const weak = ds.percentage < result.passingScore;
            return (
              <li key={ds.domain} className="domain-scores__row">
                <div className="domain-scores__head">
                  <span className="domain-scores__name">{meta?.name ?? ds.domain}</span>
                  <span className={`domain-scores__pct ${weak ? 'is-weak' : 'is-strong'}`}>
                    {ds.correct}/{ds.total} &middot; {ds.percentage}%
                  </span>
                </div>
                <div className="domain-scores__bar">
                  <span
                    className={`domain-scores__fill ${weak ? 'is-weak' : 'is-strong'}`}
                    style={{ width: `${ds.percentage}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="panel">
        <div className="panel__header">
          <h2 className="panel__title">Review answers</h2>
          <div className="segmented segmented--sm">
            {(['all', 'incorrect', 'flagged'] as ReviewFilter[]).map((f) => (
              <button
                key={f}
                type="button"
                className={`segmented__btn ${filter === f ? 'is-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {reviewItems.length === 0 ? (
          <p className="empty">Nothing to show for this filter.</p>
        ) : (
          <div className="review">
            {reviewItems.map((item, i) => (
              <div
                key={item.question.id}
                className={`review__item ${item.correct ? 'is-correct' : 'is-incorrect'}`}
              >
                <div className="review__status">
                  <span className={`review__mark ${item.correct ? 'is-correct' : 'is-incorrect'}`}>
                    {item.correct ? '\u2713' : '\u2717'}
                  </span>
                  {item.flagged && <span className="review__flag">Flagged</span>}
                </div>
                <QuestionCard
                  question={item.question}
                  selected={item.selected}
                  showFeedback
                  positionLabel={`Review ${i + 1} of ${reviewItems.length}`}
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
