import { Heart, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../../contexts/LanguageContext';
import t from '../../lib/translations';

export default function Footer() {
  const { lang } = useLang();
  const tr = t[lang];

  return (
    <footer className="bg-purple-900 text-white">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 font-bold text-lg mb-2">
              <Heart size={18} className="fill-pink-400 text-pink-400" />
              HerSpace
            </Link>
            <p className="text-purple-200 text-sm leading-relaxed">{tr.footer_tagline}</p>
          </div>

          {/* Quick links */}
          <div>
            <p className="font-semibold text-sm mb-3 text-purple-200 uppercase tracking-wider">Navigate</p>
            <div className="flex flex-col gap-2">
              {[
                { to: '/learn',   label: tr.nav_learn },
                { to: '/ask',     label: tr.nav_ask },
                { to: '/tracker', label: tr.nav_track },
              ].map(l => (
                <Link key={l.to} to={l.to} className="text-sm text-purple-300 hover:text-white transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Emergency lines */}
          <div>
            <div className="bg-red-600 rounded-xl p-4 flex items-start gap-3">
              <Phone size={20} className="mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold mb-1">{tr.emergency_title}</p>
                <p className="text-sm">{tr.isange}</p>
                <p className="text-sm">{tr.rbc}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-700 mt-8 pt-4 text-center text-purple-400 text-xs">
          © 2026 HerSpace · Made with 💜 for young women in Rwanda
        </div>
      </div>
    </footer>
  );
}
