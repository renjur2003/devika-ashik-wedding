import React from 'react';

// Traditional Auspicious Ganesha Motif
export const GaneshaMotif: React.FC<{ className?: string; size?: number; color?: string }> = ({
  className = '',
  size = 48,
  color = '#B89A62',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
    aria-label="Lord Ganesha Motif"
  >
    {/* Elegant stylised traditional Ganesha line art */}
    <path
      d="M50 12 C 40 12, 32 18, 30 28 C 28 38, 36 44, 45 46 C 40 50, 36 56, 36 64 C 36 76, 44 86, 54 88 C 64 89, 70 82, 70 74 C 70 66, 64 60, 58 58 C 50 56, 46 52, 46 44 C 46 36, 54 26, 62 26 C 68 26, 72 30, 72 36"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Trunk curl & modak */}
    <path
      d="M54 88 C 58 88, 62 86, 64 82 C 66 78, 64 74, 60 74"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    {/* Crown / Tilak */}
    <path
      d="M48 6 L52 6 M50 3 L50 9"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="50" cy="18" r="2.5" fill={color} />
    {/* Sacred Crescent / Chandra Bindu */}
    <path
      d="M60 16 C 63 17, 65 20, 65 23"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="66" cy="17" r="1.5" fill={color} />
    {/* Little Modak */}
    <circle cx="34" cy="62" r="3" fill={color} />
  </svg>
);

// Traditional Kerala Nilavilakku (Temple Brass Lamp)
export const TempleLampMotif: React.FC<{ className?: string; size?: number; color?: string }> = ({
  className = '',
  size = 40,
  color = '#B89A62',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 60 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Nilavilakku Motif"
  >
    {/* Flame */}
    <path
      d="M30 6 C28 14 24 20 24 24 C24 27.5 26.5 30 30 30 C33.5 30 36 27.5 36 24 C36 20 32 14 30 6Z"
      fill="#E5C992"
      stroke={color}
      strokeWidth="1.5"
    />
    {/* Lamp top ring */}
    <ellipse cx="30" cy="33" rx="14" ry="4" stroke={color} strokeWidth="1.5" fill="none" />
    {/* Lamp stem segments */}
    <path
      d="M30 37 V48 M26 48 H34 M28 48 V65 M24 65 H36 M27 65 V76"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Base tiers */}
    <ellipse cx="30" cy="76" rx="16" ry="5" stroke={color} strokeWidth="1.5" />
    <path d="M18 78 C22 84 38 84 42 78" stroke={color} strokeWidth="1.5" />
    <path d="M14 83 H46" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Delicate Jasmine (Pichakam) Flower
export const JasmineFlower: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 32,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* 5 graceful star-like petals */}
    <g transform="translate(50, 50)">
      {[0, 72, 144, 216, 288].map((deg, i) => (
        <path
          key={i}
          d="M0 -3 C6 -18 12 -38 0 -46 C-12 -38 -6 -18 0 -3"
          fill="#FFFDF9"
          stroke="#B89A62"
          strokeWidth="1.5"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="5" fill="#E8D9C3" stroke="#B89A62" strokeWidth="1.5" />
      <circle cx="0" cy="0" r="2.5" fill="#B89A62" />
    </g>
  </svg>
);

// Corner Ornament for Luxury Invitation Borders
export const CornerOrnament: React.FC<{
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  color?: string;
  size?: number;
}> = ({ position, color = '#B89A62', size = 40 }) => {
  const getTransform = () => {
    switch (position) {
      case 'top-right':
        return 'scale(-1, 1)';
      case 'bottom-left':
        return 'scale(1, -1)';
      case 'bottom-right':
        return 'scale(-1, -1)';
      default:
        return 'scale(1, 1)';
    }
  };

  return (
    <div
      style={{
        width: size,
        height: size,
        transform: getTransform(),
        transformOrigin: 'center',
      }}
      className="pointer-events-none"
    >
      <svg width={size} height={size} viewBox="0 0 50 50" fill="none">
        <path d="M2 48 V10 C2 5.5 5.5 2 10 2 H48" stroke={color} strokeWidth="1.5" />
        <path d="M7 48 V14 C7 10 10 7 14 7 H48" stroke={color} strokeWidth="0.75" strokeDasharray="2 2" />
        <circle cx="14" cy="14" r="3" fill={color} />
        <path d="M14 22 C14 18 18 14 22 14" stroke={color} strokeWidth="1" />
        <path d="M2 18 C6 18 10 14 10 10" stroke={color} strokeWidth="1" />
      </svg>
    </div>
  );
};

// Kerala Traditional Kasavu Floral Divider
export const FloralDivider: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#B89A62',
}) => (
  <div className={`flex items-center justify-center gap-3 py-2 ${className}`}>
    <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#B89A62]" />
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gold">
      <path
        d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
        fill={color}
        fillOpacity="0.2"
        stroke={color}
        strokeWidth="1.2"
      />
      <circle cx="12" cy="12" r="2" fill={color} />
    </svg>
    <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#B89A62]" />
  </div>
);

