import { useState } from 'react';
import { ChevronDown, ChevronUp, Droplets, Shield, HeartPulse, RefreshCw } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import t from '../lib/translations';

// ── SVG Book Illustrations ────────────────────────────────────────────────────

function FlowerIllustration() {
  return (
    <svg viewBox="0 0 180 190" className="w-full h-full" aria-hidden="true">
      {/* Petals */}
      {[0, 60, 120, 180, 240, 300].map(angle => (
        <ellipse
          key={angle}
          cx="90" cy="72" rx="11" ry="26"
          fill="#C084FC" opacity="0.75"
          transform={`rotate(${angle},90,90)`}
        />
      ))}
      {/* Petal highlights */}
      {[0, 60, 120, 180, 240, 300].map(angle => (
        <ellipse
          key={`h${angle}`}
          cx="90" cy="68" rx="5" ry="12"
          fill="#E9D5FF" opacity="0.5"
          transform={`rotate(${angle},90,90)`}
        />
      ))}
      {/* Flower center */}
      <circle cx="90" cy="90" r="16" fill="#F0ABFC" />
      <circle cx="90" cy="90" r="9"  fill="#D946EF" />
      <circle cx="90" cy="90" r="4"  fill="#FAE8FF" opacity="0.8" />
      {/* Stem */}
      <path d="M90 106 Q86 124 90 148" stroke="#86EFAC" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* Leaf */}
      <path d="M90 132 Q104 122 110 130 Q104 140 90 136Z" fill="#86EFAC" opacity="0.9"/>
      {/* Water drop */}
      <path d="M90 156 L83 170 Q83 183 90 183 Q97 183 97 170Z" fill="#93C5FD"/>
      <path d="M87 172 Q90 168 93 172" stroke="white" strokeWidth="1.2" fill="none" opacity="0.7"/>
    </svg>
  );
}

function ShieldHeartIllustration() {
  return (
    <svg viewBox="0 0 180 190" className="w-full h-full" aria-hidden="true">
      {/* Shield */}
      <path
        d="M90 30 L140 50 L140 100 Q140 145 90 165 Q40 145 40 100 L40 50 Z"
        fill="none" stroke="#E07060" strokeWidth="3.5" strokeLinejoin="round"
      />
      {/* Shield inner */}
      <path
        d="M90 38 L133 55 L133 100 Q133 138 90 155 Q47 138 47 100 L47 55 Z"
        fill="#FBCFC8" opacity="0.4"
      />
      {/* Heart inside shield */}
      <path
        d="M90 115 Q66 100 66 83 Q66 68 78 68 Q85 68 90 76 Q95 68 102 68 Q114 68 114 83 Q114 100 90 115Z"
        fill="none" stroke="#D05040" strokeWidth="3" strokeLinejoin="round"
      />
      {/* Small hearts decorative */}
      <circle cx="62" cy="142" r="4" fill="#FECDD3" opacity="0.8"/>
      <circle cx="118" cy="142" r="4" fill="#FECDD3" opacity="0.8"/>
      <circle cx="90" cy="155" r="3" fill="#FECDD3" opacity="0.6"/>
    </svg>
  );
}

