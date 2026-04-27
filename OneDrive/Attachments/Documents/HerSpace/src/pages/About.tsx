import { Heart, Shield, BookOpen, MessageCircle, Calendar, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../contexts/LanguageContext';

export default function About() {
  const { lang } = useLang();
  const en = lang === 'en';

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">

      {/* Hero */}
      <div className="text-center mb-14">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Heart size={32} className="fill-pink-400 text-pink-400" />
          <h1 className="text-4xl font-extrabold text-purple-900">HerSpace</h1>
        </div>
        <p className="text-xl text-gray-600 max-w-xl mx-auto leading-relaxed">
          {en
            ? 'A safe, private space for young women in Rwanda to learn, ask, and take care of their health.'
            : "Ahantu heza kandi h'ibanga ku bana b'abakobwa bo mu Rwanda kwiga, kubaza, no kwirinda ubuzima bwabo."}
        </p>
      </div>

      {/* Mission */}
      <div className="bg-gradient-to-br from-purple-600 to-pink-500 text-white rounded-3xl p-8 mb-10 text-center shadow-lg">
        <h2 className="text-2xl font-bold mb-3">{en ? 'Our Mission' : 'Intego Yacu'}</h2>
        <p className="text-purple-100 text-lg leading-relaxed max-w-2xl mx-auto">
          {en
            ? 'To give every young woman in Rwanda access to accurate, non-judgmental health education and the confidence to make informed decisions about her body and life.'
            : "Guha umukobwa wese uri mu Rwanda uburenganzira bwo kubona amakuru y'ubuzima yizewe, hatarimo gucira urubanza, no kugira ubutwari bwo gufata ibyemezo bifatiye ku makuru ku mubiri we no mu buzima bwe."}
        </p>
      </div>

      {/* What we offer */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-purple-900 mb-6 text-center">
          {en ? 'What HerSpace Offers' : 'Ivyo HerSpace Itanga'}
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            {
              icon: <BookOpen size={24} className="text-purple-600" />,
              bg: 'bg-purple-50',
              title: en ? 'Health Library' : "Ibibazo by'Ubuzima",
              desc: en
                ? '4 evidence-based topic books covering body literacy, safe choices, HIV prevention, and menstrual health.'
                : "Ibitabo 4 by'ubumenyi bishingiwe ku bya siyanse bijyanye n'umubiri, amahitamo abogema, kwirinda HIV, no kuzuza ukwezi.",
            },
            {
              icon: <MessageCircle size={24} className="text-pink-500" />,
              bg: 'bg-pink-50',
              title: en ? 'AI Health Chat' : "Ikiganiro cya AI cy'Ubuzima",
              desc: en
                ? 'Ask anything privately. Our Gemini-powered AI answers in English or Kinyarwanda — non-judgmentally, 24/7.'
                : "Baza ikintu cyose mu ibanga. AI yacu ishingiye kuri Gemini isubiza mu Kinyarwanda cyangwa Icyongereza — hatarimo gucira urubanza, isaa 24 ku munsi.",
            },
            {
              icon: <Calendar size={24} className="text-amber-500" />,
              bg: 'bg-amber-50',
              title: en ? 'Cycle Tracker' : 'Gukurikirana Isahure',
              desc: en
                ? 'Accurate Flo-style predictions for any cycle length (21–40 days). See your phases, fertile window, and next period.'
                : "Igenamigambi ryizewe nk'iya Flo kuri isahure yose (iminsi 21-40). Reba inzira z'isahure yawe, igihe cyo gusama, n'akazi ka mbuto gakurikira.",
            },
            {
              icon: <Users size={24} className="text-teal-500" />,
              bg: 'bg-teal-50',
              title: en ? 'Health Services Directory' : "Urutonde rwa Serivisi z'Ubuzima",
              desc: en
                ? 'Find free and confidential health services near you in Rwanda — GBV support, HIV testing, family planning, and more.'
                : "Shaka serivisi z'ubuzima zitawe no ibanga hafi yawe mu Rwanda — ubufasha bw'ubukoroni, gupima HIV, guhuza umuryango, n'ibindi.",
            },
          ].map(item => (
            <div key={item.title} className={`${item.bg} rounded-2xl p-5 flex gap-4`}>
              <div className="flex-shrink-0 mt-0.5">{item.icon}</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Values */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-purple-900 mb-6 text-center">
          {en ? 'Our Values' : 'Indangagaciro Zacu'}
        </h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          {[
            { emoji: '🔒', title: en ? 'Private'     : 'Ibanga',          desc: en ? 'Nothing is stored or shared' : "Nta kintu kibitswa cyangwa gusangirwa" },
            { emoji: '💜', title: en ? 'Non-Judgmental' : 'Hatarimo Gucira Urubanza', desc: en ? 'Safe space for every question' : "Ahantu heza k'ibibazo byose" },
            { emoji: '✅', title: en ? 'Accurate'    : 'Yizewe',          desc: en ? 'Evidence-based health information' : "Amakuru y'ubuzima ashingiye ku bya siyanse" },
          ].map(v => (
            <div key={v.title} className="bg-white rounded-2xl p-5 shadow-sm border border-purple-100">
              <div className="text-3xl mb-2">{v.emoji}</div>
              <p className="font-bold text-gray-800 text-sm mb-1">{v.title}</p>
              <p className="text-xs text-gray-500 leading-snug">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Languages */}
      <div className="bg-purple-50 border border-purple-100 rounded-2xl p-6 text-center mb-10">
        <p className="text-lg font-semibold text-purple-800 mb-1">
          🇷🇼 {en ? 'Available in English & Kinyarwanda' : 'Ihari mu Kinyarwanda no mu Cyongereza'}
        </p>
        <p className="text-gray-500 text-sm">
          {en
            ? 'Switch languages anytime using the EN / RW toggle in the navigation bar.'
            : "Hindura ururimi igihe cyose ushoboye ukoresheje inzira ya EN / RW muri navigation bar."}
        </p>
      </div>

      {/* Emergency */}
      <div className="bg-red-600 text-white rounded-2xl p-5 flex gap-4 items-start mb-10 shadow">
        <Shield size={24} className="flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-bold mb-1">{en ? 'Emergency Lines — Always Free' : "Nimeri z'Ihutirwa — Buri gihe Zitawe"}</p>
          <p className="text-red-100 text-sm">Isange One Stop Centre: <strong>3512</strong> &nbsp;·&nbsp; Rwanda Biomedical Centre (RBC): <strong>114</strong></p>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <p className="text-gray-500 mb-4">
          {en ? 'Ready to take care of your health?' : 'Witeguye kwirinda ubuzima bwawe?'}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/learn" className="btn-primary">{en ? 'Start Learning' : 'Tangira Kwiga'}</Link>
          <Link to="/ask"   className="btn-secondary">{en ? 'Ask a Question' : 'Baza Ikibazo'}</Link>
        </div>
      </div>
    </div>
  );
}
