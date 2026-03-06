import { useState, useEffect } from 'react'
import { fetchHeroSection, urlFor } from '../lib/sanity'

export default function Hero() {
  const [heroData, setHeroData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHeroSection().then(data => {
      setHeroData(data)
      setLoading(false)
    }).catch(err => {
      console.error('Error fetching hero:', err)
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="h-96 flex items-center justify-center">Načítám...</div>

  return (
    <section className="flex flex-col items-center text-center gap-10 relative">
      <div className="flex flex-col items-center gap-6 relative max-w-4xl mx-auto z-10">
        
        {heroData?.stickerPrice && (
          <div className="sticker absolute -top-8 -right-4 md:-right-16 px-5 py-3 rounded-xl z-20 cursor-pointer animate-float">
            <div className="flex flex-col items-center leading-none">
              <div className="font-display text-xl">{heroData.stickerPrice}</div>
              <div className="text-[10px] font-bold text-gray-400 mt-1 tracking-wider">PER MONTH</div>
            </div>
          </div>
        )}

        <h1 className="font-display text-6xl md:text-[5.5rem] tracking-tight leading-[0.95] text-[#1d1d1f]">
          {heroData?.heading}
        </h1>
        
        <p className="text-xl md:text-2xl text-[#86868b] font-medium leading-relaxed max-w-xl mt-4">
          {heroData?.subheading}
        </p>

        <div className="flex items-center gap-6 mt-6">
          <button className="bg-[#0071e3] text-white font-medium text-base px-8 py-3.5 rounded-full hover:bg-[#0077ED] transition-all duration-300 shadow-lg shadow-blue-500/20 transform hover:-translate-y-1">
            {heroData?.ctaButtonText || 'Gimme Access'}
          </button>
          <a href="#features" className="text-[#0071e3] text-base font-medium hover:underline flex items-center gap-1 group">
            {heroData?.learnMoreText || 'Learn more'} <span className="group-hover:translate-x-1 transition-transform">›</span>
          </a>
        </div>
      </div>

      
      <div className="w-full flex justify-center mt-8">
        <div className="puck-device w-64 h-64 md:w-80 md:h-80 rounded-[48px] relative flex items-center justify-center group cursor-pointer transition-all duration-500 hover:shadow-2xl bg-[#1d1d1f]">
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-12 h-1.5 bg-[#333] rounded-full opacity-50"></div>
          <div className="puck-ring w-[60%] h-[60%] opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="absolute bottom-12 w-full text-center">
            <span className="font-display text-[10px] text-gray-600 tracking-[0.3em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500">Connecting...</span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  )
}
