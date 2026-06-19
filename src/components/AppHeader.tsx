import { Link } from 'react-router-dom';
import { EXAM_META } from '@/data/blueprint';

/** Persistent top bar with branding and the exam code. */
export function AppHeader() {
  return (
    <header className="header">
      <Link to="/" className="header__brand">
        <span className="header__logo" aria-hidden>
          <svg viewBox="0 0 64 64" width="28" height="28">
            <rect width="64" height="64" rx="14" fill="#fa0f00" />
            <path
              d="M27.5 14h9l13 36h-9.4l-2.6-7.7H26.5L23.9 50H14.5l13-36zm-.7 22.6h10.4L32 21.4l-5.2 15.2z"
              fill="#fff"
            />
          </svg>
        </span>
        <span className="header__titles">
          <span className="header__code">{EXAM_META.code}</span>
          <span className="header__sub">Front-End Developer Mock Exam Simulator</span>
        </span>
      </Link>
      <nav className="header__nav">
        <a
          className="header__link"
          href="https://experienceleague.adobe.com/en/docs/commerce-frontend-development"
          target="_blank"
          rel="noreferrer"
        >
          Frontend Dev Guide
        </a>
      </nav>
    </header>
  );
}