function RibbonIllustration() {
  return (
    <svg viewBox="0 0 180 190" className="w-full h-full" aria-hidden="true">
      {/* Heartbeat / ECG line behind ribbon */}
      <polyline
        points="20,110 45,110 55,85 65,130 78,95 88,110 100,110 112,110 122,85 132,130 145,95 155,110 170,110"
        fill="none" stroke="#A78BFA" strokeWidth="2.5" opacity="0.6" strokeLinecap="round" strokeLinejoin="round"
      />
      {/* Awareness ribbon — top loop left */}
      <path
        d="M90 45 Q65 50 60 70 Q55 90 75 100 Q82 104 90 110"
        fill="none" stroke="#A855F7" strokeWidth="5" strokeLinecap="round"
      />
      {/* Top loop right */}
      <path
        d="M90 45 Q115 50 120 70 Q125 90 105 100 Q98 104 90 110"
        fill="none" stroke="#A855F7" strokeWidth="5" strokeLinecap="round"
      />
      {/* Tails */}
      <path d="M90 110 Q75 130 70 155 Q80 162 90 155" fill="none" stroke="#A855F7" strokeWidth="5" strokeLinecap="round"/>
      <path d="M90 110 Q105 130 110 155 Q100 162 90 155" fill="none" stroke="#A855F7" strokeWidth="5" strokeLinecap="round"/>
      {/* Knot */}
      <circle cx="90" cy="110" r="6" fill="#7C3AED"/>
      {/* Top decorative cross */}
      <circle cx="90" cy="30" r="6" fill="#DDD6FE" opacity="0.8"/>
      <line x1="90" y1="22" x2="90" y2="38" stroke="#A78BFA" strokeWidth="2"/>
      <line x1="82" y1="30" x2="98" y2="30" stroke="#A78BFA" strokeWidth="2"/>
    </svg>
  );
}

function CalendarMoonIllustration() {
  return (
    <svg viewBox="0 0 180 190" className="w-full h-full" aria-hidden="true">
      {/* Calendar body */}
      <rect x="28" y="48" width="124" height="110" rx="8" fill="white" opacity="0.85"/>
      {/* Calendar header */}
      <rect x="28" y="48" width="124" height="28" rx="8" fill="#FED7AA" opacity="0.9"/>
      <rect x="28" y="64" width="124" height="12" rx="0" fill="#FED7AA" opacity="0.9"/>
      {/* Spiral binding */}
      {[40, 55, 70, 85, 100, 115, 130, 145].map(x => (
        <ellipse key={x} cx={x} cy="48" rx="4" ry="7" fill="#D97706" opacity="0.7"/>
      ))}
      {/* Grid lines */}
      {[76, 90, 104].map(y => (
        <line key={y} x1="36" x2="144" y1={y} y2={y} stroke="#FDE8C8" strokeWidth="1"/>
      ))}
      {[57, 78, 99, 120].map(x => (
        <line key={x} x1={x} x2={x} y1="62" y2="155" stroke="#FDE8C8" strokeWidth="1"/>
      ))}
      {/* Day labels */}
      {['M','T','W','T','F','S','S'].map((d, i) => (
        <text key={i} x={36 + i * 15.7} y="73" fontSize="6.5" fill="#92400E" fontWeight="600" textAnchor="middle">{d}</text>
      ))}
      {/* Crescent moon illustration on calendar */}
      <path
        d="M105 125 Q88 118 88 105 Q88 92 96 86 Q78 88 78 105 Q78 122 95 130 Q100 131 105 130 Z"
        fill="#FCD34D" opacity="0.9"
      />
      {/* Moon stars */}
      <circle cx="112" cy="90" r="2.5" fill="#FCD34D" opacity="0.8"/>
      <circle cx="120" cy="102" r="1.5" fill="#FCD34D" opacity="0.6"/>
      <circle cx="107" cy="82" r="1.5" fill="#FCD34D" opacity="0.5"/>
    </svg>
  );
}

// ── Content data ─────────────────────────────────────────────────────────────

