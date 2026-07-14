import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { SearchProvider } from './context/SearchContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AppRoutes } from './routes/AppRoutes';
import { SearchModal } from './components/common/SearchModal';
import { BookingModal } from './components/common/BookingModal';
import { ScrollToTop } from './components/common/ScrollToTop';
import { FloatingActions } from './components/common/FloatingActions';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SearchProvider>
        <div className="flex flex-col min-h-screen bg-slate-50 font-sans antialiased text-slate-800">
          {/* Accessible Skip-to-Content Link */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-teal-500 text-slate-950 font-extrabold px-4 py-2.5 rounded-lg z-50 shadow-lg"
          >
            Skip to Main Content
          </a>

          {/* Sticky Header Nav */}
          <Navbar />

          {/* Page Shell */}
          <main id="main-content" className="flex-grow">
            <AppRoutes />
          </main>

          {/* Footer Component */}
          <Footer />

          {/* Global Modal dialogs & Overlays */}
          <SearchModal />
          <BookingModal />
          <FloatingActions />
        </div>
      </SearchProvider>
    </BrowserRouter>
  );
};

export default App;
