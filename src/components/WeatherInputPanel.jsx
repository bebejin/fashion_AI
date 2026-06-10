import { useState } from 'react'
import { fetchWeather } from '../api/client'

const CONDITIONS = ['Sunny', 'Cloudy', 'Rainy', 'Snowy', 'Humid']

const CONDITION_ICONS = {
  Sunny: '☀️',
  Cloudy: '☁️',
  Rainy: '🌧️',
  Snowy: '❄️',
  Humid: '🌫️',
}

export default function WeatherInputPanel({ weather, onChange }) {
  const [location, setLocation] = useState('')
  const [fetching, setFetching] = useState(false)
  const [fetchError, setFetchError] = useState('')

  async function handleAutoFetch() {
    if (!location.trim()) return
    setFetching(true)
    setFetchError('')
    try {
      const data = await fetchWeather(location.trim())
      onChange({ condition: data.condition, temperature: data.temperature })
    } catch {
      setFetchError('날씨 조회 실패. 수동으로 입력해 주세요.')
    } finally {
      setFetching(false)
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <h2 className="text-sm font-semibold text-[#1a237e] uppercase tracking-widest">
        🌤 날씨 조건
      </h2>

      {/* 지역 자동 조회 */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="지역명 입력 (예: 서울)"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAutoFetch()}
          className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#3949ab]"
        />
        <button
          onClick={handleAutoFetch}
          disabled={fetching || !location.trim()}
          className="px-3 py-2 bg-[#3949ab] text-white text-xs rounded-lg disabled:opacity-40 hover:bg-[#1a237e] transition-colors whitespace-nowrap"
        >
          {fetching ? '조회중…' : '현재 날씨'}
        </button>
      </div>
      {fetchError && <p className="text-red-500 text-xs">{fetchError}</p>}

      {/* 기온 슬라이더 */}
      <div>
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>기온</span>
          <span className="font-semibold text-[#1a237e]">{weather.temperature}°C</span>
        </div>
        <input
          type="range"
          min={-10}
          max={40}
          value={weather.temperature}
          onChange={(e) => onChange({ ...weather, temperature: Number(e.target.value) })}
          className="w-full accent-[#3949ab]"
        />
        <div className="flex justify-between text-xs text-gray-300 mt-0.5">
          <span>-10°C</span>
          <span>40°C</span>
        </div>
      </div>

      {/* 날씨 상태 선택 */}
      <div>
        <p className="text-xs text-gray-500 mb-2">날씨 상태</p>
        <div className="grid grid-cols-3 gap-2">
          {CONDITIONS.map((c) => (
            <button
              key={c}
              onClick={() => onChange({ ...weather, condition: c })}
              className={`py-2 rounded-xl text-sm font-medium border transition-all ${
                weather.condition === c
                  ? 'bg-[#1a237e] text-white border-[#1a237e] shadow-md scale-105'
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-[#3949ab]'
              }`}
            >
              {CONDITION_ICONS[c]} {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
