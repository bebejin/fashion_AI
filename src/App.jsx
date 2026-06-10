import { useState } from 'react'
import Header from './components/Header'
import SeasonSelector from './components/SeasonSelector'
import SituationSelector from './components/SituationSelector'
import GeneratedImageCard from './components/GeneratedImageCard'
import ScoreGauge from './components/ScoreGauge'
import OutfitDescription from './components/OutfitDescription'
import MatrixGrid from './components/MatrixGrid'
import { recommend, evaluate } from './api/client'
import './index.css'

export default function App() {
  const [season, setSeason] = useState(null)
  const [situation, setSituation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const canSubmit = season !== null && situation !== null && !loading

  async function handleRecommend() {
    if (!canSubmit) return
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const rec = await recommend(season, situation)
      const eva = await evaluate(rec.image_base64, season, situation)
      setResult({ ...rec, ...eva })
    } catch {
      setError('서버 오류가 발생했습니다. 백엔드(localhost:8000)가 실행 중인지 확인해 주세요.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f0f4f8]">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* 좌측: 입력 패널 */}
          <div className="lg:col-span-1 space-y-4">
            <SeasonSelector selected={season} onSelect={setSeason} />
            <SituationSelector selected={situation} onSelect={setSituation} />

            <button
              onClick={handleRecommend}
              disabled={!canSubmit}
              className={`w-full py-3 rounded-xl font-semibold text-white text-sm transition-all shadow-md ${
                canSubmit
                  ? 'bg-[#1a237e] hover:bg-[#283593] active:scale-95 cursor-pointer'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin inline-block" />
                  추천 생성 중…
                </span>
              ) : (
                '✨ 드레스코드 추천받기'
              )}
            </button>

            {(!season || !situation) && (
              <p className="text-xs text-gray-400 text-center">
                {!season ? '계절을 선택해야 활성화됩니다' : '상황을 선택해야 활성화됩니다'}
              </p>
            )}
            {error && (
              <p className="text-xs text-red-500 bg-red-50 rounded-lg p-3">{error}</p>
            )}
          </div>

          {/* 우측: 결과 패널 */}
          <div className="lg:col-span-2 space-y-4">
            <GeneratedImageCard
              imageUrl={result?.image_url}
              prompt={result?.prompt ?? (loading ? '프롬프트 생성 중…' : null)}
              onRegenerate={handleRecommend}
              loading={loading}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <ScoreGauge
                weatherScore={result?.weather_score ?? null}
                situationScore={result?.situation_score ?? null}
              />
              <OutfitDescription
                description={result?.description}
                items={result?.items}
              />
            </div>
          </div>
        </div>

        {/* 하단: 3×3 매트릭스 */}
        <MatrixGrid />
      </main>
    </div>
  )
}
