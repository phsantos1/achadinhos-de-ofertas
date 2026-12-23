import type { ProductShape } from '../types/store';

interface ProductArtworkProps {
  shape: ProductShape;
  angleIndex?: number;
  imageUrl?: string;
  alt?: string;
  className?: string;
  idPrefix?: string;
}

/**
 * Renders real product photography when available, falling back to
 * clean studio-lit industrial vector product illustrations.
 */
export function ProductArtwork({
  shape,
  angleIndex = 0,
  imageUrl,
  alt = 'Produto',
  className = 'w-full h-full',
  idPrefix = 'p',
}: ProductArtworkProps) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`${className} object-contain select-none`}
        draggable={false}
      />
    );
  }

  const uid = `${idPrefix}-${shape}-${angleIndex}`;

  if (shape === 'earbuds') {
    if (angleIndex === 1) {
      // Macro earbud side profile & driver detail
      return (
        <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Detalhe do fone JBL Wave Buds 2">
          <defs>
            <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3f434a" />
              <stop offset="45%" stopColor="#1e2024" />
              <stop offset="100%" stopColor="#0f1013" />
            </linearGradient>
            <radialGradient id={`${uid}-tip`} cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#4b5058" />
              <stop offset="100%" stopColor="#181a1e" />
            </radialGradient>
            <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="120" cy="202" rx="68" ry="12" fill={`url(#${uid}-shadow)`} />
          {/* Stem */}
          <path d="M114 114 L132 192 C133 197 148 197 151 190 L146 106 Z" fill={`url(#${uid}-body)`} />
          <path d="M137 120 L144 185" stroke="#525864" strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
          {/* Acoustic chamber */}
          <ellipse cx="116" cy="96" rx="46" ry="38" fill={`url(#${uid}-body)`} />
          <ellipse cx="128" cy="82" rx="18" ry="8" fill="#525864" opacity="0.35" transform="rotate(-18 128 82)" />
          {/* Orange JBL accent ring */}
          <circle cx="136" cy="98" r="10" fill="none" stroke="#ea580c" strokeWidth="2.5" />
          <text x="136" y="101.5" textAnchor="middle" fill="#e5e7eb" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">JBL</text>
          {/* Silicone eartip */}
          <ellipse cx="76" cy="98" rx="19" ry="26" fill={`url(#${uid}-tip)`} transform="rotate(-8 76 98)" />
          <ellipse cx="67" cy="98" rx="8" ry="14" fill="#0d0e11" transform="rotate(-8 67 98)" />
          {/* Mic grille */}
          <circle cx="143" cy="176" r="2.2" fill="#09090b" />
          <circle cx="142" cy="169" r="1.4" fill="#6b7280" />
        </svg>
      );
    }
    if (angleIndex === 2) {
      // Closed charging case + battery callout
      return (
        <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Estojo de recarga e bateria de 40h">
          <defs>
            <linearGradient id={`${uid}-case`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#353941" />
              <stop offset="50%" stopColor="#1f2227" />
              <stop offset="100%" stopColor="#111216" />
            </linearGradient>
            <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="120" cy="192" rx="64" ry="11" fill={`url(#${uid}-shadow)`} />
          <rect x="64" y="66" width="112" height="122" rx="44" fill={`url(#${uid}-case)`} />
          <path d="M64 114 Q120 120 176 114" fill="none" stroke="#0d0e11" strokeWidth="2.5" />
          <rect x="82" y="74" width="76" height="16" rx="8" fill="#525864" opacity="0.22" />
          {/* USB-C subtle ring at bottom */}
          <rect x="108" y="182" width="24" height="4" rx="2" fill="#090a0d" />
          {/* Front LED */}
          <circle cx="110" cy="140" r="2.2" fill="#e5e7eb" opacity="0.9" />
          <circle cx="120" cy="140" r="2.2" fill="#e5e7eb" opacity="0.9" />
          <circle cx="130" cy="140" r="2.2" fill="#e5e7eb" opacity="0.35" />
          <text x="120" y="102" textAnchor="middle" fill="#a1a1aa" fontSize="13" fontWeight="700" letterSpacing="2" fontFamily="sans-serif">JBL</text>
          {/* Minimalist dimension tag */}
          <line x1="188" y1="68" x2="188" y2="186" stroke="#9ca3af" strokeWidth="1" />
          <line x1="183" y1="68" x2="193" y2="68" stroke="#9ca3af" strokeWidth="1" />
          <line x1="183" y1="186" x2="193" y2="186" stroke="#9ca3af" strokeWidth="1" />
          <text x="200" y="128" fill="#52525b" fontSize="10" fontWeight="600" fontFamily="sans-serif">40h</text>
        </svg>
      );
    }
    if (angleIndex === 3) {
      // Retail box packshot
      return (
        <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Caixa lacrada JBL Wave Buds 2">
          <defs>
            <linearGradient id={`${uid}-box`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
            <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="120" cy="204" rx="68" ry="10" fill={`url(#${uid}-shadow)`} />
          <rect x="64" y="34" width="112" height="166" rx="6" fill={`url(#${uid}-box)`} stroke="#d1d5db" strokeWidth="1.5" />
          {/* JBL orange badge */}
          <rect x="76" y="46" width="32" height="20" rx="2" fill="#ea580c" />
          <text x="92" y="60.5" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="sans-serif">JBL</text>
          <text x="76" y="84" fill="#111827" fontSize="12" fontWeight="700" fontFamily="sans-serif">WAVE BUDS 2</text>
          <text x="76" y="96" fill="#6b7280" fontSize="8" fontFamily="sans-serif">Active Noise Cancelling</text>
          {/* Product print on box */}
          <rect x="92" y="128" width="56" height="44" rx="18" fill="#1f2227" />
          <rect x="101" y="110" width="12" height="24" rx="6" fill="#2c3037" />
          <rect x="127" y="110" width="12" height="24" rx="6" fill="#2c3037" />
          <rect x="76" y="182" width="88" height="8" rx="2" fill="#f3f4f6" />
          <text x="120" y="188.5" textAnchor="middle" fill="#4b5563" fontSize="6.5" fontWeight="600" fontFamily="sans-serif">40H • IP54 • BLUETOOTH 5.3</text>
        </svg>
      );
    }
    // Frontal open case with two earbuds
    return (
      <svg viewBox="0 0 240 240" className={className} role="img" aria-label="JBL Wave Buds 2 Preto com estojo">
        <defs>
          <linearGradient id={`${uid}-case`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a3f47" />
            <stop offset="50%" stopColor="#1f2227" />
            <stop offset="100%" stopColor="#111216" />
          </linearGradient>
          <linearGradient id={`${uid}-bud`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#464b54" />
            <stop offset="100%" stopColor="#141619" />
          </linearGradient>
          <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="120" cy="196" rx="74" ry="12" fill={`url(#${uid}-shadow)`} />
        {/* Open case shell */}
        <rect x="64" y="114" width="112" height="78" rx="34" fill={`url(#${uid}-case)`} />
        {/* Open lid */}
        <path d="M68 116 C68 62 172 62 172 116 Z" fill="#181a1f" stroke="#2f333a" strokeWidth="1.5" />
        <ellipse cx="120" cy="116" rx="51" ry="18" fill="#0d0e11" />
        {/* Left earbud */}
        <ellipse cx="95" cy="94" rx="18" ry="15" fill={`url(#${uid}-bud)`} />
        <rect x="86" y="96" width="13" height="36" rx="6.5" fill={`url(#${uid}-bud)`} />
        <circle cx="84" cy="92" r="7" fill="#0c0d10" />
        <text x="95" y="97" textAnchor="middle" fill="#a1a1aa" fontSize="5" fontWeight="700" fontFamily="sans-serif">JBL</text>
        {/* Right earbud */}
        <ellipse cx="145" cy="94" rx="18" ry="15" fill={`url(#${uid}-bud)`} />
        <rect x="141" y="96" width="13" height="36" rx="6.5" fill={`url(#${uid}-bud)`} />
        <circle cx="156" cy="92" r="7" fill="#0c0d10" />
        <text x="145" y="97" textAnchor="middle" fill="#a1a1aa" fontSize="5" fontWeight="700" fontFamily="sans-serif">JBL</text>
        {/* Specular highlight & logo */}
        <path d="M74 142 Q120 148 166 142" stroke="#525864" strokeWidth="1" fill="none" opacity="0.4" />
        <circle cx="120" cy="154" r="2.2" fill="#d4d4d8" opacity="0.85" />
        <text x="120" y="172" textAnchor="middle" fill="#9ca3af" fontSize="12" fontWeight="700" letterSpacing="2" fontFamily="sans-serif">JBL</text>
      </svg>
    );
  }

  if (shape === 'tumbler') {
    if (angleIndex === 1) {
      // Top-down FlowState 3-position lid view
      return (
        <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Tampa 3 posições Stanley Quencher">
          <defs>
            <radialGradient id={`${uid}-lid`} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </radialGradient>
            <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="120" cy="126" r="78" fill={`url(#${uid}-shadow)`} />
          <circle cx="120" cy="118" r="70" fill="#94a3b8" />
          <circle cx="120" cy="118" r="64" fill={`url(#${uid}-lid)`} />
          <circle cx="120" cy="118" r="52" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />
          {/* Rotating cover */}
          <path d="M120 68 L138 118 A18 18 0 0 1 102 118 Z" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
          {/* Straw hole */}
          <circle cx="120" cy="118" r="9" fill="#334155" />
          <circle cx="120" cy="118" r="6" fill="#e2e8f0" />
          {/* Drink opening */}
          <rect x="108" y="148" width="24" height="10" rx="5" fill="#475569" />
          <text x="120" y="92" textAnchor="middle" fill="#64748b" fontSize="8" fontWeight="700" fontFamily="sans-serif">FLOWSTATE</text>
        </svg>
      );
    }
    if (angleIndex === 2) {
      // Tumbler silhouette with height & capacity diagram
      return (
        <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Dimensões Stanley Quencher 887ml">
          <defs>
            <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="35%" stopColor="#f1f5f9" />
              <stop offset="70%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          <rect x="106" y="24" width="6" height="44" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />
          <path d="M78 68 L142 68 L134 150 L86 150 Z" fill={`url(#${uid}-metal)`} stroke="#94a3b8" strokeWidth="1" />
          <path d="M88 150 L132 150 L129 202 C129 205 91 205 91 202 Z" fill={`url(#${uid}-metal)`} stroke="#94a3b8" strokeWidth="1" />
          <rect x="76" y="64" width="68" height="12" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
          <path d="M140 88 L158 88 C166 88 168 95 166 105 L160 142 C158 148 150 148 135 144" fill="none" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
          {/* Dimension line */}
          <line x1="184" y1="64" x2="184" y2="204" stroke="#64748b" strokeWidth="1" />
          <line x1="178" y1="64" x2="190" y2="64" stroke="#64748b" strokeWidth="1" />
          <line x1="178" y1="204" x2="190" y2="204" stroke="#64748b" strokeWidth="1" />
          <text x="194" y="132" fill="#334155" fontSize="10" fontWeight="600" fontFamily="sans-serif">25 cm</text>
          <text x="194" y="146" fill="#64748b" fontSize="9" fontFamily="sans-serif">887 ml</text>
        </svg>
      );
    }
    // Primary / Box view (clean studio shot)
    return (
      <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Copo Térmico Stanley Quencher Frost 887ml">
        <defs>
          <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d4d8dd" />
            <stop offset="28%" stopColor="#f8fafc" />
            <stop offset="62%" stopColor="#e6eaef" />
            <stop offset="100%" stopColor="#aeb5bf" />
          </linearGradient>
          <linearGradient id={`${uid}-handle`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="114" cy="212" rx="52" ry="9" fill={`url(#${uid}-shadow)`} />
        {/* Straw */}
        <rect x="108" y="20" width="7" height="48" rx="3.5" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" transform="rotate(-4 111 44)" />
        {/* Handle */}
        <path d="M148 86 L170 86 C181 86 184 95 182 106 L175 144 C173 152 164 152 142 146" fill="none" stroke={`url(#${uid}-handle)`} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M148 86 L170 86 C181 86 184 95 182 106 L175 144 C173 152 164 152 142 146" fill="none" stroke="#64748b" strokeWidth="1.2" opacity="0.35" strokeLinecap="round" />
        {/* Upper tapered body */}
        <path d="M76 66 L152 66 L144 156 L84 156 Z" fill={`url(#${uid}-body)`} />
        {/* Lower cup-holder base */}
        <path d="M88 156 L140 156 L136 206 C136 210 92 210 92 206 Z" fill={`url(#${uid}-body)`} />
        {/* Stainless rim */}
        <rect x="75" y="66" width="78" height="6" rx="2" fill="#94a3b8" />
        {/* Lid */}
        <rect x="73" y="56" width="82" height="12" rx="4" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1" />
        <rect x="86" y="51" width="56" height="6" rx="3" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
        {/* Specular highlight */}
        <rect x="92" y="76" width="9" height="74" rx="4.5" fill="#ffffff" opacity="0.55" />
        {/* Subtle engraved Stanley logo */}
        <text x="114" y="114" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700" letterSpacing="1.6" fontFamily="sans-serif">STANLEY</text>
        <line x1="99" y1="119" x2="129" y2="119" stroke="#94a3b8" strokeWidth="1" />
        {angleIndex === 3 && (
          <g>
            <rect x="150" y="168" width="54" height="36" rx="3" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
            <text x="177" y="185" textAnchor="middle" fill="#334155" fontSize="7" fontWeight="700" fontFamily="sans-serif">ORIGINAL</text>
            <text x="177" y="196" textAnchor="middle" fill="#64748b" fontSize="6" fontFamily="sans-serif">887 ML</text>
          </g>
        )}
      </svg>
    );
  }

  if (shape === 'watch') {
    if (angleIndex === 2) {
      // Side slim profile + battery note
      return (
        <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Espessura fina Xiaomi Band 9 Active">
          <defs>
            <linearGradient id={`${uid}-band`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#18181b" />
              <stop offset="50%" stopColor="#3f3f46" />
              <stop offset="100%" stopColor="#18181b" />
            </linearGradient>
          </defs>
          <rect x="110" y="28" width="14" height="184" rx="7" fill={`url(#${uid}-band)`} />
          <rect x="104" y="72" width="24" height="94" rx="10" fill="#27272a" stroke="#52525b" strokeWidth="1.5" />
          <rect x="102" y="76" width="4" height="86" rx="2" fill="#09090b" />
          {/* Callouts */}
          <line x1="142" y1="74" x2="142" y2="164" stroke="#64748b" strokeWidth="1" />
          <text x="150" y="114" fill="#1f2937" fontSize="10" fontWeight="700" fontFamily="sans-serif">9,99 mm</text>
          <text x="150" y="128" fill="#64748b" fontSize="9" fontFamily="sans-serif">16,5 g · 18 dias</text>
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Xiaomi Smart Band 9 Active Preta">
        <defs>
          <linearGradient id={`${uid}-strap`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#171717" />
            <stop offset="35%" stopColor="#32353c" />
            <stop offset="100%" stopColor="#141416" />
          </linearGradient>
          <linearGradient id={`${uid}-screen`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#111827" />
            <stop offset="100%" stopColor="#030712" />
          </linearGradient>
          <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="120" cy="212" rx="44" ry="8" fill={`url(#${uid}-shadow)`} />
        {/* Top & bottom strap */}
        <path d="M96 24 L144 24 L149 78 L91 78 Z" fill={`url(#${uid}-strap)`} rx="10" />
        <path d="M91 162 L149 162 L144 210 C144 212 96 212 96 210 Z" fill={`url(#${uid}-strap)`} />
        {/* Watch holes */}
        <circle cx="120" cy="184" r="2.2" fill="#09090b" />
        <circle cx="120" cy="195" r="2.2" fill="#09090b" />
        {/* Watch casing */}
        <rect x="78" y="64" width="84" height="112" rx="22" fill="#27272a" stroke="#52525b" strokeWidth="1.5" />
        {/* Display */}
        <rect x="85" y="71" width="70" height="98" rx="16" fill={`url(#${uid}-screen)`} />
        {/* Clean watch UI */}
        <text x="120" y="106" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="700" fontFamily="sans-serif">09</text>
        <text x="120" y="130" textAnchor="middle" fill="#38bdf8" fontSize="24" fontWeight="700" fontFamily="sans-serif">41</text>
        <text x="120" y="148" textAnchor="middle" fill="#9ca3af" fontSize="7.5" fontWeight="600" fontFamily="sans-serif">
          {angleIndex === 1 ? '128 BPM • 98%' : 'QUA 23 • 84%'}
        </text>
        {/* Subtle glass sheen */}
        <path d="M88 86 L124 72 L140 72 L88 102 Z" fill="#ffffff" opacity="0.06" />
        {angleIndex === 3 && (
          <g>
            <rect x="150" y="168" width="56" height="32" rx="3" fill="#ffffff" stroke="#d1d5db" strokeWidth="1" />
            <text x="178" y="182" textAnchor="middle" fill="#ea580c" fontSize="7" fontWeight="700" fontFamily="sans-serif">XIAOMI</text>
            <text x="178" y="193" textAnchor="middle" fill="#4b5563" fontSize="6" fontFamily="sans-serif">5 ATM • LACRADO</text>
          </g>
        )}
      </svg>
    );
  }

  if (shape === 'speaker') {
    return (
      <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Caixa de som JBL Go 4 Preta">
        <defs>
          <linearGradient id={`${uid}-shell`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#32363d" />
            <stop offset="55%" stopColor="#1e2025" />
            <stop offset="100%" stopColor="#121317" />
          </linearGradient>
          <pattern id={`${uid}-mesh`} width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.9" fill="#0f1013" opacity="0.55" />
            <circle cx="5" cy="5" r="0.9" fill="#4b5563" opacity="0.28" />
          </pattern>
          <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="120" cy="186" rx="82" ry="12" fill={`url(#${uid}-shadow)`} />
        {/* Woven loop strap on left */}
        <path d="M52 94 C28 94 26 146 52 146" fill="none" stroke="#27272a" strokeWidth="10" strokeLinecap="round" />
        <path d="M52 94 C28 94 26 146 52 146" fill="none" stroke="#ea580c" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
        {/* Main rectangular speaker body */}
        <rect x="46" y="74" width="148" height="106" rx="22" fill={`url(#${uid}-shell)`} />
        <rect x="52" y="80" width="136" height="94" rx="18" fill={`url(#${uid}-mesh)`} />
        {/* Side buttons subtle silhouette on top */}
        <rect x="78" y="70" width="16" height="4" rx="2" fill="#3f434a" />
        <rect x="102" y="70" width="16" height="4" rx="2" fill="#3f434a" />
        <rect x="126" y="70" width="16" height="4" rx="2" fill="#3f434a" />
        {/* Front JBL emblem */}
        <rect x="88" y="106" width="64" height="36" rx="4" fill="#17191d" stroke="#2f333a" strokeWidth="1" />
        <text x="120" y="131" textAnchor="middle" fill="#e5e7eb" fontSize="20" fontWeight="700" letterSpacing="1" fontFamily="sans-serif">JBL</text>
        <line x1="88" y1="146" x2="152" y2="146" stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round" />
        {angleIndex === 2 && (
          <text x="120" y="206" textAnchor="middle" fill="#4b5563" fontSize="9.5" fontWeight="600" fontFamily="sans-serif">IP67 · 4,2W RMS · 7H + 2H</text>
        )}
      </svg>
    );
  }

  if (shape === 'perfume') {
    return (
      <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Kit Presente Floratta Red O Boticário">
        <defs>
          <linearGradient id={`${uid}-bottle`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9f1239" />
            <stop offset="55%" stopColor="#be123c" />
            <stop offset="100%" stopColor="#fecdd3" />
          </linearGradient>
          <linearGradient id={`${uid}-tin`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#881337" />
            <stop offset="40%" stopColor="#be123c" />
            <stop offset="100%" stopColor="#7f1d1d" />
          </linearGradient>
          <linearGradient id={`${uid}-cream`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f1f5f9" />
            <stop offset="60%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#e2e8f0" />
          </linearGradient>
          <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="120" cy="204" rx="84" ry="11" fill={`url(#${uid}-shadow)`} />
        {/* Red gift tin behind */}
        <rect x="44" y="54" width="84" height="142" rx="10" fill={`url(#${uid}-tin)`} />
        <rect x="42" y="52" width="88" height="18" rx="6" fill="#9f1239" />
        <text x="86" y="106" textAnchor="middle" fill="#ffe4e6" fontSize="9.5" fontWeight="700" letterSpacing="1.5" fontFamily="sans-serif">FLORATTA</text>
        <text x="86" y="118" textAnchor="middle" fill="#fda4af" fontSize="7" fontFamily="sans-serif">O BOTICÁRIO</text>
        {/* Cream tube right */}
        <path d="M150 96 L192 96 L186 184 L156 184 Z" fill={`url(#${uid}-cream)`} stroke="#e2e8f0" strokeWidth="1" />
        <rect x="161" y="184" width="20" height="14" rx="3" fill="#be123c" />
        <rect x="150" y="92" width="42" height="5" rx="1" fill="#e2e8f0" />
        <text x="171" y="138" textAnchor="middle" fill="#9f1239" fontSize="6.5" fontWeight="700" fontFamily="sans-serif">RED</text>
        <text x="171" y="148" textAnchor="middle" fill="#64748b" fontSize="5.5" fontFamily="sans-serif">200 ml</text>
        {/* Perfume bottle front center */}
        <rect x="92" y="112" width="54" height="84" rx="16" fill={`url(#${uid}-bottle)`} stroke="#ffe4e6" strokeWidth="1" />
        <rect x="108" y="88" width="22" height="26" rx="5" fill="#d97706" />
        <rect x="112" y="82" width="14" height="8" rx="2" fill="#f59e0b" />
        <text x="119" y="152" textAnchor="middle" fill="#ffffff" fontSize="7" fontWeight="700" letterSpacing="0.8" fontFamily="sans-serif">FLORATTA</text>
        <text x="119" y="162" textAnchor="middle" fill="#ffe4e6" fontSize="6" fontFamily="sans-serif">RED • 75ml</text>
      </svg>
    );
  }

  // Power bank Baseus EnerFill FM11
  return (
    <svg viewBox="0 0 240 240" className={className} role="img" aria-label="Power Bank Magnético Baseus EnerFill FM11">
      <defs>
        <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#f3f4f6" />
          <stop offset="100%" stopColor="#d1d5db" />
        </linearGradient>
        <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="120" cy="202" rx="64" ry="10" fill={`url(#${uid}-shadow)`} />
      {/* Body */}
      <rect x="66" y="42" width="108" height="154" rx="20" fill={`url(#${uid}-body)`} stroke="#d1d5db" strokeWidth="1.5" />
      {/* Magnetic charging ring */}
      <circle cx="120" cy="108" r="32" fill="none" stroke="#9ca3af" strokeWidth="6" />
      <circle cx="120" cy="108" r="29" fill="none" stroke="#f9fafb" strokeWidth="1" opacity="0.7" />
      {/* Alignment magnet */}
      <rect x="117" y="148" width="6" height="16" rx="3" fill="#9ca3af" />
      {/* Bottom USB-C & LED */}
      <text x="120" y="182" textAnchor="middle" fill="#6b7280" fontSize="8.5" fontWeight="700" letterSpacing="1.6" fontFamily="sans-serif">BASEUS</text>
      {angleIndex === 2 && (
        <g>
          <line x1="186" y1="42" x2="186" y2="196" stroke="#64748b" strokeWidth="1" />
          <text x="193" y="118" fill="#1f2937" fontSize="9.5" fontWeight="600" fontFamily="sans-serif">104mm</text>
          <text x="193" y="131" fill="#64748b" fontSize="8.5" fontFamily="sans-serif">22,5W</text>
        </g>
      )}
      {angleIndex === 3 && (
        <g>
          <rect x="66" y="196" width="108" height="10" rx="2" fill="#e5e7eb" />
          <text x="120" y="203.5" textAnchor="middle" fill="#4b5563" fontSize="6" fontWeight="600" fontFamily="sans-serif">10.000mAh • USB-C PD INCLUSO</text>
        </g>
      )}
    </svg>
  );
}
