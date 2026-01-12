"use client"

import { useRef, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface KeyPanelProps {
  selectedKey: number | null
  onKeySelect: (keyId: number, position: { x: number; y: number }) => void
  disabled: boolean
  usedKeys?: number[]
  totalKeys: number
}

export default function KeyPanel({ selectedKey, onKeySelect, disabled, usedKeys = [], totalKeys }: KeyPanelProps) {
  const keyRefs = useRef<Map<number, HTMLButtonElement>>(new Map())
  const allKeysList = useMemo(() => Array.from({ length: totalKeys }, (_, i) => i + 1), [totalKeys])

  const sortedKeys = useMemo(() => {
    const available = allKeysList.filter((k) => !usedKeys.includes(k))
    const used = allKeysList.filter((k) => usedKeys.includes(k))
    return [...available, ...used]
  }, [usedKeys, allKeysList])

  const handleKeyClick = (keyId: number) => {
    if (disabled || usedKeys.includes(keyId)) return
    const keyElement = keyRefs.current.get(keyId)
    if (keyElement) {
      const rect = keyElement.getBoundingClientRect()
      onKeySelect(keyId, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
    }
  }

  return (
    <div className="w-72 bg-[#0a0e27]/90 backdrop-blur-2xl border-2 border-[#ffd700]/30 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col h-[600px]">
      <div className="relative p-4 bg-gradient-to-r from-[#ffd700]/10 via-[#ffd700]/20 to-[#ffd700]/10 border-b border-[#ffd700]/30 shrink-0 z-10">
        <h2 className="text-xl font-bold text-[#ffd700] text-center tracking-[0.2em] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          {!disabled ? "CHAVES" : "CHAVES"}
        </h2>
        {!disabled && <motion.div className="absolute bottom-0 left-0 h-[1px] bg-[#ffd700]" initial={{ width: "0%", left: "50%" }} animate={{ width: "100%", left: "0%" }} transition={{ duration: 1, ease: "easeInOut" }} />}
      </div>

      <div className="flex-1 p-4 flex flex-col relative overflow-y-auto custom-scrollbar">
        <motion.div layout className="grid grid-cols-4 gap-3 w-full pb-4">
          <AnimatePresence mode="popLayout">
            {sortedKeys.map((keyId) => {
              const isUsed = usedKeys.includes(keyId)
              const isSelected = selectedKey === keyId
              return (
                <motion.button layout key={keyId} ref={(el) => { if (el) keyRefs.current.set(keyId, el); else keyRefs.current.delete(keyId) }}
                  onClick={() => handleKeyClick(keyId)} disabled={disabled || isUsed}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: isUsed ? 0.5 : 1, scale: isUsed ? 0.9 : (isSelected ? 1.1 : 1), filter: isUsed ? "grayscale(100%)" : "grayscale(0%)" }}
                  whileHover={!disabled && !isUsed ? { scale: 1.1, zIndex: 10 } : {}} whileTap={!disabled && !isUsed ? { scale: 0.95 } : {}}
                  transition={{ type: "spring", stiffness: 400, damping: 25, layout: { duration: 0.4 } }}
                  className={`relative aspect-square rounded-xl flex items-center justify-center text-xl border-2 shadow-lg backdrop-blur-sm
                    ${isUsed ? "bg-slate-900/50 border-slate-800 text-slate-700 cursor-not-allowed" : isSelected ? "bg-[#ffd700] border-white text-black shadow-[0_0_20px_#ffd700] ring-2 ring-white/50" : disabled ? "bg-slate-900/30 border-slate-800 text-slate-600" : "bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 border-[#ffd700]/40 text-[#ffd700] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"}
                  `}
                >
                  {!isUsed && !disabled && <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />}
                  <motion.span animate={{ opacity: isUsed ? 0 : 1 }}>🔑</motion.span>
                  <span className="absolute bottom-1 right-1 text-[9px] font-mono font-bold opacity-60">{keyId}</span>
                  {isUsed && <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} className="absolute inset-0 flex items-center justify-center"><span className="text-red-500/80 font-bold text-2xl drop-shadow-md">✕</span></motion.div>}
                </motion.button>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="p-3 bg-slate-950/50 border-t border-[#ffd700]/10 text-center shrink-0 backdrop-blur-md">
        <div className="flex items-center justify-center gap-2 text-xs font-mono">
          <span className="text-slate-400">KEYS:</span>
          <span className={`${usedKeys.length > totalKeys * 0.8 ? 'text-red-400' : 'text-green-400'}`}>{totalKeys - usedKeys.length}/{totalKeys}</span>
        </div>
      </div>
    </div>
  )
}