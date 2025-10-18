'use client'

import { WalletConnect } from './WalletConnect'
import Link from 'next/link'

export function Header() {
  return (
    <header className="border-b border-gray-800 bg-black">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-xl font-bold text-white hover:text-blue-500">
              DesignForge AI
            </Link>
            <nav className="hidden md:flex space-x-6">
              <Link href="/marketplace" className="text-gray-500 hover:text-white text-sm">
                Marketplace
              </Link>
              <Link href="/my-designs" className="text-gray-500 hover:text-white text-sm">
                My Designs
              </Link>
              <Link href="/validate" className="text-gray-500 hover:text-white text-sm">
                Validate
              </Link>
            </nav>
          </div>
          <WalletConnect />
        </div>
      </div>
    </header>
  )
}
