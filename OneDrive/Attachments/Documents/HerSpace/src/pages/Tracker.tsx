import { useState, useRef } from 'react';
import { Mic, Volume2, Calendar, Info, MicOff } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import t from '../lib/translations';
import { calculateCycle, formatDate, type CyclePrediction } from '../lib/cycleCalc';
import CycleWheel from '../components/tracker/CycleWheel';
import ConfirmationModal from '../components/tracker/ConfirmationModal';

// ── Uterus anatomy SVG illustration ─────────────────────────────────────────
function UterusIllustration() {
  return (
    <svg viewBox="0 0 220 200" className="w-44 mx-auto" aria-label="Uterus anatomy illustration">
      {/* Fallopian tubes */}
      <path d="M65 88 Q40 74 24 62 Q12 54 16 42" fill="none" stroke="#C084FC" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M155 88 Q180 74 196 62 Q208 54 204 42" fill="none" stroke="#C084FC" strokeWidth="3.5" strokeLinecap="round" />
      {/* Ovaries */}
      <ellipse cx="14" cy="38" rx="13" ry="10" fill="#DDD6FE" stroke="#A78BFA" strokeWidth="1.5" />
      <circle cx="14" cy="38" r="5" fill="#F472B6" opacity="0.9" />
      <ellipse cx="206" cy="38" rx="13" ry="10" fill="#DDD6FE" stroke="#A78BFA" strokeWidth="1.5" />
      <circle cx="206" cy="38" r="5" fill="#F472B6" opacity="0.9" />
      {/* Uterus body */}
      <path d="M65 100 Q64 58 110 52 Q156 58 155 100 Q154 132 110 145 Q66 132 65 100 Z" fill="#FBCFE8" stroke="#EC4899" strokeWidth="2" />
      {/* Endometrium inner layer */}
      <path d="M76 100 Q76 68 110 63 Q144 68 144 100 Q143 122 110 132 Q77 122 76 100 Z" fill="#FDE8EF" opacity="0.8" />
      {/* Cervix */}
      <rect x="99" y="143" width="22" height="28" rx="7" fill="#FBCFE8" stroke="#EC4899" strokeWidth="1.5" />
      {/* Uterus label */}
      <text x="110" y="98" textAnchor="middle" fontSize="8" fill="#9D174D" fontWeight="700">Uterus</text>
      {/* Ovary labels */}
      <text x="14" y="57" textAnchor="middle" fontSize="6.5" fill="#6D28D9">Ovary</text>
      <text x="206" y="57" textAnchor="middle" fontSize="6.5" fill="#6D28D9">Ovary</text>
      {/* Tube labels */}
      <text x="34" y="68" textAnchor="middle" fontSize="6" fill="#7C3AED" transform="rotate(-28 34 68)">Fallopian</text>
      {/* Cervix label */}
      <text x="110" y="181" textAnchor="middle" fontSize="6.5" fill="#BE185D">Cervix</text>
    </svg>
  );
}

// ── Phase metadata ────────────────────────────────────────────────────────────
const PHASE_META: Record<string, { color: string; emoji: string; desc: string }> = {
  Menstrual:  { color: 'bg-pink-100 text-pink-700 border-pink-200',   emoji: '🩸', desc: 'Your period. Rest, stay hydrated, use pain relief if needed.' },
  Follicular: { color: 'bg-violet-100 text-violet-700 border-violet-200', emoji: '🌱', desc: 'Energy rising. Egg is developing. Lower pregnancy risk.' },
  Fertile:    { color: 'bg-orange-100 text-orange-700 border-orange-200', emoji: '⚡', desc: 'Fertile window. Higher pregnancy risk. Use protection.' },
  Ovulation:  { color: 'bg-red-100 text-red-700 border-red-200',     emoji: '🥚', desc: 'Peak ovulation day. Highest pregnancy risk.' },
  Luteal:     { color: 'bg-amber-100 text-amber-700 border-amber-200',  emoji: '🌕', desc: 'Post-ovulation. Body prepares. Lower pregnancy risk.' },
};

