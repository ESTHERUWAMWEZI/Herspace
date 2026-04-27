import { Link } from 'react-router-dom';
import { BookOpen, MessageCircle, Calendar, Shield, CheckCircle } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import t from '../lib/translations';

export default function Home() {
  const { lang } = useLang();
  const tr = t[lang];

  return (
    <div>
      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-purple-700 via-purple-500 to-pink-400 text-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-5">
              {tr.hero_title}
            </h1>
            <p className="text-purple-100 text-lg mb-8 leading-relaxed max-w-md">
              {tr.hero_subtitle}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/learn"
                className="bg-white text-purple-700 font-bold px-6 py-3 rounded-full hover:bg-purple-50 transition-all shadow-lg active:scale-95"
              >
                {tr.hero_cta_learn}
              </Link>
              <Link
                to="/ask"
                className="bg-purple-900/60 backdrop-blur text-white font-bold px-6 py-3 rounded-full border border-white/30 hover:bg-purple-900/80 transition-all active:scale-95"
              >
                {tr.hero_cta_ask}
              </Link>
            </div>
          </div>

          {/* Illustration */}
          <div className="flex justify-center">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* ── Feature cards ── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<BookOpen size={28} className="text-purple-600" />}
            title={tr.feature_learn_title}
            desc={tr.feature_learn_desc}
            href="/learn"
            bg="bg-purple-50 hover:bg-purple-100"
          />
          <FeatureCard
            icon={<MessageCircle size={28} className="text-pink-500" />}
            title={tr.feature_ask_title}
            desc={tr.feature_ask_desc}
            href="/ask"
            bg="bg-pink-50 hover:bg-pink-100"
          />
          <FeatureCard
            icon={<Calendar size={28} className="text-amber-500" />}
            title={tr.feature_track_title}
            desc={tr.feature_track_desc}
            href="/tracker"
            bg="bg-amber-50 hover:bg-amber-100"
          />
        </div>
      </section>

      {/* ── Trust strip ── */}
      <section className="bg-white border-y border-purple-100 py-10">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            { icon: <Shield className="text-purple-500" size={28} />, text: 'Completely Private' },
            { icon: <CheckCircle className="text-green-500" size={28} />, text: 'Medically Accurate' },
            { icon: <MessageCircle className="text-pink-500" size={28} />, text: 'English & Kinyarwanda' },
          ].map(item => (
            <div key={item.text} className="flex flex-col items-center gap-2">
              {item.icon}
              <p className="font-semibold text-gray-700">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-purple-900 text-white py-16">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Every Girl Deserves to Know Her Body
          </h2>
          <p className="text-purple-200 text-lg mb-8 leading-relaxed">
            HerSpace is built for you — whether you have questions about your period, want to
            understand your health better, or just need a safe space to ask without judgment.
          </p>
          <Link to="/ask" className="btn-primary inline-block">
            {tr.hero_cta_ask}
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  icon, title, desc, href, bg,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  href: string;
  bg: string;
}) {
  return (
    <Link
      to={href}
      className={`${bg} rounded-2xl p-6 transition-all shadow-sm hover:shadow-md group block active:scale-95`}
    >
      <div className="mb-4">{icon}</div>
      <h3 className="font-bold text-lg text-gray-800 mb-2 group-hover:text-purple-700 transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
    </Link>
  );
}

