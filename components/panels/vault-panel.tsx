"use client"

import { useRef } from "react"
import type { VaultData } from "@/types/game"

interface VaultPanelProps {
  vaults: VaultData[]
  selectedVault: number | null
  onVaultSelect: (index: number, position: { x: number; y: number }) => void
  disabled: boolean
  playerWallet: number
}

export default function VaultPanel({ vaults, selectedVault, onVaultSelect, disabled, playerWallet }: VaultPanelProps) {
  const vaultRefs = useRef<(HTMLButtonElement | null)[]>([])

  const handleVaultClick = (index: number) => {
    if (disabled) return
    const vaultElement = vaultRefs.current[index]
    if (vaultElement) {
      const rect = vaultElement.getBoundingClientRect()
      onVaultSelect(index, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    }
  }

  return (
    <div className="w-72 bg-[#0a0e27]/90 backdrop-blur-xl border-2 border-[#ffd700]/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[600px]">
      <div className="p-3 bg-gradient-to-r from-[#ffd700]/20 to-[#f4a460]/20 border-b border-[#ffd700]/30 shrink-0">
        <h2 className="text-lg font-bold text-[#ffd700] text-center tracking-wider">
          {disabled ? "EM JOGO" : "MERCADO"}
        </h2>
      </div>

      <div className="flex-1 p-2 flex flex-col gap-2">
        {vaults.map((vault, index) => {
          const canAfford = playerWallet >= vault.costPerKey
          const isSelected = selectedVault === index
          
          // Cálculo visual da "Dificuldade" baseada no RTP e Multiplicador
          // Quanto maior o prêmio vs custo, mais difícil.
          const multiplier = vault.prizeValue / vault.costPerKey
          const winRatePercent = (vault.rtp / multiplier) * 100

          return (
            <button
              key={vault.id}
              ref={(el) => { vaultRefs.current[index] = el }}
              onClick={() => handleVaultClick(index)}
              disabled={disabled}
              className={`
                relative flex-1 w-full p-2 px-3 rounded-xl border transition-all duration-300 text-left group
                flex items-center gap-3
                ${vault.bgStyle}
                ${!disabled ? "hover:scale-[1.02] hover:brightness-110 cursor-pointer" : ""}
                ${disabled ? "opacity-60 grayscale-[0.5] cursor-not-allowed" : ""}
                ${isSelected 
                    ? `${vault.borderColor} scale-105 brightness-110 z-10 ${vault.shadow} shadow-lg border-2` 
                    : "border-white/5 hover:border-white/20 border"
                }
              `}
            >
              <div className="text-3xl drop-shadow-md min-w-[40px] text-center relative z-10">
                {vault.icon}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-0.5">
                  <h3 className={`font-bold text-xs uppercase tracking-wide truncate ${isSelected ? "text-white" : "text-slate-200"}`}>
                    {vault.name}
                  </h3>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${canAfford ? "bg-black/30 text-[#ffd700]" : "bg-red-900/50 text-red-300"}`}>
                    ${vault.costPerKey}
                  </span>
                </div>
                
                <div className="flex flex-col gap-0.5">
                  <div className="flex justify-between text-[9px] text-slate-400 font-medium">
                    <span>RTP: {(vault.rtp * 100).toFixed(0)}%</span>
                    <span className={winRatePercent < 1 ? "text-red-400" : "text-green-400"}>
                       Chance: {winRatePercent < 0.1 ? "<0.1%" : `${winRatePercent.toFixed(1)}%`}
                    </span>
                  </div>
                  
                  <p className={`text-xs font-black truncate ${vault.color} mt-0.5`}>
                    Win: {vault.prize}
                  </p>
                </div>
              </div>

              {isSelected && <div className="absolute -right-1 -top-1 bg-[#0a0e27] rounded-full p-0.5 border border-green-500 z-20"><div className="text-green-400 text-xs">✅</div></div>}
            </button>
          )
        })}
      </div>
    </div>
  )
}