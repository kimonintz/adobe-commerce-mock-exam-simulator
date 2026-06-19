import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppHeader } from '@/components/AppHeader';
import { HomePage } from '@/pages/HomePage';
import { ExamPage } from '@/pages/ExamPage';
import { ResultsPage } from '@/pages/ResultsPage';
import { useExamStore } from '@/store/examStore';

/**
 * Top-level application: a small router with a persistent header. The exam and
 * results routes guard against being visited without an active session/result.
 */
export default function App() {
  const session = useExamStore((s) => s.session);
  const result = useExamStore((s) => s.result);
  const location = useLocation();

  const hideHeader = location.pathname === '/exam' && session && !session.finishedAt;

  return (
    <div className="app">
      {!hideHeader && <AppHeader />}
      <main className="app__main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/exam"
            element={session ? <ExamPage /> : <Navigate to="/" replace />}
          />
          <Route
            path="/results"
            element={result ? <ResultsPage /> : <Navigate to="/" replace />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
