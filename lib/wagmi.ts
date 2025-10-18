import { createConfig, http } from 'wagmi'
import { defineChain } from 'viem'

export const xLayer = defineChain({
  id: 196,
  name: 'X Layer',
  nativeCurrency: {
    decimals: 18,
    name: 'OKB',
    symbol: 'OKB',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.xlayer.tech'],
    },
    public: {
      http: ['https://rpc.xlayer.tech'],
    },
  },
  blockExplorers: {
    default: {
      name: 'OKX Explorer',
      url: 'https://www.okx.com/explorer/xlayer',
    },
  },
  contracts: {},
})

export const config = createConfig({
  chains: [xLayer],
  transports: {
    [xLayer.id]: http('https://rpc.xlayer.tech'),
  },
})