// ── Main component ────────────────────────────────────────────────────────────
export default function Tracker() {
  const { lang } = useLang();
  const tr = t[lang];

  const todayStr = new Date().toISOString().split('T')[0];
  const [lastPeriod, setLastPeriod]   = useState(todayStr);
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);
  const [showConfirm, setShowConfirm] = useState(false);
  const [prediction, setPrediction]   = useState<CyclePrediction | null>(null);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<unknown>(null);

  // ── Predict ────────────────────────────────────────────────────────────────
  const handlePredict = () => {
    const result = calculateCycle(new Date(lastPeriod), cycleLength, periodLength);
    setPrediction(result);
    setShowConfirm(false);
  };

  // ── TTS ────────────────────────────────────────────────────────────────────
  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang  = lang === 'rw' ? 'rw-RW' : 'en-US';
    u.rate  = 0.88;
    window.speechSynthesis.speak(u);
  };

  const predictionSummary = () => {
    if (!prediction) return '';
    const safe = prediction.isSafeToday ? tr.safe_days : tr.danger_days;
    return `${tr.today_is} ${prediction.currentDay} ${tr.of_cycle}. ${tr.next_period}: ${formatDate(prediction.nextPeriodDate)}. ${tr.ovulation_day}: ${formatDate(prediction.ovulationDate)}. ${safe}`;
  };

  // ── Voice recognition ──────────────────────────────────────────────────────
  const toggleVoice = () => {
    if (isListening) {
      (recognitionRef.current as { stop: () => void } | null)?.stop();
      setIsListening(false);
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const SpeechRecognitionCtor = w.SpeechRecognition || w.webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      alert('Voice recognition is not supported in this browser. Try Chrome or Edge.');
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rec: any = new SpeechRecognitionCtor();
    rec.lang = lang === 'rw' ? 'rw-RW' : 'en-US';
    rec.interimResults = false;
    recognitionRef.current = rec;

    rec.onstart  = () => setIsListening(true);
    rec.onend    = () => setIsListening(false);
    rec.onerror  = () => setIsListening(false);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript.toLowerCase();
      if (transcript.includes('predict') || transcript.includes('suzuma')) {
        setShowConfirm(true);
      } else if (transcript.includes('read') || transcript.includes('soma')) {
        speak(predictionSummary());
      } else {
        const match = transcript.match(/\b(2[1-9]|3[0-9]|40)\b/);
        if (match) setCycleLength(parseInt(match[0]));
      }
    };

    rec.start();
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-purple-900 mb-2">{tr.tracker_title}</h1>
        <p className="text-gray-500">{tr.tracker_subtitle}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">

        {/* ── Input panel ── */}
        <div className="bg-white rounded-2xl shadow-sm border border-purple-100 p-6">
          <div className="flex items-center gap-2 text-gray-800 font-bold mb-4">
            <Calendar size={18} className="text-purple-600" />
            <span>Enter your cycle details</span>
          </div>

          <UterusIllustration />

          <div className="space-y-5 mt-5">
            {/* Last period */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {tr.last_period}
              </label>
              <input
                type="date"
                value={lastPeriod}
                max={todayStr}
                onChange={e => setLastPeriod(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
              />
            </div>

            {/* Cycle length */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {tr.cycle_length}:{' '}
                <span className="text-purple-700 font-bold">{cycleLength} {tr.days}</span>
              </label>
              <input
                type="range" min={21} max={40} value={cycleLength}
                onChange={e => setCycleLength(parseInt(e.target.value))}
                className="w-full accent-purple-600 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>21</span><span>25</span><span>28</span><span>34</span><span>40</span>
              </div>
            </div>

            {/* Period length */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                {tr.period_length}:{' '}
                <span className="text-pink-600 font-bold">{periodLength} {tr.days}</span>
              </label>
              <input
                type="range" min={2} max={7} value={periodLength}
                onChange={e => setPeriodLength(parseInt(e.target.value))}
                className="w-full accent-pink-500 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(true)}
                className="flex-1 bg-purple-600 text-white py-3 rounded-full font-bold hover:bg-purple-700 transition-colors active:scale-95"
              >
                {tr.predict_btn}
              </button>
              <button
                onClick={toggleVoice}
                title={tr.voice_help}
                className={`p-3 rounded-full border-2 transition-all active:scale-95 ${
                  isListening
                    ? 'bg-red-100 border-red-400 text-red-600 animate-pulse'
                    : 'border-purple-300 text-purple-600 hover:bg-purple-50'
                }`}
                aria-label={isListening ? 'Stop listening' : tr.voice_tap}
              >
                {isListening ? <MicOff size={20} /> : <Mic size={20} />}
              </button>
            </div>

            {isListening && (
              <p className="text-center text-sm text-red-500 animate-pulse">{tr.voice_listen}</p>
            )}
            <p className="text-center text-xs text-gray-400 leading-snug">{tr.voice_help}</p>
          </div>
        </div>

        {/* ── Results panel ── */}
        <div>
          {prediction ? (
            <div className="space-y-4">

              {/* Cycle wheel */}
              <div className="bg-white rounded-2xl shadow-sm border border-purple-100 p-4">
                <CycleWheel
                  cycleDays={prediction.cycleDays}
                  currentDay={prediction.currentDay}
                  cycleLength={prediction.cycleLength}
                  phases={prediction.phases}
                />
              </div>

              {/* Current phase badge */}
              <div className={`border rounded-xl px-4 py-3 flex items-center gap-3 ${
                PHASE_META[prediction.currentPhase]?.color ?? 'bg-gray-50 text-gray-700 border-gray-200'
              }`}>
                <span className="text-2xl">{PHASE_META[prediction.currentPhase]?.emoji}</span>
                <div>
                  <p className="text-xs opacity-70 font-medium">
                    {tr.today_is} {prediction.currentDay} {tr.of_cycle}
                  </p>
                  <p className="font-bold">{prediction.currentPhase} Phase</p>
                  <p className="text-xs opacity-80 mt-0.5 leading-snug">
                    {PHASE_META[prediction.currentPhase]?.desc}
                  </p>
                </div>
              </div>

              {/* Key dates */}
              <div className="bg-white rounded-2xl shadow-sm border border-purple-100 p-4 space-y-3">
                <DateRow label={tr.next_period}      date={prediction.nextPeriodDate} emoji="🩸" />
                <DateRow label={tr.ovulation_day}    date={prediction.ovulationDate}  emoji="🥚" />
                <DateRow label={`${tr.fertile_window} (start)`} date={prediction.fertileStart} emoji="⚡" />
                <DateRow label={`${tr.fertile_window} (end)`}   date={prediction.fertileEnd}   emoji="⚡" />
              </div>

              {/* Safe / danger today */}
              <div className={`rounded-xl px-4 py-3 flex items-center gap-2 text-sm font-medium border ${
                prediction.isSafeToday
                  ? 'bg-green-50 text-green-700 border-green-200'
                  : 'bg-red-50 text-red-700 border-red-200'
              }`}>
                <Info size={16} className="flex-shrink-0" />
                {prediction.isSafeToday ? `✅ ${tr.safe_days}` : `⚠️ ${tr.danger_days}`}
              </div>

              {/* Read aloud */}
              <button
                onClick={() => speak(predictionSummary())}
                className="w-full flex items-center justify-center gap-2 border border-purple-300 text-purple-700 py-3 rounded-full font-semibold hover:bg-purple-50 transition-colors active:scale-95"
              >
                <Volume2 size={18} />
                {tr.read_aloud}
              </button>
            </div>
          ) : (
            <div className="bg-purple-50 rounded-2xl p-8 text-center border border-purple-100 h-full flex flex-col items-center justify-center gap-4 min-h-80">
              <span className="text-6xl">🌸</span>
              <p className="text-purple-700 font-medium leading-relaxed">
                Fill in your details on the left, then tap{' '}
                <strong>{tr.predict_btn}</strong> to see your personalised cycle prediction.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation modal */}
      {showConfirm && (
        <ConfirmationModal
          lastPeriod={lastPeriod}
          cycleLength={cycleLength}
          periodLength={periodLength}
          onConfirm={handlePredict}
          onEdit={() => setShowConfirm(false)}
        />
      )}
    </div>
  );
}

function DateRow({ label, date, emoji }: { label: string; date: Date; emoji: string }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-gray-500 flex items-center gap-1.5">
        <span>{emoji}</span>
        {label}
      </span>
      <span className="font-semibold text-gray-800">{formatDate(date)}</span>
    </div>
  );
}
