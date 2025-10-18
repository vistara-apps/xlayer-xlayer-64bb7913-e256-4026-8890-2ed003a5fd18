'use client'

import { useState } from 'react'
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { AI_MODEL_MARKETPLACE_ADDRESS, AI_MODEL_MARKETPLACE_ABI } from '@/lib/contracts'
import { parseEther } from 'viem'
import { SparklesIcon } from '@heroicons/react/24/outline'

export function AIModelMarketplace() {
  const { address, isConnected } = useAccount()
  const [selectedModel, setSelectedModel] = useState<string | null>(null)
  const [inputParams, setInputParams] = useState('')

  const { data: models } = useReadContract({
    address: AI_MODEL_MARKETPLACE_ADDRESS,
    abi: AI_MODEL_MARKETPLACE_ABI,
    functionName: 'getActiveModels',
  })

  const { writeContract, data: hash, isPending } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const handleExecuteModel = async (modelId: string, cost: bigint) => {
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }

    try {
      const inputHash = `0x${Buffer.from(inputParams).toString('hex').padEnd(64, '0')}`
      
      writeContract({
        address: AI_MODEL_MARKETPLACE_ADDRESS,
        abi: AI_MODEL_MARKETPLACE_ABI,
        functionName: 'executeModel',
        args: [modelId as `0x${string}`, inputHash as `0x${string}`],
        value: cost,
      })
    } catch (error) {
      console.error('Error executing model:', error)
    }
  }

  return (
    <section className="py-20 bg-black">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            AI Model Marketplace
          </h2>
          <p className="text-gray-500 text-lg">
            Execute specialized generative AI models with transparent pricing
          </p>
        </div>

        {!isConnected ? (
          <div className="text-center py-12 bg-gray-900 rounded-lg border border-gray-800">
            <p className="text-gray-500 mb-4">Connect your wallet to access AI models</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Mock AI Models - Replace with actual contract data */}
            {[
              { id: '0x01', name: 'Product Design Generator', cost: '0.01', provider: '0x1234...5678' },
              { id: '0x02', name: '3D CAD Model Creator', cost: '0.02', provider: '0x2345...6789' },
              { id: '0x03', name: 'Industrial Design AI', cost: '0.015', provider: '0x3456...7890' },
            ].map((model) => (
              <div
                key={model.id}
                className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-blue-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <SparklesIcon className="h-10 w-10 text-blue-500" />
                  <span className="px-3 py-1 bg-blue-500 text-white text-xs rounded-lg">
                    {model.cost} OKB
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {model.name}
                </h3>
                <p className="text-gray-500 text-sm mb-4">
                  Provider: {model.provider}
                </p>
                <button
                  onClick={() => {
                    setSelectedModel(model.id)
                    handleExecuteModel(model.id, parseEther(model.cost))
                  }}
                  disabled={isPending || isConfirming}
                  className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500"
                >
                  {isPending || isConfirming ? 'Processing...' : 'Execute Model'}
                </button>
              </div>
            ))}
          </div>
        )}

        {isSuccess && (
          <div className="mt-8 p-4 bg-green-500 bg-opacity-10 border border-green-500 rounded-lg">
            <p className="text-green-500 text-center">
              Model executed successfully! Transaction: {hash?.slice(0, 10)}...
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
