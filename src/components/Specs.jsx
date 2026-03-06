import { useState, useEffect } from 'react'
import { fetchSpecsSection } from '../lib/sanity'

export default function Specs() {
  const [specsData, setSpecsData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSpecsSection().then(data => {
      setSpecsData(data)
      setLoading(false)
    }).catch(err => {
      console.error('Error fetching specs:', err)
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="h-96 flex items-center justify-center">Načítám...</div>

  return (
    <section id="specs" className="w-full bg-[#f5f5f7] rounded-[40px] overflow-hidden p-10 md:p-20 flex flex-col lg:flex-row items-center gap-16 lg:gap-24 relative">
      
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[100px] transform -translate-y-1/2"></div>
      </div>

      <div className="w-full lg:w-1/2 flex justify-center relative z-10">
        <div className="puck-device w-64 h-64 md:w-96 md:h-96 rounded-[50px] relative flex items-center justify-center shadow-2xl bg-[#1d1d1f]">
          <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-10 h-1 bg-[#333] rounded-full opacity-50"></div>
          <div className="puck-ring w-[70%] h-[70%] border-white/20"></div>
          <div className="absolute bottom-12 w-full text-center">
            <span className="font-display text-[12px] text-gray-500 tracking-[0.3em] uppercase">Puck Pro 1.0</span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>
          <div className="absolute -z-10 inset-0 bg-blue-500/20 blur-2xl rounded-[50px]"></div>
        </div>
      </div>
      
      <div className="w-full lg:w-1/2 relative z-10">
        <div className="mb-8">
          <h2 className="font-display text-4xl text-[#1d1d1f] mb-2">
            {specsData?.sectionTitle || 'Puck Specs'}
          </h2>
          <p className="text-[#86868b] font-medium">
            {specsData?.sectionSubtitle || 'Technical details for the nerds.'}
          </p>
        </div>
        
        <div className="flex flex-col">
          {specsData?.specs?.map((spec, idx) => (
            <div key={idx} className="spec-row py-4 flex justify-between items-center">
              <span className="font-semibold text-[#1d1d1f]">{spec.label}</span>
              <span className="text-[#86868b] font-medium text-sm">{spec.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