const bookMeta = {
  body: {
    bg: '#EBE3F7',
    titleColor: '#3B1A6E',
    descColor: '#6B21A8',
    accentColor: '#C084FC',
    icon: <Droplets size={16} />,
    smallText: 'Education health for Young Women',
    boldLabel: 'Menstruation basics',
    shortDesc: 'Your cycle, period, and how to feel better.',
    Illustration: FlowerIllustration,
  },
  safe: {
    bg: '#F7E0D6',
    titleColor: '#9B3A28',
    descColor: '#C05A44',
    accentColor: '#E07060',
    icon: <Shield size={16} />,
    smallText: 'Contraception & safe relationships for young women',
    boldLabel: 'Contraception types',
    shortDesc: 'Safe options to prevent pregnancy.',
    Illustration: ShieldHeartIllustration,
  },
  hiv: {
    bg: '#D6E3F5',
    titleColor: '#1E3A5F',
    descColor: '#2563EB',
    accentColor: '#7C9FD4',
    icon: <HeartPulse size={16} />,
    smallText: 'HIV prevention and healthy relationships',
    boldLabel: 'HIV prevention',
    shortDesc: 'Protect yourself. Know your status.',
    Illustration: RibbonIllustration,
  },
  cycle: {
    bg: '#F7DFC0',
    titleColor: '#5C2D00',
    descColor: '#B45309',
    accentColor: '#F59E0B',
    icon: <RefreshCw size={16} />,
    smallText: 'Preventing pregnancy & tracing your cycle for young women',
    boldLabel: 'Preventing pregnancy',
    shortDesc: 'Plan your future on your terms.',
    Illustration: CalendarMoonIllustration,
  },
} as const;

