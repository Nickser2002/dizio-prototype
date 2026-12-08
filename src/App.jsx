import React, { useState, useCallback } from 'react';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import {
  Preloader,
  MenuOverlay,
  SampleBoxModal,
  QuizModal,
  MediaModal,
} from './components/Overlays';

export default function App() {
  const [showPreloader, setShowPreloader] = useState(true);
  const [route, setRoute] = useState({ page: 'home' });
  const [menuOpen, setMenuOpen] = useState(false);
  const [quizModal, setQuizModal] = useState(null);
  const [sampleBoxFormat, setSampleBoxFormat] = useState(null);
  const [mediaModal, setMediaModal] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  const navigate = useCallback((nextRoute) => {
    setRoute(nextRoute);
    if (nextRoute.hash) {
      setTimeout(() => {
        const el = document.getElementById(nextRoute.hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9FC] text-[#3F2B46]">
      {showPreloader && <Preloader onDone={() => setShowPreloader(false)} />}

      {/* Sticky Site Header (exact 1227:1473 geometry) */}
      <header className="sticky top-0 z-30 bg-[#FAF9FC]/92 backdrop-blur-md hairline-b">
        <div className="dizio-container h-[56px] px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="flex items-center"
              aria-label="На главную Dizio"
            >
              <img src="./images/dizio-logo-dark.svg" alt="DIZIO" className="h-[18px] w-auto" />
            </button>

            {/* Quiet quick desktop links for smooth stakeholder demo */}
            <nav className="flex items-center gap-6 text-[12px] text-[#69576F]">
              <button
                type="button"
                onClick={() => navigate({ page: 'catalog', category: 'Все' })}
                className={`hover:text-[#3F2B46] transition ${
                  route.page === 'catalog' || route.page === 'product' ? 'font-medium text-[#3F2B46]' : ''
                }`}
              >
                Каталог
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'projects' })}
                className={`hover:text-[#3F2B46] transition ${
                  route.page === 'projects' || route.page === 'project' ? 'font-medium text-[#3F2B46]' : ''
                }`}
              >
                Проекты
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'home', hash: 'section-3d' })}
                className="hover:text-[#3F2B46] transition"
              >
                3D и примерка
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'home', hash: 'section-fabrics' })}
                className="hover:text-[#3F2B46] transition"
              >
                Ткани и бокс
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => setQuizModal({})}
              className="text-[12px] text-[#3F2B46] underline underline-offset-4 hover:text-[#6B3CF5] transition"
            >
              Рассчитать КП по файлу
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="w-8 h-8 flex flex-col items-center justify-center gap-[5px] hover:opacity-70 transition"
              aria-label="Открыть меню"
            >
              <span className="w-[18px] h-[1.5px] bg-[#3F2B46]" />
              <span className="w-[18px] h-[1.5px] bg-[#3F2B46]" />
            </button>
          </div>
        </div>
      </header>

      {/* Active Page */}
      <main>
        {route.page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenQuiz={(payload) => setQuizModal(payload)}
            onOpenSampleBox={(fmt) => setSampleBoxFormat(fmt || 'Ресторан')}
            onOpenMediaModal={(m) => setMediaModal(m)}
            onToast={showToast}
          />
        )}

        {route.page === 'catalog' && (
          <CatalogPage
            key={route.category || 'Все'}
            initialCategory={route.category || 'Все'}
            onNavigate={navigate}
            onOpenQuiz={(payload) => setQuizModal(payload)}
          />
        )}

        {route.page === 'product' && (
          <ProductPage
            key={route.productId || 'lilia'}
            productId={route.productId || 'lilia'}
            onNavigate={navigate}
            onOpenQuiz={(payload) => setQuizModal(payload)}
            onOpenSampleBox={(fmt) => setSampleBoxFormat(fmt || 'Ресторан')}
            onToast={showToast}
          />
        )}

        {route.page === 'projects' && (
          <ProjectsPage
            onNavigate={navigate}
            onOpenQuiz={(payload) => setQuizModal(payload)}
          />
        )}

        {route.page === 'project' && (
          <ProjectDetailPage
            key={route.projectId || 'terrace'}
            projectId={route.projectId || 'terrace'}
            onNavigate={navigate}
            onOpenQuiz={(payload) => setQuizModal(payload)}
          />
        )}
      </main>

      {/* Overlays */}
      {menuOpen && (
        <MenuOverlay
          onClose={() => setMenuOpen(false)}
          onNavigate={navigate}
          onOpenQuiz={(payload) => setQuizModal(payload)}
        />
      )}

      {quizModal !== null && (
        <QuizModal payload={quizModal} onClose={() => setQuizModal(null)} />
      )}

      {sampleBoxFormat !== null && (
        <SampleBoxModal
          initialFormat={sampleBoxFormat}
          onClose={() => setSampleBoxFormat(null)}
        />
      )}

      {mediaModal && (
        <MediaModal
          media={mediaModal}
          onClose={() => setMediaModal(null)}
          onNavigate={navigate}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-full bg-[#3F2B46] text-white px-5 py-3 text-[12px] font-medium shadow-xl animate-fade-up flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#6B3CF5]" />
          {toast}
        </div>
      )}
    </div>
  );
}
