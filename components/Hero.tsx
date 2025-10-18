export function Hero() {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-6">
            AI-Driven Design Generation on X Layer
          </h1>
          <p className="text-xl text-gray-500 mb-8 max-w-3xl mx-auto">
            Generate novel product designs using distributed AI, secure intellectual property 
            via immutable ledger, and validate against manufacturing constraints.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="px-8 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 shadow-lg">
              Start Creating
            </button>
            <button className="px-8 py-3 bg-gray-800 text-white rounded-lg font-medium hover:bg-gray-700">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
