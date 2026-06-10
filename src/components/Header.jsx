export default function Header() {
  return (
    <header className="bg-[#1a237e] text-white px-8 py-4 flex items-center justify-between shadow-lg">
      <div>
        <h1 className="text-xl font-bold tracking-tight m-0 text-white">
          드레스코드 추천 시스템
        </h1>
        <p className="text-[#90caf9] text-xs mt-0.5">
          날씨 × 상황 기반 패션 AI — 패션과 인공지능 Group 6
        </p>
      </div>
      <span className="text-xs text-[#7986cb] bg-[#283593] px-3 py-1 rounded-full">
        Demo v0.1
      </span>
    </header>
  )
}
