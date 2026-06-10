export default function GeneratedImageCard({ imageUrl, prompt, onRegenerate, loading }) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[#1a237e] uppercase tracking-widest">
          👗 생성된 코디
        </h2>
        {imageUrl && (
          <button
            onClick={onRegenerate}
            disabled={loading}
            className="text-xs text-[#3949ab] border border-[#9fa8da] px-3 py-1 rounded-full hover:bg-[#e8eaf6] disabled:opacity-40 transition-colors"
          >
            🔄 재생성
          </button>
        )}
      </div>

      <div className="relative rounded-xl overflow-hidden bg-gray-50 flex items-center justify-center" style={{ minHeight: 320 }}>
        {loading ? (
          <div className="flex flex-col items-center gap-3 text-gray-400">
            <div className="w-10 h-10 border-4 border-[#3949ab] border-t-transparent rounded-full animate-spin" />
            <p className="text-sm">이미지 생성 중…</p>
            {prompt && (
              <p className="text-xs text-gray-300 max-w-xs text-center px-4 leading-relaxed">
                "{prompt.slice(0, 80)}…"
              </p>
            )}
          </div>
        ) : imageUrl ? (
          <img
            src={imageUrl}
            alt="generated outfit"
            className="object-contain w-full"
            style={{ maxHeight: 380 }}
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-gray-300">
            <span className="text-5xl">👔</span>
            <p className="text-sm">날씨와 상황을 선택 후 추천받기를 눌러주세요</p>
          </div>
        )}
      </div>

      {prompt && !loading && (
        <details className="text-xs text-gray-400">
          <summary className="cursor-pointer hover:text-gray-600 select-none">
            생성 프롬프트 보기
          </summary>
          <p className="mt-2 bg-gray-50 rounded-lg p-3 leading-relaxed text-gray-500">
            {prompt}
          </p>
        </details>
      )}
    </div>
  )
}
