import { useCallback, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useExamStore } from '@/store/examStore';
import { QuestionCard } from '@/components/QuestionCard';
import { Timer } from '@/components/Timer';
import { answeredCount, flaggedCount } from '@/engine/scoring';

export function ExamPage() {
  const navigate = useNavigate();
  const session = useExamStore((s) => s.session);
  const toggleOption = useExamStore((s) => s.toggleOption);
  const toggleFlag = useExamStore((s) => s.toggleFlag);
  const goTo = useExamStore((s) => s.goTo);
  const next = useExamStore((s) => s.next);
  const prev = useExamStore((s) => s.prev);
  const finishExam = useExamStore((s) => s.finishExam);
  const abandonExam = useExamStore((s) => s.abandonExam);

  const [confirmFinish, setConfirmFinish] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  const handleFinish = useCallback(() => {
    finishExam();
    navigate('/results');
  }, [finishExam, navigate]);

  const total = session?.questions.length ?? 0;
  const answered = useMemo(() => (session ? answeredCount(session) : 0), [session]);
  const flagged = useMemo(() => (session ? flaggedCount(session) : 0), [session]);

  if (!session) return null;

  const question = session.questions[session.currentIndex];
  const answer = session.answers[question.id];
  const selected = answer?.selected ?? [];
  const isPractice = session.config.mode === 'practice';
  const showFeedback =
    isPractice && session.config.instantFeedback && selected.length > 0;
  const isLast = session.currentIndex === total - 1;
  const isFinished = Boolean(session.finishedAt);

  return (
    <div className="exam">
      <header className="exam__bar">
        <div className="exam__bar-left">
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => setNavOpen((o) => !o)}
          >
            {navOpen ? 'Hide' : 'Questions'} ({answered}/{total})
          </button>
          <div className="exam__progress" aria-hidden>
            <span
              className="exam__progress-fill"
              style={{ width: `${total ? (answered / total) * 100 : 0}%` }}
            />
          </div>
        </div>

        <div className="exam__bar-right">
          {flagged > 0 && <span className="exam__flagged">{flagged} flagged</span>}
          {session.config.mode === 'timed' && session.deadline && !isFinished && (
            <Timer deadline={session.deadline} onExpire={handleFinish} />
          )}
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => {
              if (window.confirm('Exit the exam? Your progress in this session will be discarded.')) {
                abandonExam();
                navigate('/');
              }
            }}
          >
            Exit
          </button>
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => setConfirmFinish(true)}
          >
            Finish
          </button>
        </div>
      </header>

      <div className="exam__body">
        {navOpen && (
          <nav className="navigator">
            <h3 className="navigator__title">Navigator</h3>
            <div className="navigator__grid">
              {session.questions.map((q, i) => {
                const a = session.answers[q.id];
                const isCurrent = i === session.currentIndex;
                const isAnswered = (a?.selected.length ?? 0) > 0;
                const isFlagged = a?.flagged;
                return (
                  <button
                    key={q.id}
                    type="button"
                    className={[
                      'navigator__cell',
                      isCurrent ? 'is-current' : '',
                      isAnswered ? 'is-answered' : '',
                      isFlagged ? 'is-flagged' : '',
                    ].join(' ')}
                    onClick={() => {
                      goTo(i);
                      setNavOpen(false);
                    }}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <ul className="navigator__legend">
              <li><span className="dot is-answered" /> Answered</li>
              <li><span className="dot is-flagged" /> Flagged</li>
              <li><span className="dot is-current" /> Current</li>
            </ul>
          </nav>
        )}

        <div className="exam__content">
          <QuestionCard
            question={question}
            selected={selected}
            onToggle={isFinished ? undefined : (id) => toggleOption(question.id, id)}
            showFeedback={showFeedback}
            disabled={isFinished}
            positionLabel={`Question ${session.currentIndex + 1} of ${total}`}
          />

          <div className="exam__controls">
            <button
              type="button"
              className="btn btn--ghost"
              onClick={prev}
              disabled={session.currentIndex === 0}
            >
              &larr; Previous
            </button>

            <button
              type="button"
              className={`btn btn--flag ${answer?.flagged ? 'is-active' : ''}`}
              onClick={() => toggleFlag(question.id)}
            >
              {answer?.flagged ? 'Unflag' : 'Flag for review'}
            </button>

            {isLast ? (
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setConfirmFinish(true)}
              >
                Finish exam
              </button>
            ) : (
              <button type="button" className="btn btn--primary" onClick={next}>
                Next &rarr;
              </button>
            )}
          </div>
        </div>
      </div>

      {confirmFinish && (
        <div className="modal" role="dialog" aria-modal="true">
          <div className="modal__backdrop" onClick={() => setConfirmFinish(false)} />
          <div className="modal__card">
            <h3 className="modal__title">Finish exam?</h3>
            <p className="modal__body">
              You have answered <strong>{answered}</strong> of <strong>{total}</strong>{' '}
              questions{flagged > 0 ? `, with ${flagged} flagged for review` : ''}.
              {answered < total && ' Unanswered questions will be marked incorrect.'}
            </p>
            <div className="modal__actions">
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setConfirmFinish(false)}
              >
                Keep working
              </button>
              <button type="button" className="btn btn--primary" onClick={handleFinish}>
                Submit &amp; grade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
