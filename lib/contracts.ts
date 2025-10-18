export const AI_MODEL_MARKETPLACE_ADDRESS = '0x0000000000000000000000000000000000000000' // Deploy and update
export const DESIGN_NFT_ADDRESS = '0x0000000000000000000000000000000000000000' // Deploy and update
export const MANUFACTURING_VALIDATION_ADDRESS = '0x0000000000000000000000000000000000000000' // Deploy and update

export const AI_MODEL_MARKETPLACE_ABI = [
  {
    inputs: [
      { name: 'modelId', type: 'bytes32' },
      { name: 'inputParametersHash', type: 'bytes32' }
    ],
    name: 'executeModel',
    outputs: [{ name: 'executionId', type: 'bytes32' }],
    stateMutability: 'payable',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getActiveModels',
    outputs: [
      {
        components: [
          { name: 'id', type: 'bytes32' },
          { name: 'name', type: 'string' },
          { name: 'providerAddress', type: 'address' },
          { name: 'costPerExecution', type: 'uint256' },
          { name: 'isActive', type: 'bool' }
        ],
        name: '',
        type: 'tuple[]'
      }
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'executionId', type: 'bytes32' },
      { indexed: true, name: 'modelId', type: 'bytes32' },
      { indexed: true, name: 'user', type: 'address' },
      { indexed: false, name: 'timestamp', type: 'uint256' }
    ],
    name: 'ModelExecuted',
    type: 'event',
  }
] as const

export const DESIGN_NFT_ABI = [
  {
    inputs: [
      { name: 'designHash', type: 'bytes32' },
      { name: 'executionId', type: 'bytes32' },
      { name: 'ipfsLink', type: 'string' }
    ],
    name: 'mintDesign',
    outputs: [{ name: 'tokenId', type: 'uint256' }],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    name: 'getDesignMetadata',
    outputs: [
      {
        components: [
          { name: 'tokenId', type: 'uint256' },
          { name: 'designerAddress', type: 'address' },
          { name: 'designHash', type: 'bytes32' },
          { name: 'ipfsLink', type: 'string' },
          { name: 'timestamp', type: 'uint256' },
          { name: 'isManufacturingValidated', type: 'bool' }
        ],
        name: '',
        type: 'tuple'
      }
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'owner', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'tokenId', type: 'uint256' },
      { indexed: true, name: 'designer', type: 'address' },
      { indexed: false, name: 'timestamp', type: 'uint256' }
    ],
    name: 'DesignMinted',
    type: 'event',
  }
] as const

export const MANUFACTURING_VALIDATION_ABI = [
  {
    inputs: [
      { name: 'designTokenId', type: 'uint256' },
      { name: 'partnerAddresses', type: 'address[]' }
    ],
    name: 'validateDesign',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ name: 'designTokenId', type: 'uint256' }],
    name: 'getValidationResults',
    outputs: [
      {
        components: [
          { name: 'partnerAddress', type: 'address' },
          { name: 'isValid', type: 'bool' },
          { name: 'feedbackHash', type: 'bytes32' },
          { name: 'timestamp', type: 'uint256' }
        ],
        name: '',
        type: 'tuple[]'
      }
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'designTokenId', type: 'uint256' },
      { indexed: true, name: 'partner', type: 'address' },
      { indexed: false, name: 'isValid', type: 'bool' }
    ],
    name: 'ValidationCompleted',
    type: 'event',
  }
] as const
