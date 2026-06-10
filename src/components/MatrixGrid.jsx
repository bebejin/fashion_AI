import { useState, useEffect } from 'react'
import { fetchMatrix } from '../api/client'

const SITUATIONS = ['Interview', 'Daily', 'Date']
const SEASONS = ['Spring/Fall', 'Summer', 'Winter']
const SITUATION_KR = { Interview: '면접', Daily: '일상/출근', Date: '소개팅' }
const SEASON_KR = { 'Spring/Fall': '봄/가을', Summer: '여름', Winter: '겨울' }

export default function MatrixGrid() {
  const [matrix, setMatrix] = useState(null)
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(false)

  async function load() {
    setLoading(true)
    try {
      const data = await fetchMatrix()
      setMatrix(data.results)
    } catch {
      // matrix is optional; silently skip
    } finally {
      setLoading(false)
    }
  }

  if (!matrix && !loading) {
    return (
      <div className="bg-white rounded-2xl shadow p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-[#1a237e] uppercase tracking-widest">
            🗂 3×3 시나리오 매트릭스
          </h2>
          <button
            onClick={load}
            className="text-xs text-[#3949ab] border border-[#9fa8da] px-3 py-1 rounded-full hover:bg-[#e8eaf6] transition-colors"
          >
            전체 결과 불러오기
          </button>
        </div>
        <p className="text-sm text-gray-300 text-center py-4">
          9개 시나리오 전체 결과를 확인하려면 위 버튼을 눌러주세요
        </p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow p-5 flex items-center justify-center py-10">
        <div className="w-8 h-8 border-4 border-[#3949ab] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-sm font-semibold text-[#1a237e] uppercase tracking-widest">
        🗂 3×3 시나리오 매트릭스
      </h2>

      <div className="overflow-auto">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr>
              <th className="p-2 bg-gray-50 text-gray-400 font-medium border border-gray-100 w-20"></th>
              {SEASONS.map((s) => (
                <th key={s} className="p-2 bg-[#e8eaf6] text-[#1a237e] font-semibold border border-gray-100 text-center">
                  {SEASON_KR[s]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SITUATIONS.map((sit) => (
              <tr key={sit}>
                <td className="p-2 bg-[#e8eaf6] text-[#1a237e] font-semibold border border-gray-100 text-center">
                  {SITUATION_KR[sit]}
                </td>
                {SEASONS.map((sea) => {
                  const cell = matrix?.find(
                    (r) => r.situation === sit && r.season === sea
                  )
                  const avgScore = cell
                    ? Math.round((cell.weather_score + cell.situation_score) / 2)
                    : null
                  const scoreColor = avgScore >= 80
                    ? 'text-emerald-600'
                    : avgScore >= 60 ? 'text-amber-500' : 'text-red-400'

                  return (
                    <td
                      key={sea}
                      className="border border-gray-100 p-1 text-center align-middle cursor-pointer hover:bg-[#e8eaf6] transition-colors"
                      onClick={() => setSelected(cell)}
                    >
                      {cell?.image_url ? (
                        <div className="flex flex-col items-center gap-1">
                          <img
                            src={cell.image_url}
                            alt={`${sit}-${sea}`}
                            className="w-16 h-20 object-cover rounded-lg mx-auto"
                          />
                          {avgScore != null && (
                            <span className={`font-bold text-xs ${scoreColor}`}>{avgScore}점</span>
                          )}
                        </div>
                      ) : (
                        <div className="w-16 h-20 bg-gray-50 rounded-lg mx-auto flex items-center justify-center text-gray-200">
                          —
                        </div>
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 셀 클릭 팝업 */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-[#1a237e]">
                {SITUATION_KR[selected.situation]} — {SEASON_KR[selected.season]}
              </h3>
              <button onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600 text-lg">✕</button>
            </div>
            {selected.image_url && (
              <img src={selected.image_url} alt="outfit" className="w-full rounded-xl object-contain max-h-64" />
            )}
            <div className="flex gap-4 justify-center text-sm">
              <div className="text-center">
                <p className="text-gray-400 text-xs">날씨 적합도</p>
                <p className="font-bold text-[#3949ab]">{selected.weather_score}점</p>
              </div>
              <div className="text-center">
                <p className="text-gray-400 text-xs">상황 적합도</p>
                <p className="font-bold text-[#3949ab]">{selected.situation_score}점</p>
              </div>
            </div>
            {selected.description && (
              <p className="text-xs text-gray-500 leading-relaxed">{selected.description}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
