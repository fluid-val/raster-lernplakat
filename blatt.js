// ---------- Schreibhilfen ----------
const fr=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const rt=x=>`<span class="rt">√<span>${x}</span></span>`;
const A=x=>`<span class="a">${x}</span>`,R=x=>`<span class="r">${x}</span>`,Z=x=>`<span class="z">${x}</span>`,T=x=>`<span class="t">${x}</span>`;
const mA=x=>`<mark class="a">${x}</mark>`,mR=x=>`<mark class="r">${x}</mark>`,mT=x=>`<mark class="t">${x}</mark>`,mZ=x=>`<mark class="z">${x}</mark>`;
const q=x=>`<span class="br">(</span>${x}<span class="br">)</span><sup>2</sup>`;
const AU=A('Auflösung'),RW=R('Rasterweite'),ZB=Z('Zellenbreite'),TW=T('Tonwertstufen');
// t = Überschrift, m = Rechnung, w = Erklärung, k = Taschenrechner, n = Nebenrechnung
const S=(t,m,w,k,n)=>({t,m,w,k,n});
const kz=x=>Number.isInteger(x)?String(x):(Math.floor(x*100+1e-9)/100).toFixed(2).replace('.',',')+'…';
const de=x=>String(x).replace('.',',');
// ---------- Rechenschritte, die immer gleich laufen ----------
function runden(x){const d=Math.floor(x*10+1e-9)%10,z=Math.round(x),auf=d>=5;
 return S('Runden',`${kz(x)} ≈ ${Z(z)}`,'Das ist die Zellenbreite. Halbe Rels gibt es nicht, also brauchst du jetzt eine ganze Zahl.',0,[`Erste Ziffer nach dem Komma: ${d}`,auf?`${d} ist 5 oder mehr → aufrunden`:`${d} ist kleiner als 5 → abrunden`,`→ ${z}`])}
function teilen(a,r){const x=a/r,ganz=Number.isInteger(x);
 return [S('Teilen',`${fr(A(de(a)),R(de(r)))} = ${ganz?Z(x):kz(x)}`,ganz?'Das ist die Zellenbreite: So viele Rels ist eine Rasterzelle breit. Die Zahl ist schon ganz, du musst nicht runden.':'So viele Rels ist eine Rasterzelle breit.',`${de(a)} : ${de(r)} =`),...(ganz?[]:[runden(x)])]}
const quad=z=>S('Hoch 2 nehmen',`${Z(z)}<sup>2</sup> = ${Z(z)} · ${Z(z)} = ${z*z}`,`Hoch 2 heißt: die Zahl mal sich selbst. Die Zelle ist ${z} Rels breit und ${z} Rels hoch.`,`${z} × ${z} =`,z>10?[`10 · ${z} = ${10*z}`,`${z-10} · ${z} = ${(z-10)*z}`,`${10*z} + ${(z-10)*z} = ${z*z}`]:0);
const plus=z=>S('Plus 1',`${z*z} + 1 = ${T(z*z+1)}`,'Die 1 steht für Tonwertstufe 0. Das ist Weiß, also kein einziges Rel belichtet.',`${z*z} + 1 =`);
const tws=(a,r)=>{const z=Math.round(a/r);return [...teilen(a,r),quad(z),plus(z)]};
const wurzel=t=>{const x=Math.sqrt(t);return [S('Wurzel ziehen',`${rt(T(t))} = ${kz(x)}`,'Die Wurzel ist das Gegenteil von „hoch 2“. Damit bekommst du die Zellenbreite zurück.',`√ ${t} =`),runden(x)]};

