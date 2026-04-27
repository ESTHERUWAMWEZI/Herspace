import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';

const services = [
  {
    name: 'Isange One Stop Centre',
    category: 'GBV & Emergency Support',
    description: 'Free, confidential support for survivors of gender-based violence. Medical, psychosocial, legal, and police services under one roof.',
    phone: '3512',
    locations: ['Kigali University Teaching Hospital (CHUK)', 'Butare University Teaching Hospital', 'All district hospitals'],
    hours: '24/7',
    color: '#FDE8D8',
    accent: '#E07040',
  },
  {
    name: 'Rwanda Biomedical Centre (RBC)',
    category: 'HIV & Public Health',
    description: 'Free HIV testing, ART treatment, PMTCT services, and reproductive health support across Rwanda.',
    phone: '114',
    locations: ['All public health centers nationwide'],
    hours: 'Mon–Fri 7am–5pm · Sat 7am–12pm',
    color: '#D8E8F8',
    accent: '#2563EB',
  },
  {
    name: 'Marie Stopes Rwanda',
    category: 'Reproductive Health',
    description: 'Contraception, safe abortion services (where legal), cervical cancer screening, and maternal health services.',
    phone: '+250 788 386 604',
    locations: ['Kigali', 'Musanze', 'Huye', 'Rubavu'],
    hours: 'Mon–Sat 7:30am–5pm',
    color: '#E8D8F8',
    accent: '#7C3AED',
  },
  {
    name: 'UNFPA Rwanda',
    category: 'Youth Sexual & Reproductive Health',
    description: 'Youth-friendly health services, comprehensive sexuality education, and support for adolescent girls.',
    phone: '+250 252 571 382',
    locations: ['Nationwide through partner health centers'],
    hours: 'Mon–Fri 8am–5pm',
    color: '#D8F8E8',
    accent: '#059669',
  },
  {
    name: 'Inshuti Mu Buzima (IMB / Partners in Health)',
    category: 'Community Health',
    description: 'Comprehensive community health services including maternal health, HIV care, and mental health support in rural Rwanda.',
    phone: '+250 788 353 606',
    locations: ['Burera District', 'Kayonza District', 'Kirehe District'],
    hours: 'Mon–Fri 7am–5pm',
    color: '#F8F0D8',
    accent: '#D97706',
  },
  {
    name: 'Kigali Women\'s Health Centre',
    category: 'Women\'s Health',
    description: 'Gynecological care, family planning, antenatal care, and adolescent health services in a women-centred environment.',
    phone: '+250 252 573 915',
    locations: ['Kiyovu, Kigali'],
    hours: 'Mon–Fri 8am–6pm · Sat 8am–2pm',
    color: '#F8D8E8',
    accent: '#DB2777',
  },
];

export default function Services() {
  const { lang } = useLang();

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-purple-900 mb-2">
          {lang === 'en' ? 'Health Services' : 'Serivisi z\'Ubuzima'}
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto">
          {lang === 'en'
            ? 'Free and confidential health services available to you in Rwanda'
            : "Serivisi z'ubuzima zitawe no ibanga zihari mu Rwanda"}
        </p>
      </div>

      {/* Emergency banner */}
      <div className="bg-red-600 text-white rounded-2xl px-6 py-4 flex items-center gap-4 mb-8 shadow">
        <Phone size={24} className="flex-shrink-0" />
        <div>
          <p className="font-bold text-lg">
            {lang === 'en' ? 'Emergency Lines — Always Free' : "Nimeri z'Ihutirwa — Buri gihe Zitawe"}
          </p>
          <p className="text-red-100 text-sm">Isange One Stop Centre: <strong>3512</strong> &nbsp;·&nbsp; Rwanda Biomedical Centre: <strong>114</strong></p>
        </div>
      </div>

      {/* Service cards */}
      <div className="grid md:grid-cols-2 gap-5">
        {services.map(svc => (
          <div
            key={svc.name}
            className="rounded-2xl p-5 shadow-sm border border-white/80 hover:shadow-md transition-shadow"
            style={{ backgroundColor: svc.color }}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: svc.accent + '22', color: svc.accent }}
                >
                  {svc.category}
                </span>
                <h3 className="font-bold text-gray-900 text-base mt-2">{svc.name}</h3>
              </div>
            </div>

            <p className="text-gray-700 text-sm leading-relaxed mb-4">{svc.description}</p>

            <div className="space-y-1.5 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Phone size={14} style={{ color: svc.accent }} />
                <a href={`tel:${svc.phone}`} className="font-semibold hover:underline" style={{ color: svc.accent }}>
                  {svc.phone}
                </a>
              </div>
              <div className="flex items-start gap-2 text-gray-600">
                <MapPin size={14} className="mt-0.5 flex-shrink-0" style={{ color: svc.accent }} />
                <span>{svc.locations.join(' · ')}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Clock size={14} style={{ color: svc.accent }} />
                <span>{svc.hours}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-gray-400 text-xs mt-10">
        All services listed are confidential. You have the right to healthcare without judgment.
      </p>
    </div>
  );
}
