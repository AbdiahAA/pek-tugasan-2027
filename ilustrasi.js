/* Ilustrasi kartun SVG bagi setiap jenis tugasan. Semua dilukis dengan kod — tiada fail gambar luar. */
(function () {
  const O = '#2b2140'; // warna garis
  const S = `stroke="${O}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
  const s2 = `stroke="${O}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;

  // Watak guru kartun. hijab=true untuk guru bertudung.
  function person(x, y, k, o) {
    o = o || {};
    const shirt = o.shirt || '#4a7bd8', skin = o.skin || '#f2c9a0', hair = o.hair || '#3a2a28';
    const hij = o.hijab ? `<path d="M-17 -40 Q-19 -66 0 -68 Q19 -66 17 -40 Q20 -22 12 -16 L-12 -16 Q-20 -22 -17 -40Z" fill="${o.hijab}" ${S}/>` : '';
    const hr = o.hijab ? '' : `<path d="M-14 -50 Q-15 -66 0 -66 Q15 -66 14 -50 Q8 -58 0 -56 Q-8 -58 -14 -50Z" fill="${hair}" ${S}/>`;
    const glasses = o.glasses ? `<circle cx="-5" cy="-47" r="4" fill="none" ${s2}/><circle cx="6" cy="-47" r="4" fill="none" ${s2}/><path d="M-1 -47 H2" ${s2}/>` : '';
    const arm = o.wave ? `<path d="M13 -10 Q26 -22 24 -38" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M13 -10 Q26 -22 24 -38" fill="none" stroke="${shirt}" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="-40" r="4.5" fill="${skin}" ${s2}/>` : '';
    return `<g transform="translate(${x},${y}) scale(${k})">
      <path d="M-20 22 Q-21 -8 -12 -14 L12 -14 Q21 -8 20 22Z" fill="${shirt}" ${S}/>
      ${o.tie ? `<path d="M0 -13 L-3 -4 L0 8 L3 -4Z" fill="${o.tie}" ${s2}/>` : ''}
      ${hij}
      <ellipse cx="0" cy="-46" rx="13" ry="14" fill="${skin}" ${S}/>
      ${hr}${glasses}
      <circle cx="-5" cy="-46" r="1.6" fill="${O}"/><circle cx="6" cy="-46" r="1.6" fill="${O}"/>
      <path d="M-4 -39 Q1 -35 6 -39" fill="none" ${s2}/>
      <circle cx="-9" cy="-41" r="2.2" fill="#ff9a9a" opacity=".6"/><circle cx="10" cy="-41" r="2.2" fill="#ff9a9a" opacity=".6"/>
      ${arm}
    </g>`;
  }
  const star = (x, y, r, c) => `<path d="M${x} ${y - r} L${x + r * .3} ${y - r * .3} L${x + r} ${y} L${x + r * .3} ${y + r * .3} L${x} ${y + r} L${x - r * .3} ${y + r * .3} L${x - r} ${y} L${x - r * .3} ${y - r * .3}Z" fill="${c || '#ffe27a'}"/>`;
  const cloud = (x, y, k) => `<g transform="translate(${x},${y}) scale(${k || 1})" opacity=".95"><path d="M0 0 Q0 -12 12 -12 Q16 -22 28 -18 Q38 -24 44 -12 Q56 -12 56 0Z" fill="#fff"/></g>`;
  const book = (x, y, w, h, c, r) => `<g transform="translate(${x},${y}) rotate(${r || 0})"><rect x="0" y="0" width="${w}" height="${h}" rx="2" fill="${c}" ${S}/><path d="M4 0 V${h}" ${s2} opacity=".5"/><rect x="${w * .35}" y="${h * .2}" width="${w * .45}" height="${h * .12}" fill="#fff" opacity=".7"/></g>`;

  // Latar: langit + tanah + hiasan
  const BG = {
    day: ['#8fd3ff', '#d9f2ff', '#9ad16b', '#6fae47'],
    warm: ['#ffc58a', '#ffe8c4', '#e2b77b', '#c99657'],
    indoor: ['#ffe9c7', '#fff6e6', '#d7a46e', '#b98552'],
    lab: ['#c9f0ee', '#eefbfa', '#9fc6c4', '#7aa9a6'],
    night: ['#5d4bb5', '#9c8be0', '#6a8f5a', '#4e7442'],
    pink: ['#ffc9de', '#fff0f6', '#e9a4c0', '#d184a5'],
    mint: ['#b9f0d2', '#eafff3', '#7cc79c', '#59a97c'],
  };
  function bg(k, ground) {
    const c = BG[k];
    const id = 'g' + k;
    let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs>
      <rect width="240" height="150" fill="url(#${id})"/>`;
    if (k === 'day' || k === 'mint' || k === 'warm') s += `<circle cx="205" cy="28" r="14" fill="#fff3a0"/>` + cloud(18, 34, .9) + cloud(130, 24, .7);
    if (k === 'night') s += star(30, 22, 5, '#fff') + star(200, 30, 4, '#fff') + star(120, 15, 3, '#fff') + `<circle cx="205" cy="26" r="11" fill="#fff6c9"/>`;
    if (k === 'indoor' || k === 'lab' || k === 'pink') s += `<rect x="16" y="14" width="56" height="40" rx="4" fill="#bfe6ff" ${s2}/><path d="M44 14 V54 M16 34 H72" ${s2}/>`;
    if (ground !== false) s += `<path d="M0 ${118} Q60 108 120 116 T240 112 V150 H0Z" fill="${c[2]}"/><path d="M0 132 Q80 124 160 132 T240 130 V150 H0Z" fill="${c[3]}"/>`;
    return s;
  }

  const F = {
    crown: () => bg('night') + `
      <path d="M70 108 L62 52 L92 78 L120 40 L148 78 L178 52 L170 108Z" fill="#ffd24a" ${S}/>
      <rect x="66" y="104" width="108" height="16" rx="4" fill="#f2b51f" ${S}/>
      <circle cx="120" cy="40" r="7" fill="#ff5470" ${S}/><circle cx="62" cy="52" r="6" fill="#53c6ff" ${S}/><circle cx="178" cy="52" r="6" fill="#53c6ff" ${S}/>
      <circle cx="96" cy="112" r="4" fill="#ff5470" ${s2}/><circle cx="120" cy="112" r="4" fill="#7be08a" ${s2}/><circle cx="144" cy="112" r="4" fill="#ff5470" ${s2}/>
      ${star(52, 34, 7)}${star(190, 82, 6)}${star(86, 30, 4)}`,
    meeting: () => bg('indoor') + `
      <rect x="150" y="16" width="70" height="44" rx="3" fill="#fff" ${S}/><path d="M158 48 L172 34 L184 42 L208 24" fill="none" stroke="#3aa76d" stroke-width="3"/>
      ${person(70, 96, .95, { shirt: '#5b8def', tie: '#e84a5f' })}${person(120, 92, .95, { shirt: '#f2a03d', hijab: '#8e5fd1' })}${person(170, 96, .95, { shirt: '#4bb37a', glasses: true })}
      <path d="M36 104 H204 L196 124 H44Z" fill="#a8693b" ${S}/>
      <rect x="62" y="98" width="22" height="7" fill="#fff" ${s2}/><rect x="150" y="98" width="22" height="7" fill="#fff" ${s2}/><circle cx="120" cy="101" r="5" fill="#fff" ${s2}/>`,
    money: () => bg('mint') + `
      <rect x="44" y="64" width="96" height="54" rx="6" fill="#7ad39a" ${S}/><circle cx="92" cy="91" r="14" fill="#c5f0d4" ${S}/><text x="92" y="97" text-anchor="middle" font-size="16" font-weight="800" fill="${O}" font-family="sans-serif">RM</text>
      <rect x="36" y="72" width="96" height="54" rx="6" fill="#62c486" ${S} opacity=".0"/>
      <ellipse cx="170" cy="112" rx="24" ry="8" fill="#f2b51f" ${S}/><ellipse cx="170" cy="104" rx="24" ry="8" fill="#ffd24a" ${S}/><ellipse cx="170" cy="96" rx="24" ry="8" fill="#f2b51f" ${S}/><ellipse cx="170" cy="88" rx="24" ry="8" fill="#ffd24a" ${S}/>
      <rect x="150" y="30" width="44" height="40" rx="4" fill="#fff" ${S}/><path d="M158 42 H186 M158 50 H186 M158 58 H176" ${s2}/>
      ${star(58, 40, 6)}${star(206, 60, 5)}`,
    store: () => bg('warm') + `
      <rect x="50" y="56" width="140" height="64" fill="#fff4dc" ${S}/>
      <path d="M44 40 H196 L190 60 H50Z" fill="#ff7a59" ${S}/><path d="M64 40 L60 60 M88 40 L86 60 M112 40 L112 60 M136 40 L138 60 M160 40 L164 60 M184 40 L188 60" ${s2}/>
      <rect x="66" y="76" width="44" height="44" fill="#9ad16b" ${S}/><rect x="130" y="74" width="44" height="26" fill="#bfe6ff" ${S}/>
      <circle cx="80" cy="70" r="0" />
      <path d="M134 100 H170" ${s2}/><circle cx="142" cy="90" r="6" fill="#ffd24a" ${s2}/><circle cx="160" cy="88" r="6" fill="#ff5470" ${s2}/>
      <path d="M80 96 Q88 84 96 96" fill="#f2b51f" ${s2}/>`,
    calendar: () => bg('day') + `
      <rect x="56" y="34" width="128" height="92" rx="8" fill="#fff" ${S}/><rect x="56" y="34" width="128" height="24" rx="8" fill="#ff5d6c" ${S}/>
      <circle cx="84" cy="34" r="5" fill="#fff" ${S}/><circle cx="156" cy="34" r="5" fill="#fff" ${S}/>
      ${[0, 1, 2, 3, 4].map(i => [0, 1, 2].map(j => `<rect x="${68 + i * 22}" y="${66 + j * 18}" width="16" height="12" rx="2" fill="${(i + j) % 4 === 0 ? '#ffd24a' : '#e8eefc'}" ${s2}/>`).join('')).join('')}
      <circle cx="190" cy="104" r="20" fill="#fff" ${S}/><path d="M190 92 V104 L199 110" ${S} fill="none"/>`,
    mosque: () => bg('night') + `
      <rect x="62" y="74" width="116" height="48" fill="#f6f0e2" ${S}/>
      <path d="M86 76 Q86 40 120 34 Q154 40 154 76Z" fill="#3fb58a" ${S}/><path d="M120 34 V22" ${S}/><path d="M116 22 Q124 18 122 12 Q130 18 120 24" fill="#ffd24a" ${s2}/>
      <rect x="38" y="52" width="16" height="70" fill="#f6f0e2" ${S}/><path d="M36 52 L46 34 L56 52Z" fill="#3fb58a" ${S}/>
      <rect x="186" y="52" width="16" height="70" fill="#f6f0e2" ${S}/><path d="M184 52 L194 34 L204 52Z" fill="#3fb58a" ${S}/>
      <path d="M108 122 V100 Q120 88 132 100 V122Z" fill="#8a5cc9" ${S}/>`,
    shield: () => bg('day') + `
      <path d="M120 22 L170 38 Q170 96 120 124 Q70 96 70 38Z" fill="#4a7bd8" ${S}/>
      <path d="M120 34 L158 46 Q158 90 120 112 Q82 90 82 46Z" fill="#6fa0ff" ${s2}/>
      <path d="M100 72 L115 88 L142 58" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      ${person(196, 120, .7, { shirt: '#3b4a8f', tie: '#ffd24a', wave: true })}`,
    health: () => bg('mint') + `
      <rect x="64" y="38" width="112" height="80" rx="12" fill="#fff" ${S}/><path d="M100 38 V28 H140 V38" fill="none" ${S}/>
      <path d="M110 56 H130 V70 H144 V90 H130 V104 H110 V90 H96 V70 H110Z" fill="#ff5470" ${S}/>
      <path d="M30 96 Q38 82 48 96 Q58 82 66 96 Q60 110 48 118 Q36 110 30 96Z" fill="#ff8fab" ${s2}/>
      <rect x="182" y="70" width="34" height="14" rx="7" fill="#ffd24a" ${s2}/><path d="M199 70 V84" ${s2}/>`,
    chat: () => bg('pink') + `
      ${person(80, 112, 1, { shirt: '#8e5fd1', hijab: '#f07aa8' })}${person(164, 114, 1, { shirt: '#4bb37a' })}
      <path d="M92 30 H150 Q158 30 158 38 V58 Q158 66 150 66 H118 L106 76 L108 66 H92 Q84 66 84 58 V38 Q84 30 92 30Z" fill="#fff" ${S}/>
      <circle cx="106" cy="48" r="3.5" fill="${O}"/><circle cx="121" cy="48" r="3.5" fill="${O}"/><circle cx="136" cy="48" r="3.5" fill="${O}"/>
      <path d="M190 24 Q190 16 198 16 H218 Q226 16 226 24 V36 Q226 44 218 44 H208 L200 52 V44 H198 Q190 44 190 36Z" fill="#ffd1e3" ${s2}/>
      <path d="M200 30 Q208 22 216 30 Q208 40 200 30" fill="#ff5470"/>`,
    tent: () => bg('night') + `
      <path d="M60 120 L120 40 L180 120Z" fill="#e8913a" ${S}/><path d="M120 40 L120 120" ${S}/><path d="M104 120 L120 82 L136 120Z" fill="#5a3a22" ${S}/>
      <path d="M120 40 V22" ${S}/><path d="M120 22 L140 28 L120 34Z" fill="#ff5470" ${s2}/>
      <path d="M190 120 L200 104 L210 120Z" fill="#ffd24a" ${s2}/><path d="M196 120 Q200 96 204 120" fill="#ff7a3a"/>
      <path d="M28 120 L40 80 L52 120Z" fill="#3a8a5b" ${s2}/><path d="M214 120 L224 90 L234 120Z" fill="#3a8a5b" ${s2}/>`,
    trophy: () => bg('day') + `
      <path d="M90 34 H150 V64 Q150 90 120 92 Q90 90 90 64Z" fill="#ffd24a" ${S}/>
      <path d="M90 42 Q66 42 70 62 Q74 76 92 76" fill="none" ${S}/><path d="M150 42 Q174 42 170 62 Q166 76 148 76" fill="none" ${S}/>
      <rect x="112" y="92" width="16" height="14" fill="#f2b51f" ${S}/><rect x="96" y="106" width="48" height="14" rx="3" fill="#a8693b" ${S}/>
      <path d="M108 50 L120 44 L132 50 L128 64 H112Z" fill="#fff6c9" opacity=".8"/>
      ${star(64, 30, 7)}${star(184, 30, 6)}${star(196, 90, 5)}${star(44, 90, 5)}
      <path d="M20 128 H220" stroke="#fff" stroke-width="3" stroke-dasharray="10 8"/>`,
    ball: () => bg('day') + `
      <circle cx="120" cy="78" r="36" fill="#fff" ${S}/>
      <path d="M120 58 L138 70 L131 91 H109 L102 70Z" fill="${O}"/>
      <path d="M120 58 V42 M138 70 L154 64 M131 91 L141 106 M109 91 L99 106 M102 70 L86 64" ${S}/>
      <path d="M30 120 H210" stroke="#fff" stroke-width="3"/><path d="M60 120 Q90 130 120 120" fill="none" stroke="#fff" stroke-width="2"/>
      <path d="M190 40 V110" ${S}/><path d="M190 40 L214 48 L190 56" fill="#ff5470" ${s2}/>`,
    palette: () => bg('pink') + `
      <path d="M120 30 Q182 30 186 72 Q188 96 160 94 Q142 92 146 108 Q150 124 120 124 Q60 124 56 78 Q54 30 120 30Z" fill="#f6e2c4" ${S}/>
      <circle cx="90" cy="58" r="9" fill="#ff5470" ${s2}/><circle cx="120" cy="48" r="9" fill="#ffd24a" ${s2}/><circle cx="152" cy="58" r="9" fill="#4a8dff" ${s2}/><circle cx="82" cy="88" r="9" fill="#3fb58a" ${s2}/>
      <circle cx="120" cy="98" r="10" fill="#fff4e4" ${s2}/>
      <path d="M180 120 L214 40" stroke="${O}" stroke-width="9" stroke-linecap="round"/><path d="M180 120 L214 40" stroke="#c98a4b" stroke-width="5" stroke-linecap="round"/><path d="M212 44 L220 28 L208 38Z" fill="#8e5fd1" ${s2}/>`,
    leaf: () => bg('mint') + `
      <path d="M120 120 V76" ${S}/>
      <path d="M120 80 Q78 80 70 44 Q112 38 120 80Z" fill="#4fbf6a" ${S}/><path d="M120 92 Q162 92 172 54 Q128 48 120 92Z" fill="#7ad36b" ${S}/>
      <path d="M94 56 Q108 66 118 78 M146 66 Q134 78 122 90" ${s2} fill="none"/>
      <path d="M96 120 H144 L138 140 H102Z" fill="#c98a4b" ${S}/>
      <path d="M40 60 Q34 46 46 40 Q50 54 40 60Z" fill="#9be08a" ${s2}/><path d="M196 40 Q204 28 214 34 Q206 46 196 40Z" fill="#9be08a" ${s2}/>
      <circle cx="210" cy="100" r="8" fill="#ffd24a" ${s2}/>`,
    exam: () => bg('indoor') + `
      <rect x="70" y="30" width="92" height="104" rx="6" fill="#fff" ${S}/>
      <text x="82" y="52" font-size="14" font-weight="800" fill="#ff5470" font-family="sans-serif">A+</text>
      <path d="M84 66 H150 M84 80 H150 M84 94 H134 M84 108 H144" ${s2} opacity=".7"/>
      <path d="M136 46 L142 52 L154 38" fill="none" stroke="#3aa76d" stroke-width="4" stroke-linecap="round"/>
      <path d="M176 128 L206 56" stroke="${O}" stroke-width="11" stroke-linecap="round"/><path d="M176 128 L206 56" stroke="#ffd24a" stroke-width="7" stroke-linecap="round"/><path d="M174 132 L176 124 L180 126Z" fill="${O}"/>`,
    data: () => bg('lab', false) + `
      <rect x="40" y="30" width="140" height="88" rx="8" fill="#2f3550" ${S}/><rect x="50" y="40" width="120" height="68" rx="3" fill="#3fd0c9"/>
      <rect x="62" y="80" width="12" height="20" fill="#fff"/><rect x="80" y="68" width="12" height="32" fill="#ffd24a"/><rect x="98" y="58" width="12" height="42" fill="#ff7a8a"/><rect x="116" y="72" width="12" height="28" fill="#fff"/>
      <path d="M136 92 L148 72 L160 80" fill="none" stroke="#fff" stroke-width="3"/>
      <rect x="96" y="118" width="28" height="10" fill="#5a6080" ${s2}/><rect x="76" y="128" width="68" height="8" rx="3" fill="#5a6080" ${s2}/>
      <rect x="188" y="62" width="34" height="60" rx="6" fill="#4a7bd8" ${S}/><circle cx="205" cy="112" r="3" fill="#fff"/>
      <path d="M186 40 Q205 26 224 40 M194 48 Q205 40 216 48" fill="none" ${s2}/>`,
    book: () => bg('indoor') + `
      <rect x="40" y="58" width="160" height="10" fill="#a8693b" ${S}/><rect x="40" y="110" width="160" height="10" fill="#a8693b" ${S}/>
      ${book(48, 22, 16, 36, '#ff5470')}${book(66, 26, 14, 32, '#4a8dff')}${book(82, 20, 18, 38, '#3fb58a')}${book(102, 28, 14, 30, '#ffd24a')}${book(120, 24, 16, 34, '#8e5fd1')}
      ${book(52, 74, 18, 36, '#f2a03d')}${book(72, 78, 14, 32, '#3fd0c9')}${book(90, 72, 16, 38, '#ff7a8a')}
      <g transform="translate(150,72) rotate(-8)"><path d="M0 0 Q20 -8 40 0 V34 Q20 26 0 34Z" fill="#fff" ${S}/><path d="M20 -4 V30" ${s2}/><path d="M6 8 H16 M6 16 H16 M24 8 H34 M24 16 H34" stroke="${O}" stroke-width="1.5"/></g>
      ${star(196, 30, 6)}`,
    flask: () => bg('lab') + `
      <path d="M100 30 H140 M108 30 V62 L76 116 Q72 126 84 126 H156 Q168 126 164 116 L132 62 V30" fill="#fff" ${S}/>
      <path d="M90 92 L150 92 L162 116 Q166 124 156 124 H84 Q74 124 78 116Z" fill="#7be0a8"/>
      <circle cx="104" cy="108" r="5" fill="#fff" opacity=".8"/><circle cx="126" cy="100" r="3" fill="#fff" opacity=".8"/><circle cx="118" cy="78" r="4" fill="#bdf5d6" ${s2}/><circle cx="124" cy="56" r="3" fill="#bdf5d6" ${s2}/>
      <circle cx="190" cy="70" r="7" fill="#ff7a8a" ${s2}/><circle cx="208" cy="56" r="6" fill="#4a8dff" ${s2}/><circle cx="212" cy="82" r="6" fill="#ffd24a" ${s2}/><path d="M190 70 L208 56 M190 70 L212 82" ${s2}/>
      <path d="M40 120 Q40 98 52 92 V70 H62 V92 Q74 98 74 120Z" fill="#ffb3c8" ${S}/>`,
    bulb: () => bg('night') + `
      <path d="M120 28 Q156 28 158 62 Q158 80 142 94 V106 H98 V94 Q82 80 82 62 Q84 28 120 28Z" fill="#ffe27a" ${S}/>
      <rect x="100" y="106" width="40" height="8" fill="#b7bccf" ${S}/><rect x="104" y="114" width="32" height="8" fill="#9aa0b8" ${S}/><path d="M112 122 H128 L124 128 H116Z" fill="${O}"/>
      <path d="M108 92 V70 Q120 60 132 70 V92" fill="none" ${s2}/>
      <path d="M60 44 L72 50 M56 70 H70 M180 44 L168 50 M184 70 H170 M120 14 V22" stroke="#ffe27a" stroke-width="4" stroke-linecap="round"/>
      ${star(40, 30, 5, '#fff')}${star(200, 106, 5, '#fff')}`,
    globe: () => bg('day') + `
      <circle cx="120" cy="70" r="44" fill="#4aa8ff" ${S}/>
      <path d="M92 44 Q104 50 100 62 Q112 66 106 80 Q94 86 88 72 Q80 60 92 44Z" fill="#7ad36b" ${s2}/><path d="M132 40 Q150 46 156 62 Q146 70 136 62 Q126 52 132 40Z" fill="#7ad36b" ${s2}/><path d="M126 86 Q144 84 148 98 Q136 108 124 100Z" fill="#7ad36b" ${s2}/>
      <path d="M76 70 H164 M120 26 Q96 70 120 114 Q144 70 120 26" fill="none" stroke="#fff" stroke-width="1.5" opacity=".6"/>
      <path d="M112 114 H128 L134 128 H106Z" fill="#a8693b" ${S}/>
      ${person(42, 124, .7, { shirt: '#ff7a59' })}${person(198, 124, .7, { shirt: '#3fb58a', hijab: '#4a7bd8' })}`,
    heart: () => bg('pink') + `
      <path d="M120 124 Q60 88 62 56 Q64 30 90 30 Q110 30 120 50 Q130 30 150 30 Q176 30 178 56 Q180 88 120 124Z" fill="#ff5470" ${S}/>
      <path d="M84 48 Q90 40 100 42" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"/>
      <path d="M96 82 Q120 98 144 82" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      ${star(40, 40, 6, '#fff')}${star(200, 50, 5, '#fff')}${star(204, 110, 4, '#fff')}`,
    mic: () => bg('night') + `
      <rect x="104" y="28" width="32" height="54" rx="16" fill="#b7bccf" ${S}/><path d="M104 46 H136 M104 56 H136 M104 66 H136" ${s2}/>
      <path d="M92 66 Q92 96 120 96 Q148 96 148 66" fill="none" ${S}/><path d="M120 96 V116 M100 118 H140" ${S}/>
      <path d="M62 50 Q52 66 62 82 M48 42 Q32 66 48 90 M178 50 Q188 66 178 82 M192 42 Q208 66 192 90" fill="none" stroke="#ffe27a" stroke-width="4" stroke-linecap="round"/>`,
    puzzle: () => bg('mint') + `
      <path d="M60 40 H96 Q92 26 106 26 Q120 26 116 40 H150 V72 Q164 68 164 82 Q164 96 150 92 V124 H60 V92 Q74 96 74 82 Q74 68 60 72Z" fill="#ffd24a" ${S}/>
      <path d="M150 40 H190 V124 H150 V92 Q164 96 164 82 Q164 68 150 72Z" fill="#4a8dff" ${S}/>
      <path d="M92 70 Q100 62 106 70 Q114 62 120 70 Q120 82 106 90 Q92 82 92 70Z" fill="#ff5470" ${s2}/>
      ${star(206, 30, 6)}${star(36, 110, 5)}`,
    whistle: () => bg('day') + `
      <rect x="150" y="48" width="70" height="72" fill="#f6f0e2" ${S}/><path d="M150 48 L185 30 L220 48" fill="#ff7a59" ${S}/><rect x="176" y="90" width="18" height="30" fill="#8a5cc9" ${s2}/>
      ${person(90, 116, 1.05, { shirt: '#3b4a8f', tie: '#ffd24a', glasses: true })}
      <path d="M104 72 Q120 66 132 74" fill="none" ${s2}/>
      <path d="M118 56 H138 Q146 56 146 64 Q146 72 138 72 H124 L118 64Z" fill="#c0c6d8" ${s2}/>
      <path d="M150 52 L160 46 M152 62 H164 M150 70 L160 76" stroke="#ff5470" stroke-width="3" stroke-linecap="round"/>`,
    class: () => bg('indoor') + `
      <rect x="84" y="20" width="140" height="70" rx="4" fill="#2f6b4f" ${S}/><path d="M98 40 H160 M98 54 H190 M98 68 H150" stroke="#fff" stroke-width="3" opacity=".85"/>
      <text x="196" y="44" font-size="14" fill="#ffe27a" font-family="sans-serif" font-weight="700">A+</text>
      ${person(56, 116, 1.05, { shirt: '#e8913a', hijab: '#3fb58a', wave: true })}
      <rect x="120" y="104" width="48" height="8" fill="#a8693b" ${S}/><rect x="178" y="104" width="48" height="8" fill="#a8693b" ${S}/>
      <circle cx="144" cy="96" r="9" fill="#f2c9a0" ${s2}/><path d="M135 92 Q144 82 153 92" fill="#3a2a28"/><circle cx="202" cy="96" r="9" fill="#d9a27a" ${s2}/><path d="M193 94 Q202 80 211 94" fill="#f07aa8"/>`,
    building: () => bg('day') + `
      <rect x="44" y="50" width="152" height="70" fill="#f6f0e2" ${S}/><path d="M36 52 L120 22 L204 52Z" fill="#c9533f" ${S}/>
      ${[0, 1, 2, 3].map(i => `<rect x="${58 + i * 36}" y="62" width="20" height="18" fill="#bfe6ff" ${s2}/>`).join('')}
      ${[0, 1, 3].map(i => `<rect x="${58 + i * 36}" y="90" width="20" height="18" fill="#bfe6ff" ${s2}/>`).join('')}
      <rect x="128" y="88" width="24" height="32" fill="#8a5cc9" ${s2}/>
      <circle cx="120" cy="38" r="6" fill="#fff" ${s2}/>
      <path d="M210 120 V84" ${S}/><circle cx="210" cy="76" r="14" fill="#5cbf6a" ${S}/>
      <g transform="translate(14,82) rotate(-20)"><rect x="0" y="0" width="8" height="34" rx="3" fill="#ffd24a" ${s2}/><path d="M-6 0 H14 V-8 H-6Z" fill="#9aa0b8" ${s2}/></g>`,
    clipboard: () => bg('day') + `
      <rect x="72" y="28" width="96" height="104" rx="8" fill="#c98a4b" ${S}/><rect x="82" y="40" width="76" height="86" rx="3" fill="#fff" ${S}/>
      <rect x="100" y="22" width="40" height="14" rx="4" fill="#b7bccf" ${S}/>
      ${[0, 1, 2].map(i => `<rect x="90" y="${52 + i * 22}" width="12" height="12" rx="2" fill="#fff" ${s2}/><path d="M92 ${58 + i * 22} L96 ${62 + i * 22} L104 ${50 + i * 22}" fill="none" stroke="#3aa76d" stroke-width="3" stroke-linecap="round"/><path d="M110 ${58 + i * 22} H148" ${s2}/>`).join('')}
      <circle cx="194" cy="94" r="18" fill="none" ${S}/><circle cx="194" cy="94" r="12" fill="#bfe6ff" opacity=".7"/><path d="M207 107 L222 122" stroke="${O}" stroke-width="7" stroke-linecap="round"/>`,
  };

  window.ilustrasi = function (icon) {
    const f = F[icon] || F.meeting;
    return `<svg viewBox="0 0 240 150" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${f()}</svg>`;
  };
  window.ILUSTRASI_SENARAI = Object.keys(F);
})();