// ---------- Originalblätter ----------
const BL={drv1:'Uebungen_DRV1_Raster','ab-begriffe':'AB_Rasterberechnung, Seite „Fachbegriffe“','ab-1':'AB_Rasterberechnung, Seite „Rasterkonstante“','ab-2':'AB_Rasterberechnung, Seite „Tonwertstufen“','ab-3':'AB_Rasterberechnung, Seite „Rasterweite“','ab-4':'AB_Rasterberechnung, Seite „Rasterzelle“',grundlagen:'Raster_Grundlagen'};
const BN={drv1:1,grundlagen:3},bn=b=>BN[b]||2;
// [Datei, Nummer, Rahmen[[x,y,b,h]], Pfeilhöhe (oder {u:x} = Pfeil von unten), Ausschnitt von, bis, Zahlen[[Farbe,x0,x1,y]]]
const MK=[
['drv1','1a',[[210,550,1080,96],[210,680,450,112]],736,190,950,[['r',511,590,558],['a',511,648,602]]],
['drv1','1b',[[210,550,1080,96],[210,806,640,122]],866,190,950,[['r',627,732,558],['a',678,778,602]]],
['drv1','2',[[210,1232,1130,240]],1350,1000,1490,[['a',785,894,1243],['t',1071,1110,1243]]],
['drv1','3',[[210,1734,1060,190]],1830,1545,1945,[['r',637,720,1744],['t',918,966,1744]]],
['ab-begriffe','1',[[160,1034,1180,790]],1430,1015,1840,[['r',710,720,1330],['z',706,821,1385]]],
['ab-1','2',[[140,476,780,136]],544,380,750,[['r',469,569,481]]],
['ab-1','3',[[140,852,930,112]],908,780,1110,[['r',469,569,857]]],
['ab-1','4',[[140,1138,1230,438]],1357,1125,1590,[['t',1277,1346,1143],['r',534,631,1179]]],
['ab-2','5',[[140,312,1230,178]],400,170,650,[['r',466,566,312],['t',878,936,312]]],
['ab-2','6a',[[140,1285,1180,46]],1308,1045,1400,[['a',822,932,1290],['r',1011,1069,1290]]],
['ab-2','6b',[[140,1331,1130,46]],1354,1045,1400,[['a',756,883,1336],['r',952,1011,1336]]],
['ab-3','7',[[140,332,1060,94]],380,170,440,[['a',551,660,341],['t',828,872,341]]],
['ab-3','8',[[140,735,920,92]],781,595,840,[['r',369,426,744],['t',686,733,744]]],
['ab-4','9',[[140,442,860,92]],488,220,550,[['a',369,485,449],['r',666,737,449]]],
['ab-4','10',[[140,1067,640,94]],1114,875,1175,[['a',434,575,1076],['r',645,745,1076]]],
['ab-4','11',[[190,1692,540,94]],1739,1420,1800,[['r',403,461,1702]]],
['grundlagen','1a',[[205,1385,300,415]],{u:355},1220,1930,[['a',477,587,1287],['r',223,278,1722]]],
['grundlagen','1b',[[620,1385,195,415]],{u:717},1220,1930,[['a',477,587,1287],['r',636,704,1722]]],
['grundlagen','1c',[[940,1385,295,415]],{u:1088},1220,1930,[['a',477,587,1287],['r',987,1055,1722]]]];
// Blatt 1 = Übungsblatt mit lila Notizen (uebungen.html), 2 und 3 = Beispiele aus dem Stoff (rechnen.html)
const UEB=document.body.dataset.s=='uebungen',hier=b=>(b==1)==UEB;
const BT={1:'Übungsblatt 1',2:'AB_Rasterberechnung',3:'Raster_Grundlagen'};
const id=(b,n)=>`b${b}-${n}`,name=(b,n)=>(b==1?'Aufgabe ':'Beispiel ')+(/[a-c]$/.test(n)?`${n.slice(0,-1)} ${n.slice(-1)})`:n),kurz=n=>/[a-c]$/.test(n)?n+')':n;
function blatt(b,ms,y0=165,y1=2000,fokus){
 const rec=f=>`M${f[0]} ${f[1]}h${f[2]}v${f[3]}h${-f[2]}z`;
 return `<svg class="bl" data-b="${b}" viewBox="0 ${y0} 1400 ${y1-y0}" role="img" aria-label="Originalblatt ${BL[b]}"><image href="blatt/${b}.webp" x="0" y="165" width="1500" height="1835"/>${fokus?`<path class="blass" fill-rule="evenodd" d="M0 ${y0}h1400v${y1-y0}h-1400z${ms[0][2].map(rec).join('')}${b=='grundlagen'?rec([225,1282,372,36]):''}"/>${ms[0][6].map(h=>`<rect class="hz ${h[0]}" x="${h[1]-6}" y="${h[3]}" width="${h[2]-h[1]+12}" height="36" rx="5"/>`).join('')}`:''}${ms.map(m=>{const u=m[3].u,w=m[1].length>1?42:32,cx=u||48,cy=u?1890:m[3];
 return `<a href="#${id(bn(b),m[1])}">${m[2].map(f=>`<rect class="fm" rx="8" x="${f[0]}" y="${f[1]}" width="${f[2]}" height="${f[3]}"/>`).join('')}<path class="pf" d="${u?`M${u} 1860V1812m-16 20l16 -20l16 20`:`M${48+w} ${cy}H${m[2].at(-1)[0]-12}m-20 -16l20 16l-20 16`}"/><rect class="kn" x="${cx-w}" y="${cy-26}" width="${2*w}" height="52" rx="26"/><text class="kt" x="${cx}" y="${cy+11}" text-anchor="middle">${kurz(m[1])}</text></a>`}).join('')}</svg>`}

// ---------- Eine Aufgabe ----------
let alle=[];
function task(o){const m=MK.find(x=>x[0]==o.d&&x[1]==o.n),b=bn(o.d);alle.push([b,o.n]);
 const st=[
  {t:'Zahlen aus der Aufgabe holen',h:`<table class="gg"><tr><th>Im Text steht</th><th>Das ist die</th></tr>${o.geg.map(g=>`<tr><td>${g[0]}</td><td>${g[1]}</td></tr>`).join('')}<tr><td>Gesucht</td><td><b>${o.ges}</b></td></tr></table>`},
  {t:'Formel aussuchen',m:o.f,w:o.fw},
  {t:'Einheiten prüfen',m:o.ein[0],w:o.ein[1],k:o.ein[2],n:o.ein[3]},
  {t:'Zahlen einsetzen',m:o.ins,w:'Gleiche Formel wie oben, nur stehen jetzt die Zahlen statt der Wörter da.'},...o.s];
 return `<article class="sheet" id="${id(b,o.n)}"><h3><span class="nrb">${kurz(o.n)}</span> ${b==1?BT[1]+', ':''}${name(b,o.n)}</h3><div class="paar">
 <div class="ori"><b>Original</b><figure><figcaption>${BL[o.d]}. Antippen macht es groß.</figcaption>${blatt(o.d,[m],m[4],m[5],1)}</figure>
 <p class="soll"><b>Lösung auf dem Blatt:</b> ${o.soll}</p>${o.lila?`<div class="lila"><b>Lila Notizen dazu</b>${o.lila.map(l=>`<p>„${l[0]}“<br><span>${l[1]}</span></p>`).join('')}</div>`:''}</div>
 <div class="rech"><p class="task">${o.q}</p>
 ${st.map((s,i)=>`${i==4?'<p class="ab">Jetzt ausrechnen</p>':''}<div class="st"><div class="no">${i+1}</div><div><h4>${s.t}</h4>${s.h||`<div class="m">${s.m}</div>`}${s.w?`<p class="why">${s.w}</p>`:''}${s.k?`<p class="tr">Taschenrechner: <span>${s.k}</span></p>`:''}</div>${s.n?`<div class="nr"><b>Nebenrechnung</b>${s.n.map(x=>`<div>${x}</div>`).join('')}</div>`:''}</div>`).join('')}
 <div class="erg"><b>Ergebnis</b>${o.e}</div>
 <div class="hin"><b>So schreibst du es in der Arbeit hin</b>${o.hin.map(x=>`<div class="m">${x}</div>`).join('')}</div>
 ${o.w?`<p class="warn"><b>Aufpassen:</b> ${o.w}</p>`:''}<p class="weiter" data-i="${alle.length-1}"></p></div></div></article>`}

