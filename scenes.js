/* ======================================================================
   ИЛЛЮСТРАЦИИ НАПРАВЛЕНИЙ (рисуются кодом, отдельные картинки не нужны).
   Используется и в index.html, и в results.html. Менять не нужно.
   ====================================================================== */
window.SCENES = (function(){
  let uid = 0;

  const CSS = `
  .scene-svg{ display:block; width:100%; height:100%; }
  .sc-float{ animation:scFloat 7s ease-in-out infinite; }
  .sc-drift{ animation:scDrift 26s ease-in-out infinite alternate; }
  .sc-drift2{ animation:scDrift 34s ease-in-out infinite alternate-reverse; }
  .sc-sway{ transform-box:fill-box; transform-origin:50% 0%; animation:scSway 3.6s ease-in-out infinite alternate; }
  .sc-palm{ transform-box:fill-box; transform-origin:50% 85%; animation:scPalm 4.5s ease-in-out infinite alternate; }
  .sc-wave{ animation:scWave 4s ease-in-out infinite alternate; }
  .sc-wave2{ animation:scWave 5.5s ease-in-out infinite alternate-reverse; }
  .sc-bob{ transform-box:fill-box; transform-origin:50% 100%; animation:scBob 3.4s ease-in-out infinite; }
  .sc-glow{ transform-box:fill-box; transform-origin:50% 50%; animation:scGlow 5s ease-in-out infinite; }
  .sc-shimmer{ animation:scShimmer 2.6s ease-in-out infinite; }
  .sc-bird{ animation:scBird 18s linear infinite; }
  .sc-swim{ animation:scSwim 16s linear infinite; }
  .sc-camel{ animation:scCamel 40s linear infinite; }
  @keyframes scFloat{ 0%,100%{ transform:translateY(0) } 50%{ transform:translateY(-9px) } }
  @keyframes scDrift{ from{ transform:translateX(-22px) } to{ transform:translateX(22px) } }
  @keyframes scSway{ from{ transform:rotate(-5deg) } to{ transform:rotate(5deg) } }
  @keyframes scPalm{ from{ transform:rotate(-3deg) } to{ transform:rotate(3.5deg) } }
  @keyframes scWave{ from{ transform:translateX(-7px) } to{ transform:translateX(7px) } }
  @keyframes scBob{ 0%,100%{ transform:translateY(0) rotate(-2deg) } 50%{ transform:translateY(-3px) rotate(2deg) } }
  @keyframes scGlow{ 0%,100%{ transform:scale(1); opacity:.75 } 50%{ transform:scale(1.12); opacity:1 } }
  @keyframes scShimmer{ 0%,100%{ opacity:.35 } 50%{ opacity:.9 } }
  @keyframes scBird{ from{ transform:translateX(-60px) } to{ transform:translateX(460px) } }
  @keyframes scSwim{ from{ transform:translateX(-40px) } to{ transform:translateX(440px) } }
  @keyframes scCamel{ from{ transform:translateX(0) } to{ transform:translateX(-160px) } }
  @media (prefers-reduced-motion: reduce){
    .scene-svg *{ animation:none !important; }
  }`;
  (function inject(){
    const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  })();

  const wrap = (body) => `<svg class="scene-svg" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const lin = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o,c,a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ""}/>`).join("")}</linearGradient>`;
  const glow = (id, c) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset=".45" stop-color="${c}" stop-opacity=".35"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const cloud = (x, y, s, c, cls) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}"><path d="M0 20 Q-2 6 12 6 Q16 -6 30 -2 Q38 -12 50 -2 Q64 -4 64 10 Q74 12 70 20 Z" fill="${c}"/></g></g>`;
  const bird = (x, y, s, d, c = "#4a3550") => `<g transform="translate(${x} ${y}) scale(${s})"><g class="sc-bird" style="animation-delay:${d}s"><path d="M0 0 Q5 -5 10 0 Q15 -5 20 0" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/></g></g>`;

  function palm(x, y, s, trunk, leaf, lean = 1){
    const L = lean;
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 0 Q${6*L} -40 ${18*L} -78" fill="none" stroke="${trunk}" stroke-width="6" stroke-linecap="round"/>
      <path d="M0 0 Q${6*L} -40 ${18*L} -78" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="6" stroke-dasharray="2 6"/>
      <g class="sc-palm">
        <g transform="translate(${18*L} -78)" fill="${leaf}">
          <path d="M0 0 Q-24 -16 -50 -2 Q-26 -8 0 4Z"/>
          <path d="M0 0 Q-20 -30 -38 -34 Q-18 -18 0 4Z"/>
          <path d="M0 0 Q4 -30 -6 -46 Q10 -26 2 2Z"/>
          <path d="M0 0 Q24 -24 46 -22 Q24 -12 2 4Z"/>
          <path d="M0 0 Q30 -4 50 14 Q26 6 0 4Z"/>
          <path d="M0 0 Q-26 4 -42 22 Q-20 6 0 4Z"/>
          <circle cx="0" cy="3" r="4" fill="${trunk}"/>
        </g>
      </g>
    </g>`;
  }

  /* ---------- Китай: карстовые горы, пагода, фонарики ---------- */
  function china(u){
    const base = 194, cx = 74, ink = "#4A2240";
    let pag = "";
    for (let i = 0; i < 4; i++){
      const yb = base - i * 15, hw = 22 - i * 3.6, top = yb - 9;
      pag += `<rect x="${cx - hw*0.58}" y="${top}" width="${hw*1.16}" height="9" fill="${ink}"/>`;
      pag += `<path d="M${cx-hw} ${top} Q${cx-hw+4} ${top-1} ${cx-hw*0.66} ${top-6} L${cx+hw*0.66} ${top-6} Q${cx+hw-4} ${top-1} ${cx+hw} ${top} Q${cx} ${top-2.5} ${cx-hw} ${top}Z" fill="${ink}"/>`;
      if (i < 3) pag += `<rect x="${cx-hw*0.3}" y="${top+2}" width="${hw*0.18}" height="4" fill="#F7C35F" opacity=".85"/><rect x="${cx+hw*0.12}" y="${top+2}" width="${hw*0.18}" height="4" fill="#F7C35F" opacity=".85"/>`;
    }
    pag += `<path d="M${cx} ${base - 4*15 + 1} V${base - 4*15 - 14}" stroke="${ink}" stroke-width="2"/><circle cx="${cx}" cy="${base - 4*15 - 15}" r="2" fill="${ink}"/>`;
    const lantern = (x, len, d, s = 1) => `<g transform="translate(${x} 0) scale(${s})"><g class="sc-sway" style="animation-delay:${d}s">
        <path d="M0 0 V${len}" stroke="#5B2E52" stroke-width="1.4"/>
        <circle cx="0" cy="${len+12}" r="22" fill="url(#${u}lg)"/>
        <rect x="-5" y="${len}" width="10" height="3" rx="1" fill="#F2C744"/>
        <ellipse cx="0" cy="${len+12}" rx="10" ry="11" fill="#E2463B"/>
        <path d="M-6 ${len+3} Q-11 ${len+12} -6 ${len+21} M6 ${len+3} Q11 ${len+12} 6 ${len+21}" stroke="#B22E2A" stroke-width="1" fill="none"/>
        <rect x="-5" y="${len+21}" width="10" height="3" rx="1" fill="#F2C744"/>
        <path d="M0 ${len+24} V${len+33}" stroke="#F2C744" stroke-width="1.6"/>
      </g></g>`;
    return wrap(`<defs>
      ${lin(u+"s", [[0,"#EE8A6A"],[.5,"#F9C08A"],[1,"#FDE7C2"]])}
      ${lin(u+"r", [[0,"#E7A383"],[1,"#A45E78"]])}
      ${glow(u+"g", "#FFF3D2")}${glow(u+"lg", "#FFB65C")}
    </defs>
    <rect width="400" height="250" fill="url(#${u}s)"/>
    <circle cx="272" cy="108" r="74" fill="url(#${u}g)" class="sc-glow"/>
    <circle cx="272" cy="108" r="30" fill="#FFF2D4"/>
    ${cloud(40, 40, .9, "rgba(255,240,225,.75)", "sc-drift")}
    ${cloud(300, 62, .6, "rgba(255,240,225,.6)", "sc-drift2")}
    ${bird(150, 70, 1, -4)}${bird(175, 82, .7, -9)}
    <path d="M0 168 Q28 92 52 150 Q72 62 104 140 Q128 100 150 150 Q184 66 214 150 Q238 108 258 150 Q296 78 330 150 Q354 98 374 140 Q390 108 400 128 V250 H0Z" fill="#D99A9E" opacity=".75"/>
    <path d="M0 192 Q22 128 46 182 Q72 106 102 186 Q140 150 170 190 Q208 118 244 186 Q278 138 300 190 Q338 116 368 182 Q386 148 400 168 V250 H0Z" fill="#B06A82"/>
    <rect y="204" width="400" height="46" fill="url(#${u}r)"/>
    <g class="sc-shimmer" stroke="#FFE6C2" stroke-width="2" stroke-linecap="round"><path d="M250 214 H296 M262 222 H286 M244 232 H300 M268 241 H280"/></g>
    <path d="M0 214 Q60 168 140 208 Q162 218 184 224 V250 H0Z" fill="#5E2E55"/>
    <path d="M296 226 Q350 200 400 204 V250 H296Z" fill="#5E2E55"/>
    ${pag}
    <g transform="translate(200 226)"><g class="sc-bob">
      <path d="M-22 0 H22 L18 5 H-18Z" fill="#4A2240"/>
      <path d="M-2 0 L-3 -15 L4 -15 L3 0Z" fill="#4A2240"/><path d="M-9 -15 L0 -22 L9 -15Z" fill="#4A2240"/>
      <path d="M8 -2 L30 -26" stroke="#4A2240" stroke-width="1.5"/>
    </g></g>
    ${lantern(330, 16, 0)}${lantern(362, 34, -1.3, .85)}${lantern(388, 8, -.6, .7)}`);
  }

  /* ---------- Турция: Каппадокия и воздушные шары ---------- */
  function turkey(u){
    const chimney = (x, b, h, w, c, cap) => `<path d="M${x-w} ${b} Q${x-w*0.55} ${b-h*0.55} ${x-w*0.32} ${b-h} Q${x} ${b-h-7} ${x+w*0.32} ${b-h} Q${x+w*0.55} ${b-h*0.55} ${x+w} ${b}Z" fill="${c}"/><ellipse cx="${x}" cy="${b-h-2}" rx="${w*0.42}" ry="4.5" fill="${cap}"/>`;
    const balloon = (x, y, s, c1, c2, d) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="sc-float" style="animation-delay:${d}s">
        <path d="M0 -32 C24 -32 28 -8 15 9 L7 19 L-7 19 L-15 9 C-28 -8 -24 -32 0 -32Z" fill="${c1}"/>
        <path d="M0 -32 C10 -32 11 -8 5 9 L2.5 19 L-2.5 19 L-5 9 C-11 -8 -10 -32 0 -32Z" fill="${c2}"/>
        <path d="M-21 -6 Q0 -1 21 -6" stroke="${c2}" stroke-width="3" fill="none" opacity=".9"/>
        <path d="M-14 -24 Q-20 -12 -16 0" stroke="rgba(255,255,255,.45)" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M-6 19 L-5 26 M6 19 L5 26" stroke="#6B4A3A" stroke-width="1"/>
        <rect x="-5.5" y="26" width="11" height="7" rx="1.5" fill="#8A5A3A"/>
      </g></g>`;
    return wrap(`<defs>
      ${lin(u+"s", [[0,"#93C6E6"],[.55,"#F7D3B4"],[1,"#FCE3C8"]])}
      ${glow(u+"g", "#FFF0C8")}
    </defs>
    <rect width="400" height="250" fill="url(#${u}s)"/>
    <circle cx="78" cy="168" r="60" fill="url(#${u}g)" class="sc-glow"/>
    <circle cx="78" cy="168" r="22" fill="#FFF0CC"/>
    ${cloud(210, 26, .7, "rgba(255,255,255,.7)", "sc-drift")}
    <path d="M0 176 Q40 150 90 166 Q140 140 196 160 Q250 134 310 156 Q360 140 400 150 V250 H0Z" fill="#E9B993" opacity=".8"/>
    ${balloon(118, 74, 1.05, "#E85D4A", "#F7C35F", 0)}
    ${balloon(238, 52, 1.35, "#2F9C95", "#F6E7CF", -2.2)}
    ${balloon(326, 100, .8, "#F7C35F", "#E85D4A", -1.1)}
    ${balloon(182, 126, .55, "#7A5CA8", "#F6E7CF", -3.4)}
    ${balloon(372, 44, .5, "#E85D4A", "#2F55A4", -4.6)}
    ${balloon(42, 98, .45, "#2F9C95", "#F7C35F", -5.3)}
    ${chimney(60, 200, 44, 16, "#DDA57A", "#B77D58")}${chimney(92, 204, 58, 18, "#E3B088", "#BC8460")}
    ${chimney(250, 204, 50, 17, "#DDA57A", "#B77D58")}${chimney(286, 206, 66, 19, "#E3B088", "#BC8460")}${chimney(330, 204, 40, 15, "#DDA57A", "#B77D58")}
    <path d="M0 214 Q70 192 150 208 Q230 190 300 206 Q360 196 400 200 V250 H0Z" fill="#C98A62"/>
    ${chimney(150, 228, 62, 20, "#B97A55", "#8F5A3E")}${chimney(186, 230, 44, 16, "#B47450", "#8F5A3E")}${chimney(368, 232, 56, 19, "#B97A55", "#8F5A3E")}
    <rect x="144" y="190" width="6" height="8" rx="3" fill="#6E4430"/><rect x="152" y="206" width="5" height="7" rx="2.5" fill="#6E4430"/>
    <path d="M0 232 Q100 218 200 230 Q300 220 400 228 V250 H0Z" fill="#9E6646"/>`);
  }

  /* ---------- Мальдивы: лагуна, бунгало, пальма ---------- */
  function maldives(u){
    let bung = "";
    [[214, 1], [266, 1], [318, 1], [370, 1]].forEach(([x]) => {
      bung += `<g transform="translate(${x} 0)">
        <path d="M-14 160 V176 M-5 160 V178 M5 160 V178 M14 160 V176" stroke="#7A5233" stroke-width="2"/>
        <rect x="-17" y="146" width="34" height="15" fill="#F6E8CF"/>
        <rect x="-5" y="150" width="9" height="11" fill="#8A5A35"/>
        <rect x="-14" y="150" width="6" height="5" fill="#9ED9E2"/><rect x="8" y="150" width="6" height="5" fill="#9ED9E2"/>
        <path d="M-24 147 L0 128 L24 147Z" fill="#C88A52"/>
        <path d="M-16 141 L0 130 M-6 145 L4 134 M8 145 L14 140" stroke="#A86D3C" stroke-width="1.2"/>
      </g>`;
    });
    return wrap(`<defs>
      ${lin(u+"s", [[0,"#66C6E4"],[1,"#D2F4F6"]])}
      ${lin(u+"w", [[0,"#2BC3CC"],[.5,"#16A3B8"],[1,"#0B7898"]])}
      ${glow(u+"g", "#FFFBE6")}
    </defs>
    <rect width="400" height="250" fill="url(#${u}s)"/>
    <circle cx="70" cy="46" r="52" fill="url(#${u}g)" class="sc-glow"/>
    <circle cx="70" cy="46" r="18" fill="#FFFDF0"/>
    ${cloud(150, 30, .9, "rgba(255,255,255,.95)", "sc-drift")}
    ${cloud(300, 52, .65, "rgba(255,255,255,.85)", "sc-drift2")}
    ${bird(260, 80, .8, -6, "#2E5D72")}
    <rect y="122" width="400" height="128" fill="url(#${u}w)"/>
    <path d="M0 122 H400" stroke="#BFF2F4" stroke-width="1.5" opacity=".8"/>
    <g transform="translate(330 124)"><g class="sc-bob"><path d="M-10 0 H10 L7 4 H-7Z" fill="#F6E8CF"/><path d="M0 0 V-18 L11 -2Z" fill="#fff"/><path d="M-1 -1 V-15 L-8 -2Z" fill="#FFE1A8"/></g></g>
    <ellipse cx="110" cy="204" rx="190" ry="42" fill="#7FE7DA" opacity=".55"/>
    <ellipse cx="96" cy="200" rx="88" ry="20" fill="#A6F0E2" opacity=".7"/>
    <path d="M184 170 H400" stroke="#8A5A35" stroke-width="4"/>
    <path d="M190 170 V182 M230 170 V182 M290 170 V182 M350 170 V182" stroke="#7A5233" stroke-width="2"/>
    ${bung}
    <ellipse cx="94" cy="203" rx="68" ry="11" fill="#F8EACB"/>
    <ellipse cx="94" cy="200" rx="58" ry="7" fill="#FFF4DC"/>
    ${palm(78, 202, 1, "#8A5A35", "#2E9A5E", 1)}
    ${palm(116, 204, .62, "#8A5A35", "#3DB06E", -1)}
    <g class="sc-wave" stroke="#E6FFFB" stroke-width="2" stroke-linecap="round" fill="none" opacity=".85">
      <path d="M20 150 q8 -4 16 0 t16 0"/><path d="M150 140 q8 -4 16 0 t16 0"/><path d="M40 236 q8 -4 16 0 t16 0 t16 0"/>
    </g>
    <g class="sc-wave2" stroke="#E6FFFB" stroke-width="2" stroke-linecap="round" fill="none" opacity=".7">
      <path d="M230 214 q8 -4 16 0 t16 0 t16 0"/><path d="M330 236 q8 -4 16 0 t16 0"/><path d="M190 200 q6 -3 12 0 t12 0"/>
    </g>
    <g transform="translate(250 226)" opacity=".35"><g class="sc-wave"><path d="M0 0 Q10 -8 20 0 Q10 4 0 0Z M18 -1 L26 -5" fill="#0A5E78" stroke="#0A5E78" stroke-width="1.5"/></g></g>`);
  }

  /* ---------- Фукок: закат, канатная дорога, пальмы ---------- */
  function phuquoc(u){
    const cable = "M-20 34 Q200 104 420 66";
    let bars = "";
    [[0,64],[8,48],[16,58],[25,36],[34,44],[44,26],[55,30],[67,16]].forEach(([dy, w], k) => {
      bars += `<rect x="${206 - w/2}" y="${156 + dy}" width="${w}" height="3" rx="1.5" fill="#FFD9A0" class="sc-shimmer" style="animation-delay:${-k*.3}s"/>`;
    });
    return wrap(`<defs>
      ${lin(u+"s", [[0,"#F48463"],[.45,"#F9AE79"],[.8,"#FDD69A"],[1,"#FEE6B8"]])}
      ${lin(u+"w", [[0,"#E8896E"],[.35,"#4D7B98"],[1,"#26506E"]])}
      ${glow(u+"g", "#FFE7B0")}
    </defs>
    <rect width="400" height="250" fill="url(#${u}s)"/>
    <circle cx="206" cy="152" r="90" fill="url(#${u}g)" class="sc-glow"/>
    <circle cx="206" cy="152" r="34" fill="#FFE9B8"/>
    ${cloud(40, 58, .8, "rgba(255,226,200,.7)", "sc-drift")}
    ${cloud(300, 36, .6, "rgba(255,226,200,.6)", "sc-drift2")}
    ${bird(110, 96, .9, -2)}${bird(130, 108, .6, -11)}
    <path d="M0 152 Q30 138 66 148 Q90 140 118 152 Z" fill="#B7687A" opacity=".75"/>
    <path d="M300 152 Q330 132 362 144 Q384 136 400 142 V152Z" fill="#B7687A" opacity=".75"/>
    <path d="${cable}" fill="none" stroke="#5B3A4A" stroke-width="1.2"/>
    <g>
      <animateMotion dur="16s" repeatCount="indefinite" path="${cable}"/>
      <g transform="translate(-7 0)">
        <path d="M7 0 V7" stroke="#5B3A4A" stroke-width="1.4"/>
        <rect x="0" y="7" width="14" height="11" rx="3" fill="#E85D4A"/>
        <rect x="2" y="9" width="10" height="4" rx="1" fill="#FFE7C2"/>
      </g>
    </g>
    <rect y="152" width="400" height="98" fill="url(#${u}w)"/>
    ${bars}
    <g transform="translate(96 184)"><g class="sc-bob">
      <path d="M-26 0 Q0 10 26 0 L22 -4 H-22Z" fill="#3B2737"/>
      <path d="M-8 -4 V-22 M8 -4 V-16" stroke="#3B2737" stroke-width="1.6"/>
      <path d="M-8 -22 L10 -10 L-8 -8Z" fill="#3B2737" opacity=".9"/>
    </g></g>
    <path d="M0 226 Q120 206 250 220 Q330 228 400 214 V250 H0Z" fill="#F1C38E"/>
    <path d="M0 238 Q150 226 400 232 V250 H0Z" fill="#E9B27C"/>
    <g class="sc-wave" stroke="#FFE3C0" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".7"><path d="M150 214 q10 -4 20 0 t20 0"/><path d="M40 222 q10 -4 20 0"/></g>
    ${palm(330, 238, 1.15, "#3B2737", "#3B2737", -1)}
    ${palm(372, 242, .85, "#3B2737", "#3B2737", 1)}`);
  }


  /* ---------- Китай · Хайнань: бухта, павильон, отели, пальмы ---------- */
  function hainan(u){
    let towers = "";
    [[236,58,18],[258,74,20],[282,50,16],[302,66,18],[322,44,14]].forEach(([x,h,w]) => {
      towers += `<rect x="${x}" y="${150-h}" width="${w}" height="${h}" rx="2" fill="#EAF4F7"/>`;
      for (let y = 150-h+5; y < 146; y += 6) towers += `<rect x="${x+3}" y="${y}" width="${w-6}" height="2" fill="#9CC9DA"/>`;
    });
    return wrap(`<defs>
      ${lin(u+"s", [[0,"#6FC1E6"],[1,"#D4F1F4"]])}
      ${lin(u+"w", [[0,"#27B7C4"],[.6,"#1592B0"],[1,"#0D6F94"]])}
      ${glow(u+"g", "#FFFBE2")}
    </defs>
    <rect width="400" height="250" fill="url(#${u}s)"/>
    <circle cx="336" cy="44" r="54" fill="url(#${u}g)" class="sc-glow"/>
    <circle cx="336" cy="44" r="17" fill="#FFFDEE"/>
    ${cloud(60, 30, .85, "rgba(255,255,255,.95)", "sc-drift")}
    ${cloud(200, 54, .55, "rgba(255,255,255,.85)", "sc-drift2")}
    ${bird(150, 70, .8, -3, "#2E5D72")}
    <path d="M150 156 Q200 96 250 132 Q290 92 340 126 Q372 108 400 120 V160 H150Z" fill="#6DAE84"/>
    ${towers}
    <path d="M196 160 Q260 132 330 150 Q370 140 400 146 V165 H196Z" fill="#4C9670"/>
    <rect y="154" width="400" height="96" fill="url(#${u}w)"/>
    <path d="M0 154 H400" stroke="#C7F4F4" stroke-width="1.4" opacity=".8"/>
    <path d="M0 150 Q40 112 92 124 Q130 130 150 162 L0 172Z" fill="#7A6A5C"/>
    <path d="M0 140 Q40 104 88 116 Q110 120 120 130 Q70 122 0 150Z" fill="#4C9670"/>
    <g transform="translate(64 118)">
      <rect x="-24" y="0" width="48" height="5" fill="#8C3A2E"/>
      <path d="M-18 0 V-20 M-6 0 V-20 M6 0 V-20 M18 0 V-20" stroke="#D4402F" stroke-width="3"/>
      <rect x="-22" y="-23" width="44" height="4" fill="#B8352A"/>
      <path d="M-34 -22 Q-26 -24 -22 -32 L22 -32 Q26 -24 34 -22 Q0 -27 -34 -22Z" fill="#2F6E5A"/>
      <path d="M-24 -32 Q-14 -34 -10 -42 L10 -42 Q14 -34 24 -32Z" fill="#2F6E5A"/>
      <circle cx="0" cy="-45" r="2.5" fill="#F2C744"/>
    </g>
    <g transform="translate(270 170)"><g class="sc-bob"><path d="M-14 0 H14 L10 5 H-10Z" fill="#fff"/><path d="M0 0 V-20 L12 -2Z" fill="#fff"/><path d="M-1 -1 V-16 L-9 -2Z" fill="#F7C35F"/></g></g>
    <path d="M150 250 Q190 206 280 204 Q350 204 400 214 V250Z" fill="#F7E4BE"/>
    <path d="M168 250 Q205 214 290 212 Q350 212 400 222" fill="none" stroke="#FFFFFF" stroke-width="3" opacity=".75" class="sc-wave"/>
    <g transform="translate(330 222)"><path d="M0 0 V-24" stroke="#fff" stroke-width="1.5"/><path d="M-16 -22 Q0 -36 16 -22Z" fill="#E85D4A"/><path d="M-6 -22 Q0 -34 6 -22Z" fill="#fff"/></g>
    ${palm(372, 236, .95, "#8A5A35", "#2E9A5E", -1)}
    ${palm(232, 238, .7, "#8A5A35", "#3DB06E", 1)}
    <g class="sc-wave" stroke="#E6FFFB" stroke-width="2" stroke-linecap="round" fill="none" opacity=".8"><path d="M30 196 q8 -4 16 0 t16 0 t16 0"/><path d="M110 222 q8 -4 16 0 t16 0"/><path d="M60 176 q6 -3 12 0 t12 0"/></g>`);
  }

  /* ---------- Таиланд: скалы-острова, лодка лонгтейл, золотая ступа ---------- */
  function thailand(u){
    const rock = (x, b, w, h, c1, c2) => `<path d="M${x-w} ${b} Q${x-w*1.05} ${b-h*0.75} ${x-w*0.6} ${b-h} Q${x} ${b-h*1.12} ${x+w*0.55} ${b-h*0.95} Q${x+w*1.08} ${b-h*0.6} ${x+w} ${b}Z" fill="${c1}"/>
      <path d="M${x-w*0.66} ${b-h*0.96} Q${x} ${b-h*1.14} ${x+w*0.58} ${b-h*0.94} Q${x+w*0.5} ${b-h*0.78} ${x+w*0.2} ${b-h*0.84} Q${x-w*0.2} ${b-h*0.74} ${x-w*0.5} ${b-h*0.86}Z" fill="${c2}"/>
      <path d="M${x-w*0.3} ${b-h*0.7} V${b-h*0.2} M${x+w*0.3} ${b-h*0.6} V${b-h*0.25}" stroke="rgba(0,0,0,.12)" stroke-width="3" stroke-linecap="round"/>`;
    return wrap(`<defs>
      ${lin(u+"s", [[0,"#7FCBEA"],[.7,"#CFEFF0"],[1,"#FFE9C6"]])}
      ${lin(u+"w", [[0,"#33C2B0"],[.5,"#18A0A4"],[1,"#0C7486"]])}
      ${glow(u+"g", "#FFF7D6")}
    </defs>
    <rect width="400" height="250" fill="url(#${u}s)"/>
    <circle cx="300" cy="60" r="62" fill="url(#${u}g)" class="sc-glow"/>
    <circle cx="300" cy="60" r="20" fill="#FFFBE6"/>
    ${cloud(30, 40, .8, "rgba(255,255,255,.9)", "sc-drift")}
    ${cloud(180, 22, .6, "rgba(255,255,255,.8)", "sc-drift2")}
    ${bird(210, 76, .8, -5, "#2E5D72")}
    <rect y="146" width="400" height="104" fill="url(#${u}w)"/>
    <path d="M0 146 H400" stroke="#CFF6EE" stroke-width="1.4" opacity=".8"/>
    ${rock(250, 150, 22, 58, "#A99886", "#4FA867")}
    ${rock(352, 152, 34, 92, "#9A8775", "#3F9A5C")}
    ${rock(300, 154, 16, 40, "#B3A391", "#5DB574")}
    <g transform="translate(250 84)">
      <path d="M-7 8 Q-8 -2 0 -6 Q8 -2 7 8Z" fill="#E8B33A"/><path d="M0 -6 L0 -20" stroke="#E8B33A" stroke-width="2.4"/>
      <circle cx="0" cy="-21" r="1.6" fill="#F7D46B"/><rect x="-9" y="8" width="18" height="3" fill="#D9A02A"/>
    </g>
    <path d="M0 160 Q50 120 110 140 Q150 150 166 170 L0 178Z" fill="#8F7D6A"/>
    <path d="M0 150 Q46 116 102 132 Q124 138 136 150 Q70 138 0 162Z" fill="#3F9A5C"/>
    <g class="sc-shimmer" stroke="#E8FFF8" stroke-width="2" stroke-linecap="round"><path d="M220 170 H250 M280 190 H320 M240 210 H262"/></g>
    <g transform="translate(160 202)"><g class="sc-bob">
      <path d="M-44 0 Q-10 10 30 4 Q44 0 50 -14 Q40 -6 28 -4 L-40 -6Z" fill="#7A4A2A"/>
      <path d="M-40 -6 L28 -4" stroke="#B9824F" stroke-width="2"/>
      <path d="M40 -10 Q46 -18 50 -14" stroke="#E85D4A" stroke-width="2.5" fill="none"/>
      <path d="M46 -14 l4 6 M48 -15 l6 4" stroke="#F7C35F" stroke-width="2"/>
      <path d="M-20 -6 V-16 H10 V-6" fill="#F3E3C8" stroke="#B9824F" stroke-width="1"/>
      <path d="M-24 -16 H14" stroke="#2F9C95" stroke-width="4" stroke-linecap="round"/>
      <path d="M-44 -2 L-56 6" stroke="#5B3A22" stroke-width="2"/>
    </g></g>
    <path d="M0 250 V224 Q60 214 120 226 Q150 232 170 250Z" fill="#F7E4BE"/>
    ${palm(40, 232, .85, "#8A5A35", "#2E9A5E", 1)}
    <g class="sc-wave" stroke="#E6FFFB" stroke-width="2" stroke-linecap="round" fill="none" opacity=".8"><path d="M200 236 q8 -4 16 0 t16 0 t16 0"/><path d="M320 214 q8 -4 16 0 t16 0"/><path d="M70 196 q6 -3 12 0 t12 0"/></g>`);
  }

  /* ---------- Египет: пирамиды, верблюд, Красное море и рифы ---------- */
  function egypt(u){
    const fish = (y, c, s, d) => `<g transform="translate(0 ${y}) scale(${s})"><g class="sc-swim" style="animation-delay:${d}s"><path d="M0 0 Q8 -6 16 0 Q8 6 0 0Z M0 0 L-6 -4 L-6 4Z" fill="${c}"/><circle cx="12" cy="-1" r="1" fill="#1D2B3A"/></g></g>`;
    const coral = (x, y, c, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><path d="M0 0 Q-2 -10 -8 -16 Q-4 -12 -2 -8 Q-2 -18 2 -22 Q2 -14 4 -10 Q8 -18 12 -16 Q6 -10 6 0Z"/></g>`;
    return wrap(`<defs>
      ${lin(u+"s", [[0,"#F6B07A"],[.5,"#FAD39E"],[1,"#FDEACB"]])}
      ${lin(u+"w", [[0,"#2AA6C2"],[.45,"#1B79AA"],[1,"#164E86"]])}
      ${glow(u+"g", "#FFF0C4")}
    </defs>
    <rect width="400" height="250" fill="url(#${u}s)"/>
    <circle cx="96" cy="86" r="70" fill="url(#${u}g)" class="sc-glow"/>
    <circle cx="96" cy="86" r="26" fill="#FFF1C8"/>
    ${cloud(250, 30, .7, "rgba(255,238,215,.8)", "sc-drift")}
    ${bird(180, 60, .8, -4, "#6A4A3A")}
    <path d="M0 150 Q60 128 140 140 Q220 124 300 138 Q360 130 400 136 V160 H0Z" fill="#EBBF85"/>
    <g>
      <path d="M150 140 L196 86 L240 140Z" fill="#E6B06E"/><path d="M196 86 L240 140 L212 140Z" fill="#C88A4C"/>
      <path d="M232 140 L262 104 L292 140Z" fill="#E3AB68"/><path d="M262 104 L292 140 L274 140Z" fill="#C4864A"/>
      <path d="M118 140 L138 116 L158 140Z" fill="#E8B675"/><path d="M138 116 L158 140 L150 140Z" fill="#CB9152"/>
    </g>
    <path d="M0 152 Q90 138 190 150 Q290 140 400 148 V168 H0Z" fill="#E2AE70"/>
    <g transform="translate(340 152)"><g class="sc-camel"><g transform="scale(-1 1)" fill="#7A4E32">
      <path d="M-16 -14 Q-15 -25 -5 -23 Q0 -33 7 -24 Q12 -22 14 -17 L20 -27 Q22 -33 28 -31 L31 -28 L25 -25 L19 -13 Q15 -8 9 -8 L-12 -8 Q-18 -9 -16 -14Z"/>
      <path d="M-17 -13 Q-22 -10 -20 -4" stroke="#7A4E32" stroke-width="1.5" fill="none"/>
      <rect x="-13" y="-9" width="2.4" height="9" rx="1"/><rect x="-7" y="-9" width="2.4" height="9" rx="1"/><rect x="5" y="-9" width="2.4" height="9" rx="1"/><rect x="11" y="-9" width="2.4" height="9" rx="1"/>
    </g></g></g>
    <rect y="164" width="400" height="86" fill="url(#${u}w)"/>
    <path d="M0 164 Q100 160 200 165 Q300 170 400 163" stroke="#BFF0F5" stroke-width="2" fill="none" opacity=".8"/>
    <path d="M0 250 V214 Q60 206 120 222 Q150 232 160 250Z" fill="#F4D5A2"/>
    <g transform="translate(64 214)"><path d="M0 0 V-26" stroke="#fff" stroke-width="1.6"/><path d="M-18 -24 Q0 -40 18 -24Z" fill="#2F9C95"/><path d="M-7 -24 Q0 -38 7 -24Z" fill="#fff"/></g>
    ${coral(200, 250, "#F08A68", 1.2)}${coral(226, 250, "#F7C35F", .9)}${coral(300, 250, "#E85D8A", 1.3)}${coral(330, 250, "#F08A68", .8)}${coral(372, 250, "#F7C35F", 1.1)}
    <ellipse cx="270" cy="250" rx="60" ry="10" fill="#E9C893" opacity=".5"/>
    ${fish(212, "#F7C35F", 1.6, 0)}${fish(232, "#E85D4A", 1.3, -6)}${fish(196, "#7FE3DA", 1.1, -11)}${fish(240, "#F7C35F", 1, -3)}
    <g class="sc-wave" stroke="#E6FFFB" stroke-width="2" stroke-linecap="round" fill="none" opacity=".75"><path d="M190 182 q8 -4 16 0 t16 0 t16 0"/><path d="M320 176 q8 -4 16 0 t16 0"/></g>`);
  }

  const MAP = { china, turkey, maldives, phuquoc, hainan, thailand, egypt };
  function render(key){
    const f = MAP[key] || maldives;
    return f("sc" + (++uid) + "_");
  }
  return { render };
})();
