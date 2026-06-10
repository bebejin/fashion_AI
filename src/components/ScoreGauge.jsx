import { RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts'

function GaugeChart({ score, label, color }) {
  const data = [{ value: score }]

  const colorClass =
    score >= 80 ? 'text-emerald-600' : score >= 50 ? 'text-amber-500' : 'text-red-500'

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <RadialBarChart
          width={110}
          height={110}
          cx={55}
          cy={55}
          innerRadius={36}
          outerRadius={52}
          startAngle={225}
          endAngle={-45}
          data={data}
          barSize={14}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar
            background={{ fill: '#f1f5f9' }}
            dataKey="value"
            angleAxisId={0}
            fill={color}
            cornerRadius={7}
          />
        </RadialBarChart>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-lg font-bold ${colorClass}`}>{score}</span>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-1 text-center">{label}</p>
    </div>
  )
}

export default function ScoreGauge({ weatherScore, situationScore }) {
  if (weatherScore == null) {
    return (
      <div className="bg-white rounded-2xl shadow p-5">
        <h2 className="text-sm font-semibold text-[#1a237e] uppercase tracking-widest mb-3">
          📊 적정성 점수
        </h2>
        <p className="text-sm text-gray-300 text-center py-4">
          추천 결과가 생성되면 점수가 표시됩니다
        </p>
      </div>
    )
  }

  const weatherColor = weatherScore >= 80 ? '#10b981' : weatherScore >= 50 ? '#f59e0b' : '#ef4444'
  const situationColor = situationScore >= 80 ? '#10b981' : situationScore >= 50 ? '#f59e0b' : '#ef4444'

  const avg = Math.round((weatherScore + situationScore) / 2)
  const grade = avg >= 80 ? { label: '최적', color: 'text-emerald-600', bg: 'bg-emerald-50' }
    : avg >= 60 ? { label: '양호', color: 'text-amber-600', bg: 'bg-amber-50' }
    : { label: '보통', color: 'text-red-500', bg: 'bg-red-50' }

  return (
    <div className="bg-white rounded-2xl shadow p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[#1a237e] uppercase tracking-widest">
          📊 적정성 점수
        </h2>
        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${grade.bg} ${grade.color}`}>
          {grade.label}
        </span>
      </div>

      <div className="flex justify-around">
        <GaugeChart score={weatherScore} label="날씨 적합도" color={weatherColor} />
        <div className="w-px bg-gray-100" />
        <GaugeChart score={situationScore} label="상황 적합도" color={situationColor} />
      </div>

      <p className="text-xs text-gray-400 text-center">
        UMAP 잠재 공간 centroid 거리 기반 (0~100)
      </p>
    </div>
  )
}