// ---------- Formeln ----------
const fT=`${TW} = ${q(fr(AU,RW))} + 1`,fR=`${RW} = ${fr(AU,rt(TW))}`,fA=`${AU} = ${RW} <span class="nw">· ${rt(TW)}</span>`;
const wT='Gesucht sind die Tonwertstufen. Also nimmst du die Formel, in der links „Tonwertstufen“ steht.',wR='Gesucht ist die Rasterweite. Also nimmst du die Formel, in der links „Rasterweite“ steht.',wA='Gesucht ist die Auflösung. Also nimmst du die Formel, in der links „Auflösung“ steht.';
const iT=(a,r)=>`${q(fr(A(a),R(r)))} + 1`;
const iRT=(a,t)=>fr(A(a),rt(T(t))),iA=(r,t)=>`${R(r)} <span class="nw">· ${rt(T(t))}</span>`;
const kR=`${fr('10 mm',R('Rasterweite in l/cm'))}`;

// ---------- Grafiken ----------
function grid(x,y,n,s,on=[]){let h='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)h+=`<rect x="${x+c*s}" y="${y+r*s}" width="${s}" height="${s}" class="${on.includes(r*n+c)?'on':'g'}"/>`;return h+`<rect x="${x}" y="${y}" width="${n*s}" height="${n*s}" class="G"/>`}
const svgZelle=`<svg viewBox="0 0 400 230" role="img" aria-label="Eine Rasterzelle aus 4 mal 4 Rels, 4 davon belichtet">${grid(20,20,4,38,[5,6,9,10])}
<path class="l" d="M20 186v12h152v-12"/><text class="tz" x="96" y="218" text-anchor="middle">Zellenbreite = 4 Rels</text>
<text x="200" y="48">ganzes Quadrat</text><text x="200" y="68">= 1 Rasterzelle</text><text x="200" y="104">kleines Kästchen = 1 Rel</text><text x="200" y="140">ausgefüllt = Rasterpunkt</text><text x="200" y="160">4 von 16 an = 25 %</text></svg>`;
const svgInch=(()=>{let h='',w=62;for(let i=0;i<6;i++)h+=`<rect x="${14+i*w}" y="62" width="${w}" height="${w}" class="G"/>`;
 for(let i=1;i<16;i++){h+=`<path class="g" d="M${14+i*w/16} 62v${w}M14 ${62+i*w/16}h${w}"/>`}
 return `<svg viewBox="0 0 400 230" role="img" aria-label="Ein Inch mit 6 Rasterzellen, jede 16 Rels breit">${h}<path class="l" style="stroke:var(--rw)" d="M14 52v-10h372v10"/><text class="tr" x="200" y="30" text-anchor="middle">1 Inch = 6 Zellen → Rasterweite 6 lpi</text>
 <path class="l" d="M14 132v10h62v-10"/><text class="tz" x="14" y="164">1 Zelle = 16 Rels breit</text><text class="ta" x="14" y="200">16 · 6 = 96 Rels pro Inch → Auflösung 96 dpi</text></svg>`})();
const svgK=`<svg viewBox="0 0 400 200" role="img" aria-label="Zwei Rasterzellen nebeneinander, Abstand der Punktmitten ist die Rasterkonstante k"><rect class="G" x="40" y="20" width="120" height="120"/><rect class="G" x="160" y="20" width="120" height="120"/><circle class="on" cx="100" cy="80" r="34"/><circle class="on" cx="220" cy="80" r="34"/><path class="l" d="M100 80V164M220 80V164M100 158h120"/><text class="tz" x="160" y="186" text-anchor="middle">k = Abstand von Mitte zu Mitte</text><text x="296" y="70">Die Zelle ist</text><text x="296" y="90">auch k breit.</text></svg>`;

const blattKopf=(n,t,p)=>`<h2 id="blatt${n}">${n==1?BT[1]+': ':''}${t}</h2><p class="sub">${p}</p><div class="chips" data-b="${n}"></div><div class="sheet blaetter">${Object.keys(BL).filter(b=>bn(b)==n).map(b=>`<figure><figcaption><b>${BL[b]}</b></figcaption>${blatt(b,MK.filter(m=>m[0]==b))}</figure>`).join('')}</div>`;

// ---------- Inhalt ----------
let h=`<h1 class="sr">Raster: Übungsblätter vorgerechnet</h1><div class="tg"><button id="bNur">Nur Rechnung</button><button id="bTh">Hell</button></div>
<section><h2 id="basis">So geht’s</h2><p class="sub">So rechnest du jede Rasteraufgabe.</p>
<div class="sheet"><h3>Vier Wörter, mehr brauchst du nicht</h3>
<table class="ftab"><tr><th>Wort</th><th>Was es heißt</th><th>Daran erkennst du es</th></tr>
<tr><td>${AU}</td><td>Wie viele Rels auf 1 Inch oder 1 cm passen</td><td>${mA('dpi')} ${mA('dpcm')} oder eine große Zahl wie ${mA('2400/inch')}</td></tr>
<tr><td>${RW}</td><td>Wie viele Rasterzellen auf 1 Inch oder 1 cm passen</td><td>${mR('lpi')} ${mR('l/cm')} oder ${mR('60er Raster')} (= 60 l/cm)</td></tr>
<tr><td>${TW}</td><td>Wie viele verschiedene Helligkeiten möglich sind</td><td>„Tonwertstufen“, „TWS“, „Graustufen“</td></tr>
<tr><td>${ZB}</td><td>Wie viele Rels eine Rasterzelle breit ist</td><td>Steht meistens nicht da, du rechnest sie aus</td></tr></table>
<p class="sub">Aufzeichnungsfeinheit, Belichterauflösung und Auflösung sind dasselbe.</p>
<div class="two" style="margin-top:20px"><div>${svgZelle}</div><div>${svgInch}</div></div></div>
<div class="sheet"><h3>So gehst du bei jeder Aufgabe vor</h3><ol>
<li><b>Zahlen aus der Aufgabe holen.</b> Schreib auf, was gegeben ist und was gesucht ist.</li>
<li><b>Formel aussuchen.</b> Was gesucht ist, steht in der Formel links.</li>
<li><b>Einheiten prüfen.</b> Beides pro Inch oder beides pro cm. Sonst umrechnen:<br>pro cm → pro Inch: <b>mal 2,54</b><br>pro Inch → pro cm: <b>geteilt durch 2,54</b></li>
<li><b>Zahlen einsetzen.</b></li>
<li><b>Ausrechnen.</b> Die Zellenbreite sofort auf eine ganze Zahl runden, dann erst weiterrechnen.</li></ol></div>`;

// ===== Blatt 1 =====
h+='</section><section>'+blattKopf(1,'Uebungen_DRV1_Raster','Das ist das Blatt mit den lila Notizen. Es hat drei Beispiele. Das erste besteht aus zwei Rechnungen, die heißen hier 1 a) und 1 b). Die Nummern sind von mir, auf dem Blatt stehen keine.');
h+=task({d:'drv1',n:'1a',q:`Rasterweite ${mR('150 lpi')} / 48 l/cm; wie viele Tonwertstufen sind bei der Belichterauflösung ${mA('2400/inch')} / 667/cm möglich?`,
 geg:[[mA('2400/inch'),AU],[mR('150 lpi'),RW]],ges:TW,f:fT,fw:wT,ein:['dpi und lpi → passt','„/inch“ und „lpi“ heißen beide „pro Inch“. Du musst nichts umrechnen. Die beiden cm-Zahlen gehören zu 1 b).'],ins:iT(2400,150),s:tws(2400,150),e:'257 Tonwertstufen',soll:'16² + 1 = 257. Gleich ✓',hin:[`${iT('2400','150')} = 16<sup>2</sup> + 1 = 257`],
 lila:[['Steht für Tonwertstufe 0','Gemeint ist das + 1 in der Formel. Weiß zählt auch als Stufe.'],['Aufzeichnungsfeinheit entspricht Belichterauflösung','Zwei Wörter für dasselbe.'],['entweder lpi oder l/cm','Entscheide dich für eine Einheit und bleib dabei.'],['Gleiche Einheit!!!','Hier sind beide pro Inch.']]});
h+=task({d:'drv1',n:'1b',q:`Rasterweite 150 lpi / ${mR('48 l/cm')}; wie viele Tonwertstufen sind bei der Belichterauflösung 2400/inch / ${mA('667/cm')} möglich?`,
 geg:[[mA('667/cm'),AU],[mR('48 l/cm'),RW]],ges:TW,f:fT,fw:wT,ein:['/cm und l/cm → passt','Beide sind „pro cm“. Du musst nichts umrechnen.'],ins:iT(667,48),s:tws(667,48),e:'197 Tonwertstufen',soll:'14² + 1 = 197. Gleich ✓',lila:[['Entspricht rechnerisch 1795 dpi','Das ist ein Fehler auf dem Blatt: 667 · 2,54 = 1694 dpi. Für das Ergebnis ist es egal.']],hin:[`${iT('667','48')} = 13,89…<sup>2</sup> + 1 ≈ 14<sup>2</sup> + 1 = 197`],
 w:'Wundere dich nicht, dass bei 1 a) und 1 b) etwas Verschiedenes herauskommt. 667/cm sind nur 1694 dpi und nicht 2400 dpi, also sind es zwei verschiedene Aufgaben. Der lila Kommentar „1795 dpi“ auf dem Blatt stimmt nicht.'});
const a2=(o)=>task({geg:[[mA('1800 dpi'),AU],[mT('120'),TW]],ges:RW,f:fR,fw:wR,ein:['nur dpi → passt','Es gibt nur eine Zahl mit Einheit. Sie ist pro Inch, also wird auch das Ergebnis pro Inch: lpi.'],ins:iRT(1800,120),
 s:[...wurzel(120),S('Auflösung durch Zellenbreite teilen',`${fr(A('1800'),Z('11'))} = 163,63… ≈ ${R('164')}`,'1800 Rels pro Inch, immer 11 davon sind eine Zelle. Das sind rund 164 Zellen pro Inch.','1800 : 11 =',['Erste Ziffer nach dem Komma: 6','6 ist 5 oder mehr → aufrunden','→ 164']),
 S('Einheit dranschreiben',R('164 lpi'),'Eine Rasterweite pro Inch schreibt man mit lpi.',0,['Falls l/cm gefragt ist:','164 : 2,54 = 64,56… ≈ 65 l/cm'])],
 e:'Rasterweite 164 lpi',hin:[`${iRT('1800 dpi','120')} = ${fr('1800 dpi','10,95…')} ≈ ${fr('1800 dpi','11')} ≈ 164 lpi`],...o});
h+=a2({d:'drv1',n:'2',q:`Bei der Belichterauflösung von ${mA('1800 dpi')} sollen rund ${mT('120')} Tonwertstufen erreicht werden. Welche Rasterweite ist höchstens möglich?`,soll:'rund 164. Gleich ✓ (Das Blatt schreibt „dpi“ dahinter, richtig ist lpi.)',lila:[['Hier mathematisch runden. Es geht nicht um RELS','Ganz normal runden: 10,95 wird 11, weil nach dem Komma eine 9 steht.'],['Wäre rechnerisch 65l/cm','164 : 2,54 = 64,56…, also rund 65 l/cm.']]});
const a3=(o)=>task({geg:[[mR(o.rt),RW],[mT('200'),TW]],ges:`${AU} in dpi`,f:fA,fw:wA,ein:['l/cm, gesucht ist dpi → am Ende umrechnen','Du rechnest erst mit cm. Das Ergebnis ist dann auch pro cm und muss am Schluss noch in dpi.'],ins:iA(80,200),
 s:[...wurzel(200),S('Rasterweite mal Zellenbreite',`${R('80')} · ${Z('14')} = ${A('1120 pro cm')}`,'80 Zellen pro cm, jede 14 Rels breit.','80 × 14 =',['80 · 10 = 800','80 · 4 = 320','800 + 320 = 1120']),
 S('In dpi umrechnen',`1120 · 2,54 = 2844,8 ≈ ${A('2845 dpi')}`,'dpi heißt „pro Inch“. Von cm zu Inch: mal 2,54.','1120 × 2,54 =')],
 e:'Belichterauflösung 2845 dpi',hin:[`80/cm · ${rt('200')} = 80/cm · 14,14… ≈ 80/cm · 14 = 1120/cm`,'1120/cm · 2,54 ≈ 2845 dpi'],...o});
h+=a3({d:'drv1',n:'3',rt:'80/cm',q:`Bei der Rasterweite ${mR('80/cm')} sollen rund ${mT('200')} Tonwertstufen erreicht werden. Welche Belichterauflösung in dpi ist mindestens nötig?`,soll:'2845 dpi. Gleich ✓',lila:[['Enthält aus Tonwertstufe 0, daher keine Subtraktion von 1 (-1) nötig!','In den 200 ist Weiß schon dabei. Darum steht unter der Wurzel kein − 1.'],['Ergebnis umgerechnet in dpi 1120 l/cm x2,54','Das ist der letzte Schritt: 1120 · 2,54 = 2844,8, rund 2845.']],w:'1120 ist noch nicht die Lösung. Gefragt ist dpi, also den letzten Schritt nicht vergessen.'});

// ===== Blatt 2 =====
h+='</section><section>'+blattKopf(2,'AB_Rasterberechnung','Die Beispiele aus dem Arbeitsblatt zum Stoff, von oben nach unten. a) und b) stehen hier wirklich so auf dem Blatt, nämlich bei 6. Die übrigen Nummern sind von mir.');
h+=task({d:'ab-begriffe',n:'1',q:`In diesem Beispiel sind es ${mR('6 Rasterzellen pro Inch')}. 1 Rasterzelle besteht aus ${mZ('16 x 16 Rel')}.`,geg:[[mZ('16 x 16 Rel'),`${ZB}: 16`],[mR('6 Rasterzellen pro Inch'),`${RW}: 6 lpi`]],ges:`${AU}, danach ${TW}`,
 f:`${AU} = ${ZB} · ${RW}<br>${fT}`,fw:'Hier sind zwei Dinge gesucht, also brauchst du zwei Formeln nacheinander.',ein:['alles pro Inch → passt',''],ins:`${Z('16')} · ${R('6')}<br>${iT(96,6)}`,
 s:[S('Auflösung ausrechnen',`${Z('16')} · ${R('6')} = ${A('96 dpi')}`,'6 Zellen nebeneinander, jede 16 Rels breit. Das sind 96 Rels auf 1 Inch.','16 × 6 ='),...tws(96,6)],e:'96 dpi und 257 Tonwertstufen',soll:'96 dpi und (96 : 6)² + 1 = 257. Gleich ✓',hin:['16 · 6 = 96 dpi','(96 : 6)<sup>2</sup> + 1 = 16<sup>2</sup> + 1 = 257']});
h+=`<div class="sheet"><div class="two"><div>${svgK}</div><div><h3>Vor Beispiel 2, 3 und 5: Was ist k?</h3><p>k heißt <b>Rasterkonstante</b>. Das ist der Abstand von der Mitte eines Rasterpunkts zur Mitte des nächsten. So breit ist auch eine Rasterzelle.</p><p>1 cm = 10 mm<br>1 Inch = 25,4 mm</p></div></div></div>`;
const g40=[[mR('40 l/cm'),RW]],k40=S('Teilen',`${fr('10 mm',R('40'))} = 0,25 mm`,'Auf 10 mm liegen 40 Zellen nebeneinander. Eine Zelle ist also 10 geteilt durch 40 breit.','10 : 40 =',['Weg auf dem Blatt:','1 : 40 = 0,025 cm','0,025 · 10 = 0,25 mm']);
const eK=['l/cm → oben 10 mm','Die Rasterweite ist pro cm. 1 cm sind 10 mm, darum steht oben 10 mm. Bei lpi würde oben 25,4 mm stehen.'];
h+=task({d:'ab-1',n:'2',q:`Rechnung: Rasterweite ${mR('40 l/cm')}. Wie groß ist die Rasterkonstante in mm?`,geg:g40,ges:'Rasterkonstante k in mm',f:`k = ${kR}`,fw:'Gesucht ist k, also die Formel mit k links.',ein:eK,ins:`k = ${fr('10 mm',R('40'))}`,s:[k40],e:'k = 0,25 mm',soll:'0,25 mm. Gleich ✓',hin:[`k = ${fr('10 mm','40')} = 0,25 mm`]});
h+=task({d:'ab-1',n:'3',q:`Rechnung: Rasterweite ${mR('40 l/cm')}. Welche Fläche hat die Rasterzelle?`,geg:g40,ges:'Fläche der Rasterzelle A<sub>z</sub> in mm²',f:`A<sub>z</sub> = k<sup>2</sup> = ${q(kR)}`,fw:'Die Zelle ist ein Quadrat mit der Seite k. Fläche vom Quadrat: Seite mal Seite.',ein:eK,ins:`A<sub>z</sub> = ${q(fr('10 mm',R('40')))}`,
 s:[k40,S('Hoch 2 nehmen','0,25 · 0,25 = 0,0625 mm²','Aus mm wird beim Malnehmen mm².','0,25 × 0,25 =',['25 · 25 = 625','2 + 2 = 4 Stellen nach dem Komma','→ 0,0625'])],e:'A<sub>z</sub> = 0,0625 mm²',soll:'0,0625 mm². Gleich ✓',hin:[`k = ${fr('10 mm','40')} = 0,25 mm`,'A<sub>z</sub> = (0,25 mm)<sup>2</sup> = 0,0625 mm²']});
h+=task({d:'ab-1',n:'4',q:`Berechnen Sie, mit welcher Auflösung (dpi) ein Belichter mit einer Farbtiefe von ${mT('8 Bit/Kanal')} und der Rasterweite ${mR('70 l/cm')} ohne Qualitätsverlust ausgeben kann.`,geg:[[mT('8 Bit/Kanal'),`${TW}: 2<sup>8</sup> = 256`],[mR('70 l/cm'),RW]],ges:`${AU} in dpi`,
 f:`${AU} = ${RW} <span class="nw">· ${rt(TW+' − 1')}</span>`,fw:'Auf dem Blatt heißen die Tonwertstufen hier „Graustufen“, das ist dasselbe. Hier steht die Formel mit − 1 unter der Wurzel.',
 ein:[`${R('70 l/cm')} · 2,54 = 177,8 ≈ ${R('178 lpi')}`,'Gesucht ist dpi, also pro Inch. Die 70 ist aber pro cm. Deshalb zuerst umrechnen: mal 2,54.','70 × 2,54 =',['Wie wird aus 8 Bit 256?','2 · 2 · 2 · 2 · 2 · 2 · 2 · 2','16 · 16 = 256']],ins:iA(178,'256 − 1'),
 s:[S('Unter der Wurzel rechnen','256 − 1 = 255','Zuerst das Minus, dann die Wurzel.'),S('Wurzel ziehen',`${rt('255')} = 15,96…`,'Damit bekommst du die Zellenbreite.','√ 255 ='),runden(Math.sqrt(255)),S('Rasterweite mal Zellenbreite',`${R('178')} · ${Z('16')} = ${A('2848 dpi')}`,'','178 × 16 =',['178 · 10 = 1780','178 · 6 = 1068','1780 + 1068 = 2848'])],
 e:'Belichterauflösung 2848 dpi',soll:'2.848 dpi. Gleich ✓',hin:['70 l/cm · 2,54 ≈ 178 lpi','8 Bit = 2<sup>8</sup> = 256 Graustufen',`178 · ${rt('256 − 1')} ≈ 178 · 16 = 2848 dpi`],w:'Rechne mit der gerundeten 178 weiter, so macht es das Blatt. Mit 177,8 kommt 2845 heraus.'});
h+=task({d:'ab-2',n:'5',q:`Rechnung: Rasterweite ${mR('40 l/cm')}, Flächendeckungsgrad ${mT('30 %')}. Welche Fläche hat ein Rasterpunkt?`,geg:[[mR('40 l/cm'),RW],[mT('30 %'),'Flächendeckungsgrad F']],ges:'Fläche des Rasterpunkts A<sub>r</sub> in mm²',f:`A<sub>r</sub> = ${q(kR)} <span class="nw">· ${fr(T('F'),'100 %')}</span>`,fw:'Flächendeckungsgrad 30 % heißt: Der Punkt füllt 30 % der Zelle. Also Fläche der ganzen Zelle mal 30 %.',ein:eK,ins:`${q(fr('10 mm',R('40')))} <span class="nw">· ${fr(T('30 %'),'100 %')}</span>`,
 s:[k40,S('Hoch 2 nehmen','0,25 · 0,25 = 0,0625 mm²','Das ist die ganze Zelle, also 100 %. Gleich wie Beispiel 3.','0,25 × 0,25 ='),S('Prozent in eine Zahl umwandeln',`${fr(T('30 %'),'100 %')} = 0,3`,'','30 : 100 ='),S('Malnehmen','0,0625 · 0,3 = 0,01875 mm²','30 % von der ganzen Zelle.','0,0625 × 0,3 =',['625 · 3 = 1875','4 + 1 = 5 Stellen nach dem Komma','→ 0,01875'])],
 e:'A<sub>r</sub> = 0,01875 mm²',soll:'0,01875 mm². Gleich ✓',hin:['100 % = (0,25 mm)<sup>2</sup> = 0,0625 mm²','30 % = 0,0625 mm² · 0,3 = 0,01875 mm²']});
const keine='Keine, das Blatt ist hier leer.';
h+=task({d:'ab-2',n:'6a',q:`a) Wie viel TWS sind bei einer Auflösung von ${mA('2400 dpi')} und ${mR('60er Raster')} möglich?`,geg:[[mA('2400 dpi'),AU],[mR('60er Raster'),`${RW}: 60 l/cm`]],ges:`${TW} (TWS)`,f:fT,fw:wT,
 ein:[`${R('60 l/cm')} · 2,54 = ${R('152,4 lpi')}`,'dpi ist pro Inch, ein 60er Raster ist aber pro cm. <b>Passt nicht!</b> Also die 60 umrechnen: mal 2,54.','60 × 2,54 ='],ins:iT('2400','152,4'),s:tws(2400,152.4),e:'257 Tonwertstufen',soll:keine,hin:['60 l/cm · 2,54 = 152,4 lpi',`${iT('2400','152,4')} = 15,74…<sup>2</sup> + 1 ≈ 16<sup>2</sup> + 1 = 257`],w:'Der häufigste Fehler: direkt 2400 : 60 rechnen. Das ist falsch, weil dpi und l/cm nicht zusammenpassen.'});
h+=task({d:'ab-2',n:'6b',q:`b) Wie viel TWS sind bei einer Auflösung von ${mA('667 dpcm')} und ${mR('48er Raster')} möglich?`,geg:[[mA('667 dpcm'),AU],[mR('48er Raster'),`${RW}: 48 l/cm`]],ges:`${TW} (TWS)`,f:fT,fw:wT,ein:['dpcm und l/cm → passt','dpcm heißt „dots per cm“, also pro cm. Beide sind pro cm, du musst nichts umrechnen.'],ins:iT(667,48),s:tws(667,48),e:'197 Tonwertstufen',soll:`${keine} Gleiche Zahlen wie Übungsblatt 1, Aufgabe 1 b), dort steht 197 ✓`,hin:[`${iT('667','48')} = 13,89…<sup>2</sup> + 1 ≈ 14<sup>2</sup> + 1 = 197`]});
h+=a2({d:'ab-3',n:'7',q:`Bei einer Auflösung von ${mA('1800 dpi')} sollen rund ${mT('120')} TWS erreicht werden. Gesucht ist die Rasterweite.`,soll:`${keine} Gleiche Zahlen wie Übungsblatt 1, Aufgabe 2, dort steht 164 ✓`});
h+=a3({d:'ab-3',n:'8',rt:'80er Raster',q:`Bei einem ${mR('80er Raster')} sollen rund ${mT('200')} TWS erreicht werden. Gesucht ist die Auflösung.`,soll:`${keine} Gleiche Zahlen wie Übungsblatt 1, Aufgabe 3, dort steht 2845 dpi ✓`,ges:AU,e:'Auflösung 1120 dpcm, das sind 2845 dpi',ein:['80er Raster = 80 l/cm','Es gibt nur eine Zahl mit Einheit. Sie ist pro cm, also wird das Ergebnis zuerst auch pro cm. Danach rechnest du es noch in dpi um.'],w:'Hier steht nicht dabei, in welcher Einheit. Schreib am besten beides hin.'});
h+=task({d:'ab-4',n:'9',q:`Auflösung ${mA('1800 dpi')}, Rasterweite ${mR('110lpi')}. Gesucht: Anzahl der Rels für Höhe und Breite der Rasterzelle.`,geg:[[mA('1800 dpi'),AU],[mR('110lpi'),RW]],ges:`Seitenlänge der Rasterzelle in Rels (= ${ZB})`,f:`Seitenlänge = ${fr(AU,RW)}`,fw:'Gesucht ist nur, wie viele Rels die Zelle breit und hoch ist. Also kein „hoch 2“ und kein „plus 1“.',ein:['dpi und lpi → passt','Beide sind pro Inch.'],ins:fr(A('1800'),R('110')),s:teilen(1800,110),e:'16 Rels breit und 16 Rels hoch',soll:keine,hin:[`${fr('1800','110')} = 16,36… ≈ 16 Rels`]});
h+=task({d:'ab-4',n:'10',q:`Auflösung von ${mA('1000 dpcm')} und ${mR('60 l/cm')}. Gesucht ist die Anzahl der Rels.`,geg:[[mA('1000 dpcm'),AU],[mR('60 l/cm'),RW]],ges:'Anzahl aller Rels in einer Rasterzelle',f:`Rels pro Zelle = ${q(fr(AU,RW))}`,fw:'Gesucht sind alle Rels der Zelle, also Breite mal Höhe. Deshalb „hoch 2“.',ein:['dpcm und l/cm → passt','Beide sind pro cm.'],ins:q(fr(A('1000'),R('60'))),s:[...teilen(1000,60),quad(17)],e:'289 Rels pro Rasterzelle',soll:keine,hin:[`${q(fr('1000','60'))} = 16,66…<sup>2</sup> ≈ 17<sup>2</sup> = 289 Rels`],w:'Hier kein plus 1. Das plus 1 gibt es nur, wenn Tonwertstufen gesucht sind.'});
h+=task({d:'ab-4',n:'11',q:`${mR('60er Raster')}. Gesucht Seitenlänge in µm der Rels.`,geg:[[mR('60er Raster'),`${RW}: 60 l/cm`]],ges:'Seitenlänge in µm',f:`Seitenlänge = ${fr('10000 µm',R('Rasterweite in l/cm'))}`,fw:'Auf dem Blatt stehen zwei Formeln. Du brauchst die obere, weil ein 60er Raster pro cm ist. Die untere mit 25400 ist für lpi.',ein:['l/cm → oben 10000 µm','1 cm sind 10000 µm.',0,['1 cm = 10 mm','1 mm = 1000 µm','10 · 1000 = 10000 µm']],ins:fr('10000 µm',R('60')),s:[S('Teilen',`${fr('10000 µm',R('60'))} = 166,66… ≈ 167 µm`,'Auf 10000 µm liegen 60 Zellen nebeneinander.','10000 : 60 =',['Erste Ziffer nach dem Komma: 6','6 ist 5 oder mehr → aufrunden','→ 167'])],e:'Rund 167 µm',soll:keine,hin:[`${fr('10000 µm','60')} = 166,66… ≈ 167 µm`],w:'Das Blatt nennt das „Seitenlänge des Rel“. Wenn man durch die Rasterweite teilt, bekommt man aber die Breite der ganzen Rasterzelle. Rechne es in der Arbeit wie auf dem Blatt, aber frag eure Lehrkraft am besten kurz danach.'});

// ===== Blatt 3 =====
h+='</section><section>'+blattKopf(3,'Raster_Grundlagen','Drei Bilder nebeneinander, alle mit 1524 dpi. Sie heißen hier 1 a), 1 b) und 1 c), von links nach rechts. Auf dem Blatt steht die Formel als N = m · n + 1. Das ist dasselbe wie Zellenbreite mal Zellenbreite plus 1.');
const e3=[`${fr(A('1524'),'2,54')} = ${A('600 pro cm')}`,'dpi ist pro Inch, das Raster ist pro cm. <b>Passt nicht!</b> Hier rechnest du am leichtesten die Auflösung um: geteilt durch 2,54.','1524 : 2,54 ='];
const b3=(n,r,o)=>task({d:'grundlagen',n,q:`Belichterauflösung ${mA('1524 dpi')}, ${mR(r+'er Raster')}. Anzahl der darstellbaren Tonwerte?`,geg:[[mA('1524 dpi'),AU],[mR(r+'er Raster'),`${RW}: ${r} l/cm`]],ges:`Anzahl der Tonwerte N (= ${TW})`,f:`N = m · n + 1<br><span class="nw">m = n = ${fr(AU,RW)}</span>`,fw:'m sind die Spalten und n die Zeilen der Zelle. Beide sind gleich groß, nämlich die Zellenbreite.',ein:e3,ins:`m = n = ${fr(A('600'),R(r))}`,...o});
h+=b3('1a',60,{s:[...teilen(600,60),S('Spalten mal Zeilen',`${Z(10)} · ${Z(10)} = 100`,'10 Spalten mal 10 Zeilen. Zähl ruhig im Bild nach.','10 × 10 ='),S('Plus 1',`100 + 1 = ${T(101)}`,'Die 1 steht für Weiß.')],e:'N = 101 Tonwerte',soll:'N = 10 · 10 + 1 = 101. Gleich ✓',hin:['1524 dpi : 2,54 = 600/cm','600 : 60 = 10','N = 10 · 10 + 1 = 101']});
h+=b3('1b',120,{s:[...teilen(600,120),S('Spalten mal Zeilen',`${Z(5)} · ${Z(5)} = 25`,'5 Spalten mal 5 Zeilen.','5 × 5 ='),S('Plus 1',`25 + 1 = ${T(26)}`,'Die 1 steht für Weiß.')],e:'N = 26 Tonwerte',soll:'N = 5 · 5 + 1 = 26. Gleich ✓',hin:['1524 dpi : 2,54 = 600/cm','600 : 120 = 5','N = 5 · 5 + 1 = 26'],w:'Feineres Raster heißt weniger Tonwerte. In jede Zelle passen weniger Rels.'});
h+=b3('1c',120,{s:[...teilen(600,120),S('Spalten mal Zeilen',`${Z(5)} · ${Z(5)} = 25`,'Eine Zelle hat 25 Rels, genau wie bei 1 b).','5 × 5 ='),S('Mal 4','4 · 25 = 100','Auf dem rechten Bild gehören 4 Zellen zusammen. Darum mal 4.','4 × 25 ='),S('Plus 1',`100 + 1 = ${T(101)}`,'Die 1 steht für Weiß.')],e:'N = 101 Tonwerte',soll:'N = 4 · 5 · 5 + 1 = 101. Gleich ✓',hin:['1524 dpi : 2,54 = 600/cm','600 : 120 = 5','N = 4 · 5 · 5 + 1 = 101']});

h+='</section>';
app.innerHTML=h.replace(/(\d) (l\/cm|lpi|dpi|dpcm|mm|µm|cm|%|Bit|Rels)/g,'$1\u00a0$2').replace(/(Aufgabe|Beispiel|Übungsblatt) (\d)/g,'$1\u00a0$2').replace(/(\d) ([abc]\))/g,'$1\u00a0$2');
document.querySelectorAll('main section').forEach(s=>{const k=s.querySelector('h2').id;if((k=='blatt1')!=UEB)s.remove()});
document.querySelectorAll('.chips').forEach(c=>c.innerHTML=alle.filter(a=>a[0]==c.dataset.b).map(a=>`<a href="#${id(...a)}">${name(...a)}</a>`).join(''));
document.querySelectorAll('.weiter').forEach(w=>{const n=alle[+w.dataset.i+1];w.innerHTML=n&&hier(n[0])?`<a href="#${id(...n)}">Weiter: ${name(...n)}</a>`:UEB?`<a href="./#formeln">Weiter: Alle Formeln</a>`:`<a href="./#abfrage">Weiter: Abfrage</a>`});
app.addEventListener('click',e=>{const v=e.target.closest('.bl');if(!v)return;
 if(v.closest('.blaetter')&&e.target.closest('a'))return; // Nummer auf dem ganzen Blatt: direkt zur Rechnung
 e.preventDefault();const b=v.dataset.b;dT.textContent=BL[b];dB.innerHTML=blatt(b,MK.filter(m=>m[0]==b));dlg.showModal();dlg.scrollTop=0});
