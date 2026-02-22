export function SkullIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 220"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="skullGrad" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="70%" stopColor="currentColor" stopOpacity="0.85" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.6" />
        </radialGradient>
        <radialGradient id="eyeSocketL" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#0a0000" />
          <stop offset="60%" stopColor="#1a0000" />
          <stop offset="100%" stopColor="#000" />
        </radialGradient>
        <radialGradient id="eyeSocketR" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#0a0000" />
          <stop offset="60%" stopColor="#1a0000" />
          <stop offset="100%" stopColor="#000" />
        </radialGradient>
        <radialGradient id="nasalCavity" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#0a0000" />
          <stop offset="100%" stopColor="#000" />
        </radialGradient>
        <filter id="skullShadow">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.5" />
        </filter>
        <linearGradient id="boneShading" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
          <stop offset="50%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      <g filter="url(#skullShadow)">
        {/* Cranium - main skull shape */}
        <path
          d="M100 12
             C52 12 22 52 20 95
             C18 125 22 148 34 162
             L34 168
             C34 172 36 176 40 178
             L48 182 L48 190
             C48 192 50 194 52 194
             L68 194 L70 200 L72 194
             L88 194 L90 200 L92 194
             L108 194 L110 200 L112 194
             L128 194 L130 200 L132 194
             L148 194
             C150 194 152 192 152 190
             L152 182 L160 178
             C164 176 166 172 166 168
             L166 162
             C178 148 182 125 180 95
             C178 52 148 12 100 12Z"
          fill="url(#skullGrad)"
        />

        {/* Temporal region - left */}
        <path
          d="M28 100 C24 120 26 140 34 155
             L34 145 C30 130 28 115 28 100Z"
          fill="currentColor"
          opacity="0.6"
        />
        {/* Temporal region - right */}
        <path
          d="M172 100 C176 120 174 140 166 155
             L166 145 C170 130 172 115 172 100Z"
          fill="currentColor"
          opacity="0.6"
        />

        {/* Zygomatic arch (cheekbone) - left */}
        <path
          d="M36 130 C28 125 24 132 26 140
             C28 146 32 150 38 150
             L42 148 C38 144 34 138 36 130Z"
          fill="currentColor"
          opacity="0.8"
        />
        {/* Zygomatic arch (cheekbone) - right */}
        <path
          d="M164 130 C172 125 176 132 174 140
             C172 146 168 150 162 150
             L158 148 C162 144 166 138 164 130Z"
          fill="currentColor"
          opacity="0.8"
        />

        {/* Brow ridge - left */}
        <path
          d="M48 78 C55 70 75 68 88 72
             L88 76 C75 73 58 74 50 80Z"
          fill="currentColor"
          opacity="0.5"
        />
        {/* Brow ridge - right */}
        <path
          d="M152 78 C145 70 125 68 112 72
             L112 76 C125 73 142 74 150 80Z"
          fill="currentColor"
          opacity="0.5"
        />

        {/* Left eye orbit */}
        <ellipse cx="72" cy="100" rx="22" ry="20" fill="url(#eyeSocketL)" />
        <ellipse cx="72" cy="100" rx="20" ry="18" fill="#050000" />
        {/* Eye orbit rim shadow - left */}
        <path
          d="M52 92 C56 82 68 78 82 80 C92 82 94 90 92 100
             C94 88 90 80 80 78 C68 76 56 80 52 92Z"
          fill="currentColor"
          opacity="0.4"
        />
        {/* Tiny red glow deep in left eye */}
        <ellipse cx="70" cy="98" rx="4" ry="3" fill="#2a0000" opacity="0.6" />

        {/* Right eye orbit */}
        <ellipse cx="128" cy="100" rx="22" ry="20" fill="url(#eyeSocketR)" />
        <ellipse cx="128" cy="100" rx="20" ry="18" fill="#050000" />
        {/* Eye orbit rim shadow - right */}
        <path
          d="M148 92 C144 82 132 78 118 80 C108 82 106 90 108 100
             C106 88 110 80 120 78 C132 76 144 80 148 92Z"
          fill="currentColor"
          opacity="0.4"
        />
        {/* Tiny red glow deep in right eye */}
        <ellipse cx="130" cy="98" rx="4" ry="3" fill="#2a0000" opacity="0.6" />

        {/* Nasal cavity - realistic piriform aperture */}
        <path
          d="M92 118
             C92 114 94 110 96 108
             L100 106 L104 108
             C106 110 108 114 108 118
             L108 130
             C108 138 104 142 100 144
             C96 142 92 138 92 130Z"
          fill="url(#nasalCavity)"
        />
        {/* Nasal septum */}
        <line x1="100" y1="110" x2="100" y2="140" stroke="currentColor" strokeWidth="0.8" opacity="0.25" />
        {/* Nasal bone ridge */}
        <path
          d="M96 85 L100 82 L104 85 L104 108 L100 106 L96 108Z"
          fill="currentColor"
          opacity="0.3"
        />
        {/* Anterior nasal spine */}
        <path
          d="M98 142 L100 148 L102 142"
          fill="currentColor"
          opacity="0.5"
        />

        {/* Maxilla (upper jaw area) */}
        <path
          d="M52 140 C52 136 56 130 64 128
             L68 130 C60 132 56 138 56 142Z"
          fill="currentColor"
          opacity="0.35"
        />
        <path
          d="M148 140 C148 136 144 130 136 128
             L132 130 C140 132 144 138 144 142Z"
          fill="currentColor"
          opacity="0.35"
        />

        {/* Upper teeth row - anatomically shaped */}
        {/* Central incisors */}
        <rect x="92" y="158" width="7" height="12" rx="1.5" fill="currentColor" opacity="0.9" />
        <rect x="101" y="158" width="7" height="12" rx="1.5" fill="currentColor" opacity="0.9" />
        {/* Lateral incisors */}
        <rect x="84" y="158" width="6.5" height="11" rx="1.5" fill="currentColor" opacity="0.85" />
        <rect x="109.5" y="158" width="6.5" height="11" rx="1.5" fill="currentColor" opacity="0.85" />
        {/* Canines */}
        <path d="M78 158 L84 158 L84 170 L81 174 L78 170Z" fill="currentColor" opacity="0.85" />
        <path d="M116 158 L122 158 L122 170 L119 174 L116 170Z" fill="currentColor" opacity="0.85" />
        {/* Premolars */}
        <rect x="70" y="159" width="7" height="10" rx="2" fill="currentColor" opacity="0.8" />
        <rect x="123" y="159" width="7" height="10" rx="2" fill="currentColor" opacity="0.8" />
        <rect x="63" y="160" width="6" height="9" rx="2" fill="currentColor" opacity="0.75" />
        <rect x="131" y="160" width="6" height="9" rx="2" fill="currentColor" opacity="0.75" />
        {/* Molars */}
        <rect x="56" y="161" width="6" height="8" rx="2" fill="currentColor" opacity="0.7" />
        <rect x="138" y="161" width="6" height="8" rx="2" fill="currentColor" opacity="0.7" />

        {/* Tooth gaps / dark lines between teeth */}
        <line x1="99" y1="158" x2="99" y2="170" stroke="#000" strokeWidth="0.5" opacity="0.5" />
        <line x1="101" y1="158" x2="101" y2="170" stroke="#000" strokeWidth="0.5" opacity="0.5" />
        <line x1="91.5" y1="158" x2="91.5" y2="169" stroke="#000" strokeWidth="0.5" opacity="0.5" />
        <line x1="108.5" y1="158" x2="108.5" y2="169" stroke="#000" strokeWidth="0.5" opacity="0.5" />
        <line x1="84" y1="158" x2="84" y2="170" stroke="#000" strokeWidth="0.5" opacity="0.4" />
        <line x1="116" y1="158" x2="116" y2="170" stroke="#000" strokeWidth="0.5" opacity="0.4" />
        <line x1="77" y1="159" x2="77" y2="168" stroke="#000" strokeWidth="0.5" opacity="0.4" />
        <line x1="123" y1="159" x2="123" y2="168" stroke="#000" strokeWidth="0.5" opacity="0.4" />
        <line x1="70" y1="160" x2="70" y2="168" stroke="#000" strokeWidth="0.5" opacity="0.4" />
        <line x1="130.5" y1="160" x2="130.5" y2="168" stroke="#000" strokeWidth="0.5" opacity="0.4" />

        {/* Mandible outline (lower jaw line) */}
        <path
          d="M50 160
             C46 166 44 175 46 182
             C48 190 56 194 66 194
             L134 194
             C144 194 152 190 154 182
             C156 175 154 166 150 160"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          opacity="0.6"
        />

        {/* Mandible body */}
        <path
          d="M52 160
             C48 168 46 178 48 185
             C50 192 58 195 68 195
             L132 195
             C142 195 150 192 152 185
             C154 178 152 168 148 160
             L148 172 C148 182 140 190 132 190
             L68 190 C60 190 52 182 52 172Z"
          fill="currentColor"
          opacity="0.45"
        />

        {/* Lower teeth (visible through gap) */}
        <rect x="93" y="176" width="6" height="8" rx="1" fill="currentColor" opacity="0.5" />
        <rect x="101" y="176" width="6" height="8" rx="1" fill="currentColor" opacity="0.5" />
        <rect x="86" y="177" width="5.5" height="7" rx="1" fill="currentColor" opacity="0.45" />
        <rect x="108.5" y="177" width="5.5" height="7" rx="1" fill="currentColor" opacity="0.45" />

        {/* Cranial sutures - sagittal suture */}
        <path
          d="M100 14 C98 20 102 28 99 36 C96 44 103 52 100 58 C97 64 102 70 100 76"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.2"
          strokeDasharray="2,1"
        />
        {/* Coronal suture - left */}
        <path
          d="M100 58 C92 60 84 66 76 72 C68 78 58 82 48 84"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.7"
          opacity="0.18"
          strokeDasharray="2,1"
        />
        {/* Coronal suture - right */}
        <path
          d="M100 58 C108 60 116 66 124 72 C132 78 142 82 152 84"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.7"
          opacity="0.18"
          strokeDasharray="2,1"
        />
        {/* Temporal suture - left */}
        <path
          d="M48 84 C44 94 40 106 38 120 C36 130 36 140 38 148"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
          opacity="0.15"
          strokeDasharray="1.5,1"
        />
        {/* Temporal suture - right */}
        <path
          d="M152 84 C156 94 160 106 162 120 C164 130 164 140 162 148"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
          opacity="0.15"
          strokeDasharray="1.5,1"
        />

        {/* Cracks for macabre effect */}
        <path
          d="M72 26 L68 42 L64 48 L66 56 L62 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.22"
        />
        <path d="M68 42 L60 46" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.15" />
        
        <path
          d="M134 30 L138 48 L142 56 L140 62 L144 70"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.22"
        />
        <path d="M138 48 L146 50" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.15" />

        <path
          d="M86 18 L84 28 L80 34"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.7"
          opacity="0.18"
        />

        {/* Infraorbital foramen (small holes below eyes) */}
        <ellipse cx="72" cy="130" rx="2.5" ry="2" fill="#000" opacity="0.35" />
        <ellipse cx="128" cy="130" rx="2.5" ry="2" fill="#000" opacity="0.35" />

        {/* Mental foramen (small hole on mandible) */}
        <ellipse cx="68" cy="178" rx="2" ry="1.8" fill="#000" opacity="0.25" />
        <ellipse cx="132" cy="178" rx="2" ry="1.8" fill="#000" opacity="0.25" />

        {/* Subtle shading on temples */}
        <ellipse cx="42" cy="110" rx="12" ry="20" fill="#000" opacity="0.08" />
        <ellipse cx="158" cy="110" rx="12" ry="20" fill="#000" opacity="0.08" />

        {/* Glabella (between eyebrows) highlight */}
        <ellipse cx="100" cy="80" rx="8" ry="4" fill="currentColor" opacity="0.15" />

        {/* Philtrum groove (below nose) */}
        <path
          d="M98 148 L98 156 M102 148 L102 156"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          opacity="0.15"
        />
      </g>
    </svg>
  );
}
