import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { DocsArticlePage, DocsIndexPage } from "./pages/DocsPage";
import { LaunchPage } from "./pages/LaunchPage";
import { BetaPage } from "./pages/BetaPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="font-helvetica-neue min-h-screen bg-brand-cream">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/docs" element={<DocsIndexPage />} />
          <Route path="/docs/:slug" element={<DocsArticlePage />} />
          <Route path="/beta" element={<BetaPage />} />
          <Route path="/launch" element={<LaunchPage />} />
          <Route path="/docs.html" element={<Navigate to="/docs" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
        <a
          href="https://github.com/toshalkumbhar8979-design"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-4 right-4 z-50 rounded-full border border-brand-dark/15 bg-brand-dark px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-brand-cream shadow-lg shadow-brand-dark/15 transition-[background-color,border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-brand-green/60 hover:bg-brand-green hover:shadow-xl hover:shadow-brand-dark/25 sm:bottom-5 sm:right-5"
          aria-label="Website created by Toshal — visit GitHub profile"
        >
          By Toshal
        </a>
      </div>
    </BrowserRouter>
  );
}
