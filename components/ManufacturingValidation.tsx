'use client'

import { useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { MANUFACTURING_VALIDATION_ADDRESS, MANUFACTURING_VALIDATION_ABI } from '@/lib/contracts'
import { CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline'

export function ManufacturingValidation() {
  const { isConnected } = useAccount()
  const [designTokenId, setDesignTokenId] = useState('')
  const [selectedPartners, setSelectedPartners] = useState<string[]>([])

  const { writeContract, data: hash, isPending } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const mockPartners = [
    { address: '0x1111111111111111111111111111111111111111', name: 'Precision Manufacturing Co.' },
    { address: '0x2222222222222222222222222222222222222222', name: 'Advanced Materials Ltd.' },
    { address: '0x3333333333333333333333333333333333333333', name: 'Industrial Fabrication Inc.' },
  ]

  const handleValidate = async () => {
    if (!designTokenId || selectedPartners.length === 0) {
      alert('Please enter a design token ID and select at least one partner')
      return
    }

    try {
      writeContract({
        address: MANUFACTURING_VALIDATION_ADDRESS,
        abi: MANUFACTURING_VALIDATION_ABI,
        functionName: 'validateDesign',
        args: [BigInt(designTokenId), selectedPartners as `0x${string}`[]],
      })
    } catch (error) {
      console.error('Error validating design:', error)
    }
  }

  const togglePartner = (address: string) => {
    setSelectedPartners(prev =>
      prev.includes(address)
        ? prev.filter(a => a !== address)
        : [...prev, address]
    )
  }

  return (
    <section className="py-12 bg-black">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Manufacturing Validation</h1>
          <p className="text-gray-500">
            Validate your designs against real-time manufacturing constraints
          </p>
        </div>

        {!isConnected ? (
          <div className="text-center py-20 bg-gray-900 rounded-lg border border-gray-800">
            <p className="text-gray-500">Connect your wallet to validate designs</p>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-6">
              <label className="block text-white font-medium mb-2">
                Design Token ID
              </label>
              <input
                type="number"
                value={designTokenId}
                onChange={(e) => setDesignTokenId(e.target.value)}
                placeholder="Enter your design NFT token ID"
                className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 mb-6">
              <h3 className="text-white font-medium mb-4">Select Manufacturing Partners</h3>
              <div className="space-y-3">
                {mockPartners.map((partner) => (
                  <div
                    key={partner.address}
                    onClick={() => togglePartner(partner.address)}
                    className={`p-4 border rounded-lg cursor-pointer ${
                      selectedPartners.includes(partner.address)
                        ? 'border-blue-500 bg-blue-500 bg-opacity-10'
                        : 'border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white font-medium">{partner.name}</p>
                        <p className="text-gray-500 text-sm">{partner.address.slice(0, 10)}...</p>
                      </div>
                      {selectedPartners.includes(partner.address) && (
                        <CheckCircleIcon className="h-6 w-6 text-blue-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleValidate}
              disabled={isPending || isConfirming || !designTokenId || selectedPartners.length === 0}
              className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500"
            >
              {isPending || isConfirming ? 'Validating...' : 'Validate Design'}
            </button>

            {isSuccess && (
              <div className="mt-6 p-4 bg-green-500 bg-opacity-10 border border-green-500 rounded-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircleIcon className="h-6 w-6 text-green-500" />
                  <p className="text-green-500">
                    Validation completed successfully!
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
