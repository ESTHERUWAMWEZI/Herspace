import { X, CheckCircle } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import t from '../../lib/translations';

interface Props {
  lastPeriod: string;
  cycleLength: number;
  periodLength: number;
  onConfirm: () => void;
  onEdit: () => void;
}

export default function ConfirmationModal({
  lastPeriod,
  cycleLength,
  periodLength,
  onConfirm,
  onEdit,
}: Props) {
  const { lang } = useLang();
  const tr = t[lang];

  const formattedDate = new Date(lastPeriod).toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
    >
      <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl animate-in fade-in slide-in-from-bottom-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-1">
          <h2 id="confirm-title" className="font-bold text-lg text-purple-900">
            {tr.confirm_title}
          </h2>
          <button
            onClick={onEdit}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-gray-500 text-sm mb-4">{tr.confirm_msg}</p>

        {/* Details */}
        <div className="bg-purple-50 rounded-xl p-4 space-y-3 mb-6">
          <ConfirmRow label={tr.last_period}    value={formattedDate} />
          <ConfirmRow label={tr.cycle_length}   value={`${cycleLength} ${tr.days}`} />
          <ConfirmRow label={tr.period_length}  value={`${periodLength} ${tr.days}`} />
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onEdit}
            className="flex-1 border-2 border-purple-300 text-purple-700 py-3 rounded-full font-semibold hover:bg-purple-50 transition-colors active:scale-95"
          >
            {tr.edit_btn}
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-purple-600 text-white py-3 rounded-full font-bold hover:bg-purple-700 transition-colors active:scale-95 flex items-center justify-center gap-2"
          >
            <CheckCircle size={16} />
            {tr.confirm_btn}
          </button>
        </div>
      </div>
    </div>
  );
}

function ConfirmRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-start gap-4 text-sm">
      <span className="text-gray-500 flex-shrink-0">{label}</span>
      <span className="font-semibold text-gray-800 text-right">{value}</span>
    </div>
  );
}
