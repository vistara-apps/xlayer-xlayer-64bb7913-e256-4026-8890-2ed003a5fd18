import { CubeIcon, ShieldCheckIcon, CpuChipIcon, ChartBarIcon } from '@heroicons/react/24/outline'

const features = [
  {
    name: 'AI Model Marketplace',
    description: 'Access specialized generative AI models with transparent, verifiable execution on X Layer.',
    icon: CpuChipIcon,
  },
  {
    name: 'Immutable IP Protection',
    description: 'Mint designs as NFTs with timestamped proof of creation and ownership.',
    icon: ShieldCheckIcon,
  },
  {
    name: 'Manufacturing Validation',
    description: 'Validate designs against real-time manufacturing constraints on-chain.',
    icon: CubeIcon,
  },
  {
    name: 'Component Tracking',
    description: 'Track tokenized components from design to production with transparent demand forecasting.',
    icon: ChartBarIcon,
  },
]

export function Features() {
  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            Powered by X Layer
          </h2>
          <p className="text-gray-500 text-lg">
            Low gas fees, fast finality, and 5,000 TPS capability
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="bg-black border border-gray-800 rounded-lg p-6 hover:border-blue-500 hover:shadow-xl"
            >
              <feature.icon className="h-12 w-12 text-blue-500 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">
                {feature.name}
              </h3>
              <p className="text-gray-500 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
