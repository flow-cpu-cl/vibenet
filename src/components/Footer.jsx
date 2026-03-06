export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-100 bg-white z-50">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="font-display text-xl font-bold tracking-tight text-black">VIBE_NET</div>
            <p className="text-sm text-[#86868b] font-medium">Internet without the leash.</p>
          </div>

          <div className="flex gap-8 text-sm font-medium text-[#1d1d1f]">
            <a href="#features" className="hover:text-[#0071e3] transition-colors">The Tech</a>
            <a href="#specs" className="hover:text-[#0071e3] transition-colors">Coverage</a>
            <a href="#why" className="hover:text-[#0071e3] transition-colors">Manifesto</a>
            <a href="#" className="hover:text-[#0071e3] transition-colors">Privacy</a>
          </div>

          <div className="flex gap-4">
            <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[#1d1d1f] hover:bg-gray-200 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
              </svg>
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[#1d1d1f] hover:bg-gray-200 transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
              </svg>
            </a>
          </div>

        </div>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-gray-100">
          <p className="text-xs text-[#86868b]">© 2024 VIBE_NET. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
              <span className="font-bold text-[10px] uppercase tracking-wide text-gray-500">
                Limited Founder spots
              </span>
            </div>
            <button className="bg-[#0071e3] text-white font-bold text-xs px-6 py-2.5 rounded-full hover:bg-[#0077ED] transition-colors shadow-sm">
              Let's Goooo!
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
