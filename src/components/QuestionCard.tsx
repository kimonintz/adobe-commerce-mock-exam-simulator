import type { Question } from '@/types';
import { CodeBlock } from './CodeBlock';
import { DifficultyBadge, DomainBadge } from './badges';

interface QuestionCardProps {
  question: Question;
  selected: string[];
  /** Toggle an option. Omit to render read-only (review mode). */
  onToggle?: (optionId: string) => void;
  /** Reveal which options are correct/incorrect and show the explanation. */
  showFeedback?: boolean;
  /** Disable interaction (e.g. after time runs out). */
  disabled?: boolean;
  /** Optional positional label, e.g. "Question 3 of 50". */
  positionLabel?: string;
}

/**
 * Renders a single question: prompt, optional code, selectable options, and
 * (when requested) per-option feedback plus the explanation. Used by both the
 * exam runner and the results review list.
 */
export function QuestionCard({
  question,
  selected,
  onToggle,
  showFeedback = false,
  disabled = false,
  positionLabel,
}: QuestionCardProps) {
  const inputType = question.type === 'multiple' ? 'checkbox' : 'radio';
  const selectedSet = new Set(selected);

  return (
    <article className="question">
      <div className="question__meta">
        {positionLabel && <span className="question__position">{positionLabel}</span>}
        <DomainBadge domain={question.domain} />
        <DifficultyBadge difficulty={question.difficulty} />
        <span className="badge badge--type">
          {question.type === 'multiple' ? 'Multiple answer' : 'Single answer'}
        </span>
      </div>

      <h2 className="question__prompt">{question.prompt}</h2>

      {question.code && <CodeBlock code={question.code} language={question.codeLanguage} />}

      <ul className="options">
        {question.options.map((option) => {
          const isSelected = selectedSet.has(option.id);
          const stateClass = showFeedback
            ? option.correct
              ? 'option--correct'
              : isSelected
                ? 'option--incorrect'
                : ''
            : isSelected
              ? 'option--selected'
              : '';

          return (
            <li key={option.id} className={`option ${stateClass}`}>
              <label className="option__label">
                <input
                  className="option__input"
                  type={inputType}
                  name={question.id}
                  checked={isSelected}
                  disabled={disabled || !onToggle}
                  onChange={() => onToggle?.(option.id)}
                />
                <span className="option__text">{option.text}</span>
                {showFeedback && option.correct && (
                  <span className="option__tag option__tag--correct">Correct</span>
                )}
                {showFeedback && !option.correct && isSelected && (
                  <span className="option__tag option__tag--incorrect">Your choice</span>
                )}
              </label>
              {showFeedback && option.rationale && (
                <p className="option__rationale">{option.rationale}</p>
              )}
            </li>
          );
        })}
      </ul>

      {showFeedback && (
        <div className="explanation">
          <h3 className="explanation__title">Explanation</h3>
          <p className="explanation__body">{question.explanation}</p>
          {question.reference && (
            <p className="explanation__ref">Reference: {question.reference}</p>
          )}
          {question.tags.length > 0 && (
            <div className="explanation__tags">
              {question.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
