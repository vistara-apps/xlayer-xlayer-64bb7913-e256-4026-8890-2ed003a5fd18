import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Features } from '@/components/Features'
import { AIModelMarketplace } from '@/components/AIModelMarketplace'

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <Hero />
        <Features />
        <AIModelMarketplace />
      </main>
      <footer className="border-t border-gray-800 py-8">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-sm">
            © 2024 DesignForge AI. Built on X Layer (Chain ID: 196)
          </p>
        </div>
      </footer>
    </div>
  )
}
