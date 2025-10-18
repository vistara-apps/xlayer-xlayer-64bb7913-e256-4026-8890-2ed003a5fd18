import { Header } from '@/components/Header'
import { AIModelMarketplace } from '@/components/AIModelMarketplace'

export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="py-12">
        <AIModelMarketplace />
      </main>
    </div>
  )
}
