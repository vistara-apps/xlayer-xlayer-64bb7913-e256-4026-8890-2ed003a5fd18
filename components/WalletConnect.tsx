'use client'

import { useAccount, useConnect, useDisconnect, useChainId, useSwitchChain } from 'wagmi'
import { injected } from 'wagmi/connectors'
import { xLayer } from '@/lib/wagmi'
import { useEffect, useState } from 'react'

export function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect } = useConnect()
  const { disconnect } = useDisconnect()
  const chainId = useChainId()
  const { switchChain } = useSwitchChain()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <button className="px-4 py-2 bg-gray-800 text-white rounded-lg text-sm">
        Loading...
      </button>
    )
  }

  const handleConnect = () => {
    connect({ connector: injected() })
  }

  const handleSwitchNetwork = () => {
    switchChain({ chainId: xLayer.id })
  }

  if (isConnected && address) {
    const isCorrectNetwork = chainId === xLayer.id

    return (
      <div className="flex items-center space-x-3">
        {!isCorrectNetwork && (
          <button
            onClick={handleSwitchNetwork}
            className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600"
          >
            Switch to X Layer
          </button>
        )}
        <div className="px-4 py-2 bg-gray-800 text-white rounded-lg text-sm">
          {address.slice(0, 6)}...{address.slice(-4)}
        </div>
        <button
          onClick={() => disconnect()}
          className="px-4 py-2 bg-gray-800 text-white rounded-lg text-sm hover:bg-gray-700"
        >
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={handleConnect}
      className="px-6 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 shadow-lg"
    >
      Connect Wallet
    </button>
  )
}
