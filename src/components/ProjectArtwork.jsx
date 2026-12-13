const PALETTES = [
  ['#38bdf8', '#818cf8'],
  ['#34d399', '#22d3ee'],
  ['#fb7185', '#f59e0b'],
  ['#a78bfa', '#f472b6'],
  ['#facc15', '#fb923c'],
  ['#2dd4bf', '#60a5fa'],
  ['#c084fc', '#4ade80'],
  ['#f97316', '#e879f9']
];

const hashString = (value) => [...value].reduce((hash, character) => (
  (hash * 31 + character.charCodeAt(0)) >>> 0
), 7);

const getScene = (tags = []) => {
  if (tags.some(tag => ['ai', 'gemini', 'gpt'].includes(tag))) return 'ai';
  if (tags.some(tag => ['game', 'gameboy', 'emulator', 'cards', '3d'].includes(tag))) return 'games';
  if (tags.includes('chrome-extension')) return 'extension';
  if (tags.some(tag => ['telegram-bot', 'automation', 'serverless'].includes(tag))) return 'automation';
  if (tags.some(tag => ['education', 'django'].includes(tag))) return 'education';
  if (tags.some(tag => ['photography', 'exif', 'video-editing', 'audio'].includes(tag))) return 'media';
  if (tags.some(tag => ['data-analysis', 'visualization', 'tree', 'anatomy'].includes(tag))) return 'data';
  if (tags.some(tag => ['github-api', 'pdf', 'encryption', 'library', 'sharedpreferences'].includes(tag))) return 'tools';
  return 'web';
};

