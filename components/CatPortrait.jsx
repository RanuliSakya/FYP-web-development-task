// A simple drawn cat face. Colours and markings change per cat.
export default function CatPortrait({ fur, accent, eyes = "#2B1A12", pattern = "plain", whiskers = "#7A4A2A", name }) {
  return (
    <svg viewBox="0 0 200 180" className="cat-portrait" role="img" aria-label={`Drawing of ${name}`}>
      {/* ears */}
      <path d="M40 80 L52 18 L92 58 Z" fill={pattern === "siamese" ? accent : fur} />
      <path d="M160 80 L148 18 L108 58 Z" fill={pattern === "siamese" || pattern === "calico" ? accent : fur} />
      <path d="M52 66 L57 36 L77 56 Z" fill="#F4B9A8" />
      <path d="M148 66 L143 36 L123 56 Z" fill="#F4B9A8" />

      {/* head */}
      <circle cx="100" cy="100" r="62" fill={fur} />

      {/* markings */}
      {pattern === "tabby" && (
        <path d="M100 42 L100 62 M84 45 L88 60 M116 45 L112 60 M44 98 L60 100 M44 110 L60 108 M156 98 L140 100 M156 110 L140 108" stroke={accent} strokeWidth="5" strokeLinecap="round" />
      )}
      {pattern === "tuxedo" && <path d="M100 70 Q60 110 72 150 Q100 166 128 150 Q140 110 100 70 Z" fill={accent} />}
      {pattern === "calico" && (
        <>
          <path d="M100 38 Q60 40 48 80 Q70 88 96 70 Z" fill={accent} />
          <path d="M150 104 Q160 140 128 156 Q120 130 150 104 Z" fill="#2B1A12" />
        </>
      )}
      {pattern === "siamese" && <ellipse cx="100" cy="118" rx="34" ry="30" fill={accent} />}
      {pattern === "patch" && <circle cx="124" cy="90" r="20" fill={accent} />}

      {/* eyes */}
      <g className="eyes">
        <ellipse cx="76" cy="96" rx="10" ry="11" fill={eyes} />
        <ellipse cx="124" cy="96" rx="10" ry="11" fill={eyes} />
        <ellipse cx="76" cy="97" rx="3.5" ry="8" fill="#1a0f0a" />
        <ellipse cx="124" cy="97" rx="3.5" ry="8" fill="#1a0f0a" />
        <circle cx="79" cy="91" r="2.5" fill="#fff" />
        <circle cx="127" cy="91" r="2.5" fill="#fff" />
      </g>

      {/* nose, mouth, whiskers */}
      <path d="M94 114 L106 114 L100 121 Z" fill="#C2566B" />
      <path d="M100 121 Q93 129 87 124 M100 121 Q107 129 113 124" stroke="#2B1A12" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M62 116 L28 110 M62 122 L30 128 M138 116 L172 110 M138 122 L170 128" stroke={whiskers} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
