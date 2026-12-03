export default function Mascot({ message, size = 140, mood = "happy" }) {
  return (
    <div className="mascot">
      {message && (
        <p className="bubble" role="status" aria-live="polite">
          {message}
        </p>
      )}
      <svg
        className={`mascot-cat mood-${mood}`}
        width={size}
        height={size}
        viewBox="0 0 200 200"
        role="img"
        aria-label="Mocha, the Paw Beans cat mascot"
      >
        {/* tail */}
        <path d="M150 170 Q195 150 180 110" stroke="#B8682F" strokeWidth="14" fill="none" strokeLinecap="round" className="tail" />
        {/* body */}
        <ellipse cx="100" cy="160" rx="55" ry="35" fill="#D9894A" />
        {/* ears */}
        <path d="M45 75 L55 20 L90 55 Z" fill="#D9894A" />
        <path d="M155 75 L145 20 L110 55 Z" fill="#D9894A" />
        <path d="M55 62 L60 35 L78 54 Z" fill="#F4B9A8" />
        <path d="M145 62 L140 35 L122 54 Z" fill="#F4B9A8" />
        {/* head */}
        <circle cx="100" cy="90" r="55" fill="#E59A5B" />
        {/* stripes */}
        <path d="M100 38 L100 55 M85 40 L88 54 M115 40 L112 54" stroke="#B8682F" strokeWidth="5" strokeLinecap="round" />
        {/* eyes */}
        <g className="eyes">
          <ellipse cx="78" cy="88" rx="8" ry={mood === "excited" ? 11 : 9} fill="#2B1A12" />
          <ellipse cx="122" cy="88" rx="8" ry={mood === "excited" ? 11 : 9} fill="#2B1A12" />
          <circle cx="81" cy="84" r="2.5" fill="#fff" />
          <circle cx="125" cy="84" r="2.5" fill="#fff" />
        </g>
        {/* cheeks */}
        <circle cx="66" cy="108" r="7" fill="#F4B9A8" opacity="0.8" />
        <circle cx="134" cy="108" r="7" fill="#F4B9A8" opacity="0.8" />
        {/* nose and mouth */}
        <path d="M94 102 L106 102 L100 109 Z" fill="#C2566B" />
        <path d="M100 109 Q92 118 86 112 M100 109 Q108 118 114 112" stroke="#2B1A12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {/* whiskers */}
        <path d="M60 104 L30 98 M60 110 L30 114 M140 104 L170 98 M140 110 L170 114" stroke="#7A4A2A" strokeWidth="2" strokeLinecap="round" />
        {/* coffee cup */}
        <rect x="80" y="140" width="40" height="34" rx="6" fill="#FFF6EC" stroke="#3B2418" strokeWidth="3" />
        <path d="M120 148 Q133 150 120 164" stroke="#3B2418" strokeWidth="3" fill="none" />
        <path d="M92 155 a4 4 0 1 0 0.1 0 M108 155 a4 4 0 1 0 0.1 0 M100 163 a5 5 0 1 0 0.1 0" fill="#C8773A" />
        {/* paws */}
        <ellipse cx="78" cy="160" rx="10" ry="8" fill="#F0B07A" />
        <ellipse cx="122" cy="160" rx="10" ry="8" fill="#F0B07A" />
      </svg>
    </div>
  );
}
