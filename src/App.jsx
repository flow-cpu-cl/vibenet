import './App.css'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Features from './components/Features'
import Pricing from './components/Pricing'
import Why from './components/Why'
import Specs from './components/Specs'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen flex flex-col relative selection:bg-blue-100 selection:text-blue-900">
      
      {/* Background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Navigation */}
      <div className="relative z-50 w-full flex justify-center">
        <Navigation />
      </div>

      {/* Main content */}
      <main className="flex-grow w-full max-w-[1200px] mx-auto px-6 pt-10 pb-32 relative z-10 flex flex-col gap-32">
        <Hero />
        <Features />
        <Pricing />
        <Why />
        <Specs />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
