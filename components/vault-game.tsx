"use client"

import { useState, useEffect, useMemo } from "react"
import VaultMain from "./vault/vault-main"
import GameHeader from "./game-header"
import ParticleField from "./effects/particle-field"
import KeyPanel from "./panels/key-panel"
import VaultPanel from "./panels/vault-panel"
import WalletPanel from "./panels/wallet-panel"
import { generateVaults } from "@/lib/game-mocks"
import type { VaultData, KeyData } from "@/types/game"

export default function VaultGame() {
  const [vaults, setVaults] = useState<VaultData[]>([])
  const [allVaultKeys, setAllVaultKeys] = useState<Record<number, KeyData[]>>({})
  
  const [attempts, setAttempts] = useState(0)
  const [score, setScore] = useState(0)
  const [wallet, setWallet] = useState(0)
  
  const [selectedVaultId, setSelectedVaultId] = useState<number | null>(null)
  const [selectedKeyId, setSelectedKeyId] = useState<number | null>(null)
  const [gamePhase, setGamePhase] = useState<"select_vault" | "select_key" | "attempting" | "result">("select_vault")
  const [attemptResult, setAttemptResult] = useState<"success" | "almost" | "failed" | null>(null)
  
  const [flyingKey, setFlyingKey] = useState<{ id: number; from: { x: number; y: number } } | null>(null)
  const [flyingVault, setFlyingVault] = useState<{ vault: VaultData; from: { x: number; y: number } } | null>(null)
  const [wonKeys, setWonKeys] = useState(0)

  // Inicializa Mocks
  useEffect(() => {
    const { vaults: v, vaultKeys: k } = generateVaults()
    setVaults(v)
    setAllVaultKeys(k)
  }, [])

  const centerVault = useMemo(() => vaults.find(v => v.id === selectedVaultId) || null, [vaults, selectedVaultId])
  const currentKeys = useMemo(() => selectedVaultId ? allVaultKeys[selectedVaultId] : [], [allVaultKeys, selectedVaultId])
  // Usamos 'isUsed' apenas para bloquear o clique visual na mesma sessão
  const usedKeyIds = useMemo(() => currentKeys.filter(k => k.isUsed).map(k => k.id), [currentKeys])

  // --- AÇÕES ---

  const handleVaultSelect = (vaultIndex: number, position: { x: number; y: number }) => {
    if (gamePhase !== "select_vault") return
    const vault = vaults[vaultIndex]

    if (wallet < 1) {
      alert("Seu saldo está zerado! Compre chaves na Loja para começar.")
      return
    }

    setSelectedVaultId(vault.id)
    setFlyingVault({ vault, from: position })

    setTimeout(() => {
      setFlyingVault(null)
      setGamePhase("select_key")
    }, 1000)
  }

  const handleKeySelect = (keyId: number, position: { x: number; y: number }) => {
    if (gamePhase !== "select_key" || !centerVault) return

    const vaultKeys = allVaultKeys[centerVault.id]
    if (!vaultKeys) return

    const keyIndex = vaultKeys.findIndex(k => k.id === keyId)
    const keyData = vaultKeys[keyIndex]

    if (!keyData || keyData.isUsed) return // Evita duplo clique visual

    // Validação de Saldo
    if (wallet < centerVault.costPerKey) {
      alert(`Saldo insuficiente! Este cofre exige ${centerVault.costPerKey} chaves por tentativa.`)
      return
    }

    // --- TRANSAÇÃO & RNG (Matemática do Cassino) ---
    
    // 1. Cobra o jogador
    setWallet(prev => prev - centerVault.costPerKey)
    setAttempts(prev => prev + 1)
    
    // 2. Marca visualmente a chave como usada nesta sessão
    const newKeysList = [...vaultKeys]
    newKeysList[keyIndex] = { ...keyData, isUsed: true }
    setAllVaultKeys(prev => ({ ...prev, [centerVault.id]: newKeysList }))

    // 3. CÁLCULO DE VITÓRIA (RTP)
    // Fórmula: Chance = (RTP * Custo) / Prêmio
    // Ex: (0.98 * 50) / 10000 = 0.0049 (0.49% de chance)
    const winProbability = (centerVault.rtp * centerVault.costPerKey) / centerVault.prizeValue
    
    // Gera número aleatório entre 0 e 1
    const roll = Math.random()
    const isWinner = roll < winProbability

    // Debug para o Dev ver a chance no console
    console.log(`[RNG] Vault: ${centerVault.name} | Chance: ${(winProbability * 100).toFixed(4)}% | Rolled: ${roll.toFixed(5)} | Win: ${isWinner}`)

    // Animação
    setSelectedKeyId(keyId)
    setFlyingKey({ id: keyId, from: position })

    setTimeout(() => {
      setFlyingKey(null)
      setGamePhase("attempting")
      
      setTimeout(() => {
        if (isWinner) {
          handleWin(centerVault)
        } else {
          handleFail()
        }
      }, 1500) // Tensão do giro
    }, 800)
  }

  const handleWin = (vault: VaultData) => {
    const rewardAmount = vault.prizeValue
    
    setWonKeys(rewardAmount)
    setWallet(prev => prev + rewardAmount)
    setScore(prev => prev + (vault.costPerKey * 100))
    setAttemptResult("success")
    setGamePhase("result")
    
    // Em modo RTP, o cofre não "fecha" permanentemente, ele reseta para o próximo ganho.
    // Mas podemos simular que abriu para dar satisfação.
  }

  const handleFail = () => {
    setWonKeys(0)
    setAttemptResult("failed")
    setGamePhase("result")
  }

  const handlePlayAgain = () => {
    setGamePhase("select_key")
    setSelectedKeyId(null)
    setAttemptResult(null)
    setWonKeys(0)
    
    // OPÇÃO: Se quiser resetar as chaves visuais usadas ao tentar de novo:
    // Isso faz parecer que o "Lote" mudou.
    // resetUsedKeysForVault(selectedVaultId) 
  }

  const handleSelectNewVault = () => {
    setGamePhase("select_vault")
    setSelectedVaultId(null)
    setSelectedKeyId(null)
    setAttemptResult(null)
    setWonKeys(0)
  }

  const handleRestart = () => {
    const { vaults: v, vaultKeys: k } = generateVaults()
    setVaults(v)
    setAllVaultKeys(k)
    setWallet(0)
    setAttempts(0)
    setScore(0)
    setSelectedVaultId(null)
    setGamePhase("select_vault")
  }

  const handleBuyKeys = (amount: number) => setWallet(prev => prev + amount)

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <ParticleField />

      <GameHeader
        vaultName={centerVault?.name || "Mercado de Cofres"}
        keys={wallet}
        attempts={attempts}
        score={score}
      />

      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-[300px_1fr_300px] gap-6 items-center">
          
          {/* Painel de Cofres */}
          <VaultPanel
            vaults={vaults}
            selectedVault={vaults.findIndex(v => v.id === selectedVaultId)}
            onVaultSelect={handleVaultSelect}
            disabled={gamePhase !== "select_vault"}
            playerWallet={wallet}
          />

          {/* Palco Central */}
          <div className="flex items-center justify-center min-h-[600px]">
            <VaultMain
              vault={centerVault}
              gamePhase={gamePhase}
              attemptResult={attemptResult}
              onPlayAgain={handlePlayAgain}
              onSelectVaults={handleSelectNewVault}
              onRestart={handleRestart}
              selectedKey={selectedKeyId}
              wonKeys={wonKeys}
            />
          </div>

          {/* Painel de Chaves */}
          <KeyPanel 
            selectedKey={selectedKeyId} 
            onKeySelect={handleKeySelect} 
            disabled={gamePhase !== "select_key"}
            usedKeys={usedKeyIds}
            // OBS: Em modo RTP, usamos a quantidade visual. Se quiser 100k, 
            // aqui passaria 100000, mas o KeyPanel precisaria de paginação.
            totalKeys={centerVault ? centerVault.totalKeys : 20}
          />

        </div>
      </div>

      <div className="w-full mt-auto z-40 relative">
        <WalletPanel wallet={wallet} onBuyKeys={handleBuyKeys} />
      </div>

      {flyingKey && (
        <div className="fixed pointer-events-none z-50" style={{ left: `${flyingKey.from.x}px`, top: `${flyingKey.from.y}px`, transform: "translate(-50%, -50%)", animation: "flyToCenter 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards" }}>
          <div className="text-6xl animate-spin">🔑</div>
        </div>
      )}
      {flyingVault && (
        <div className="fixed pointer-events-none z-50" style={{ left: `${flyingVault.from.x}px`, top: `${flyingVault.from.y}px`, transform: "translate(-50%, -50%)", animation: "flyToCenter 1s cubic-bezier(0.34, 1.56, 0.64, 1) forwards" }}>
          <div className={`text-8xl drop-shadow-lg ${flyingVault.vault.shadow || ""}`}> {flyingVault.vault.icon || "🔒"} </div>
        </div>
      )}

      <audio autoPlay loop>
        <source src="/audio/ambient.mp3" type="audio/mp3" />
      </audio>
    </div>
  )
}