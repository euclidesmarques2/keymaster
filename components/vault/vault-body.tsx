"use client"

import type React from "react"

import { Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface VaultBodyProps {
  animation: "idle" | "shake" | "success" | "open" | "almost"
  size?: "normal" | "large" // Added size prop for center vault
}

export default function VaultBody({ animation, size = "normal" }: VaultBodyProps) {
  const sizeClasses = size === "large" ? "w-80 h-80" : "w-64 h-64"

  return (
    <div
      className={cn(
        "relative transition-all duration-500",
        sizeClasses,
        animation === "shake" && "animate-shake",
        animation === "success" && "animate-pulse-glow scale-110",
        animation === "open" && "scale-150 opacity-0",
        animation === "almost" && "animate-almost-open", // Added "almost" animation
      )}
    >
      {/* Vault Glow Effect */}
      <div
        className={cn(
          "absolute inset-0 rounded-full blur-3xl animate-pulse",
          animation === "almost" ? "bg-[#ff00ff]/40" : "bg-primary/20", // Purple glow for "almost"
        )}
      />

      {/* Vault Body */}
      <div className="relative w-full h-full rounded-3xl bg-gradient-to-br from-[#1a1f3a] via-[#2a2f4a] to-[#1a1f3a] border-4 border-primary/40 shadow-2xl overflow-hidden">
        {/* Metal texture overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />

        {animation === "almost" && (
          <>
            <div className="absolute inset-0 bg-[#ffd700]/10 animate-pulse" />
            <div className="absolute top-0 left-1/2 w-1 h-full bg-gradient-to-b from-[#ffd700] via-transparent to-[#ffd700] animate-pulse" />
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-[#ffd700] via-transparent to-[#ffd700] animate-pulse" />
          </>
        )}

        {/* Center Lock */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={cn(
              "w-24 h-24 rounded-full bg-gradient-to-br from-primary via-accent to-primary shadow-lg transition-all duration-500",
              animation === "idle" && "animate-pulse-glow",
              animation === "success" && "animate-spin scale-125",
              animation === "almost" && "scale-110 animate-pulse", // Pulse effect for almost
            )}
          >
            <div className="w-full h-full rounded-full bg-gradient-to-br from-[#0a0e27] to-[#151935] m-2 flex items-center justify-center">
              <Sparkles
                className={cn(
                  "w-10 h-10 text-primary transition-all duration-500",
                  animation === "success" && "scale-150 text-accent",
                  animation === "almost" && "scale-125 text-[#ff00ff]", // Purple sparkles for almost
                )}
              />
            </div>
          </div>
        </div>

        {/* Decorative Lines */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
      </div>

      {/* Success Particles */}
      {animation === "success" && (
        <>
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-primary"
              style={
                {
                  animation: `particle-explosion 1s ease-out forwards`,
                  animationDelay: `${i * 0.05}s`,
                  "--tx": `${Math.cos((i * 30 * Math.PI) / 180) * 150}px`,
                  "--ty": `${Math.sin((i * 30 * Math.PI) / 180) * 150}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </>
      )}

      {animation === "almost" && (
        <>
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full bg-[#ff00ff]"
              style={
                {
                  animation: `particle-explosion 0.8s ease-out forwards`,
                  animationDelay: `${i * 0.08}s`,
                  "--tx": `${Math.cos((i * 45 * Math.PI) / 180) * 100}px`,
                  "--ty": `${Math.sin((i * 45 * Math.PI) / 180) * 100}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </>
      )}
    </div>
  )
}
