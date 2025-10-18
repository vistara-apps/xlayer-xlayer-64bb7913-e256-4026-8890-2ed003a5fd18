import { Header } from '@/components/Header'
import { MyDesigns } from '@/components/MyDesigns'

export default function MyDesignsPage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="py-12">
        <MyDesigns />
      </main>
    </div>
  )
}
