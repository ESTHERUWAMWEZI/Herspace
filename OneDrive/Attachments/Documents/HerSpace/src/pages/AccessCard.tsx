import { useState } from 'react';
import { Heart, Phone, Shield, BookOpen, Calendar, MessageCircle, Download } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';

export default function AccessCard() {
  const { lang } = useLang();
  const [name, setName] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (name.trim()) setSaved(true);
  };

  const displayName = saved && name.trim() ? name.trim() : (lang === 'en' ? 'Your Name' : 'Izina Ryawe');

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-purple-900 mb-2">
          {lang === 'en' ? 'My HerSpace Access Card' : 'Ikarita Yanjye ya HerSpace'}
        </h1>
        <p className="text-gray-500">
          {lang === 'en'
            ? 'Your personal health companion card — keep it close'
            : "Ikarita yawe y'ubuzima — yibuke hafi yawe"}
        </p>
      </div>

      {/* Card */}
      <div className="rounded-3xl overflow-hidden shadow-2xl mb-8">
        {/* Card front */}
        <div className="bg-gradient-to-br from-purple-600 via-purple-500 to-pink-400 p-6 text-white">
          <div className="flex justify-between items-start mb-8">
            <div className="flex items-center gap-2 font-bold text-lg">
              <Heart size={20} className="fill-pink-300 text-pink-300" />
              HerSpace
            </div>
            <Shield size={20} className="opacity-70" />
          </div>

          <p className="text-purple-200 text-xs uppercase tracking-widest mb-1">
            {lang === 'en' ? 'Member' : 'Umunyamuryango'}
          </p>
          <p className="text-2xl font-bold mb-6">{displayName}</p>

          <div className="flex gap-4 text-xs">
            <div className="bg-white/20 rounded-xl px-3 py-2 text-center flex-1">
              <BookOpen size={16} className="mx-auto mb-1" />
              <p>{lang === 'en' ? 'Learn' : 'Menya'}</p>
            </div>
            <div className="bg-white/20 rounded-xl px-3 py-2 text-center flex-1">
              <MessageCircle size={16} className="mx-auto mb-1" />
              <p>{lang === 'en' ? 'Ask' : 'Baza'}</p>
            </div>
            <div className="bg-white/20 rounded-xl px-3 py-2 text-center flex-1">
              <Calendar size={16} className="mx-auto mb-1" />
              <p>{lang === 'en' ? 'Track' : 'Kurikirana'}</p>
            </div>
          </div>
        </div>

        {/* Card back — emergency info */}
        <div className="bg-purple-900 text-white px-6 py-4">
          <p className="text-xs text-purple-300 uppercase tracking-widest mb-3">
            {lang === 'en' ? 'Emergency Contacts' : "Nimeri z'Ihutirwa"}
          </p>
          <div className="flex gap-4">
            <a href="tel:3512" className="flex items-center gap-2 bg-red-600 rounded-xl px-4 py-2 flex-1 hover:bg-red-700 transition-colors">
              <Phone size={14} />
              <div>
                <p className="text-xs opacity-80">Isange</p>
                <p className="font-bold">3512</p>
              </div>
            </a>
            <a href="tel:114" className="flex items-center gap-2 bg-blue-700 rounded-xl px-4 py-2 flex-1 hover:bg-blue-800 transition-colors">
              <Phone size={14} />
              <div>
                <p className="text-xs opacity-80">RBC</p>
                <p className="font-bold">114</p>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Personalise */}
      {!saved ? (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-purple-100">
          <p className="font-semibold text-gray-800 mb-3">
            {lang === 'en' ? 'Personalise your card' : 'Hindura ikarita yawe'}
          </p>
          <div className="flex gap-3">
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSave()}
              placeholder={lang === 'en' ? 'Enter your name…' : 'Injiza izina ryawe…'}
              className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <button
              onClick={handleSave}
              disabled={!name.trim()}
              className="bg-purple-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-purple-700 disabled:opacity-40 transition-colors"
            >
              {lang === 'en' ? 'Save' : 'Bika'}
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-purple-50 border border-purple-200 rounded-2xl p-5 text-center">
          <p className="text-purple-700 font-semibold">
            ✅ {lang === 'en' ? `Card personalised for ${name}` : `Ikarita yabitswe kuri ${name}`}
          </p>
          <button
            onClick={() => setSaved(false)}
            className="text-sm text-purple-500 underline mt-1"
          >
            {lang === 'en' ? 'Edit name' : 'Hindura izina'}
          </button>
        </div>
      )}

      {/* What's on your card */}
      <div className="mt-8 space-y-3">
        <h2 className="font-bold text-gray-800">
          {lang === 'en' ? "What's on your card" : "Iri ku ikarita yawe"}
        </h2>
        {[
          { icon: <BookOpen size={18} className="text-purple-500" />, title: lang === 'en' ? 'Full access to Learn library' : "Ighashaho yose ya bibliotheque yo kwiga", desc: lang === 'en' ? '4 health topics, always available' : 'Ingingo 4 z\'ubuzima, zihari buri gihe' },
          { icon: <MessageCircle size={18} className="text-pink-500" />, title: lang === 'en' ? 'Private AI health chat' : "Ikiganiro cya AI cy'ubuzima cy'ibanga", desc: lang === 'en' ? 'Ask anything, anytime' : 'Baza ikintu cyose, igihe cyose' },
          { icon: <Calendar size={18} className="text-amber-500" />, title: lang === 'en' ? 'Cycle tracker' : "Gukurikirana isahure", desc: lang === 'en' ? 'Flo-style accurate predictions' : "Igenamigambi ryizewe nk'iya Flo" },
          { icon: <Phone size={18} className="text-red-500" />, title: lang === 'en' ? 'Emergency hotlines' : "Nimeri z'ihutirwa", desc: 'Isange 3512 · RBC 114' },
        ].map(item => (
          <div key={item.title} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm border border-purple-50">
            {item.icon}
            <div>
              <p className="font-semibold text-sm text-gray-800">{item.title}</p>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
