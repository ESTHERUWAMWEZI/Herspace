import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import t from '../lib/translations';

// ── Content data ─────────────────────────────────────────────────────────────

const learnContent = {
  body: {
    emoji: '🌸',
    gradient: 'from-pink-400 to-rose-500',
    bg: 'bg-pink-50',
    border: 'border-pink-200',
    headerText: 'text-rose-700',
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
    emoji: '🛡️',
    gradient: 'from-purple-400 to-violet-600',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    headerText: 'text-violet-700',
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
    emoji: '💪',
    gradient: 'from-amber-400 to-orange-500',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    headerText: 'text-orange-700',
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
    emoji: '🌙',
    gradient: 'from-teal-400 to-cyan-500',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    headerText: 'text-teal-700',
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

Reusable pads are eco-friendly and cost-effective long-term.

Never feel shame about your period — it is a normal, healthy process. 🌸`,
      },
    ],
  },
} as const;

type BookKey = keyof typeof learnContent;

// ── Component ────────────────────────────────────────────────────────────────

export default function Learn() {
  const [selectedBook, setSelectedBook] = useState<BookKey | null>(null);
  const [openSection, setOpenSection] = useState<number | null>(null);
  const { lang } = useLang();
  const tr = t[lang];

  const books: { key: BookKey; title: string; desc: string }[] = [
    { key: 'body',  title: tr.book1_title, desc: tr.book1_desc },
    { key: 'safe',  title: tr.book2_title, desc: tr.book2_desc },
    { key: 'hiv',   title: tr.book3_title, desc: tr.book3_desc },
    { key: 'cycle', title: tr.book4_title, desc: tr.book4_desc },
  ];

  const handleBookSelect = (key: BookKey) => {
    setSelectedBook(selectedBook === key ? null : key);
    setOpenSection(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-purple-900 mb-2">{tr.learn_title}</h1>
        <p className="text-gray-500">{tr.learn_subtitle}</p>
      </div>

      {/* Book shelf */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {books.map(book => {
          const c = learnContent[book.key];
          const active = selectedBook === book.key;
          return (
            <button
              key={book.key}
              onClick={() => handleBookSelect(book.key)}
              className={`rounded-2xl overflow-hidden text-left transition-all shadow-sm hover:shadow-lg active:scale-95 ${
                active ? 'ring-2 ring-purple-500 ring-offset-2 scale-105' : ''
              }`}
            >
              <div className={`bg-gradient-to-br ${c.gradient} h-32 flex items-center justify-center`}>
                <span className="text-5xl">{c.emoji}</span>
              </div>
              <div className={`${c.bg} p-3 border-t ${c.border}`}>
                <p className="text-sm font-bold text-gray-800 leading-tight">{book.title}</p>
                <p className="text-xs text-gray-500 mt-1">{book.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Content accordion */}
      {selectedBook && (
        <div className={`rounded-2xl border ${learnContent[selectedBook].border} overflow-hidden shadow-sm`}>
          {/* Header */}
          <div className={`bg-gradient-to-r ${learnContent[selectedBook].gradient} px-6 py-4 text-white`}>
            <h2 className="font-bold text-xl">
              {learnContent[selectedBook].emoji}{' '}
              {books.find(b => b.key === selectedBook)?.title}
            </h2>
          </div>

          {/* Sections */}
          <div className={`${learnContent[selectedBook].bg} p-3 space-y-2`}>
            {learnContent[selectedBook].sections.map((section, idx) => (
              <div key={idx} className="bg-white rounded-xl overflow-hidden border border-white shadow-sm">
                <button
                  className="w-full text-left px-5 py-4 flex justify-between items-center font-semibold text-gray-800 hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenSection(openSection === idx ? null : idx)}
                >
                  <span>{section.title}</span>
                  {openSection === idx
                    ? <ChevronUp size={18} className="text-purple-500 flex-shrink-0" />
                    : <ChevronDown size={18} className="text-gray-400 flex-shrink-0" />}
                </button>
                {openSection === idx && (
                  <div className="px-5 pb-5 text-gray-700 text-sm leading-relaxed whitespace-pre-wrap border-t border-gray-100 pt-3">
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
