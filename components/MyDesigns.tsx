'use client'

import { useAccount, useReadContract } from 'wagmi'
import { DESIGN_NFT_ADDRESS, DESIGN_NFT_ABI } from '@/lib/contracts'
import { PhotoIcon } from '@heroicons/react/24/outline'

export function MyDesigns() {
  const { address, isConnected } = useAccount()

  const { data: balance } = useReadContract({
    address: DESIGN_NFT_ADDRESS,
    abi: DESIGN_NFT_ABI,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
  })

  return (
    <section className="py-12 bg-black">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">My Designs</h1>
          <p className="text-gray-500">
            {isConnected ? `You own ${balance?.toString() || '0'} design NFTs` : 'Connect wallet to view your designs'}
          </p>
        </div>

        {!isConnected ? (
          <div className="text-center py-20 bg-gray-900 rounded-lg border border-gray-800">
            <PhotoIcon className="h-16 w-16 text-gray-700 mx-auto mb-4" />
            <p className="text-gray-500">Connect your wallet to view your designs</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Mock designs - Replace with actual NFT data */}
            {[1, 2, 3].map((id) => (
              <div
                key={id}
                className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:border-blue-500"
              >
                <div className="aspect-square bg-gray-800 flex items-center justify-center">
                  <PhotoIcon className="h-20 w-20 text-gray-700" />
                </div>
                <div className="p-4">
                  <h3 className="text-white font-semibold mb-2">Design #{id}</h3>
                  <p className="text-gray-500 text-sm mb-4">
                    Minted on X Layer
                  </p>
                  <div className="flex space-x-2">
                    <button className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600">
                      View Details
                    </button>
                    <button className="flex-1 px-4 py-2 bg-gray-800 text-white rounded-lg text-sm hover:bg-gray-700">
                      Validate
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