// High-End Royal D&A Monogram Symbol with Botanical Ring
export const DAMonogram: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 110,
}) => (
  <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
    <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer Glow Halo */}
      <circle cx="60" cy="60" r="54" stroke="url(#goldGrad)" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
      <circle cx="60" cy="60" r="48" stroke="url(#goldGrad)" strokeWidth="1" opacity="0.8" />
      
      {/* Botanical Jasmine & Vine Laurel Wreath */}
      <path d="M22 60 C22 38 38 22 60 22 C64 22 68 23 72 25" stroke="#8FA88B" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M98 60 C98 82 82 98 60 98 C56 98 52 97 48 95" stroke="#8FA88B" strokeWidth="1.2" strokeLinecap="round" />
      
      {/* Little Botanical Leaves on wreath */}
      <ellipse cx="25" cy="45" rx="3" ry="1.5" transform="rotate(-30 25 45)" fill="#8FA88B" opacity="0.85" />
      <ellipse cx="32" cy="32" rx="3" ry="1.5" transform="rotate(-50 32 32)" fill="#8FA88B" opacity="0.85" />
      <ellipse cx="46" cy="24" rx="3" ry="1.5" transform="rotate(-70 46 24)" fill="#8FA88B" opacity="0.85" />
      <ellipse cx="95" cy="75" rx="3" ry="1.5" transform="rotate(150 95 75)" fill="#8FA88B" opacity="0.85" />
      <ellipse cx="88" cy="88" rx="3" ry="1.5" transform="rotate(130 88 88)" fill="#8FA88B" opacity="0.85" />
      <ellipse cx="74" cy="96" rx="3" ry="1.5" transform="rotate(110 74 96)" fill="#8FA88B" opacity="0.85" />
      
      {/* Tiny Jasmine Blossoms */}
      <circle cx="60" cy="18" r="2.5" fill="#E8A598" />
      <circle cx="60" cy="102" r="2.5" fill="#E8A598" />
      
      {/* Interlocking Monogram D & A */}
      <text x="44" y="68" fontFamily="'Playfair Display', Georgia, serif" fontSize="28" fontWeight="600" fill="url(#goldGrad)" textAnchor="middle">
        D
      </text>
      <text x="60" y="64" fontFamily="'Great Vibes', cursive" fontSize="20" fill="#E8A598" textAnchor="middle">
        &amp;
      </text>
      <text x="76" y="68" fontFamily="'Playfair Display', Georgia, serif" fontSize="28" fontWeight="600" fill="url(#goldGrad)" textAnchor="middle">
        A
      </text>

      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C5A869" />
          <stop offset="0.5" stopColor="#E5C992" />
          <stop offset="1" stopColor="#A68748" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

// Detailed Glowing Kerala Nilavilakku (Brass Oil Lamp with Lit Flame)
export const GlowingNilavilakku: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 44,
}) => (
  <svg
    width={size}
    height={size * 1.4}
    viewBox="0 0 64 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
    aria-label="Glowing Kerala Nilavilakku"
  >
    <defs>
      <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#FFF7C2" stopOpacity="0.95" />
        <stop offset="50%" stopColor="#FFB800" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#FF7A00" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="brassBody" x1="18" y1="30" x2="46" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F5DC8A" />
        <stop offset="50%" stopColor="#C59B38" />
        <stop offset="100%" stopColor="#7C5912" />
      </linearGradient>
    </defs>
    {/* Warm Flame Halo */}
    <circle cx="32" cy="18" r="16" fill="url(#flameGlow)" />
    {/* Lit Flame */}
    <path d="M32 6 C28 14 25 19 25 23 C25 27 28 29.5 32 29.5 C36 29.5 39 27 39 23 C39 19 36 14 32 6 Z" fill="#FF9800" />
    <path d="M32 11 C30 16 28.5 19.5 28.5 22.5 C28.5 25 30 27 32 27 C34 27 35.5 25 35.5 22.5 C35.5 19.5 34 16 32 11 Z" fill="#FFF7D6" />
    {/* Oil Bowl & Finial */}
    <path d="M16 34 C16 39 23 42 32 42 C41 42 48 39 48 34 Z" fill="url(#brassBody)" />
    <ellipse cx="32" cy="34" rx="16" ry="3.5" fill="#DFBA52" stroke="#8A6518" strokeWidth="0.8" />
    {/* Stem */}
    <rect x="30" y="42" width="4" height="32" fill="url(#brassBody)" />
    <ellipse cx="32" cy="52" rx="6" ry="2.2" fill="#DFBA52" />
    <ellipse cx="32" cy="64" rx="7" ry="2.4" fill="#C59B38" />
    {/* Tiered Base */}
    <path d="M22 74 L42 74 L46 82 L18 82 Z" fill="url(#brassBody)" />
    <ellipse cx="32" cy="84" rx="18" ry="4" fill="#8A6518" />
    <ellipse cx="32" cy="83" rx="16" ry="3" fill="#D4AF37" />
  </svg>
);

