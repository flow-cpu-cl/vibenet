import { useState, useEffect } from 'react'
import { fetchFeatureSection } from '../lib/sanity'

export default function Features() {
  const [featuresData, setFeaturesData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchFeatureSection().then(data => {
      setFeaturesData(data)
      setLoading(false)
    }).catch(err => {
      console.error('Error fetching features:', err)
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="h-96 flex items-center justify-center">Načítám...</div>

  return (
    <section id="features" className="flex flex-col gap-10">
      <div className="px-2">
        <h2 className="font-display text-4xl md:text-5xl text-[#1d1d1f] mb-4">
          {featuresData?.sectionTitle || 'Signal. Everywhere.'}
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        
        {/* Main Feature Card */}
        {featuresData?.mainFeature && (
          <div className="glass-panel col-span-1 md:col-span-2 rounded-[36px] p-8 md:p-12 relative overflow-hidden group min-h-[400px] flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/40 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 group-hover:bg-blue-300/50 transition-colors duration-500"></div>
            
            <div className="relative z-10">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3 block">
                {featuresData.mainFeature.label}
              </span>
              <h3 className="font-display text-4xl text-[#1d1d1f] mb-2">
                {featuresData.mainFeature.title}
              </h3>
              <p className="text-[#86868b] text-lg font-medium max-w-xs">
                {featuresData.mainFeature.description}
              </p>
            </div>

            <div className="flex items-end justify-between mt-12 relative z-10">
              <div className="flex flex-wrap gap-3">
                {featuresData.mainFeature.badges?.map((badge, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                    <span className="text-lg">🎯</span>
                    <span className="text-[11px] font-bold text-[#1d1d1f] uppercase">{badge}</span>
                  </div>
                ))}
              </div>
              <div className="text-right bg-white/50 backdrop-blur-md px-4 py-2 rounded-2xl">
                <div className="font-display text-2xl text-[#1d1d1f]">
                  {featuresData.mainFeature.price}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Quick Features */}
        {featuresData?.featureCards?.map((card, idx) => (
          <div key={idx} className="glass-panel rounded-[36px] p-8 flex flex-col justify-center items-center text-center gap-6 group hover:bg-white transition-colors">
            <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
              {card.emoji}
            </div>
            <div>
              <h4 className="font-display text-xl text-[#1d1d1f] mb-1">{card.title}</h4>
              <p className="text-xs text-[#86868b] font-medium uppercase tracking-wide">{card.subtitle}</p>
            </div>
          </div>
        ))}

        {/* Setup Feature */}
        {featuresData?.setupFeature && (
          <div className="glass-panel col-span-1 md:col-span-2 rounded-[36px] p-10 flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden">
            <div className="relative z-10 max-w-sm text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                <div className="w-2 h-2 bg-[#f59e0b] rounded-full animate-pulse"></div>
                <span className="font-bold text-[10px] uppercase tracking-wider text-[#86868b]">Fast Setup</span>
              </div>
              <h4 className="font-display text-3xl text-[#1d1d1f] mb-3">
                {featuresData.setupFeature.title}
              </h4>
              <p className="text-[#86868b] font-medium">{featuresData.setupFeature.description}</p>
            </div>
            <div className="relative w-40 h-40 bg-white rounded-3xl shadow-sm flex items-center justify-center group-hover:shadow-md transition-shadow">
              <div className="absolute inset-0 border-2 border-dashed border-gray-200 rounded-3xl m-3 animate-spin-slow"></div>
              <div className="w-16 h-16 bg-[#1d1d1f] rounded-2xl flex items-center justify-center">
                <span className="text-2xl">{featuresData.setupFeature.icon}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
