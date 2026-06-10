export default function OutfitDescription({ description, items }) {
  if (!description) return null

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-3">
      <h2 className="text-sm font-semibold text-[#1a237e] uppercase tracking-widest">
        📝 코디 설명
      </h2>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
      {items && items.length > 0 && (
        <div>
          <p className="text-xs text-gray-400 mb-2">추천 아이템</p>
          <div className="flex flex-wrap gap-2">
            {items.map((item, i) => (
              <span
                key={i}
                className="text-xs bg-[#e8eaf6] text-[#3949ab] px-2 py-1 rounded-full"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