dX.onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target==dlg||e.target.closest('a'))dlg.close()};
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const th=d=>{document.body.classList.toggle('dark',d);bTh.textContent=d?'Hell':'Dunkel';ls.set('rth',d?'d':'l')};
th(ls.get('rth')!=='l');bTh.onclick=()=>th(!document.body.classList.contains('dark'));
bNur.onclick=()=>{bNur.textContent=document.body.classList.toggle('nur')?'Mit Erklärung':'Nur Rechnung'};
// Reiter und direkte Links zu jeder Aufgabe
const tabs=document.getElementById('tabs');
if(UEB)tabs.innerHTML='<a href="#blatt1">Übungsblatt 1</a>';
else{tabs.innerHTML=LT.map(([i,n])=>`<a href="${i=='rechnen'?'#basis':'./#'+i}"${i=='rechnen'?' class="on"':''}>${n}</a>`).join('');
 document.querySelector('.tg').insertAdjacentHTML('afterend','<div class="unter"><a href="#basis">So geht’s</a><a href="#blatt2">AB_Rasterberechnung</a><a href="#blatt3">Raster_Grundlagen</a></div>')}
function ort(){const x=location.hash.slice(1),z=document.getElementById(x);
 if(!z&&/^(basis|blatt\d|b\d-\w+)$/.test(x))return location.replace((UEB?'rechnen.html':'uebungen.html')+location.hash); // alte Links
 const s=z?.closest('section')||document.querySelector('section'),k=s.querySelector('h2').id;
 document.querySelectorAll('section').forEach(y=>y.classList.toggle('on',y==s));
 document.querySelectorAll(UEB?'#tabs a':'.unter a').forEach(a=>a.classList.toggle('on',a.hash=='#'+k));!z||z.id==k?scrollTo(0,0):z.scrollIntoView()}
onhashchange=ort;ort();
