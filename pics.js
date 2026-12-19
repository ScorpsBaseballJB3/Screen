// Simple line drawings for each lesson. Stroke-only so they read on any background.
const PIC = (() => {
  const S = (body, vb = "0 0 320 170") =>
    `<svg viewBox="${vb}" class="pic" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const acc = 'stroke="var(--acc)"';
  const txt = (x, y, t, a = "middle") => `<text x="${x}" y="${y}" fill="currentColor" stroke="none" font-size="13" text-anchor="${a}" font-family="inherit">${t}</text>`;
  const arcPath = (cx, cy, r, a1, a2) => {
    const p = a => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
    const [x1, y1] = p(a1), [x2, y2] = p(a2);
    return `M${x1} ${y1} A${r} ${r} 0 0 ${a2 > a1 ? 0 : 1} ${x2} ${y2}`;
  };
  // lying player, side view: head left, shoulder at (110,110)
  const table = `<line x1="20" y1="125" x2="300" y2="125" stroke-width="2" opacity=".5"/>`;
  const body = `<circle cx="60" cy="108" r="13"/><line x1="73" y1="112" x2="200" y2="114"/><path d="M200 114 L235 90 L265 118"/>`;
  return {
    why: S(`<circle cx="60" cy="40" r="14"/><path d="M60 54 L64 105 M64 105 L44 150 M64 105 L92 145 M62 70 L30 92 M62 70 L110 50"/>
      ${["ankle","hip","trunk","shoulder","elbow"].map((t,i)=>`<circle ${acc} cx="${170}" cy="${150-i*28}" r="9"/>${txt(190,155-i*28,t,"start")}${i<4?`<line ${acc} x1="170" y1="${141-i*28}" x2="170" y2="${131-i*28}"/>`:""}`).join("")}`),
    scope: S(`<rect x="20" y="30" width="125" height="110" rx="12"/>${txt(82,58,"YOU")}${txt(82,85,"measure")}${txt(82,105,"compare")}${txt(82,125,"train")}
      <rect x="175" y="30" width="125" height="110" rx="12" stroke-dasharray="6 6"/>${txt(237,58,"AT / PT / DOC")}${txt(237,85,"diagnose")}${txt(237,105,"treat pain")}${txt(237,125,"clear to train")}<path ${acc} d="M148 85 L172 85 M164 77 L172 85 L164 93"/>`),
    flag: S(`<line x1="120" y1="20" x2="120" y2="155"/><path ${acc} d="M120 25 L210 45 L120 70 Z"/>${txt(160,110,"pain · numb · night",'start').replace('x="160"','x="135"')}${txt(135,132,"swelling · velo drop","start")}`),
    kit: S(`<circle cx="80" cy="85" r="40"/><line x1="80" y1="85" x2="80" y2="35" ${acc}/><line x1="80" y1="85" x2="125" y2="60"/>${txt(80,150,"goniometer")}
      <rect x="160" y="45" width="45" height="80" rx="8"/><line x1="170" y1="85" x2="195" y2="85" ${acc}/>${txt(182,150,"phone")}<rect x="230" y="70" width="70" height="25" rx="4"/>${txt(265,150,"tape")}`),
    measure: S(`${txt(160,30,"try 1   try 2   → within 5°?")}<rect x="40" y="55" width="100" height="45" rx="8"/>${txt(90,84,"62°")}<rect x="180" y="55" width="100" height="45" rx="8"/>${txt(230,84,"65°")}<path ${acc} d="M120 135 L145 155 L200 115"/>${txt(230,155,"use 63.5°","start").replace('x="230"','x="210"')}`),
    gonio: S(`<circle cx="160" cy="110" r="14"/><line x1="160" y1="110" x2="160" y2="20"/><line x1="160" y1="110" x2="250" y2="55" ${acc}/><path d="${arcPath(160,110,50,90,32)}" stroke-dasharray="4 5"/>${txt(160,150,"pivot on the joint")}${txt(172,30,"still arm","start")}${txt(232,80,"moving arm","start").replace('x="232"','x="222"')}`),
    adapt: S(`${txt(85,25,"glove arm")}${txt(235,25,"throwing arm")}<circle cx="85" cy="100" r="8"/><line x1="85" y1="100" x2="85" y2="45"/><path d="${arcPath(85,100,45,150,30)}" ${acc}/>
      <circle cx="235" cy="100" r="8"/><line x1="235" y1="100" x2="235" y2="45"/><path d="${arcPath(235,100,45,165,45)}" ${acc}/>${txt(85,160,"IR 65 · ER 100")}${txt(235,160,"IR 45 · ER 120")}`),
    setup: S(`${table}${body}<line x1="110" y1="113" x2="110" y2="113"/><line x1="110" y1="113" x2="150" y2="113" stroke-width="5"/><line x1="150" y1="113" x2="150" y2="50" ${acc} stroke-width="5"/><circle cx="150" cy="113" r="6"/>
      <path d="M95 92 q12 -10 24 0" stroke-dasharray="3 4"/>${txt(108,82,"pin")}${txt(170,55,"forearm up","start")}${txt(160,150,"arm out 90°, elbow 90°, towel under the arm")}`),
    ir: S(`${table}${body}<line x1="110" y1="113" x2="150" y2="113" stroke-width="5"/><line x1="150" y1="113" x2="150" y2="50" stroke-dasharray="5 6"/><line x1="150" y1="113" x2="195" y2="75" ${acc} stroke-width="5"/>
      <path d="${arcPath(150,113,50,90,40)}"/>${txt(205,70,"toward feet","start")}${txt(160,155,"stop when the shoulder rolls up")}`),
    er: S(`${table}${body}<line x1="110" y1="113" x2="150" y2="113" stroke-width="5"/><line x1="150" y1="113" x2="150" y2="50" stroke-dasharray="5 6"/><line x1="150" y1="113" x2="90" y2="95" ${acc} stroke-width="5"/>
      <path d="${arcPath(150,113,50,90,165)}"/>${txt(60,60,"toward head","start")}${txt(160,155,"stop at firm feel or a back arch")}`),
    arc: S(`<circle cx="160" cy="105" r="8"/><path d="${arcPath(160,105,60,40,170)}" ${acc} stroke-width="6"/><line x1="160" y1="105" x2="160" y2="35" stroke-dasharray="4 5"/>${txt(220,70,"IR","start")}${txt(80,70,"ER","end")}${txt(160,160,"IR + ER = total arc (compare sides)")}`),
    flex: S(`${table}${body}<line x1="105" y1="112" x2="25" y2="85" ${acc} stroke-width="5"/><path d="${arcPath(105,112,45,0,160)}" stroke-dasharray="4 5" transform="translate(0,0)"/>${txt(160,155,"arm overhead, thumb up, low back flat")}`),
    cross: S(`<circle cx="160" cy="45" r="15"/><line x1="125" y1="80" x2="195" y2="80"/><line x1="160" y1="60" x2="160" y2="150"/><line x1="125" y1="80" x2="125" y2="20" stroke-dasharray="5 6"/><line x1="125" y1="80" x2="190" y2="30" ${acc} stroke-width="5"/>
      <path d="M100 95 q12 10 24 0"/>${txt(80,120,"pin blade","start")}${txt(220,40,"across chest","start")}${txt(160,165,"view from above")}`),
    fix: S(`<rect x="30" y="30" width="80" height="110" rx="10"/>${txt(70,90,"result")}<path ${acc} d="M120 85 L190 85 M180 75 L190 85 L180 95"/><rect x="200" y="30" width="95" height="110" rx="10"/>${txt(247,80,"drill")}${txt(247,100,"retest")}`)
  };
})();
// ── Build A: spot-the-mistake + drill pictures ──
(() => {
  const S = (b) => `<svg viewBox="0 0 320 170" class="pic" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
  const bad = 'stroke="var(--bad)"', acc = 'stroke="var(--acc)"';
  const t = (x,y,s,a="middle") => `<text x="${x}" y="${y}" fill="currentColor" stroke="none" font-size="13" text-anchor="${a}">${s}</text>`;
  const table = `<line x1="20" y1="125" x2="300" y2="125" stroke-width="2" opacity=".5"/>`;
  const body = `<circle cx="60" cy="108" r="13"/><line x1="73" y1="112" x2="200" y2="114"/><path d="M200 114 L235 90 L265 118"/>`;
  Object.assign(PIC, {
    bad_pivot: S(`<circle cx="160" cy="110" r="10"/><line x1="160" y1="110" x2="230" y2="50" stroke-width="6"/><circle ${bad} cx="200" cy="140" r="14"/><line ${bad} x1="200" y1="140" x2="200" y2="40"/><line ${bad} x1="200" y1="140" x2="270" y2="80"/>${t(80,40,"joint →","start")}${t(160,165,"where's the pivot?")}`),
    bad_nopin: S(`${table}${body}<path ${bad} d="M100 104 q8 -18 20 -6"/><line x1="112" y1="106" x2="150" y2="113" stroke-width="5"/><line x1="150" y1="113" x2="195" y2="75" stroke-width="5"/>${t(105,85,"shoulder rolling up")}${t(160,155,"IR test — what's missing?")}`),
    bad_elbow: S(`${table}${body}<line x1="110" y1="113" x2="150" y2="135" stroke-width="5" ${bad}/><line x1="150" y1="135" x2="150" y2="72" stroke-width="5"/>${t(185,145,"elbow below shoulder","start")}${t(160,30,"rotation setup — what's off?")}`),
    bad_arch: S(`${table}<circle cx="60" cy="108" r="13"/><path d="M73 112 Q140 85 200 114"/><path d="M200 114 L235 90 L265 118"/><path ${bad} d="M100 104 Q140 82 180 108" stroke-dasharray="4 4"/><line x1="105" y1="104" x2="25" y2="70" stroke-width="5"/>${t(140,72,"gap under back")}${t(160,155,"flexion — what's off?")}`),
    bad_cross: S(`<circle cx="160" cy="45" r="15"/><line x1="125" y1="80" x2="195" y2="80"/><line x1="160" y1="60" x2="160" y2="150"/><line x1="125" y1="80" x2="195" y2="35" stroke-width="5"/><path ${bad} d="M115 92 q15 -15 30 -4"/>${t(75,125,"blade sliding","start")}${t(160,165,"cross-body — what's off?")}`),
    d_cross: S(`<rect x="40" y="20" width="16" height="140" opacity=".5"/><circle cx="100" cy="45" r="15"/><line x1="100" y1="60" x2="100" y2="140"/><line x1="70" y1="80" x2="160" y2="85" ${acc} stroke-width="5"/><path d="M130 85 L150 100"/>${t(210,70,"blade on wall","start")}${t(210,95,"arm across","start")}`),
    d_ball: S(`<rect x="40" y="20" width="16" height="140" opacity=".5"/><circle cx="68" cy="75" r="9" ${acc}/><circle cx="110" cy="45" r="15"/><line x1="100" y1="60" x2="110" y2="140"/>${t(200,80,"roll slowly","start")}`),
    d_book: S(`<line x1="20" y1="140" x2="300" y2="140" opacity=".5"/><circle cx="70" cy="110" r="13"/><line x1="83" y1="118" x2="190" y2="125"/><path d="M190 125 L215 100 L240 128"/><path d="M110 115 L110 60" ${acc} stroke-width="5"/><path d="M110 60 A50 50 0 0 0 60 110" stroke-dasharray="4 5"/>`),
    d_roll: S(`<line x1="20" y1="140" x2="300" y2="140" opacity=".5"/><circle cx="150" cy="122" r="16" ${acc}/><circle cx="90" cy="100" r="13"/><path d="M100 108 Q150 95 200 135 L250 135"/>`),
    d_wall: S(`<rect x="150" y="15" width="12" height="145" opacity=".5"/><circle cx="135" cy="40" r="13"/><line x1="135" y1="55" x2="135" y2="140"/><path d="M135 75 L100 75 L100 40 M135 75 L170 75" ${acc} stroke-width="4"/><path d="M100 35 L100 15" stroke-dasharray="4 5"/>`),
    d_lat: S(`<rect x="200" y="90" width="90" height="15" opacity=".6"/><circle cx="190" cy="80" r="12"/><path d="M200 88 Q150 95 110 110 L80 140 L130 140" /><path d="M200 88 L230 88" ${acc} stroke-width="4"/>`),
    d_band: S(`<circle cx="120" cy="45" r="14"/><line x1="120" y1="60" x2="120" y2="140"/><path d="M120 80 L170 80 L170 40" ${acc} stroke-width="5"/><path d="M170 80 Q230 90 280 85" stroke-dasharray="5 5"/>`)
  });
})();
