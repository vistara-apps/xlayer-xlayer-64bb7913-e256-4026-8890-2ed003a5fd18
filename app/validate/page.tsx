import { Header } from '@/components/Header'
import { ManufacturingValidation } from '@/components/ManufacturingValidation'

export default function ValidatePage() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="py-12">
        <ManufacturingValidation />
      </main>
    </div>
  )
}
