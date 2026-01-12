export type VaultTier = "bronze" | "silver" | "gold" | "platinum" | "legendary"

export interface VaultData {
  id: number
  tier: VaultTier
  name: string
  prize: string        
  prizeValue: number   
  costPerKey: number   
  rtp: number          
  
  // Visual / Grid
  totalKeys: number    
  isOpened: boolean    
  
  // AQUI ESTÁ ELA DE VOLTA:
  keysSold: number     // Necessário para o sorteio final baseada em volume

  // Visual Styles
  color: string
  borderColor: string
  shadow: string
  icon: string
  bgStyle: string
}

export interface KeyData {
  id: number
  isUsed: boolean
}