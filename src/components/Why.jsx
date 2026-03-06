import { useState, useEffect } from 'react'
import { fetchWhySection } from '../lib/sanity'

export default function Why() {
  const [whyData, setWhyData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchWhySection().then(data => {
      setWhyData(data)
      setLoading(false)
    }).catch(err => {
      console.error('Error fetching why:', err)
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="h-96 flex items-center justify-center">Načítám...</div>

  return (
    <section id="why" className="flex flex-col gap-10">
      <div className="text-center">
        <h2 className="font-display text-3xl md:text-4xl text-[#1d1d1f] mb-2">
          {whyData?.sectionTitle || 'Why the Puck Slaps'}
        </h2>
        <p className="text-[#86868b] text-lg font-medium">
          {whyData?.sectionSubtitle || 'Engineering for the untethered generation.'}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {whyData?.whyCards?.map((card, idx) => (
          <div key={idx} className="glass-panel rounded-[30px] p-8 flex flex-col items-start gap-4 hover:bg-white transition-colors">
            <span className="text-4xl">{card.emoji}</span>
            <div>
              <h4 className="font-display text-lg text-[#1d1d1f] mb-1">{card.title}</h4>
              <p className="text-sm text-[#86868b] leading-relaxed">{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
