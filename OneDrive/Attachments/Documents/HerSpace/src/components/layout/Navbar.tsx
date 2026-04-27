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
    { path: '/',            label: tr.nav_home },
    { path: '/ask',         label: tr.nav_ask },
    { path: '/tracker',     label: tr.nav_track },
    { path: '/learn',       label: tr.nav_learn },
    { path: '/services',    label: lang === 'en' ? 'Services'    : 'Serivisi' },
    { path: '/access-card', label: lang === 'en' ? 'Access Card' : 'Ikarita' },
    { path: '/about',       label: lang === 'en' ? 'About'       : 'Ibyacu' },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-purple-100">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-purple-700 select-none flex-shrink-0">
          <Heart size={20} className="fill-pink-400 text-pink-400" />
          HerSpace
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-5">
          {links.map(l => (
            <Link
              key={l.path}
              to={l.path}
              className={`text-sm font-medium transition-colors whitespace-nowrap pb-0.5 ${
                isActive(l.path)
                  ? 'text-purple-700 border-b-2 border-purple-500'
                  : 'text-gray-600 hover:text-purple-600'
              }`}
            >
              {l.label}
            </Link>
          ))}

          {/* EN / RW toggle — matches screenshot style */}
          <div className="flex items-center gap-1 ml-2 bg-gray-100 rounded-full p-0.5">
            <button
              onClick={() => setLang('en')}
              className={`text-xs font-bold px-3 py-1 rounded-full transition-all ${
                lang === 'en'
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('rw')}
              className={`text-xs font-bold px-3 py-1 rounded-full transition-all ${
                lang === 'rw'
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              RW
            </button>
          </div>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2">
          <div className="flex items-center gap-0.5 bg-gray-100 rounded-full p-0.5">
            <button
              onClick={() => setLang('en')}
              className={`text-xs font-bold px-2.5 py-1 rounded-full transition-all ${
                lang === 'en' ? 'bg-purple-600 text-white' : 'text-gray-500'
              }`}
            >EN</button>
            <button
              onClick={() => setLang('rw')}
              className={`text-xs font-bold px-2.5 py-1 rounded-full transition-all ${
                lang === 'rw' ? 'bg-purple-600 text-white' : 'text-gray-500'
              }`}
            >RW</button>
          </div>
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
        <div className="lg:hidden bg-white border-t border-purple-100 px-4 py-3 flex flex-col gap-1">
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
