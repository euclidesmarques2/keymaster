import { VaultData, KeyData, VaultTier } from "@/types/game"

// Gera hash aleatório falso
const generateHash = () => "0x" + Array.from({length: 16}, () => Math.floor(Math.random() * 16).toString(16)).join("")

// CONFIGURAÇÃO DOS NÍVEIS
// Adicionamos 'keysSold' ao Omit para não precisar defini-lo manualmente aqui
const TIER_CONFIG: Record<VaultTier, Omit<VaultData, "id" | "totalKeys" | "isOpened" | "keysSold" | "tier">> = {
  legendary: { 
    name: "Legendary Vault", 
    color: "text-fuchsia-400", 
    borderColor: "border-fuchsia-500", 
    shadow: "shadow-fuchsia-500/50", 
    icon: "👑", 
    bgStyle: "bg-fuchsia-950/60",
    prize: "10,000 Keys",
    prizeValue: 10000,
    costPerKey: 1,
    rtp: 0.98 
  },
  platinum: { 
    name: "Platinum Vault", 
    color: "text-cyan-400", 
    borderColor: "border-cyan-500", 
    shadow: "shadow-cyan-500/50", 
    icon: "💎", 
    bgStyle: "bg-cyan-950/60",
    prize: "2,000 Keys",
    prizeValue: 2000,
    costPerKey: 1,
    rtp: 0.96 
  },
  gold: { 
    name: "Gold Vault", 
    color: "text-yellow-400", 
    borderColor: "border-yellow-500", 
    shadow: "shadow-yellow-500/50", 
    icon: "🏆", 
    bgStyle: "bg-yellow-950/60",
    prize: "500 Keys",
    prizeValue: 500,
    costPerKey: 1,
    rtp: 0.94 
  },
  silver: { 
    name: "Silver Vault", 
    color: "text-slate-300", 
    borderColor: "border-slate-400", 
    shadow: "shadow-slate-400/50", 
    icon: "🥈", 
    bgStyle: "bg-slate-800/80",
    prize: "150 Keys",
    prizeValue: 150,
    costPerKey: 1,
    rtp: 0.92 
  },
  bronze: { 
    name: "Bronze Vault", 
    color: "text-amber-600", 
    borderColor: "border-amber-700", 
    shadow: "shadow-amber-700/50", 
    icon: "🥉", 
    bgStyle: "bg-orange-950/60",
    prize: "50 Keys",
    prizeValue: 50,
    costPerKey: 1,
    rtp: 0.90 
  }
}

// Gera apenas objetos visuais de chaves
export const generateKeysForVault = (totalKeys: number): KeyData[] => {
  return Array.from({ length: totalKeys }, (_, i) => ({
    id: i + 1,
    isUsed: false
  }))
}

export const generateVaults = (): { vaults: VaultData[], vaultKeys: Record<number, KeyData[]> } => {
  const vaults: VaultData[] = []
  const vaultKeys: Record<number, KeyData[]> = {}

  const tiers: VaultTier[] = ["legendary", "platinum", "gold", "silver", "bronze"]
  
  const visualQuantity = 50 

  tiers.forEach((tier, index) => {
    const id = index + 1
    
    // Gera chaves visuais
    const keys = generateKeysForVault(visualQuantity)
    
    vaultKeys[id] = keys

    vaults.push({
      id,
      tier,
      ...TIER_CONFIG[tier],
      totalKeys: visualQuantity,
      isOpened: false,
      keysSold: 0, // <--- INICIALIZADO COM SUCESSO AGORA
    })
  })

  return { vaults, vaultKeys }
}