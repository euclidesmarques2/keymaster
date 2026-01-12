"use client"

import { motion, AnimatePresence } from "framer-motion"
import ResultModal from "./result-modal"
import type { VaultData } from "@/types/game"

interface VaultMainProps {
  vault: VaultData | null
  gamePhase: "select_key" | "select_vault" | "attempting" | "result"
  attemptResult: "success" | "almost" | "failed" | null
  onPlayAgain: () => void     // Tentar outra chave no mesmo cofre
  onSelectVaults: () => void  // Voltar para escolher outro cofre
  onRestart: () => void       // Reiniciar tudo
  selectedKey: number | null
  wonKeys: number
}

export default function VaultMain({
  vault,
  gamePhase,
  attemptResult,
  onPlayAgain,
  onSelectVaults, // Recebendo a nova função de navegação
  onRestart,
  selectedKey,
  wonKeys,
}: VaultMainProps) {
  
  // 1. Estado Vazio: Nenhum cofre selecionado
  if (!vault) {
    return (
<div className="relative w-full max-w-md aspect-square flex items-center justify-center">
        {/* Anéis Decorativos de Fundo (Efeito HUD/Scanner) */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-dashed border-slate-700/50"
        />
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 rounded-full border border-dashed border-slate-800/50"
        />

        {/* Círculo Central */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 text-center p-10 rounded-full bg-slate-950/40 border border-slate-700/50 backdrop-blur-md shadow-2xl"
        >
          {/* Ícone Flutuante */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="mb-4 flex justify-center"
          >
            <div className="relative">
              <div className="text-7xl opacity-40 grayscale filter drop-shadow-lg">🔒</div>
              {/* Brilho pulsante atrás do cadeado */}
              <motion.div 
                animate={{ opacity: [0, 0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-blue-500/30 blur-xl rounded-full"
              />
            </div>
          </motion.div>

          {/* Textos */}
          <h2 className="text-xl font-bold text-slate-300 tracking-widest uppercase mb-2">
            Sistema Pronto
          </h2>
          <p className="text-slate-500 text-xs font-mono max-w-[200px] mx-auto leading-relaxed">
            Aguardando seleção de alvo. Escolha um cofre no painel para iniciar a quebra de senha.
          </p>

          {/* Seta Indicativa Animada (Apontando para a Esquerda) */}
          <motion.div 
            className="mt-6 flex items-center justify-center gap-2 text-[#ffd700]/70 text-sm font-bold uppercase tracking-wider"
            animate={{ x: [-5, 5, -5], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <span>👈 Escolha um Cofre</span>
          </motion.div>
        </motion.div>
      </div>
    )
  }

  // 2. Estado Ativo: Cofre selecionado
  return (
    <div className="relative w-full max-w-md aspect-square flex flex-col items-center justify-center">
      
      {/* Halo de Luz (Glow) baseado na cor do cofre */}
      <div 
        className={`
          absolute inset-0 to-transparent opacity-20 blur-3xl rounded-full transition-colors duration-500
          bg-gradient-to-r ${vault.color.replace('text-', 'from-')}
        `} 
      />

      {/* O COFRE (Caixa Central) */}
      <motion.div
        layoutId={`vault-${vault.id}`} // Animação de layout suave
        className={`
          relative w-64 h-64 rounded-3xl flex items-center justify-center
          border-4 ${vault.borderColor} ${vault.bgStyle} ${vault.shadow}
          shadow-2xl z-10 overflow-hidden
        `}
        // Animações de Estado
        animate={
            gamePhase === "attempting" ? { 
              scale: [1, 1.02, 0.98, 1.02, 1], 
              rotate: [0, -1, 1, -1, 0],
              transition: { duration: 0.4, repeat: Infinity } 
            } : 
            attemptResult === "success" ? { 
              scale: 1.1, 
              filter: "brightness(1.2)",
              y: -10
            } : 
            { scale: 1, y: 0, rotate: 0 }
        }
        transition={{ duration: 0.5 }}
      >
        {/* Ícone Central */}
        <div className="text-9xl filter drop-shadow-lg transition-all duration-500">
            {attemptResult === "success" || vault.isOpened ? "🔓" : vault.icon}
        </div>

        {/* Overlay de "Tentativa" (Spinner) */}
        <AnimatePresence>
          {gamePhase === "attempting" && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-[20px] backdrop-blur-sm z-20"
              >
                  <div className="text-5xl animate-spin">⚙️</div>
              </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Detalhes do Cofre (Nome e Prêmio) */}
      <div className="mt-8 text-center z-20 space-y-2">
        <h2 className={`text-3xl font-black uppercase tracking-tight ${vault.color} drop-shadow-md`}>
          {vault.name}
        </h2>
        
        <div className="inline-flex items-center gap-2 bg-slate-950/60 px-5 py-2 rounded-full border border-white/10 backdrop-blur-md shadow-lg">
           <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Prêmio Máximo</span>
           <span className="text-white font-mono font-bold text-lg">
             {vault.prize}
           </span>
        </div>
      </div>

      {/* MODAL DE RESULTADO */}
      <AnimatePresence>
        {gamePhase === "result" && attemptResult && (
          <ResultModal
            result={attemptResult}
            score={0} // Score não é crítico aqui, pode ser calculado ou omitido
            wonKeys={wonKeys}
            vaultName={vault.name}
            onPlayAgain={onPlayAgain}
            onSelectVaults={onSelectVaults} // Passando a navegação
            onRestart={onRestart}
          />
        )}
      </AnimatePresence>
    </div>
  )
}