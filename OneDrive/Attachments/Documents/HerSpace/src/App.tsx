import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Learn from './pages/Learn';
import Ask from './pages/Ask';
import Tracker from './pages/Tracker';
import Services from './pages/Services';
import AccessCard from './pages/AccessCard';
import About from './pages/About';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-purple-50">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/"            element={<Home />} />
              <Route path="/learn"       element={<Learn />} />
              <Route path="/ask"         element={<Ask />} />
              <Route path="/tracker"     element={<Tracker />} />
              <Route path="/services"    element={<Services />} />
              <Route path="/access-card" element={<AccessCard />} />
              <Route path="/about"       element={<About />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
