import { useState, useEffect } from 'react'
import { fetchPricingSection } from '../lib/sanity'

export default function Pricing() {
  const [pricingData, setPricingData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPricingSection().then(data => {
      setPricingData(data)
      setLoading(false)
    }).catch(err => {
      console.error('Error fetching pricing:', err)
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="h-96 flex items-center justify-center">Načítám...</div>

  return (
    <section className="flex flex-col gap-12">
      <div className="text-center">
        <h2 className="font-display text-4xl text-[#1d1d1f] mb-3">
          {pricingData?.sectionTitle || 'Simple Plans.'}
        </h2>
        <p className="text-[#86868b] text-lg font-medium">
          {pricingData?.sectionSubtitle || 'No hidden fees. No contracts. Just vibes.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl mx-auto">
        {pricingData?.plans?.map((plan, idx) => (
          <div 
            key={idx}
            className={`glass-panel rounded-[40px] p-10 flex flex-col justify-between h-full ${
              plan.isPopular 
                ? 'border border-blue-100/50' 
                : 'border border-transparent hover:border-gray-200'
            }`}
          >
            {plan.isPopular && (
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[60px] rounded-full pointer-events-none"></div>
            )}
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block">
                  {plan.category}
                </span>
                {plan.isPopular && (
                  <span className="bg-[#0071e3] text-white text-[10px] font-bold px-2 py-1 rounded-md tracking-wide">
                    POPULAR
                  </span>
                )}
              </div>
              
              <h3 className="font-display text-3xl text-[#1d1d1f] mb-6">{plan.name}</h3>
              
              <div className="mb-8 flex items-baseline gap-1">
                <span className="font-display text-5xl text-[#1d1d1f] tracking-tight">
                  {plan.price}
                </span>
                <span className="text-[#86868b] font-medium text-lg">{plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-10">
                {plan.features?.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center gap-3 text-[15px] text-[#1d1d1f] font-medium">
                    <svg 
                      className={`w-5 h-5 ${plan.isPopular ? 'text-[#0071e3]' : 'text-gray-400'}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            
            <button 
              className={`w-full py-4 rounded-2xl font-bold text-sm transition-all shadow-sm relative z-10 ${
                plan.isPopular
                  ? 'bg-[#0071e3] text-white hover:bg-[#0077ED] shadow-lg shadow-blue-500/25'
                  : 'bg-white border border-gray-200 text-[#1d1d1f] hover:bg-gray-50'
              }`}
            >
              {plan.ctaText || 'Get Started'}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