const learnContent = {
  body: {
    sections: [
      {
        title: "Puberty: What's Happening?",
        content: `Puberty is a natural process where your body changes from a child's to an adult's. It usually starts between ages 8–13 for girls.

Changes you may notice:
• Breast development
• Growth of pubic and underarm hair
• Widening of hips
• Your period (menstruation) beginning
• Increased height (growth spurt)
• Skin and mood changes

All these changes are normal and healthy. Everyone goes through puberty at their own pace.`,
      },
      {
        title: 'Your Reproductive Anatomy',
        content: `Understanding your body helps you stay healthy.

Key parts:
• Vulva — the external genitals (outer lips, inner lips, clitoris)
• Vagina — the internal canal
• Uterus — where a baby grows during pregnancy
• Ovaries — produce eggs and hormones
• Fallopian Tubes — carry eggs from ovaries to uterus

Regular self-care: Keep the external area clean with water. Avoid soap inside the vagina — it disrupts the natural balance.`,
      },
      {
        title: 'Discharge: Is It Normal?',
        content: `Vaginal discharge is normal and healthy! It keeps your vagina clean and protected.

Normal discharge is:
• Clear or white
• May be slightly yellow when dried
• Little to no odor
• Changes in texture throughout your cycle

See a doctor if discharge is:
• Green or grey
• Has a strong bad odor
• Causes itching or burning
• Looks lumpy or cottage-cheese-like (may be a yeast infection)`,
      },
    ],
  },
  safe: {
    sections: [
      {
        title: 'Understanding Consent',
        content: `Consent means freely agreeing to something. In any relationship, EVERY person has the right to say yes or no.

Consent must be:
• Freely given — no pressure, manipulation, or fear
• Reversible — you can change your mind at any time
• Informed — you understand what you're agreeing to
• Enthusiastic — a true yes, not just silence
• Specific — agreeing to one thing doesn't mean agreeing to everything

You NEVER owe anyone physical contact. "No" is a complete sentence.`,
      },
      {
        title: 'Healthy vs. Unhealthy Relationships',
        content: `Healthy relationships have:
• Mutual respect and trust
• Open, honest communication
• Equal say in decisions
• Personal space and independence
• Support for each other's goals

Warning signs of unhealthy relationships:
• Controlling or jealous behavior
• Isolation from friends and family
• Pressure or threats
• Put-downs or humiliation
• Physical harm

If you feel unsafe, call Isange One Stop Centre: 3512`,
      },
      {
        title: 'Protection & Contraception',
        content: `Contraception prevents unwanted pregnancy. Condoms ALSO protect against HIV and STIs.

Options available in Rwanda:
• Condoms (male/female) — protect against pregnancy AND HIV/STIs
• Contraceptive pills — taken daily
• Injections — given every 3 months
• Implant — lasts 3 years
• IUD — lasts 5–10 years

Visit your nearest health center to discuss what is right for you. These services are confidential.

⚠ Only condoms protect against both pregnancy AND HIV/STIs.`,
      },
    ],
  },
  hiv: {
    sections: [
      {
        title: 'What Is HIV?',
        content: `HIV (Human Immunodeficiency Virus) attacks the immune system. Without treatment, it can progress to AIDS.

HIV is transmitted through:
• Unprotected sex with someone who has HIV
• Sharing needles or syringes
• From mother to child during pregnancy, birth, or breastfeeding
• Blood transfusion with infected blood (very rare with modern screening)

HIV is NOT spread through:
• Hugging, kissing, or handshaking
• Sharing food or water
• Mosquito bites
• Toilets or swimming pools

Knowledge is power. HIV is manageable with treatment.`,
      },
      {
        title: 'Prevention: Protect Yourself',
        content: `You can prevent HIV:

✅ Use condoms every time you have sex
✅ Know your status — get tested regularly
✅ PrEP — a daily pill for HIV-negative people at high risk (free in Rwanda)
✅ Avoid sharing needles or sharp objects
✅ PMTCT — if pregnant and HIV-positive, treatment prevents passing HIV to your baby

ABC approach:
• Abstain (not having sex)
• Be faithful (one partner)
• Use Condoms consistently

Testing is free and confidential at any public health center.`,
      },
      {
        title: 'Living with HIV: Treatment & Support',
        content: `HIV is NOT a death sentence. With treatment, people with HIV live long, healthy lives.

Antiretroviral Therapy (ART):
• Keeps the virus at undetectable levels
• Taken as one daily pill
• FREE in Rwanda through the national program
• When undetectable, you cannot transmit HIV to partners (U=U principle)

Where to get help in Rwanda:
• Rwanda Biomedical Centre (RBC): 114
• Any public health center offers free HIV testing and ART

You deserve care and support. Stigma is wrong — HIV does not define a person.`,
      },
    ],
  },
  cycle: {
    sections: [
      {
        title: 'Understanding Your Menstrual Cycle',
        content: `The menstrual cycle is your body's monthly preparation for possible pregnancy.

Average cycle: 28 days (normal range: 21–40 days)

4 Phases:
1. Menstrual (Days 1–5) — uterine lining sheds: your period
2. Follicular (Days 6–13) — an egg develops in your ovary
3. Ovulation (~Day 14) — egg is released, peak fertility
4. Luteal (Days 15–28) — body prepares; if no pregnancy, cycle restarts

Tracking your cycle helps you understand your body and predict your period.`,
      },
      {
        title: 'Period Pain & When to See a Doctor',
        content: `Some cramping is normal during your period. Prostaglandins (hormones) cause muscle contractions.

Relieving cramps:
• Heat pad on your abdomen
• Light exercise — walking, stretching, yoga
• Pain relievers like ibuprofen
• Staying well hydrated

See a doctor if:
• Pain is severe and disrupts daily life
• Periods are extremely heavy (soaking a pad every hour)
• Periods are very irregular
• You haven't started your period by age 16
• Severe period pain started suddenly`,
      },
      {
        title: 'Menstrual Hygiene & Products',
        content: `Good menstrual hygiene keeps you comfortable and healthy.

Hygiene tips:
• Change pad or tampon every 4–8 hours
• Wash the external area with water daily
• Wear clean, breathable underwear
• Wash hands before and after changing

Products available:
• Pads — most common, disposable or reusable
• Tampons — inserted internally
• Menstrual cups — reusable and eco-friendly
• Period underwear — reusable and absorbent

Never feel shame about your period — it is a normal, healthy process. 🌸`,
      },
    ],
  },
} as const;

type BookKey = keyof typeof bookMeta;

// ── Component ────────────────────────────────────────────────────────────────

