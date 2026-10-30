import React from 'react';

interface GymGraphicProps {
  type: 
    | 'hero' 
    | 'coach' 
    | 'weights' 
    | 'facility' 
    | 'session' 
    | 'transformation-male-before' 
    | 'transformation-male-after'
    | 'transformation-female-before' 
    | 'transformation-female-after'
    | 'service-1to1'
    | 'service-recomp'
    | 'service-fatloss'
    | 'service-hypertrophy'
    | 'service-posture'
    | 'service-athletic'
    | 'service-hybrid'
    | 'instagram-1'
    | 'instagram-2'
    | 'instagram-3'
    | 'instagram-4';
  className?: string;
  alt?: string;
}

export const GymGraphicAsset: React.FC<GymGraphicProps> = ({ type, className = '', alt = 'Olympia Gym DS' }) => {
  switch (type) {
    case 'hero':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#0A0A0A] ${className}`} role="img" aria-label={alt}>
          {/* Subtle industrial grid and radial warm copper glow */}
          <svg className="absolute inset-0 w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 800">
            <defs>
              <radialGradient id="heroGlow" cx="45%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#C56A32" stopOpacity="0.45" />
                <stop offset="35%" stopColor="#FF6A1A" stopOpacity="0.2" />
                <stop offset="70%" stopColor="#171717" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#080808" stopOpacity="1" />
              </radialGradient>
              <linearGradient id="barbellSteel" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2A2A2A" />
                <stop offset="50%" stopColor="#4A4A4A" />
                <stop offset="70%" stopColor="#C56A32" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#1A1A1A" />
              </linearGradient>
              <linearGradient id="copperLine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E89455" stopOpacity="0" />
                <stop offset="50%" stopColor="#FF6A1A" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#E89455" stopOpacity="0" />
              </linearGradient>
              <pattern id="knurling" width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M0 16L16 0M0 0L16 16" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
              </pattern>
            </defs>

            {/* Base Background */}
            <rect width="1200" height="800" fill="#080808" />
            <rect width="1200" height="800" fill="url(#heroGlow)" />
            <rect width="1200" height="800" fill="url(#knurling)" opacity="0.6" />

            {/* Architectural Gym Lines */}
            <g opacity="0.25" stroke="#C56A32" strokeWidth="1">
              <line x1="0" y1="180" x2="1200" y2="280" />
              <line x1="0" y1="620" x2="1200" y2="520" />
              <line x1="600" y1="0" x2="600" y2="800" strokeDasharray="6 6" />
            </g>

            {/* Atmospheric light beams */}
            <path d="M400 0 L550 800 L350 800 Z" fill="url(#copperLine)" opacity="0.15" />
            <path d="M750 0 L900 800 L700 800 Z" fill="url(#copperLine)" opacity="0.08" />

            {/* Heavy Olympic Barbell & Plates in focal center-right */}
            <g transform="translate(680, 220)">
              {/* Floor reflection */}
              <ellipse cx="140" cy="450" rx="260" ry="25" fill="#FF6A1A" opacity="0.12" />

              {/* Olympic Plates (Matte black with copper rim) */}
              <circle cx="140" cy="240" r="190" fill="#141414" stroke="#222" strokeWidth="6" />
              <circle cx="140" cy="240" r="175" fill="#1A1A1A" stroke="#C56A32" strokeWidth="2.5" />
              <circle cx="140" cy="240" r="130" fill="#111111" />
              <circle cx="140" cy="240" r="55" fill="#1C1C1C" stroke="#444" strokeWidth="3" />
              <circle cx="140" cy="240" r="28" fill="#C56A32" opacity="0.9" />

              {/* Plate Branding & Spec */}
              <text x="140" y="115" textAnchor="middle" fill="#E89455" fontSize="18" fontFamily="Oswald, sans-serif" fontWeight="700" letterSpacing="4">OLYMPIA GYM DS</text>
              <text x="140" y="380" textAnchor="middle" fill="#888" fontSize="16" fontFamily="Oswald, sans-serif" fontWeight="600" letterSpacing="2">25 KG · CALIBRATED</text>

              {/* Barbell Sleeve and Shaft with Knurling */}
              <rect x="-350" y="225" width="490" height="30" rx="4" fill="url(#barbellSteel)" />
              <rect x="-320" y="227" width="220" height="26" fill="url(#knurling)" opacity="0.9" stroke="#E89455" strokeWidth="0.5" />
              
              {/* Collar & Lock */}
              <rect x="110" y="215" width="22" height="50" rx="3" fill="#E89455" />
              <rect x="132" y="220" width="16" height="40" rx="2" fill="#333" />
            </g>

            {/* Silhouette of determined athlete/lifter */}
            <g transform="translate(320, 210)" opacity="0.85">
              <path d="M-60 500 C-50 420, -70 330, -50 260 C-35 200, 10 160, 50 120 C70 100, 95 65, 80 20 C70 -15, 45 -45, 10 -40 C-20 -35, -45 -10, -50 20 C-60 65, -85 95, -120 125 C-155 155, -170 210, -180 280 C-190 350, -180 430, -175 500 Z" fill="#0E0E0E" />
              {/* Athletic rim glow highlight */}
              <path d="M-50 20 C-60 65, -85 95, -120 125 C-155 155, -170 210, -180 280" stroke="#FF6A1A" strokeWidth="3" fill="none" opacity="0.8" />
              <path d="M80 20 C70 -15, 45 -45, 10 -40" stroke="#E89455" strokeWidth="2.5" fill="none" opacity="0.9" />
            </g>

            {/* Subtle copper particles / dust floating in spotlight */}
            <circle cx="480" cy="220" r="2" fill="#E89455" opacity="0.7" />
            <circle cx="520" cy="310" r="1.5" fill="#FF6A1A" opacity="0.6" />
            <circle cx="620" cy="180" r="2.5" fill="#E89455" opacity="0.5" />
            <circle cx="710" cy="290" r="1.5" fill="#FF6A1A" opacity="0.8" />
            <circle cx="840" cy="190" r="2" fill="#E89455" opacity="0.6" />
            <circle cx="580" cy="420" r="2" fill="#C56A32" opacity="0.5" />
          </svg>

          {/* Vignette & High contrast scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/70 to-transparent pointer-events-none" />
        </div>
      );

    case 'coach':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#111111] ${className}`} role="img" aria-label={alt}>
          <svg className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" viewBox="0 0 600 800">
            <defs>
              <radialGradient id="coachSpotlight" cx="60%" cy="30%" r="60%">
                <stop offset="0%" stopColor="#C56A32" stopOpacity="0.4" />
                <stop offset="45%" stopColor="#1A1A1A" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#080808" stopOpacity="1" />
              </radialGradient>
              <linearGradient id="bronzeHairline" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#E89455" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#FF6A1A" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#C56A32" stopOpacity="0.1" />
              </linearGradient>
            </defs>

            <rect width="600" height="800" fill="#0B0B0B" />
            <rect width="600" height="800" fill="url(#coachSpotlight)" />

            {/* Dark gym background racks in soft blur */}
            <g opacity="0.15" stroke="#FFFFFF" strokeWidth="2">
              <line x1="80" y1="120" x2="80" y2="700" />
              <line x1="160" y1="120" x2="160" y2="700" />
              <line x1="80" y1="200" x2="160" y2="200" />
              <line x1="80" y1="320" x2="160" y2="320" />
              <line x1="80" y1="440" x2="160" y2="440" />
            </g>

            {/* Denj Settimo - Stylized Strong Coach Figure with rim lighting */}
            <g transform="translate(300, 390)">
              {/* Torso & Shoulders in black training apparel */}
              <path d="M-130 380 L-125 180 C-120 120, -70 80, -35 70 L-35 15 C-35 -20, 35 -20, 35 15 L35 70 C70 80, 120 120, 125 180 L130 380 Z" fill="#151515" />

              {/* Muscular Chest & V-Taper Cut */}
              <path d="M-90 140 C-40 160, 40 160, 90 140 L85 240 C50 300, -50 300, -85 240 Z" fill="#1C1C1C" />

              {/* Head / Jawline / Confident Profile */}
              <ellipse cx="0" cy="0" rx="42" ry="54" fill="#222" />
              {/* Beard / Hair masculine athletic cut */}
              <path d="M-40 -10 C-40 -60, 40 -60, 40 -10 C42 20, 35 48, 0 54 C-35 48, -42 20, -40 -10 Z" fill="#141414" />
              <path d="M-36 10 C-36 40, -15 50, 0 52 C15 50, 36 40, 36 10 L30 22 C18 42, -18 42, -30 22 Z" fill="#2A2A2A" />

              {/* DS Brand Insignia on the chest */}
              <g transform="translate(-18, 160)">
                <rect x="-10" y="-8" width="56" height="34" rx="4" fill="#0A0A0A" stroke="#C56A32" strokeWidth="1.5" />
                <text x="18" y="16" fill="#E89455" fontSize="16" fontFamily="Oswald, sans-serif" fontWeight="700" letterSpacing="1" textAnchor="middle">DS</text>
              </g>

              {/* Sharp Copper Rim Light highlighting coach physique */}
              <path d="M35 15 C35 -20, -35 -20, -35 15" stroke="#E89455" strokeWidth="3" fill="none" opacity="0.85" />
              <path d="M-35 70 C-70 80, -120 120, -125 180 L-130 380" stroke="url(#bronzeHairline)" strokeWidth="3.5" fill="none" />
              <path d="M35 70 C70 80, 120 120, 125 180" stroke="#FF6A1A" strokeWidth="2.5" fill="none" opacity="0.75" />
            </g>

            {/* Certification / Coach Label Stamp */}
            <g transform="translate(40, 710)">
              <rect x="0" y="0" width="220" height="52" rx="4" fill="#161616" stroke="#C56A32" strokeWidth="1" />
              <text x="18" y="22" fill="#E89455" fontSize="12" fontFamily="Oswald, sans-serif" fontWeight="600" letterSpacing="2">HEAD COACH & FOUNDER</text>
              <text x="18" y="40" fill="#F5F5F5" fontSize="15" fontFamily="Oswald, sans-serif" fontWeight="700" letterSpacing="1">DENJ SETTIMO</text>
            </g>
          </svg>
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent pointer-events-none" />
        </div>
      );

    case 'weights':
      return (
        <div className={`relative w-full h-full overflow-hidden bg-[#111111] ${className}`} role="img" aria-label={alt}>
          <svg className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 500">
            <defs>
              <linearGradient id="metalRack" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#2A2A2A" />
                <stop offset="50%" stopColor="#1E1E1E" />
                <stop offset="100%" stopColor="#121212" />
              </linearGradient>
            </defs>
            <rect width="800" height="500" fill="#0C0C0C" />
            
            {/* Ambient amber overhead spotlight */}
            <circle cx="400" cy="50" r="300" fill="#C56A32" opacity="0.16" />

            {/* Industrial Dumbbell Rack perspective */}
            <g transform="translate(100, 200)">
              {/* Heavy duty rack beam */}
              <polygon points="0,180 600,100 600,125 0,205" fill="url(#metalRack)" stroke="#C56A32" strokeWidth="1.5" />
              <polygon points="0,270 600,190 600,215 0,295" fill="url(#metalRack)" stroke="#333" strokeWidth="1.5" />

              {/* Rows of Hex / Pro Dumbbells */}
              {[
                { x: 30, y: 155, weight: '50', scale: 1.25 },
                { x: 130, y: 140, weight: '45', scale: 1.2 },
                { x: 230, y: 125, weight: '40', scale: 1.15 },
                { x: 320, y: 110, weight: '36', scale: 1.1 },
                { x: 410, y: 95, weight: '32', scale: 1.05 },
                { x: 490, y: 82, weight: '28', scale: 1.0 }
              ].map((db, i) => (
                <g key={i} transform={`translate(${db.x}, ${db.y}) scale(${db.scale})`}>
                  {/* Dumbbell Heads */}
                  <rect x="-18" y="-22" width="16" height="44" rx="4" fill="#1C1C1C" stroke="#333" strokeWidth="1.5" />
                  <rect x="18" y="-22" width="16" height="44" rx="4" fill="#1C1C1C" stroke="#333" strokeWidth="1.5" />
                  {/* Steel Handle with knurling */}
                  <rect x="-2" y="-5" width="20" height="10" rx="2" fill="#E89455" opacity="0.9" />
                  {/* Weight Stamp */}
                  <text x="-10" y="4" fill="#E89455" fontSize="11" fontFamily="Oswald, sans-serif" fontWeight="700" textAnchor="middle">{db.weight}</text>
                  <text x="26" y="4" fill="#888" fontSize="10" fontFamily="Oswald, sans-serif" fontWeight="600" textAnchor="middle">KG</text>
                </g>
              ))}
            </g>

            {/* Olympia Gym DS Steel Badge */}
            <g transform="translate(620, 420)">
              <text x="0" y="0" fill="#E89455" fontSize="14" fontFamily="Oswald, sans-serif" fontWeight="700" letterSpacing="2">AREA PESI LIBERI</text>
              <text x="0" y="18" fill="#888" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif">1-50 KG HEAVY DUTY</text>
            </g>
          </svg>
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent pointer-events-none" />
        </div>
      );

    case 'transformation-male-before':
      return (
        <div className={`relative w-full h-full bg-[#141414] flex flex-col items-center justify-center p-4 ${className}`} role="img" aria-label={alt}>
          <div className="absolute top-3 left-3 bg-[#1C1C1C] border border-white/10 px-2.5 py-1 text-xs font-semibold tracking-wider text-[#A0A0A0]">
            PRIMA
          </div>
          <svg className="w-full h-64 object-contain" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="100" cy="50" rx="22" ry="26" fill="#333" />
            {/* Less defined, softer torso silhouette */}
            <path d="M60 90 C60 80, 140 80, 140 90 L145 180 C150 210, 140 230, 130 240 L125 290 L105 290 L105 220 L95 220 L95 290 L75 290 L70 240 C60 230, 50 210, 55 180 Z" fill="#262626" />
            <path d="M55 130 C45 160, 40 210, 45 230" stroke="#3A3A3A" strokeWidth="12" strokeLinecap="round" />
            <path d="M145 130 C155 160, 160 210, 155 230" stroke="#3A3A3A" strokeWidth="12" strokeLinecap="round" />
          </svg>
          <div className="text-center mt-2">
            <span className="text-xs text-[#888] uppercase tracking-wider block">Condizione Iniziale</span>
            <span className="text-sm font-semibold text-white">22% Massa Grassa · Metabolismo Rallentato</span>
          </div>
        </div>
      );

    case 'transformation-male-after':
      return (
        <div className={`relative w-full h-full bg-[#141414] border border-[#C56A32]/40 flex flex-col items-center justify-center p-4 ${className}`} role="img" aria-label={alt}>
          <div className="absolute top-3 right-3 bg-[#C56A32] text-white px-2.5 py-1 text-xs font-bold tracking-wider">
            DOPO (16 SETTIMANE)
          </div>
          <svg className="w-full h-64 object-contain" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="muscleGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C56A32" />
                <stop offset="100%" stopColor="#1E1E1E" />
              </linearGradient>
            </defs>
            <ellipse cx="100" cy="50" rx="22" ry="26" fill="#3A3A3A" stroke="#C56A32" strokeWidth="1" />
            {/* V-Taper, broad shoulders, narrow waist, muscular legs */}
            <path d="M45 90 C45 75, 155 75, 155 90 L140 160 C135 180, 120 195, 118 220 L125 290 L108 290 L104 220 L96 220 L92 290 L75 290 L82 220 C80 195, 65 180, 60 160 Z" fill="#2E2E2E" stroke="#C56A32" strokeWidth="1.5" />
            {/* Defined Six-pack & chest lines */}
            <path d="M75 110 C90 120, 110 120, 125 110" stroke="#E89455" strokeWidth="2" fill="none" />
            <line x1="100" y1="120" x2="100" y2="190" stroke="#E89455" strokeWidth="1.5" />
            <path d="M85 135 L115 135 M85 155 L115 155 M88 175 L112 175" stroke="#E89455" strokeWidth="1.5" />
            {/* Muscular arms with deltoid separation */}
            <path d="M48 100 C32 140, 30 180, 38 220" stroke="#E89455" strokeWidth="15" strokeLinecap="round" />
            <path d="M152 100 C168 140, 170 180, 162 220" stroke="#E89455" strokeWidth="15" strokeLinecap="round" />
          </svg>
          <div className="text-center mt-2">
            <span className="text-xs text-[#E89455] uppercase tracking-wider block font-semibold">Risultato Certificato</span>
            <span className="text-sm font-bold text-white">11% Massa Grassa · Addome Scolpito · +3.5kg Magra</span>
          </div>
        </div>
      );

    case 'service-1to1':
    case 'service-recomp':
    case 'service-fatloss':
    case 'service-hypertrophy':
    case 'service-posture':
    case 'service-athletic':
    case 'service-hybrid':
    default:
      return (
        <div className={`relative w-full h-full min-h-[160px] overflow-hidden bg-[#161616] ${className}`} role="img" aria-label={alt}>
          <svg className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 240">
            <defs>
              <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#222" />
                <stop offset="60%" stopColor="#171717" />
                <stop offset="100%" stopColor="#0E0E0E" />
              </linearGradient>
            </defs>
            <rect width="400" height="240" fill="url(#cardGrad)" />
            
            {/* Metallic texture stripes */}
            <g opacity="0.08" stroke="#FFFFFF" strokeWidth="1">
              <line x1="0" y1="0" x2="400" y2="240" />
              <line x1="40" y1="0" x2="440" y2="240" />
              <line x1="-40" y1="0" x2="360" y2="240" />
            </g>

            {/* Copper corner accent */}
            <path d="M340 0 L400 0 L400 60 Z" fill="#C56A32" opacity="0.8" />
            
            {/* Center abstract athletic glyph */}
            <circle cx="200" cy="110" r="50" fill="#1C1C1C" stroke="#C56A32" strokeWidth="1.5" />
            <circle cx="200" cy="110" r="38" fill="none" stroke="#FF6A1A" strokeWidth="1" strokeDasharray="4 4" />
            
            <g transform="translate(180, 92)" fill="#E89455">
              <path d="M0 18 L10 18 L10 24 L30 24 L30 18 L40 18 L40 6 L30 6 L30 12 L10 12 L10 6 L0 6 Z" />
            </g>
          </svg>
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent pointer-events-none" />
        </div>
      );
  }
};
