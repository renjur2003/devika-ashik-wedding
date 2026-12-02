import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight } from 'lucide-react';
import { doorSound } from '../../utils/doorSound';
import { soundEngine } from '../../utils/audioEngine';

interface CinematicWeddingEntranceProps {
  onEntranceComplete: () => void;
}

export const CinematicWeddingEntrance: React.FC<CinematicWeddingEntranceProps> = ({
  onEntranceComplete,
}) => {
  const [isBlooming, setIsBlooming] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleBloomOpen = () => {
    if (hasInteracted) return;
    setHasInteracted(true);
    setIsBlooming(true);

    doorSound.playGrandOpening();
    soundEngine.play();

    setTimeout(() => {
      confetti({
        particleCount: 75,
        spread: 110,
        origin: { y: 0.55, x: 0.5 },
        colors: ['#F7C8D4', '#E58FA3', '#C45372', '#FFFDF8', '#D4AF37'],
        scalar: 1.15,
        gravity: 0.55,
        ticks: 260,
        shapes: ['circle'],
      });
    }, 650);

    setTimeout(() => setIsRevealed(true), 2300);
    setTimeout(() => onEntranceComplete(), 3100);
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.play();
    onEntranceComplete();
  };

  const bloomEase = [0.22, 1, 0.36, 1] as const;

  return (
    <div
      onClick={handleBloomOpen}
      className={`fixed inset-0 z-[100] w-screen h-screen overflow-hidden select-none cursor-pointer flex flex-col items-center justify-center transition-opacity duration-900 ${
        isRevealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: 'radial-gradient(circle at 50% 48%, #FBF7EF 0%, #EFE6D6 58%, #E3D6C2 100%)',
      }}
    >
      {/* Subtle handmade paper grain */}
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Top invitation heading */}
      <AnimatePresence>
        {!isBlooming && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14, transition: { duration: 0.45 } }}
            transition={{ duration: 0.8 }}
            className="relative z-40 text-center px-4 mb-1 sm:mb-2 pointer-events-none"
          >
            <p className="font-romantic italic text-base sm:text-lg text-[#5C4A3E] tracking-wide">
              You Are Cordially Invited
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl text-[#2A1F18] font-medium tracking-wider mt-0.5">
              Devika <span className="font-calligraphy text-3xl sm:text-4xl text-[#6D1D2C]">&amp;</span> Ashish
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── NATURAL BOTANICAL CLOSED LOTUS BUD ── */}
      <motion.div
        animate={!isBlooming ? { y: [0, -5, 0] } : { y: 0 }}
        transition={!isBlooming ? { duration: 4.5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}
        className="relative z-20 flex items-center justify-center w-[340px] h-[340px] sm:w-[430px] sm:h-[430px]"
      >
        {/* Warm golden core glow revealed inside the blooming lotus */}
        <motion.div
          initial={{ scale: 0.3, opacity: 0 }}
          animate={isBlooming ? { scale: 1.45, opacity: 0.95 } : { scale: 0.3, opacity: 0 }}
          transition={{ duration: 1.6, delay: 0.25, ease: bloomEase }}
          className="absolute w-64 h-64 rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(255,244,195,0.95) 0%, rgba(212,175,55,0.35) 45%, transparent 75%)',
          }}
        />

        {/* Emerging Invitation Card from inside the blooming lotus */}
        <motion.div
          initial={{ opacity: 0, scale: 0.55, y: 30 }}
          animate={
            isBlooming
              ? { opacity: 1, scale: 1, y: -6 }
              : { opacity: 0, scale: 0.55, y: 30 }
          }
          transition={{ duration: 1.45, delay: 0.55, ease: bloomEase }}
          className="absolute z-30 w-[280px] sm:w-[340px] bg-[#FFFDF8] border border-[#B08B3E]/70 shadow-[0_24px_65px_rgba(42,31,24,0.22)] p-6 sm:p-8 text-center space-y-2 pointer-events-none"
        >
          <div className="absolute inset-2 border border-[#B08B3E]/30 pointer-events-none" />
          <p className="text-[10px] font-sans tracking-[0.26em] uppercase text-[#6D1D2C] font-bold">
            Wedding Invitation
          </p>
          <h2 className="font-editorial text-2xl sm:text-3xl text-[#2A1F18] font-medium">
            Devika <span className="font-calligraphy text-3xl text-[#B08B3E]">&amp;</span> Ashish
          </h2>
          <p className="font-romantic italic text-sm sm:text-base text-[#5C4A3E]">
            Saturday, 26 December 2026 • Guruvayur
          </p>
        </motion.div>

        {/* Detailed Botanical Lotus SVG */}
        <svg viewBox="0 0 400 400" fill="none" className="w-full h-full overflow-visible">
          <defs>
            {/* Soft 3D drop shadow between overlapping petals */}
            <filter id="petalShadow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#4E2332" floodOpacity="0.22" />
            </filter>
            <filter id="padShadow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#2C3825" floodOpacity="0.24" />
            </filter>

            {/* Realistic Nelumbo lotus gradients: creamy-yellow base -> shell pink -> deep rose tip */}
            <linearGradient id="lotusBack" x1="200" y1="68" x2="200" y2="305" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A93458" />
              <stop offset="35%" stopColor="#D66888" />
              <stop offset="75%" stopColor="#F2B8C7" />
              <stop offset="100%" stopColor="#FAF0DF" />
            </linearGradient>

            <linearGradient id="lotusSide" x1="200" y1="62" x2="200" y2="305" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#BC3F65" />
              <stop offset="32%" stopColor="#E37C9B" />
              <stop offset="72%" stopColor="#F8CDD8" />
              <stop offset="100%" stopColor="#FDF6EA" />
            </linearGradient>

            <linearGradient id="lotusFront" x1="200" y1="54" x2="200" y2="308" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C94B72" />
              <stop offset="28%" stopColor="#EC8EA9" />
              <stop offset="68%" stopColor="#FBE0E7" />
              <stop offset="92%" stopColor="#FFF9F2" />
              <stop offset="100%" stopColor="#F6EBD4" />
            </linearGradient>

            <radialGradient id="padGrad" cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#8AA87B" />
              <stop offset="55%" stopColor="#5D7D50" />
              <stop offset="100%" stopColor="#3B5432" />
            </radialGradient>

            <linearGradient id="sepalGrad" x1="200" y1="230" x2="200" y2="315" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#84A176" />
              <stop offset="60%" stopColor="#56734B" />
              <stop offset="100%" stopColor="#394F30" />
            </linearGradient>

            <radialGradient id="goldCrest" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFF5C8" />
              <stop offset="50%" stopColor="#C89D3C" />
              <stop offset="100%" stopColor="#84601A" />
            </radialGradient>
          </defs>

          {/* Subtle Water Ripple Rings around Lotus Pad */}
          <motion.ellipse
            cx="200"
            cy="312"
            rx="158"
            ry="32"
            stroke="#B08B3E"
            strokeOpacity="0.22"
            strokeWidth="1"
            animate={isBlooming ? { scale: 1.15, opacity: 0 } : { scale: [1, 1.04, 1], opacity: [0.18, 0.32, 0.18] }}
            transition={isBlooming ? { duration: 1.4 } : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '200px 312px' }}
          />
          <motion.ellipse
            cx="200"
            cy="312"
            rx="178"
            ry="38"
            stroke="#B08B3E"
            strokeOpacity="0.14"
            strokeWidth="0.8"
            animate={isBlooming ? { scale: 1.2, opacity: 0 } : { opacity: 0.14 }}
            transition={{ duration: 1.4 }}
            style={{ transformOrigin: '200px 312px' }}
          />

          {/* Natural Curved Lotus Stem into Water & Secondary Pads */}
          <motion.g
            animate={isBlooming ? { opacity: 0 } : { opacity: 0.9 }}
            transition={{ duration: 1.4, delay: 0.4 }}
          >
            <path
              d="M200 334 C198 355, 192 375, 184 396"
              stroke="#48663E"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.75"
            />
            <ellipse cx="72" cy="316" rx="28" ry="8" fill="#5D7D50" opacity="0.65" />
            <ellipse cx="328" cy="314" rx="26" ry="7.5" fill="#5D7D50" opacity="0.65" />
          </motion.g>

          {/* Natural Veined Lotus Pad */}
          <motion.g
            filter="url(#padShadow)"
            animate={isBlooming ? { scale: 1.08, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.45, ease: bloomEase }}
            style={{ transformOrigin: '200px 308px' }}
          >
            <path
              d="M200 282 C265 280, 326 292, 336 308 C342 320, 290 338, 200 338 C110 338, 58 320, 64 308 C74 292, 135 280, 200 282 Z"
              fill="url(#padGrad)"
            />
            {/* Delicate radiating leaf veins */}
            {[-95, -55, -20, 20, 55, 95].map((dx, i) => (
              <path
                key={i}
                d={`M200 306 Q ${200 + dx * 0.55} 302 ${200 + dx} ${312 + Math.abs(dx) * 0.12}`}
                stroke="#B5CCA5"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeLinecap="round"
              />
            ))}
          </motion.g>

          {/* Green Calyx Sepals cradling the base */}
          <motion.path
            d="M200 302 C152 298, 108 268, 92 222 C122 238, 158 262, 200 302 Z"
            fill="url(#sepalGrad)"
            filter="url(#petalShadow)"
            animate={isBlooming ? { rotate: -38, opacity: 0 } : { rotate: 0, opacity: 1 }}
            transition={{ duration: 1.5, ease: bloomEase }}
            style={{ transformOrigin: '200px 302px' }}
          />
          <motion.path
            d="M200 302 C248 298, 292 268, 308 222 C278 238, 242 262, 200 302 Z"
            fill="url(#sepalGrad)"
            filter="url(#petalShadow)"
            animate={isBlooming ? { rotate: 38, opacity: 0 } : { rotate: 0, opacity: 1 }}
            transition={{ duration: 1.5, ease: bloomEase }}
            style={{ transformOrigin: '200px 302px' }}
          />

          {/* BACK LAYER: Broad cupped outer petals */}
          <motion.g
            filter="url(#petalShadow)"
            animate={isBlooming ? { rotate: -62, x: -28, opacity: 0 } : { rotate: 0, x: 0, opacity: 1 }}
            transition={{ duration: 1.95, delay: 0.05, ease: bloomEase }}
            style={{ transformOrigin: '200px 302px' }}
          >
            <path
              d="M200 302 C126 276, 86 196, 118 112 C140 94, 156 96, 172 135 C186 185, 194 245, 200 302 Z"
              fill="url(#lotusBack)"
            />
            <path d="M196 296 C168 235, 144 175, 134 114" stroke="#FFF4F7" strokeOpacity="0.28" strokeWidth="1" />
          </motion.g>

          <motion.g
            filter="url(#petalShadow)"
            animate={isBlooming ? { rotate: 62, x: 28, opacity: 0 } : { rotate: 0, x: 0, opacity: 1 }}
            transition={{ duration: 1.95, delay: 0.05, ease: bloomEase }}
            style={{ transformOrigin: '200px 302px' }}
          >
            <path
              d="M200 302 C274 276, 314 196, 282 112 C260 94, 244 96, 228 135 C214 185, 206 245, 200 302 Z"
              fill="url(#lotusBack)"
            />
            <path d="M204 296 C232 235, 256 175, 266 114" stroke="#FFF4F7" strokeOpacity="0.28" strokeWidth="1" />
          </motion.g>

          {/* MIDDLE LAYER: Plump boat-shaped petals with soft veins */}
          <motion.g
            filter="url(#petalShadow)"
            animate={isBlooming ? { rotate: -42, x: -18, opacity: 0 } : { rotate: 0, x: 0, opacity: 1 }}
            transition={{ duration: 1.85, delay: 0.14, ease: bloomEase }}
            style={{ transformOrigin: '200px 304px' }}
          >
            <path
              d="M200 304 C130 268, 114 172, 152 84 C172 74, 186 92, 194 140 C200 198, 202 252, 200 304 Z"
              fill="url(#lotusSide)"
            />
            <path d="M198 296 C174 232, 158 164, 158 92" stroke="#FFF8FA" strokeOpacity="0.35" strokeWidth="1" />
            <path d="M198 296 C162 242, 142 184, 144 125" stroke="#FFF8FA" strokeOpacity="0.22" strokeWidth="0.8" />
          </motion.g>

          <motion.g
            filter="url(#petalShadow)"
            animate={isBlooming ? { rotate: 42, x: 18, opacity: 0 } : { rotate: 0, x: 0, opacity: 1 }}
            transition={{ duration: 1.85, delay: 0.14, ease: bloomEase }}
            style={{ transformOrigin: '200px 304px' }}
          >
            <path
              d="M200 304 C270 268, 286 172, 248 84 C228 74, 214 92, 206 140 C200 198, 198 252, 200 304 Z"
              fill="url(#lotusSide)"
            />
            <path d="M202 296 C226 232, 242 164, 242 92" stroke="#FFF8FA" strokeOpacity="0.35" strokeWidth="1" />
            <path d="M202 296 C238 242, 258 184, 256 125" stroke="#FFF8FA" strokeOpacity="0.22" strokeWidth="0.8" />
          </motion.g>

          {/* INNER CUPPING PETALS */}
          <motion.g
            filter="url(#petalShadow)"
            animate={isBlooming ? { rotate: -22, y: 12, opacity: 0 } : { rotate: 0, y: 0, opacity: 1 }}
            transition={{ duration: 1.7, delay: 0.22, ease: bloomEase }}
            style={{ transformOrigin: '200px 305px' }}
          >
            <path
              d="M200 305 C148 258, 142 162, 178 68 C192 62, 200 84, 202 138 C204 200, 202 256, 200 305 Z"
              fill="url(#lotusFront)"
            />
            <path d="M198 296 C182 224, 174 152, 180 78" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
          </motion.g>

          <motion.g
            filter="url(#petalShadow)"
            animate={isBlooming ? { rotate: 22, y: 12, opacity: 0 } : { rotate: 0, y: 0, opacity: 1 }}
            transition={{ duration: 1.7, delay: 0.22, ease: bloomEase }}
            style={{ transformOrigin: '200px 305px' }}
          >
            <path
              d="M200 305 C252 258, 258 162, 222 68 C208 62, 200 84, 198 138 C196 200, 198 256, 200 305 Z"
              fill="url(#lotusFront)"
            />
            <path d="M202 296 C218 224, 226 152, 220 78" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1" />
          </motion.g>

          {/* CENTER FRONT TEARDROP PETAL (Completes the plump closed lotus bud) */}
          <motion.g
            filter="url(#petalShadow)"
            animate={isBlooming ? { scaleY: 0.65, y: 45, opacity: 0 } : { scaleY: 1, y: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.28, ease: bloomEase }}
            style={{ transformOrigin: '200px 308px' }}
          >
            <path
              d="M200 308 C144 256, 146 142, 200 54 C254 142, 256 256, 200 308 Z"
              fill="url(#lotusFront)"
            />
            {/* Fine natural botanical petal veins */}
            <path d="M200 300 C200 225, 200 140, 200 62" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.1" />
            <path d="M200 295 C176 235, 168 165, 186 85" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="0.8" />
            <path d="M200 295 C224 235, 232 165, 214 85" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="0.8" />
          </motion.g>

          {/* Subtle Gold Dew Medallion nestled near the base of the bud */}
          <motion.g
            animate={isBlooming ? { scale: 1.25, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.45 }}
            style={{ transformOrigin: '200px 252px' }}
          >
            <circle cx="200" cy="252" r="20" fill="url(#goldCrest)" stroke="#FFF5C8" strokeWidth="1" />
            <text
              x="200"
              y="257"
              textAnchor="middle"
              fontFamily="'Playfair Display', Georgia, serif"
              fontSize="12"
              fontWeight="700"
              fill="#FFFDF8"
            >
              D&amp;A
            </text>
          </motion.g>
        </svg>
      </motion.div>

      {/* Bottom Tap Hint */}
      <AnimatePresence>
        {!isBlooming && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.65, 1, 0.65] }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-40 mt-1 text-[11px] font-sans tracking-[0.26em] uppercase text-[#5C4A3E] font-semibold pointer-events-none"
          >
            Tap The Lotus To Open
          </motion.p>
        )}
      </AnimatePresence>

      {/* Floating White Mullappoo (Jasmine) Buds around the Lotus */}
      {!isBlooming && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
          {[14, 28, 72, 86].map((leftPct, idx) => (
            <motion.div
              key={idx}
              initial={{ y: -20, opacity: 0 }}
              animate={{
                y: ['0vh', '105vh'],
                opacity: [0, 0.75, 0.75, 0],
                rotate: [0, 180],
              }}
              transition={{
                duration: 11 + idx * 2,
                repeat: Infinity,
                delay: idx * 1.6,
                ease: 'linear',
              }}
              className="absolute"
              style={{ left: `${leftPct}%` }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                {[0, 72, 144, 216, 288].map((d, j) => (
                  <ellipse
                    key={j}
                    cx="12"
                    cy="5"
                    rx="2.5"
                    ry="5"
                    fill="#FFFFFF"
                    fillOpacity="0.9"
                    transform={`rotate(${d} 12 12)`}
                  />
                ))}
                <circle cx="12" cy="12" r="2" fill="#D4AF37" fillOpacity="0.8" />
              </svg>
            </motion.div>
          ))}
        </div>
      )}

      {/* SKIP INTRO */}
      <div className="absolute top-4 right-4 z-50">
        <button
          type="button"
          onClick={handleSkip}
          className="px-3.5 py-1.5 rounded-full bg-[#FFFDF8]/90 hover:bg-white text-[#2A1F18] border border-[#B08B3E]/45 text-[10px] sm:text-xs font-sans tracking-widest uppercase font-semibold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
        >
          Skip Intro
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
