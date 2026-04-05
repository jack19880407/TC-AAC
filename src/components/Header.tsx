export default function Header() {
  return (
    <header className="bg-primary text-white px-4 py-3 flex items-center justify-center shadow-soft">
      {/* Centered Title */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-2xl">
          🐚
        </div>
        <div className="text-center">
          <h1 className="text-xl font-semibold">上海小螺号 AAC 辅助沟通系统</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-2xl">
          🐚
        </div>
      </div>
    </header>
  )
}
