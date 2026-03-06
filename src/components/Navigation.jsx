export default function Navigation() {
  return (
    <nav className="w-full max-w-[1200px] mx-auto px-6 py-6 flex justify-between items-center relative z-50">
      <div className="font-display text-xl font-bold tracking-tight text-black">
        VIBE_NET
      </div>
      
      <div className="hidden md:flex items-center space-x-10 text-[13px] font-medium text-[#1d1d1f]">
        <a href="#features" className="hover:text-[#0071e3] transition-colors">The Tech</a>
        <a href="#specs" className="hover:text-[#0071e3] transition-colors">Coverage</a>
        <a href="#why" className="hover:text-[#0071e3] transition-colors">Manifesto</a>
      </div>

      <button className="px-5 py-2 bg-[#1d1d1f] rounded-full text-white font-medium text-[13px] hover:bg-[#333] transition-all transform active:scale-95">
        Join the Club
      </button>
    </nav>
  )
}
