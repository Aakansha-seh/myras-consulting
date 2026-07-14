import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

// Lazy load all page components for code-splitting & performance
const Home = lazy(() => import('../pages/Home').then(module => ({ default: module.Home })));
const About = lazy(() => import('../pages/About').then(module => ({ default: module.About })));
const ServicesHub = lazy(() => import('../pages/ServicesHub').then(module => ({ default: module.ServicesHub })));
const ServiceDetail = lazy(() => import('../pages/ServiceDetail').then(module => ({ default: module.ServiceDetail })));
const Industries = lazy(() => import('../pages/Industries').then(module => ({ default: module.Industries })));
const Resources = lazy(() => import('../pages/Resources').then(module => ({ default: module.Resources })));
const Contact = lazy(() => import('../pages/Contact').then(module => ({ default: module.Contact })));
const Portal = lazy(() => import('../pages/Portal').then(module => ({ default: module.Portal })));
const Calculators = lazy(() => import('../pages/Calculators').then(module => ({ default: module.Calculators })));
const Privacy = lazy(() => import('../pages/Privacy').then(module => ({ default: module.Privacy })));
const Terms = lazy(() => import('../pages/Terms').then(module => ({ default: module.Terms })));

// Premium loading spinner skeleton
const PageLoader: React.FC = () => (
  <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-4 text-white">
    <div className="h-10 w-10 border-4 border-teal-500/30 border-t-teal-500 rounded-full animate-spin" />
    <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">Loading advisory workspace...</span>
  </div>
);

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<ServicesHub />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/portal" element={<Portal />} />
        <Route path="/calculators" element={<Calculators />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        
        {/* Fallback route */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-slate-800">
              <h1 className="text-4xl font-extrabold">404</h1>
              <p className="mt-2 text-slate-500 text-sm">Workspace not found.</p>
              <a href="/" className="mt-6 text-teal-600 hover:underline text-xs font-bold">Return Home</a>
            </div>
          }
        />
      </Routes>
    </Suspense>
  );
};