export default function Learn() {
  const [selectedBook, setSelectedBook] = useState<BookKey | null>(null);
  const [openSection, setOpenSection] = useState<number | null>(null);
  const { lang } = useLang();
  const tr = t[lang];

  const books: { key: BookKey; title: string }[] = [
    { key: 'body',  title: tr.book1_title },
    { key: 'safe',  title: tr.book2_title },
    { key: 'hiv',   title: tr.book3_title },
    { key: 'cycle', title: tr.book4_title },
  ];

  const handleSelect = (key: BookKey) => {
    setSelectedBook(selectedBook === key ? null : key);
    setOpenSection(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-purple-900 mb-2">{tr.learn_title}</h1>
        <p className="text-gray-500">{tr.learn_subtitle}</p>
      </div>

      {/* Book shelf grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
        {books.map(({ key, title }) => {
          const meta = bookMeta[key];
          const { Illustration } = meta;
          const active = selectedBook === key;

          return (
            <button
              key={key}
              onClick={() => handleSelect(key)}
              className={`rounded-2xl overflow-hidden text-left transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-1 active:scale-95 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 ${
                active ? 'ring-2 ring-offset-2 -translate-y-1 shadow-xl' : ''
              }`}
              style={{ outline: active ? `2px solid ${meta.accentColor}` : undefined }}
            >
              {/* Card */}
              <div
                className="flex flex-col"
                style={{ backgroundColor: meta.bg, minHeight: '320px' }}
              >
                {/* Title */}
                <div className="px-4 pt-5 pb-2">
                  <h3
                    className="font-extrabold text-base leading-snug"
                    style={{ color: meta.titleColor }}
                  >
                    {title}
                  </h3>
                </div>

                {/* Illustration */}
                <div className="flex-1 px-2" style={{ height: '160px' }}>
                  <Illustration />
                </div>

                {/* Bottom info */}
                <div className="px-4 pb-4 pt-2">
                  {/* Icon + small faint text */}
                  <div
                    className="flex items-start gap-1.5 mb-1.5 opacity-60"
                    style={{ color: meta.descColor }}
                  >
                    {meta.icon}
                    <p className="text-xs leading-tight">{meta.smallText}</p>
                  </div>
                  {/* Bold subtitle */}
                  <p
                    className="font-bold text-sm mb-0.5"
                    style={{ color: meta.titleColor }}
                  >
                    {meta.boldLabel}
                  </p>
                  {/* Short description */}
                  <p className="text-xs text-gray-500 leading-snug">
                    {meta.shortDesc}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Accordion content */}
      {selectedBook && (
        <div
          className="rounded-2xl overflow-hidden shadow-sm border"
          style={{
            borderColor: bookMeta[selectedBook].accentColor + '55',
            backgroundColor: bookMeta[selectedBook].bg + 'AA',
          }}
        >
          {/* Header */}
          <div
            className="px-6 py-4"
            style={{ backgroundColor: bookMeta[selectedBook].accentColor + 'BB' }}
          >
            <h2
              className="font-bold text-xl text-white drop-shadow-sm"
            >
              {books.find(b => b.key === selectedBook)?.title}
            </h2>
          </div>

          {/* Sections */}
          <div className="p-3 space-y-2">
            {learnContent[selectedBook].sections.map((section, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl overflow-hidden shadow-sm"
              >
                <button
                  className="w-full text-left px-5 py-4 flex justify-between items-center font-semibold text-gray-800 hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenSection(openSection === idx ? null : idx)}
                >
                  <span>{section.title}</span>
                  {openSection === idx
                    ? <ChevronUp size={18} className="flex-shrink-0 text-purple-500" />
                    : <ChevronDown size={18} className="flex-shrink-0 text-gray-400" />}
                </button>
                {openSection === idx && (
                  <div className="px-5 pb-5 pt-3 border-t border-gray-100 text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                    {section.content}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
