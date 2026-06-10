const SITUATIONS = [
  {
    id: 'Interview',
    label: '면접',
    sublabel: 'Interview',
    icon: '💼',
    desc: '격식 있는 비즈니스 복장',
  },
  {
    id: 'Daily',
    label: '일상 / 출근',
    sublabel: 'Daily / Office',
    icon: '☕',
    desc: '편안하면서 단정한 스타일',
  },
  {
    id: 'Date',
    label: '소개팅',
    sublabel: 'Date Night',
    icon: '💑',
    desc: '세련되고 매력적인 코디',
  },
]

export default function SituationSelector({ selected, onSelect }) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-3">
      <h2 className="text-sm font-semibold text-[#1a237e] uppercase tracking-widest">
        👔 상황 (TPO)
      </h2>
      <div className="space-y-2">
        {SITUATIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
              selected === s.id
                ? 'bg-[#e8eaf6] border-[#3949ab] shadow-sm'
                : 'bg-gray-50 border-gray-200 hover:border-[#9fa8da]'
            }`}
          >
            <span className="text-2xl">{s.icon}</span>
            <div>
              <p className={`text-sm font-semibold ${selected === s.id ? 'text-[#1a237e]' : 'text-gray-700'}`}>
                {s.label}
              </p>
              <p className="text-xs text-gray-400">{s.sublabel} — {s.desc}</p>
            </div>
            {selected === s.id && (
              <span className="ml-auto text-[#3949ab] font-bold">✓</span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
