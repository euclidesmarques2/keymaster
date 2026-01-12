"use client"

import { motion } from "framer-motion"
import { Trophy, XCircle, RotateCcw, ArrowRight, Lock, LayoutGrid } from "lucide-react"
import { ReactNode } from "react"

// 1. Definição das Props que o componente recebe do Pai
export interface ResultModalProps {
  result: "success" | "almost" | "failed"
  score: number
  wonKeys: number
  vaultName: string
  onPlayAgain: () => void     // Ação: Tentar outra chave (mesmo cofre)
  onSelectVaults: () => void  // Ação: Voltar para lista de cofres
  onRestart: () => void       // Ação: Reiniciar tudo
}

// 2. Definição da estrutura da Configuração Visual (para o TypeScript não reclamar)
interface ResultConfig {
  title: string
  subtitle: string
  color: string
  bg: string
  border: string
  icon: ReactNode
  primaryButtonText: string
  primaryAction: () => void
  primaryStyle: string
  showSecondary: boolean
  secondaryButtonText?: string | undefined // Opcional
  secondaryAction?: () => void | undefined // Opcional
}

export default function ResultModal({
  result,
  score,
  wonKeys,
  vaultName,
  onPlayAgain,
  onSelectVaults,
  onRestart,
}: ResultModalProps) {
  
  // 3. Objeto de Configuração para cada estado (Success, Failed, Almost)
  // Usamos Record<string, ResultConfig> para garantir a tipagem forte
  const config: Record<string, ResultConfig> = {
    success: {
      title: "COFRE ABERTO!",
      subtitle: `Você encontrou a chave correta para o ${vaultName}`,
      color: "text-green-400",
      bg: "bg-green-950/90",
      border: "border-green-500",
      icon: <Trophy className="w-20 h-20 text-green-400 mb-4 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]" />,
      
      // Se ganhou, o botão principal leva para escolher um novo cofre
      primaryButtonText: "ESCOLHER OUTRO COFRE",
      primaryAction: onSelectVaults, 
      primaryStyle: "bg-green-600 hover:bg-green-500 shadow-green-500/50",
      
      showSecondary: false,
      secondaryButtonText: undefined,
      secondaryAction: undefined
    },
    failed: {
      title: "CHAVE INCORRETA",
      subtitle: "O hash desta chave não corresponde à fechadura.",
      color: "text-red-400",
      bg: "bg-red-950/90",
      border: "border-red-500",
      icon: <XCircle className="w-20 h-20 text-red-400 mb-4" />,
      
      // Opção 1: Continuar tentando no mesmo cofre
      primaryButtonText: "TENTAR OUTRA CHAVE",
      primaryAction: onPlayAgain,
      primaryStyle: "bg-red-600 hover:bg-red-500 shadow-red-500/50",
      
      // Opção 2: Desistir e mudar de cofre
      showSecondary: true,
      secondaryButtonText: "MUDAR DE COFRE",
      secondaryAction: onSelectVaults
    },
    almost: {
      title: "QUASE LÁ",
      subtitle: "Não foi dessa vez.",
      color: "text-yellow-400",
      bg: "bg-yellow-950/90",
      border: "border-yellow-500",
      icon: <Lock className="w-20 h-20 text-yellow-400 mb-4" />,
      
      primaryButtonText: "TENTAR NOVAMENTE",
      primaryAction: onPlayAgain,
      primaryStyle: "bg-yellow-600 hover:bg-yellow-500",
      
      showSecondary: true,
      secondaryButtonText: "MUDAR DE COFRE",
      secondaryAction: onSelectVaults
    }
  }

  const currentConfig = config[result]

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop (Fundo escuro com blur) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-md rounded-3xl"
      />

      {/* Janela do Modal */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className={`
          relative w-full max-w-sm p-8 rounded-2xl border-2 text-center
          ${currentConfig.bg} ${currentConfig.border} shadow-2xl
        `}
      >
        <div className="flex flex-col items-center">
          
          {/* Ícone Animado */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", bounce: 0.5 }}
          >
            {currentConfig.icon}
          </motion.div>

          {/* Título e Subtítulo */}
          <h2 className={`text-3xl font-black italic uppercase mb-2 ${currentConfig.color}`}>
            {currentConfig.title}
          </h2>
          <p className="text-slate-300 text-sm mb-6 leading-relaxed font-medium">
            {currentConfig.subtitle}
          </p>

          {/* Se Ganhou: Mostra Recompensa */}
          {result === "success" && (
            <div className="mb-8 p-4 bg-black/40 rounded-xl border border-green-500/30 w-full animate-pulse">
              <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest block mb-1">
                Recompensa Recebida
              </span>
              <div className="text-5xl font-black text-white drop-shadow-md">
                +{wonKeys} <span className="text-[#ffd700] text-lg">KEYS</span>
              </div>
            </div>
          )}

          {/* Área de Botões */}
          <div className="flex flex-col gap-3 w-full">
            
            {/* BOTÃO PRIMÁRIO (Sempre visível) */}
            <button
              onClick={currentConfig.primaryAction}
              className={`
                w-full py-4 rounded-xl font-bold text-white tracking-widest uppercase transition-all
                flex items-center justify-center gap-2 shadow-lg hover:scale-105 active:scale-95
                ${currentConfig.primaryStyle}
              `}
            >
              {currentConfig.primaryButtonText} <ArrowRight size={20} />
            </button>

            {/* BOTÃO SECUNDÁRIO (Visível apenas se showSecondary for true) */}
            {currentConfig.showSecondary && currentConfig.secondaryAction && (
              <button
                onClick={currentConfig.secondaryAction}
                className="w-full py-3 rounded-xl font-bold text-white/70 bg-black/20 border border-white/10 hover:bg-white/10 hover:text-white transition-all uppercase tracking-widest flex items-center justify-center gap-2 text-xs"
              >
                {currentConfig.secondaryButtonText} <LayoutGrid size={16} />
              </button>
            )}

            {/* Botão de Resetar Sistema (Rodapé) */}
            <button
              onClick={onRestart}
              className="mt-4 flex items-center justify-center gap-2 text-[10px] text-slate-500 hover:text-white transition-colors uppercase font-bold tracking-widest opacity-60 hover:opacity-100"
            >
              <RotateCcw size={10} /> Reiniciar Sistema
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}