const SEASONS = [
  {
    id: 'Spring/Fall',
    label: '봄 / 가을',
    icon: '🌸',
    desc: '15°C 내외, 맑음 또는 흐림',
  },
  {
    id: 'Summer',
    label: '여름',
    icon: '☀️',
    desc: '25°C 이상, 햇볕 강함',
  },
  {
    id: 'Winter',
    label: '겨울',
    icon: '❄️',
    desc: '5°C 이하, 춥고 건조',
  },
]

export default function SeasonSelector({ selected, onSelect }) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-3">
      <h2 className="text-sm font-semibold text-[#1a237e] uppercase tracking-widest">
        🌤 계절
      </h2>
      <div className="grid grid-cols-3 gap-2">
        {SEASONS.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className={`flex flex-col items-center gap-1 py-4 rounded-xl border transition-all ${
              selected === s.id
                ? 'bg-[#1a237e] text-white border-[#1a237e] shadow-md scale-105'
                : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-[#9fa8da]'
            }`}
          >
            <span className="text-2xl">{s.icon}</span>
            <span className="text-xs font-semibold leading-tight text-center">{s.label}</span>
          </button>
        ))}
      </div>
      {selected && (
        <p className="text-xs text-gray-400 text-center">
          {SEASONS.find((s) => s.id === selected)?.desc}
        </p>
      )}
    </div>
  )
}