// Traditional Kerala Golden Para (Paddy Vessel with Coconut Blossom / Thengu Pookkula)
export const KeralaParaMotif: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 46,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
    aria-label="Kerala Para with Coconut Blossom"
  >
    {/* Coconut Blossom (Pookkula) Sprays */}
    <path d="M40 36 C32 22, 22 14, 14 14" stroke="#C59B38" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M40 36 C36 20, 32 10, 28 8" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M40 36 C44 20, 48 10, 52 8" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M40 36 C48 22, 58 14, 66 14" stroke="#C59B38" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M40 36 V10" stroke="#B08B3E" strokeWidth="1.8" strokeLinecap="round" />
    {[
      [14, 14], [20, 17], [28, 8], [33, 15], [40, 10], [47, 15], [52, 8], [60, 17], [66, 14],
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r="2.3" fill="#F5E29F" stroke="#B08B3E" strokeWidth="0.7" />
    ))}
    {/* Overflowing Golden Paddy */}
    <path d="M22 38 C28 29, 52 29, 58 38 Z" fill="#E8C666" stroke="#9A7320" strokeWidth="0.8" />
    {/* Brass Para Vessel */}
    <path d="M20 38 H60 L56 68 H24 Z" fill="#C59B38" stroke="#7C5912" strokeWidth="1.2" />
    <rect x="18" y="38" width="44" height="5" rx="2" fill="#E8C666" stroke="#7C5912" strokeWidth="0.8" />
    <rect x="21" y="51" width="38" height="4" rx="1.5" fill="#E8C666" stroke="#7C5912" strokeWidth="0.7" />
    <rect x="22" y="64" width="36" height="5" rx="2" fill="#8A6518" />
  </svg>
);

// Kerala Golden Thali (Minnu) & Mullappoo Jasmine Divider
export const KeralaThaliDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 py-2 ${className}`}>
    <div className="h-[1px] w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#C59B38]" />
    {/* Left Jasmine Bud */}
    <span className="w-2 h-2 rounded-full bg-white border border-[#C59B38]/70 shadow-sm" />
    {/* Sacred Hindu Lotus (Padma) Motif */}
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 5 C13 11, 13 17, 16 23 C19 17, 19 11, 16 5 Z" fill="#D4AF37" stroke="#8A6518" strokeWidth="0.9" />
      <path d="M16 23 C10 19, 8 13, 10 8 C13 11, 15 16, 16 23 Z" fill="#E8C666" stroke="#8A6518" strokeWidth="0.8" />
      <path d="M16 23 C22 19, 24 13, 22 8 C19 11, 17 16, 16 23 Z" fill="#E8C666" stroke="#8A6518" strokeWidth="0.8" />
      <path d="M16 23 C8 22, 5 17, 6 13 C10 15, 13 19, 16 23 Z" fill="#C59B38" stroke="#8A6518" strokeWidth="0.8" />
      <path d="M16 23 C24 22, 27 17, 26 13 C22 15, 19 19, 16 23 Z" fill="#C59B38" stroke="#8A6518" strokeWidth="0.8" />
      <path d="M11 25 H21" stroke="#8A6518" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="16" cy="26.5" r="1.3" fill="#7A1C24" />
    </svg>
    {/* Right Jasmine Bud */}
    <span className="w-2 h-2 rounded-full bg-white border border-[#C59B38]/70 shadow-sm" />
    <div className="h-[1px] w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#C59B38]" />
  </div>
);

// White Mullappoo (Jasmine) & Kuruthola (Tender Coconut Leaf) Corner Sprig
export const MullappooKurutholaAccent: React.FC<{ flip?: boolean }> = ({ flip = false }) => (
  <svg
    width="68"
    height="68"
    viewBox="0 0 80 80"
    fill="none"
    className={`pointer-events-none opacity-85 ${flip ? '-scale-x-100' : ''}`}
    aria-hidden="true"
  >
    {/* Kuruthola tender leaves */}
    <path d="M6 6 C26 10, 44 18, 60 32 C40 28, 22 20, 6 6 Z" fill="#4D7044" fillOpacity="0.65" />
    <path d="M6 6 C10 26, 18 44, 32 60 C28 40, 20 22, 6 6 Z" fill="#6F915E" fillOpacity="0.6" />
    {/* White Mullappoo Jasmine buds */}
    {[
      [22, 16],
      [34, 22],
      [16, 26],
      [26, 34],
      [44, 28],
    ].map(([cx, cy], i) => (
      <g key={i} transform={`translate(${cx}, ${cy})`}>
        <circle r="4.2" fill="#FFFFFF" stroke="#C59B38" strokeWidth="0.7" />
        <circle r="1.4" fill="#D4AF37" />
      </g>
    ))}
  </svg>
);

