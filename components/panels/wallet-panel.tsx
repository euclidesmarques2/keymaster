"use client"

import { Zap, Sparkles } from "lucide-react"
import { motion } from "framer-motion"

interface WalletPanelProps {
  wallet: number
  onBuyKeys: (amount: number) => void
}

const SHOP_ITEMS = [
  { 
    id: 1,
    amount: 5, 
    price: "R$ 5,00", 
    name: "Mão Cheia",
    description: "Para iniciantes",
    color: "from-slate-800 to-slate-900",
    border: "border-slate-700",
    iconColor: "text-slate-400",
    shadow: "shadow-none"
  },
  { 
    id: 2,
    amount: 10, 
    price: "R$ 9,00", 
    name: "Bolsa de Chaves",
    description: "O mais popular",
    color: "from-blue-900/80 to-slate-900",
    border: "border-blue-500/50",
    iconColor: "text-blue-400",
    shadow: "shadow-blue-900/20",
    tag: "POPULAR"
  },
  { 
    id: 3,
    amount: 20, 
    price: "R$ 16,00", 
    name: "Baú do Tesouro",
    description: "Para quem quer ganhar",
    color: "from-purple-900/80 to-slate-900",
    border: "border-purple-500/50",
    iconColor: "text-purple-400",
    shadow: "shadow-purple-900/20",
    tag: "-20% OFF"
  },
  { 
    id: 4,
    amount: 50, 
    price: "R$ 35,00", 
    name: "Cofre Mestre",
    description: "Melhor custo-benefício",
    color: "from-[#ffd700]/20 to-slate-900",
    border: "border-[#ffd700]/50",
    iconColor: "text-[#ffd700]",
    shadow: "shadow-[#ffd700]/20",
    tag: "MELHOR VALOR"
  },
]

export default function WalletPanel({ wallet, onBuyKeys }: WalletPanelProps) {
  return (
    // Container Principal: pt-16 dá espaço para as tags flutuantes não serem cortadas
    <div className="w-full bg-[#050714]/95 backdrop-blur-xl border-t border-slate-800 p-8 pt-16 pb-12 shadow-[0_-10px_50px_rgba(0,0,0,0.8)] relative z-50">
      
      <div className="max-w-[1600px] mx-auto flex flex-col xl:flex-row items-center gap-10">
        
        {/* ESQUERDA: Seu Saldo */}
        <div className="flex flex-col items-center xl:items-start min-w-[250px] text-center xl:text-left gap-3 shrink-0">
          <h3 className="text-slate-400 text-sm font-bold tracking-widest uppercase mb-1">
            Minha Carteira
          </h3>
          <div className="flex items-center gap-5 bg-slate-900/50 px-8 py-6 rounded-3xl border border-slate-800 w-full justify-center xl:justify-start">
            <div className="relative">
              <div className="text-6xl drop-shadow-lg">🗝️</div>
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-yellow-500/20 blur-xl rounded-full" 
              />
            </div>
            <div>
              <div className="text-5xl font-black text-white tabular-nums tracking-tight leading-none">
                {wallet}
              </div>
              <div className="text-sm text-[#ffd700] font-bold uppercase tracking-wider mt-1">
                Chaves Disponíveis
              </div>
            </div>
          </div>
          
          <p className="text-xs text-slate-500 max-w-[200px] leading-relaxed">
            Use suas chaves para abrir cofres. Quanto mais raro o cofre, maior a recompensa.
          </p>
        </div>

        {/* DIREITA: Cards da Loja */}
        {/* overflow-visible é essencial para as tags flutuantes aparecerem */}
        <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 overflow-visible pt-4">
          {SHOP_ITEMS.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -10, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`
                relative flex flex-col justify-between
                bg-gradient-to-b ${item.color}
                border ${item.border} rounded-2xl
                shadow-xl ${item.shadow}
                group cursor-pointer overflow-visible
                h-full min-h-[280px]
              `}
              onClick={() => onBuyKeys(item.amount)}
            >
              {/* Tag de Desconto / Destaque */}
              {item.tag && (
                <div className="absolute top-0 right-0 left-0 flex justify-center -mt-3 z-30 pointer-events-none">
                  <span className={`
                    text-[11px] font-black uppercase tracking-wider px-4 py-1.5 rounded-full shadow-lg
                    ${item.id === 4 ? 'bg-[#ffd700] text-black' : 'bg-slate-800 text-white border border-slate-600'}
                  `}>
                    {item.tag}
                  </span>
                </div>
              )}

              {/* Corpo do Card */}
              <div className="flex flex-col items-center p-6 pt-10 text-center bg-black/20 rounded-t-xl h-full transition-colors group-hover:bg-black/10">
                
                {/* Ícone */}
                <div className={`mb-4 p-4 rounded-full bg-slate-950/50 border border-white/5 ${item.iconColor} transition-transform group-hover:scale-110 duration-300`}>
                  {item.id === 4 ? <Sparkles size={36} /> : <Zap size={36} />}
                </div>

                <h4 className="text-white font-bold text-xl uppercase tracking-tight leading-none mb-1">
                  {item.name}
                </h4>
                <p className="text-slate-400 text-sm font-medium mb-6">
                  {item.description}
                </p>

                <div className="mt-auto transform group-hover:scale-110 transition-transform duration-300">
                  <span className={`text-5xl font-black ${item.iconColor}`}>
                    {item.amount}
                  </span>
                  <span className="text-xs text-slate-500 font-bold uppercase ml-1 block">
                    Chaves
                  </span>
                </div>
              </div>

              {/* Botão de Preço (Rodapé) */}
              <div className={`
                p-4 text-center transition-all rounded-b-xl relative z-10
                ${item.id === 4 ? 'bg-[#ffd700] hover:bg-[#ffed4a]' : 'bg-slate-800 hover:bg-slate-700'}
              `}>
                <span className={`
                  text-base font-black tracking-widest
                  ${item.id === 4 ? 'text-black' : 'text-white'}
                `}>
                  COMPRAR • {item.price}
                </span>
              </div>

              {/* Brilho Extra no Hover */}
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none rounded-2xl" />
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  )
}