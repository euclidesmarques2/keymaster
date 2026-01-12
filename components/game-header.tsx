"use client"

import { Trophy, Key, AlertCircle } from "lucide-react"

interface GameHeaderProps {
  // Removemos 'level'
  vaultName: string
  keys: number
  attempts: number
  score: number
  // Adicionamos ID opcional para caso queira debug
  level?: number 
}

export default function GameHeader({ vaultName, keys, attempts, score }: GameHeaderProps) {
  return (
    <header className="w-full px-6 py-4 flex items-center justify-between bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50 sticky top-0">
      
      {/* Esquerda: Nome do Cofre Atual */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col">
          <span className="text-xs text-slate-400 font-bold tracking-wider">JOGO</span>
          <h1 className="text-2xl font-black text-white tracking-tight uppercase shadow-blue-500/50 drop-shadow-sm">
            {vaultName}
          </h1>
        </div>
      </div>

      {/* Centro: Carteira (Wallet) */}
      <div className="flex items-center gap-2 bg-slate-900/80 px-6 py-2 rounded-full border border-[#ffd700]/30 shadow-[0_0_15px_rgba(255,215,0,0.1)]">
        <Key className="w-5 h-5 text-[#ffd700] fill-[#ffd700]" />
        <span className="text-xl font-bold text-white tabular-nums">{keys}</span>
        <span className="text-xs text-[#ffd700] font-bold uppercase ml-1">CHAVES</span>
      </div>

      {/* Direita: Status */}
      <div className="flex items-center gap-6">
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase">
            <AlertCircle className="w-3 h-3" /> MULTIPLICADOR
          </div>
          <span className="text-xl font-bold text-white tabular-nums">{attempts}</span>
        </div>

        <div className="flex flex-col items-end">
          <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase">
            <Trophy className="w-3 h-3 text-purple-400" /> PONTOS
          </div>
          <span className="text-xl font-bold text-fuchsia-400 tabular-nums">{score}</span>
        </div>
      </div>
    </header>
  )
}