function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 420 360"
      className="w-full max-w-sm drop-shadow-xl"
      aria-hidden="true"
    >
      {/* Soft glow circle */}
      <circle cx="210" cy="180" r="165" fill="rgba(255,255,255,0.08)" />
      <circle cx="210" cy="180" r="130" fill="rgba(255,255,255,0.05)" />

      {/* === Three women === */}
      {/* Left woman — teal dress */}
      <ellipse cx="130" cy="278" rx="28" ry="55" fill="#5EEAD4" opacity="0.95" />
      <circle cx="130" cy="210" r="26" fill="#92400E" />
      {/* Hair */}
      <ellipse cx="130" cy="196" rx="22" ry="14" fill="#1C1917" />
      {/* Face highlight */}
      <ellipse cx="130" cy="212" rx="14" ry="12" fill="#B45309" opacity="0.5" />

      {/* Center woman — purple dress */}
      <ellipse cx="210" cy="282" rx="32" ry="58" fill="#C084FC" opacity="0.95" />
      <circle cx="210" cy="210" r="29" fill="#D97706" />
      <ellipse cx="210" cy="195" rx="24" ry="16" fill="#1C1917" />
      <ellipse cx="210" cy="212" rx="16" ry="14" fill="#B45309" opacity="0.4" />

      {/* Right woman — pink dress */}
      <ellipse cx="290" cy="278" rx="28" ry="55" fill="#F472B6" opacity="0.95" />
      <circle cx="290" cy="210" r="26" fill="#6B21A8" />
      <ellipse cx="290" cy="196" rx="22" ry="14" fill="#1C1917" />
      <ellipse cx="290" cy="212" rx="14" ry="12" fill="#7E22CE" opacity="0.5" />

      {/* Arms — linked */}
      <path d="M155 240 Q175 255 190 248" stroke="rgba(255,255,255,0.5)" strokeWidth="6" fill="none" strokeLinecap="round"/>
      <path d="M230 248 Q245 255 265 240" stroke="rgba(255,255,255,0.5)" strokeWidth="6" fill="none" strokeLinecap="round"/>

      {/* === Floating UI cards === */}
      {/* Chat bubble */}
      <rect x="32" y="80" width="82" height="54" rx="14" fill="white" opacity="0.93" filter="url(#shadow)" />
      <polygon points="72,134 58,150 82,134" fill="white" opacity="0.93" />
      <text x="47" y="104" fontSize="10" fill="#7C3AED" fontWeight="700">Ask HerSpace</text>
      <text x="50" y="120" fontSize="9" fill="#A78BFA">Always private 💜</text>

      {/* Calendar card */}
      <rect x="296" y="55" width="90" height="75" rx="12" fill="white" opacity="0.93" />
      <rect x="296" y="55" width="90" height="26" rx="12" fill="#9333EA" />
      <rect x="296" y="69" width="90" height="12" rx="0" fill="#9333EA" />
      <text x="321" y="68" fontSize="9" fill="white" fontWeight="700">My Cycle</text>
      <circle cx="314" cy="105" r="6" fill="#EC4899" />
      <circle cx="331" cy="105" r="6" fill="#EC4899" opacity="0.35" />
      <circle cx="348" cy="105" r="6" fill="#EC4899" opacity="0.35" />
      <circle cx="365" cy="105" r="6" fill="#F59E0B" />
      <text x="322" y="120" fontSize="8" fill="#9CA3AF">Next: Day 28</text>

      {/* Shield badge */}
      <path d="M345 168 Q345 150 360 145 Q375 150 375 168 Q375 185 360 192 Q345 185 345 168 Z" fill="white" opacity="0.93" />
      <text x="353" y="173" fontSize="15" fill="#7C3AED">✓</text>

      {/* Learn card */}
      <rect x="28" y="172" width="72" height="52" rx="10" fill="white" opacity="0.9" />
      <rect x="28" y="172" width="72" height="18" rx="10" fill="#EC4899" />
      <rect x="28" y="180" width="72" height="10" rx="0" fill="#EC4899" />
      <text x="36" y="178" fontSize="8" fill="white" fontWeight="700">Learn</text>
      <text x="34" y="202" fontSize="7.5" fill="#6B7280">Your Body</text>
      <text x="34" y="213" fontSize="7.5" fill="#6B7280">Safe Choices</text>

      {/* Decorative dots */}
      <circle cx="180" cy="90" r="5" fill="white" opacity="0.4" />
      <circle cx="250" cy="140" r="4" fill="white" opacity="0.3" />
      <circle cx="340" cy="230" r="5" fill="white" opacity="0.35" />
      <circle cx="75" cy="155" r="4" fill="white" opacity="0.3" />
      <circle cx="195" cy="55" r="6" fill="white" opacity="0.25" />
    </svg>
  );
}
