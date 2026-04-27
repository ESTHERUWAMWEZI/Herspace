import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import t from '../../lib/translations';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { lang, setLang } = useLang();
  const tr = t[lang];
  const location = useLocation();

  const links = [
    { path: '/',        label: tr.nav_home },
    { path: '/learn',   label: tr.nav_learn },
    { path: '/ask',     label: tr.nav_ask },
    { path: '/tracker', label: tr.nav_track },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-purple-100">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-purple-700 select-none">
          <Heart size={22} className="fill-pink-400 text-pink-400" />
          HerSpace
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <Link
              key={l.path}
              to={l.path}
              className={`text-sm font-medium transition-colors pb-0.5 ${
                isActive(l.path)
                  ? 'text-purple-700 border-b-2 border-purple-500'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              {l.label}
            </Link>
          ))}

          <button
            onClick={() => setLang(lang === 'en' ? 'rw' : 'en')}
            className="text-xs font-bold bg-purple-100 text-purple-700 px-3 py-1.5 rounded-full hover:bg-purple-200 transition-colors"
            aria-label="Toggle language"
          >
            {lang === 'en' ? 'RW 🇷🇼' : 'EN 🇬🇧'}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setLang(lang === 'en' ? 'rw' : 'en')}
            className="text-xs font-bold bg-purple-100 text-purple-700 px-2.5 py-1 rounded-full"
          >
            {lang === 'en' ? 'RW' : 'EN'}
          </button>
          <button
            onClick={() => setOpen(!open)}
            className="text-purple-700 p-1"
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-purple-100 px-4 py-3 flex flex-col gap-1">
          {links.map(l => (
            <Link
              key={l.path}
              to={l.path}
              onClick={() => setOpen(false)}
              className={`text-sm font-medium py-2.5 px-3 rounded-lg transition-colors ${
                isActive(l.path)
                  ? 'bg-purple-50 text-purple-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