const ArtworkScene = ({ scene, accent, secondary, seed }) => {
  if (scene === 'ai') {
    const nodes = [
      [173, 130], [267, 101], [369, 119], [463, 100],
      [210, 218], [318, 239], [426, 214], [503, 188]
    ];
    return (
      <g>
        {nodes.slice(0, 4).map(([x, y], index) => (
          <path key={`link-${index}`} d={`M${x} ${y} L${nodes[index + 4][0]} ${nodes[index + 4][1]}`} stroke={accent} strokeOpacity=".32" strokeWidth="2" />
        ))}
        {nodes.slice(0, 3).map(([x, y], index) => (
          <path key={`top-${index}`} d={`M${x} ${y} L${nodes[index + 1][0]} ${nodes[index + 1][1]}`} stroke="#cbd5e1" strokeOpacity=".2" strokeWidth="2" />
        ))}
        <circle cx="330" cy="169" r="52" fill={accent} fillOpacity=".08" />
        <circle cx="330" cy="169" r="32" fill="#111c31" stroke={accent} strokeWidth="2" />
        <circle cx="330" cy="169" r="12" fill={accent} />
        {nodes.map(([x, y], index) => (
          <g key={`node-${index}`}>
            <circle cx={x} cy={y} r={index % 3 === seed % 3 ? 9 : 6} fill={index % 2 ? secondary : accent} fillOpacity=".9" />
            <circle cx={x} cy={y} r="13" fill="none" stroke={index % 2 ? secondary : accent} strokeOpacity=".25" />
          </g>
        ))}
        <rect x="134" y="250" width="392" height="9" rx="4.5" fill="#fff" fillOpacity=".07" />
        <rect x="134" y="250" width={142 + (seed % 120)} height="9" rx="4.5" fill={accent} fillOpacity=".75" />
      </g>
    );
  }

  if (scene === 'games') {
    return (
      <g>
        <rect x="190" y="94" width="260" height="153" rx="24" fill="#151d2d" stroke="#64748b" strokeOpacity=".45" strokeWidth="2" />
        <rect x="215" y="112" width="210" height="116" rx="14" fill="#0b1220" stroke={accent} strokeOpacity=".65" />
        <rect x="229" y="126" width="182" height="87" rx="8" fill={accent} fillOpacity=".1" />
        <path d="M244 190 L275 165 L300 181 L336 143 L365 162 L396 137" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="365" cy="162" r="5" fill={secondary} />
        <rect x="118" y="156" width="62" height="10" rx="5" fill="#cbd5e1" />
        <rect x="144" y="130" width="10" height="62" rx="5" fill="#cbd5e1" />
        <circle cx="475" cy="147" r="11" fill={accent} />
        <circle cx="505" cy="174" r="11" fill={secondary} />
        <circle cx="460" cy="202" r="7" fill="#cbd5e1" fillOpacity=".7" />
        <circle cx="500" cy="218" r="7" fill="#cbd5e1" fillOpacity=".7" />
      </g>
    );
  }

  if (scene === 'extension') {
    return (
      <g>
        <rect x="130" y="102" width="380" height="151" rx="13" fill="#101827" stroke="#64748b" strokeOpacity=".55" />
        <rect x="130" y="102" width="380" height="29" rx="13" fill="#1e293b" />
        <path d="M130 118 Q130 102 146 102 H494 Q510 102 510 118 V131 H130Z" fill="#1e293b" />
        {[0, 1, 2].map(index => <circle key={index} cx={151 + index * 17} cy="116" r="4" fill={index === 0 ? accent : '#94a3b8'} fillOpacity=".85" />)}
        <rect x="208" y="110" width="206" height="12" rx="6" fill="#0b1220" />
        <rect x="159" y="145" width="212" height="13" rx="6" fill="#94a3b8" fillOpacity=".32" />
        <rect x="159" y="169" width="176" height="9" rx="4" fill="#94a3b8" fillOpacity=".2" />
        <rect x="159" y="190" width="191" height="9" rx="4" fill="#94a3b8" fillOpacity=".2" />
        <rect x="385" y="142" width="105" height="94" rx="10" fill={accent} fillOpacity=".17" stroke={accent} strokeOpacity=".75" />
        <path d="M403 163 H470 M403 180 H457 M403 197 H464" stroke={secondary} strokeWidth="5" strokeLinecap="round" />
        <circle cx="471" cy="218" r="6" fill={accent} />
      </g>
    );
  }

  if (scene === 'automation') {
    const steps = [
      { x: 156, y: 145, label: '01' },
      { x: 281, y: 194, label: '02' },
      { x: 411, y: 132, label: '03' },
      { x: 500, y: 206, label: '04' }
    ];
    return (
      <g>
        <path d="M205 160 C239 160 239 202 268 202 M338 192 C369 192 374 145 398 145 M467 151 C489 151 489 195 493 195" fill="none" stroke={accent} strokeOpacity=".65" strokeWidth="3" strokeDasharray="7 7" />
        {steps.map((step, index) => (
          <g key={step.label} transform={`translate(${step.x} ${step.y})`}>
            <rect x="-32" y="-25" width="64" height="50" rx="12" fill="#151d2d" stroke={index % 2 ? secondary : accent} strokeOpacity=".75" strokeWidth="2" />
            <circle cx="0" cy="-2" r="8" fill={index % 2 ? secondary : accent} fillOpacity=".9" />
            <text x="0" y="17" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">{step.label}</text>
          </g>
        ))}
        <rect x="216" y="235" width="208" height="25" rx="12" fill={accent} fillOpacity=".12" />
        <circle cx="233" cy="247" r="4" fill={accent} />
        <path d="M246 247 H397" stroke="#cbd5e1" strokeOpacity=".45" strokeWidth="4" strokeLinecap="round" />
      </g>
    );
  }

  if (scene === 'education') {
    return (
      <g>
        <path d="M150 123 Q235 93 316 126 V244 Q235 211 150 241Z" fill="#162137" stroke={accent} strokeOpacity=".75" strokeWidth="2" />
        <path d="M316 126 Q397 93 482 123 V241 Q397 211 316 244Z" fill="#111b2d" stroke={secondary} strokeOpacity=".75" strokeWidth="2" />
        <path d="M316 126 V244" stroke="#94a3b8" strokeOpacity=".55" strokeWidth="2" />
        {[0, 1, 2, 3].map(index => (
          <g key={index}>
            <path d={`M176 ${149 + index * 21} Q235 ${134 + index * 21} 286 ${151 + index * 21}`} fill="none" stroke="#cbd5e1" strokeOpacity=".4" strokeWidth="4" strokeLinecap="round" />
            <path d={`M345 ${151 + index * 21} Q396 ${134 + index * 21} 456 ${149 + index * 21}`} fill="none" stroke={index === seed % 4 ? accent : '#cbd5e1'} strokeOpacity={index === seed % 4 ? '.85' : '.4'} strokeWidth="4" strokeLinecap="round" />
          </g>
        ))}
        <path d="M276 116 L296 101 L316 116" fill="none" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
      </g>
    );
  }

  if (scene === 'media') {
    if (seed % 2 === 0) {
      return (
        <g>
          <rect x="153" y="96" width="334" height="156" rx="16" fill="#111b2d" stroke="#64748b" strokeOpacity=".55" />
          <rect x="168" y="111" width="189" height="126" rx="10" fill={accent} fillOpacity=".12" />
          <circle cx="262" cy="174" r="40" fill="#0b1220" stroke={accent} strokeWidth="4" />
          <circle cx="262" cy="174" r="24" fill="none" stroke={secondary} strokeWidth="5" />
          <circle cx="262" cy="174" r="8" fill={accent} />
          <rect x="375" y="119" width="94" height="10" rx="5" fill="#cbd5e1" fillOpacity=".4" />
          <rect x="375" y="143" width="68" height="8" rx="4" fill={accent} fillOpacity=".75" />
          <rect x="375" y="164" width="80" height="8" rx="4" fill="#cbd5e1" fillOpacity=".25" />
          <path d="M377 207 H391 L399 188 L412 225 L425 197 L437 211 H465" fill="none" stroke={secondary} strokeWidth="3" strokeLinejoin="round" />
        </g>
      );
    }

    return (
      <g>
        <rect x="136" y="111" width="368" height="130" rx="15" fill="#111b2d" stroke="#64748b" strokeOpacity=".55" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(index => {
          const height = 18 + ((seed * (index + 5)) % 54);
          return <rect key={index} x={159 + index * 23} y={176 - height / 2} width="9" height={height} rx="4.5" fill={index % 3 === 0 ? secondary : accent} fillOpacity={index % 2 ? '.8' : '.45'} />;
        })}
        <circle cx="181" cy="215" r="5" fill={accent} />
        <path d="M196 215 H456" stroke="#cbd5e1" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />
      </g>
    );
  }

  if (scene === 'data') {
    const points = [
      [160, 205], [232, 142], [296, 187], [371, 122], [450, 181], [504, 132]
    ];
    return (
      <g>
        {points.slice(0, -1).map(([x, y], index) => (
          <path key={index} d={`M${x} ${y} L${points[index + 1][0]} ${points[index + 1][1]}`} stroke={accent} strokeOpacity=".4" strokeWidth="2" />
        ))}
        {points.map(([x, y], index) => (
          <g key={index}>
            <circle cx={x} cy={y} r={index === seed % points.length ? 17 : 11} fill={index % 2 ? secondary : accent} fillOpacity=".2" />
            <circle cx={x} cy={y} r="5" fill={index % 2 ? secondary : accent} />
          </g>
        ))}
        <rect x="151" y="235" width="374" height="11" rx="5.5" fill="#fff" fillOpacity=".07" />
        {[0, 1, 2, 3, 4].map(index => (
          <rect key={index} x={160 + index * 74} y={253 - ((seed + index * 23) % 40)} width="34" height={20 + ((seed + index * 23) % 40)} rx="5" fill={index % 2 ? secondary : accent} fillOpacity=".75" />
        ))}
      </g>
    );
  }

  if (scene === 'tools') {
    return (
      <g>
        <rect x="139" y="100" width="364" height="151" rx="14" fill="#0b1220" stroke="#64748b" strokeOpacity=".55" />
        <rect x="139" y="100" width="364" height="29" rx="14" fill="#1e293b" />
        <path d="M139 116 Q139 100 155 100 H487 Q503 100 503 116 V129 H139Z" fill="#1e293b" />
        <circle cx="158" cy="114" r="4" fill={accent} />
        <circle cx="173" cy="114" r="4" fill={secondary} />
        <circle cx="188" cy="114" r="4" fill="#cbd5e1" fillOpacity=".55" />
        {[0, 1, 2, 3].map(index => (
          <g key={index}>
            <text x="164" y={158 + index * 23} fill={secondary} fontSize="12" fontFamily="monospace">{String(index + 1).padStart(2, '0')}</text>
            <rect x="197" y={148 + index * 23} width={110 + ((seed + index * 37) % 100)} height="8" rx="4" fill={index === seed % 4 ? accent : '#cbd5e1'} fillOpacity={index === seed % 4 ? '.8' : '.32'} />
            <rect x={323 + ((seed + index * 19) % 35)} y={148 + index * 23} width={72 + ((seed + index * 13) % 75)} height="8" rx="4" fill={secondary} fillOpacity=".48" />
          </g>
        ))}
        <path d="M450 151 L462 163 L450 175 M478 151 L466 163 L478 175" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  }

  return (
    <g>
      <rect x="143" y="101" width="353" height="154" rx="14" fill="#111b2d" stroke="#64748b" strokeOpacity=".5" />
      <rect x="143" y="101" width="353" height="28" rx="14" fill="#1e293b" />
      <path d="M143 115 Q143 101 157 101 H482 Q496 101 496 115 V129 H143Z" fill="#1e293b" />
      <circle cx="161" cy="115" r="4" fill={accent} />
      <circle cx="176" cy="115" r="4" fill="#cbd5e1" fillOpacity=".5" />
      <rect x="158" y="144" width="103" height="96" rx="9" fill={accent} fillOpacity=".15" />
      <circle cx="210" cy="183" r="22" fill="none" stroke={accent} strokeWidth="3" />
      <path d="M177 220 Q210 197 243 220" fill="none" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
      <rect x="277" y="145" width="196" height="41" rx="8" fill="#fff" fillOpacity=".05" />
      <rect x="291" y="156" width={84 + (seed % 60)} height="7" rx="3.5" fill={accent} fillOpacity=".78" />
      <rect x="291" y="169" width="145" height="5" rx="2.5" fill="#cbd5e1" fillOpacity=".25" />
      <rect x="277" y="196" width="88" height="44" rx="8" fill={secondary} fillOpacity=".16" />
      <rect x="375" y="196" width="98" height="44" rx="8" fill={accent} fillOpacity=".12" />
      <path d={`M290 226 L${305 + (seed % 20)} 214 L${323 + (seed % 17)} 228 L347 207`} fill="none" stroke={secondary} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="397" cy="218" r="10" fill={accent} fillOpacity=".7" />
      <circle cx="432" cy="218" r="10" fill={secondary} fillOpacity=".7" />
    </g>
  );
};

const ProjectArtwork = ({ project, title, className = '' }) => {
  const seed = hashString(project.id);
  const [accent, secondary] = PALETTES[seed % PALETTES.length];
  const scene = getScene(project.tags);
  const titleLabel = (title || project.title?.en || project.id).replace(/\s+/g, ' ').trim();
  const displayTitle = titleLabel.length > 29 ? `${titleLabel.slice(0, 27)}…` : titleLabel;
  const artworkId = `project-art-${project.id}`;

  return (
    <svg
      viewBox="0 0 640 360"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={titleLabel}
      className={className}
    >
      <defs>
        <linearGradient id={`${artworkId}-background`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b1220" />
          <stop offset="1" stopColor={seed % 2 ? '#18243a' : '#17172e'} />
        </linearGradient>
        <linearGradient id={`${artworkId}-glow`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={accent} stopOpacity=".4" />
          <stop offset="1" stopColor={secondary} stopOpacity=".05" />
        </linearGradient>
        <pattern id={`${artworkId}-grid`} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#cbd5e1" strokeOpacity=".045" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="640" height="360" fill={`url(#${artworkId}-background)`} />
      <circle cx={seed % 2 ? '555' : '90'} cy={seed % 3 ? '76' : '276'} r="180" fill={`url(#${artworkId}-glow)`} />
      <rect width="640" height="360" fill={`url(#${artworkId}-grid)`} />
      <rect x="42" y="32" width="556" height="296" rx="20" fill="#080d18" fillOpacity=".55" stroke="#cbd5e1" strokeOpacity=".15" />
      <path d="M62 32 H578 Q598 32 598 52 V75 H42 V52 Q42 32 62 32Z" fill="#ffffff" fillOpacity=".045" />
      <circle cx="64" cy="54" r="5" fill="#fb7185" fillOpacity=".9" />
      <circle cx="82" cy="54" r="5" fill="#fbbf24" fillOpacity=".9" />
      <circle cx="100" cy="54" r="5" fill="#34d399" fillOpacity=".9" />
      <rect x="130" y="48" width={180 + (seed % 90)} height="11" rx="5.5" fill="#cbd5e1" fillOpacity=".13" />
      <circle cx={565 - (seed % 24)} cy="54" r="6" fill={accent} fillOpacity=".85" />
      <ArtworkScene scene={scene} accent={accent} secondary={secondary} seed={seed} />
      <path d="M42 271 H598 V308 Q598 328 578 328 H62 Q42 328 42 308Z" fill="#080d18" fillOpacity=".68" />
      <text x="66" y="297" fill="#f8fafc" fontSize="16" fontWeight="600" fontFamily="system-ui, sans-serif">
        {displayTitle}
      </text>
      <text x="66" y="316" fill={accent} fontSize="9" letterSpacing="2" fontFamily="monospace">
        {project.id.toUpperCase()}
      </text>
      <circle cx="571" cy="299" r="11" fill={accent} fillOpacity=".17" stroke={accent} strokeOpacity=".7" />
      <path d="M567 299 H575 M571 295 V303" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
};

export default ProjectArtwork;
