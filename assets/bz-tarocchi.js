/* Benessere Zen · Mazzi delle intenzioni. */
(() => {
  'use strict';
  if (window.BZTarocchi) return;

  const selector = '[data-bz-tarocchi]';
  const instances = new WeakMap();
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const FINE = matchMedia('(hover:hover) and (pointer:fine)');
  const rad = degrees => degrees * Math.PI / 180;
  const plainTitle = title => title.replace(/\u00ad/g, '');
  const label = title => plainTitle(title).replace(/\s+/g, ' ').trim();
  const mobileTitles = new Map([
    ['agitazione', 'Rabbia'], ['tristezza', 'Tristezza'], ['blocco', 'Blocco']
  ]);
  const clamp01 = value => Math.max(0, Math.min(1, value));
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);

  /* geometria comune ai due mazzi.
     rot: gradi per posizione nella fila; curve: discesa delle carte esterne (× altezza carta); rowGap: distanza tra le file (× altezza);
     wide: la fila sotto è più larga; sp: passo tra le carte (× larghezza) che lascia leggere per intero i nomi delle carte coperte a 1440
     (0,6 sotto i 768px, dove i nomi coperti sono parziali come in M1); fw: il mazzo da 10 occupa l'85% della colonna; cap: carta massima. */
  /* 19/11 sera (Michael da iPhone): carte più grandi.
     Sotto i 768px il 5+5 aperto riempie il pannello lasciando sideMobile (18px) per lato; passo 0,5: la striscia scoperta di ogni carta
     resta larga come prima (0,5 × 94 ≈ 0,6 × 79 = 47px a 390), le carte crescono del 19%. Il 3+3 usa la stessa carta.
     Da 768 in su il 10 occupa il 92% della colonna (era 85%), tetto 156px (era 140): sempre ≥ 16px dal bordo del pannello.
     edge: distanza minima della carta estratta (ingrandita) dal bordo dello stage. */
  /* 19/11 notte (Michael: «allargare un po' tutte… trovare l'equilibrio»).
     Mobile: file da 3 a passo 0,8 (nomi interi, la carta non cambia); file da 5 da 0,5 a 0,55 (carta −6%).
     Per avere ≥85% di nome anche su Concentrazione/Comunicazione nel 5+5 servirebbe passo 0,73 → carta 72,5px a 390: nome 8,1px e le pietre (10px)
     non ci stanno più (il disco scende al 12% della carta). Misure in shots/finale-pannelli/controlli.md.
     Desktop: file da 3 a passo 0,95; quando la carta è al tetto anche il passo del 5+5 cresce fino a spMax. */
  /* 19/11 22:45 (riferimento di Michael, ricerca/iphone-michael-2158/rif-arco-michael.png): su mobile ogni fila è un arco a mano di carte.
     Carta centrale dritta e più alta, laterali ±6° e ±12° (rotMobile 6 per posizione) con caduta 0,07 × altezza × posizione² (0,07 e 0,28);
     carte quasi affiancate (passo 0,78 della carta nel 5+5, 0,85 nel 3+3; nomi coperti ≥ 85%), fila sotto uguale (wideMobile 1), file distanziate 1,1 × altezza. Il 3+3 segue la stessa logica.
     Desktop invariato. */
  const P={rot:6,curve:.07,sp:.79,spMax:.95,sp3:.95,fw:.92,cap:156,rowGap:1.02,wide:1,spMobile:.78,sp3Mobile:.85,edge:16,edgeMobile:8,rotMobile:6,curveMobile:.07,wideMobile:1,stagMobile:0,
    /* 19/11 23:10: mobile misurato carta per carta su ricerca/iphone-michael-2302/riferimento.png (Gioia 146×242 px immagine, pannello 732 px):
       carta 3:5; per posizione dal centro [x in larghezze carta, caduta in altezze carta, rotazione]; file a 1,124 altezze; margine minimo 2px */
    ratMobile:5/3, arcMobile:[[0,0,0],[.893,.087,12.35],[1.770,.277,19.1]], rowGapRef:1.124, sideRef:.4, cwMinRef:72, cwShrink:.965, cwBoostFrom: 414, cwBoost: 1.05, cwBoostCap: 78, sideWideMobile: 12};
  const MOB=()=>innerWidth<768;
  const S1=()=>!MOB() && innerWidth<1024;
  const TWOCOL=()=>innerWidth>=1024;
  const DISMISS=()=>innerWidth<1024;
  const vwNow=()=>document.documentElement.clientWidth;
  const mobileSa=cw=>Math.min(2.35, Math.max(1.58, 178 / cw));
  const RAT=()=>MOB()?P.ratMobile:1.5; // 19/11 22:46 (Michael): carta corta e piena (2:3) ovunque, come rif-arco-michael.png; le pietre stanno sul retro
  function rowsFor(key) {
    if (key === 'senti') return [3, 3];
    return MOB() ? [3, 4, 3] : [5, 5];
  }
  function layoutParams(key, vw) {
    if (vw < 768) {
      return key === 'senti'
        ? { side: 10, gap: vw <= 340 ? 5 : 8, rotStep: 2.8, dropFrac: 0.052, rowGapFrac: 1.08, cap: 118, minCw: 74, padTop: 12, padBot: 16 }
        : { side: 8, gap: vw <= 340 ? 3 : 6, rotStep: 2.2, dropFrac: 0.048, rowGapFrac: 1.06, cap: 92, minCw: 56, padTop: 12, padBot: 16 };
    }
    if (vw < 1024) {
      return key === 'senti'
        ? { side: 18, gap: 18, rotStep: 3.2, dropFrac: 0.055, rowGapFrac: 1.08, cap: 150, minCw: 100, padTop: 16, padBot: 20 }
        : { side: 14, gap: 10, rotStep: 2.6, dropFrac: 0.06, rowGapFrac: 1.08, cap: 126, minCw: 90, padTop: 16, padBot: 20 };
    }
    const capSenti = vw >= 1360 ? 162 : vw >= 1200 ? 148 : 132;
    const capDes = vw >= 1360 ? 146 : vw >= 1200 ? 132 : 114;
    return key === 'senti'
      ? { side: 18, gap: vw >= 1280 ? 18 : 12, rotStep: 3.4, dropFrac: 0.055, rowGapFrac: 1.08, cap: capSenti, minCw: 96, padTop: 18, padBot: 22 }
      : { side: 12, gap: vw >= 1280 ? 9 : 4, rotStep: 2.6, dropFrac: 0.065, rowGapFrac: 1.08, cap: capDes, minCw: 86, padTop: 18, padBot: 22 };
  }
  function solveLayout(W, rows, params) {
    const maxRel = Math.max(...rows.map(count => (count - 1) / 2));
    const rOuter = rad(maxRel * params.rotStep);
    const fits = cw => {
      const ch = cw * RAT();
      const step = cw + params.gap;
      const halfSpan = maxRel * step + (cw / 2) * Math.cos(rOuter) + (ch / 2) * Math.sin(rOuter);
      return 2 * halfSpan <= W - 2 * params.side;
    };
    let cw = params.cap;
    while (cw > params.minCw && !fits(cw)) cw -= 0.5;
    cw = Math.max(params.minCw, Math.round(cw * 2) / 2);
    const ch = cw * RAT();
    let step = cw + params.gap;
    if (cw >= params.cap - 0.01) {
      const halfAvail = (W - 2 * params.side) / 2;
      const edge = (cw / 2) * Math.cos(rOuter) + (ch / 2) * Math.sin(rOuter);
      const maxStepAvail = maxRel > 0 ? (halfAvail - edge) / maxRel : step;
      step = Math.min(cw + Math.max(params.gap, cw * 0.14), Math.max(cw + params.gap, maxStepAvail));
    }
    return { cw, ch, step, maxRel };
  }
  function init(section) {
    if (instances.has(section)) return;

    const deckData = JSON.parse(section.querySelector('[data-deck-data]').textContent);
    const { cards, backs } = deckData;
    const controller = new AbortController();
    const { signal } = controller;
    const decks = [];
    const timers = new Set();
    const listen = (target, type, fn) => target.addEventListener(type, fn, { signal });
    const later = (fn, delay) => {
      const id = setTimeout(() => {
        timers.delete(id);
        fn();
      }, delay);
      timers.add(id);
      return id;
    };
    // V3.2: opzione variante invito al tap ('B' = solo anello + micro-peek 3D raccomandata, 'A' = Lucide pointer + anello + micro-peek, 'OFF' = spento)
    const tapHintVariant = String(section.dataset.tapHint || deckData.tapHintVariant || 'B').toUpperCase();
    // Icona reale da libreria gratuita Lucide (lucide-static v1.94.0, pointer.svg), stroke 1.25px oro
    const LUCIDE_POINTER_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 14a8 8 0 0 1-8 8"/><path d="M18 11v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M14 10V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1"/><path d="M10 9.5V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v10"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>';
    const FAN_OPEN_DUR = 820;

    // Allo scroll ogni ventaglio si apre una volta sola, SOLO quando lo stage è davvero nel viewport
    // (mobile >= 0.68, desktop >= 0.55, con guardia dinamica per schermi bassi così non resta mai chiuso).
    const revealed = new WeakSet();
    function revealOnce(deck) {
      if (!deck || revealed.has(deck)) return;
      revealed.add(deck);
      observer.unobserve(deck.stage);
      deck.setOpen(true);
    }
    function neededRatio(stageEl) {
      const base = MOB() ? 0.46 : 0.40;
      const h = stageEl.getBoundingClientRect().height || stageEl.offsetHeight || 1;
      return Math.min(base, Math.max(0.28, (window.innerHeight * 0.45) / h));
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const deck = decks.find(item => item.stage === entry.target);
        if (!deck || revealed.has(deck)) continue;
        if (entry.intersectionRatio < neededRatio(deck.stage)) continue;
        revealOnce(deck);
      }
    }, { threshold: [0, 0.2, 0.28, 0.35, 0.4, 0.46, 0.55, 0.68, 0.85, 1], rootMargin: '0px 0px -2% 0px' });

    function columns() {
      section.classList.toggle('tar-1col', !TWOCOL());
    }

    function categoryMarkup(value) {
      const items = String(value || '').split('·').map(item => item.trim()).filter(Boolean);
      if (!items.length) return '';
      return `<span class="tc__cats">${items.map(item => `<span>${escape(item)}</span>`).join('')}</span>`;
    }
    function face(card, deck) {
      const art = card.art
        ? `<img class="tc__art-image--${escape(card.slug)}" src="${escape(card.art)}" alt="" loading="lazy" decoding="async">`
        : '';
      const motto = card.motto ? `<span class="tc__bmotto">${escape(card.motto)}</span>` : '';
      const count = card.countLabel ? `<span class="tc__count">${escape(card.countLabel)}</span>` : '';
      return `<span class="tc__glow" aria-hidden="true"></span><span class="tc__flip" aria-hidden="true">
<span class="tc__face tc__front"><span class="tc__num"><i class="tc__bz"></i></span><span class="tc__art"><span class="tc__sym tc__sym--art">${art}</span></span>
<span class="tc__cart"><span class="tc__title">${escape(card.title)}</span></span></span>
<span class="tc__face tc__back"><span class="tc__seal"><img src="${escape(backs[deck])}" width="320" height="279" alt="" decoding="async"></span>
<span class="tc__bgroup"><span class="tc__bname">${escape(plainTitle(card.title))}</span><span class="tc__brule"></span>
${motto}${categoryMarkup(card.categories)}${count}</span></span></span>`;
    }

    /* Il fitting del retro conserva la tipografia del nome e del motto a carta girata. */
    function natW(el,ws){ const m=el.cloneNode(true); m.style.cssText+=';position:absolute;visibility:hidden;left:0;top:0;width:max-content;max-width:none;min-height:0;margin:0;padding:0;white-space:'+(ws||'pre')+';display:block';
      el.parentElement.appendChild(m); const w=m.offsetWidth; m.remove(); return w; }
    function fitBackLine(t,avail,minPx){
      t.style.fontSize=t.style.letterSpacing=t.style.whiteSpace=''; const f0=parseFloat(getComputedStyle(t).fontSize);
      if (f0 < minPx) t.style.fontSize = minPx + 'px';
      const base = Math.max(f0, minPx);
      const w = natW(t);
      if (w <= avail) return base;
      let f=base*avail/w;
      if(f<minPx&&/ /.test(t.textContent.replace(/\n/g,' '))){ // a capo bilanciato: decide la parola più lunga
        t.style.whiteSpace='pre-line'; const words=t.textContent.split(/\s+/); let ww=0;
        for(const x of words){ const s=document.createElement('span'); s.textContent=x; s.style.font=getComputedStyle(t).font; t.parentElement.appendChild(s); s.style.cssText+=';position:absolute;visibility:hidden;white-space:pre'; ww=Math.max(ww,s.offsetWidth); s.remove(); }
        f=Math.min(base,base*avail/ww); }
      if(f<minPx){ const n=Math.max(1,t.textContent.trim().length-1), wMin=w*minPx/base; const ls=Math.max(-.04,(avail-wMin)/(n*minPx));
        f=minPx; let l2=ls; t.style.fontSize=f+'px'; t.style.letterSpacing=l2.toFixed(3)+'em'; let w2=natW(t);
        while(w2>avail&&l2>-.04){ l2=Math.max(-.04,l2-.005); t.style.letterSpacing=l2.toFixed(3)+'em'; w2=natW(t); }
         }
      t.style.fontSize=(Math.floor(f*100)/100)+'px'; return f; }
    function fitBacks(root){
      root.querySelectorAll('.tc').forEach(li=>{
        const cw=li.offsetWidth; if(!cw) return;
        const b=li.querySelector('.tc__back'), group=b&&b.querySelector('.tc__bgroup'), nm=b&&b.querySelector('.tc__bname');
        if(!b||!group||!nm) return;
        nm.style.fontSize=nm.style.letterSpacing=nm.style.whiteSpace='';
        const mo=b.querySelector('.tc__bmotto');
        if(mo) mo.style.fontSize='';
        const avail=Math.max(0, group.clientWidth-1);
        if(avail && natW(nm)>avail) fitBackLine(nm, avail, 8);
        const need=()=>[...group.children].reduce((sum,el)=>{
          const s=getComputedStyle(el);
          return sum+el.offsetHeight+parseFloat(s.marginTop)+parseFloat(s.marginBottom);
        },0);
        let guard=0;
        while(group.clientHeight>0 && need()>group.clientHeight+1 && guard<8){
          const target=mo && parseFloat(getComputedStyle(mo).fontSize)>8 ? mo : nm;
          const cur=parseFloat(getComputedStyle(target).fontSize);
          if(!(cur>8)) break;
          target.style.fontSize=(cur*.94).toFixed(2)+'px';
          guard++;
        }
      }); }
    function Deck(root){
      const key=root.dataset.deck, deckCards=cards.filter(card => card.deck === key);
      const n=deckCards.length,name=root.dataset.name;
      const stage=root.querySelector('.deck__stage'),fan=root.querySelector('.deck__fan'),openBtn=root.querySelector('.deck__open');
      fan.setAttribute('aria-label',`Mazzo ${name}, ${n} carte`);
      stage.hidden = !n;
      if (!n) return null;
      fan.innerHTML=deckCards.map((card,i)=>`<li class="tc tc--${escape(card.slug)}" data-i="${i}"><a class="tc__hit" href="${escape(card.href)}" aria-label="${escape(label(card.title || ''))}, carta ${i+1} di ${n}" data-i="${i}">${face(card,key)}</a></li>`).join('');
      const els=[...fan.children],links=els.map(e=>e.firstElementChild);
      const titles = els.map(el => el.querySelector('.tc__title'));
      const originalTitles = titles.map(title => title.textContent);
      let rowsArr = rowsFor(key);
      let st={open:false,active:-1,sel:-1,returning:-1},G={},lastPtr='mouse',downIdx=-1;
      let returnTimer = 0;
      const zTimers = new Array(n).fill(0);
      function clearReturn() {
        if (returnTimer) {
          clearTimeout(returnTimer);
          timers.delete(returnTimer);
          returnTimer = 0;
        }
        st.returning = -1;
      }
      function clearZTimer(idx) {
        const id = zTimers[idx];
        if (!id) return;
        clearTimeout(id);
        timers.delete(id);
        zTimers[idx] = 0;
      }

      /* posa di una carta (serve sia al disegno sia al calcolo dell'ingombro) */
      function rowOf(i) {
        let col = i;
        let row = 0;
        while (col >= rowsArr[row]) col -= rowsArr[row++];
        return [row, col];
      }
      function stackOrder(i, upperRowFirst) {
        const [row, col] = rowOf(i);
        const rel = col - (rowsArr[row] - 1) / 2;
        // On desktop the upper row covers the top of the lower cards, leaving both rows' titles exposed.
        return 11 + (upperRowFirst ? 1 - row : row) * 12 - Math.round(Math.abs(rel) * 2);
      }
      function pose(i,o,g){
        const open=o.open, act=open?o.act:-1, [row,col]=rowOf(i), cnt=rowsArr[row], rel=col-(cnt-1)/2;
        // riposo: pila ordinata a fronte in su al centro, a metà tra le due file (ogni carta 0,6px sopra la precedente)
        if(!open) return {rel,isA:false,x:(g.ox||0),y:g.rowGap/2-i*.6+(g.oy||0),rot:0,sc:1};
        const rowMaxRel = (cnt - 1) / 2;
        const norm = rowMaxRel > 0 ? rel / rowMaxRel : 0;
        let x = rel * (g.step || g.sp);
        let a = rel * (g.rotStep || g.rot);
        let y = row * (g.ch * (g.rowGapFrac || 1.08)) + (g.ch * (g.dropFrac || 0.055)) * (norm * norm);
        const isA=i===act;
        if (act >= 0 && !isA && rowOf(act)[0] === row && g.pushX) {
          const angle = rad(a);
          const edge = .97 * (g.cw / 2 * Math.cos(angle) + g.ch / 2 * Math.abs(Math.sin(angle)));
          const limit = Math.max(0, g.hw - edge);
          x = Math.max(-limit, Math.min(limit, x + Math.sign(i - act) * g.pushX));
        }
        let rot=a, sc=act>=0?(isA?g.scale:.97):1;
        if(isA){ const grow=(sc-1)*g.ch/2;
          // Center the selected desktop card vertically within the shorter panel.
          if(g.s1) y=g.rowGap/2;
          else y+=row===0?grow-g.lift:-grow-g.lift;
          rot=a*.12;
          const r=rad(rot), ex=sc*(g.cw/2*Math.cos(r)+g.ch/2*Math.abs(Math.sin(r))); x=Math.max(-(g.hw-ex),Math.min(g.hw-ex,x)); }
        // Solo sotto i 768 px: la carta scelta si centra nello stage.
        // Le altre si scostano di 6 px (carta aperta) o accolgono il rientro di 14 px.
        if (MOB() && !g.desktop && open) {
          const refIdx = act >= 0 ? act : (o.ret >= 0 ? o.ret : -1);
          if (isA && Number.isFinite(g.H)) {
            x = 0;
            rot = 0;
            sc = g.scale;
            y = (g.H - g.ch) / 2;
          } else if (refIdx >= 0 && i !== refIdx) {
            const sameRow = rowOf(refIdx)[0] === row;
            const push = act >= 0 ? 6 : 14;
            if (sameRow) {
              const ang = rad(a);
              const scEff = act >= 0 ? 0.95 : 1;
              const edge = scEff * (g.cw / 2 * Math.cos(ang) + g.ch / 2 * Math.abs(Math.sin(ang)));
              const lim = Math.max(0, g.hw - edge);
              x = Math.max(-lim, Math.min(lim, x + Math.sign(i - refIdx) * push));
            } else if (act < 0 && o.ret >= 0) {
              y += row < rowOf(refIdx)[0] ? -6 : 6;
            }
            if (act >= 0) sc = 0.95;
          }
        }
        if (!(MOB() && !g.desktop && open && isA)) {
          x += g.ox || 0;
          y += g.oy || 0;
        }
        return {rel,isA,x,y,rot,sc};
      }
      const states=()=>{ const S=[{open:false,act:-1},{open:true,act:-1}]; for(let j=0;j<n;j++) S.push({open:true,act:j}); return S; };
      /* ingombro su tutti gli stati raggiungibili. Coordinate: x dal centro dello stage, y dal top delle carte */
      function extent(g){ let minX=1e9,maxX=-1e9,minY=1e9,maxY=-1e9;
        for(const o of states()){
          // La carta alzata non entra nell'ingombro mobile: lo stage resta quello del ventaglio e non salta al tap.
          if (MOB() && !g.desktop && o.act >= 0) continue;
          for(let i=0;i<n;i++){ const p=pose(i,o,g), r=rad(p.rot), c=Math.abs(Math.cos(r)), sn=Math.abs(Math.sin(r));
            const ex=p.sc*(g.cw/2*c+g.ch/2*sn), ey=p.sc*(g.cw/2*sn+g.ch/2*c), cy=p.y+g.ch/2;
            minX=Math.min(minX,p.x-ex); maxX=Math.max(maxX,p.x+ex); minY=Math.min(minY,cy-ey); maxY=Math.max(maxY,cy+ey); }
        }
        return {minX,maxX,minY,maxY,w:Math.max(-minX,maxX)}; }
      function desktopGeometry(g, reservePush = true) {
        const bodyStyle = getComputedStyle(stage.parentElement);
        const actions = openBtn.parentElement;
        const actionsHeight = actions.offsetHeight ? actions.offsetHeight + parseFloat(getComputedStyle(actions).marginTop) : 0;
        const maxHeight = parseFloat(getComputedStyle(root).getPropertyValue('--deck-max-height'));
        const verticalSpace = maxHeight - 2 * root.clientTop - parseFloat(bodyStyle.paddingTop) -
          parseFloat(bodyStyle.paddingBottom) - actionsHeight;
        const maxRel = (Math.ceil(n / 2) - 1) / 2;
        const angle = rad(maxRel * g.rot);
        const cardEdge = g.cw / 2 * Math.cos(angle) + g.ch / 2 * Math.sin(angle);
        const maxOffset = g.hw - cardEdge - (reservePush ? g.pushX : 0);
        g.sp = g.sp3 = Math.min(g.cw * .98, maxOffset / Math.max(1, Math.min(2, maxRel)));
        g.rowGap = n > 1 ? Math.max(0, Math.floor(verticalSpace - g.ch - 4)) : 0;
        while (g.rowGap > 0) {
          const bounds = extent(g);
          const excess = Math.ceil(bounds.maxY - bounds.minY + 4 - verticalSpace);
          if (excess <= 0) break;
          g.rowGap = Math.max(0, g.rowGap - excess);
        }
      }

      function s1Geometry(width, forcedCw) {
        const minStageW = Number.isFinite(forcedCw) ? null : width;
        const cw = Number.isFinite(forcedCw)
          ? forcedCw
          : Math.min(148, Math.floor((width - 24) / 4.78));
        const ch = cw * 1.5;
        const maxRel = (Math.ceil(n / 2) - 1) / 2;
        const rot = 2;
        const angle = rad(maxRel * rot);
        const edge = cw / 2 * Math.cos(angle) + ch / 2 * Math.sin(angle);
        const maxOffset = Math.max(0, width / 2 - 12 - edge);
        const step = Math.min(cw * .96, maxOffset / Math.max(1, maxRel));
        return { cw, ch, sp: step, sp3: step, rot, rowGap: Math.round(ch * 1.06), curve: 6, minStageW };
      }

      // Misura il fronte con il font corrente, usando gli stessi punti di a capo del cartiglio.
      function titleMetrics(title) {
        const lineHeight = parseFloat(getComputedStyle(title).lineHeight);
        const probe = title.cloneNode(true);
        Object.assign(probe.style, {
          position: 'absolute', visibility: 'hidden', height: 'auto', maxWidth: 'none',
          margin: '0', textAlign: 'start', transform: 'none'
        });
        title.parentElement.appendChild(probe);
        let low = 1, high = natW(probe, 'pre') + 2;
        while (high - low > 1) {
          const width = Math.floor((low + high) / 2);
          probe.style.width = width + 'px';
          if (probe.scrollWidth > width || probe.offsetHeight > Math.ceil(2 * lineHeight)) {
            low = width;
          } else {
            high = width;
          }
        }
        probe.remove();
        return { width: high + 1, height: 2 * lineHeight };
      }

      function mobileGeometry(g, width, viewportWidth) {
        const maxRel = (Math.ceil(n / 2) - 1) / 2;
        const t = mobileT(viewportWidth);
        const rotStep = 4.5 + t * 1.0;
        const side = 4 + t * 4;
        const outerIndex = maxRel >= 2 ? 2 : 1;
        const r = rad(outerIndex * rotStep);
        const edge = g.cw / 2 * Math.cos(r) + g.ch / 2 * Math.sin(r);
        const maxOff = width / 2 - side - edge;
        const step = Math.min(g.cw * .96, Math.max(0, maxOff / Math.max(1, maxRel)));
        g.step = step;
        g.rot = rotStep;
        g.arc = P.arcMobile.map(([, drop], index) => [
          step * index / g.cw, drop, index * rotStep
        ]);
      }

      function finishGeometry(g, width) {
        fitBacks(root);
        g.ox = 0;
        g.oy = 0;
        g.top = 0;
        let bounds = extent(g);
        g.ox = -((bounds.minX + bounds.maxX) / 2);
        g.oy = g.padTop - bounds.minY;
        bounds = extent(g);
        g.H = Math.ceil((bounds.maxY - bounds.minY) + g.padTop + g.padBot);
        G = { W: width, top: 0, H: g.H, H0: g.H, ...g, ext: bounds };
        stage.style.setProperty('--top', '0px');
        stage.style.height = g.H + 'px';
      }

      function geom(){
        rowsArr = rowsFor(key);
        const W = stage.clientWidth;
        const desktop = !MOB();
        const viewportWidth = vwNow();
        const params = layoutParams(key, viewportWidth);
        const solved = solveLayout(W, rowsArr, params);
        const cw = solved.cw;
        const ch = solved.ch;
        const fine = FINE.matches;
        const sa = MOB() ? mobileSa(cw) : 1.12;
        const g = {
          cw, ch, step: solved.step, sp: solved.step, sp3: solved.step, desktop, s1: S1(),
          rot: params.rotStep, rotStep: params.rotStep, wide: 1, stag: 0,
          rowGap: ch * params.rowGapFrac, rowGapFrac: params.rowGapFrac, dropFrac: params.dropFrac,
          curve: ch * params.dropFrac, ck: .34,
          pushX: MOB() ? 0 : cw * .05, lift: ch * (fine ? .05 : .07),
          scale: sa, hw: W / 2 - params.side, ox: 0, oy: 0,
          padTop: params.padTop, padBot: params.padBot
        };
        root.style.setProperty('--cw', cw + 'px');
        root.style.setProperty('--sa', String(sa));
        const useShort = MOB() && cw < 72;
        if (!desktop) {
          const maxFs = useShort ? Math.min(10.2, (cw * 0.82) / 5.1) : Math.min(12.2, (cw * 0.84) / 6.75);
          const titleSize = Math.min(12.2, Math.max(8.4, maxFs));
          root.style.setProperty('--bz-mobile-title-size', titleSize.toFixed(2) + 'px');
        } else {
          root.style.removeProperty('--bz-mobile-title-size');
        }

        // V3.1: misura la larghezza reale di ogni titolo (senza soft-hyphen e immune alla rotazione della carta)
        // e adatta il corpo solo se supera la luce interna sicura. Parole singole lunghe: aria laterale ridotta.
        const probe = document.createElement('span');
        probe.style.cssText = 'position:fixed;top:-9999px;left:-9999px;visibility:hidden;pointer-events:none;white-space:pre;display:inline-block;padding:0;margin:0;border:0;';
        document.body.appendChild(probe);
        const minFs = 7.4;

        titles.forEach((title, i) => {
          const original = originalTitles[i];
          const cleanOrig = plainTitle(original);
          const text = useShort ? (mobileTitles.get(deckCards[i].slug) ?? label(cleanOrig)) : cleanOrig;
          if (title.textContent !== text) title.textContent = text;
          title.style.removeProperty('font-size');
          title.style.removeProperty('letter-spacing');
          elTxReset(i);

          const cs = getComputedStyle(title);
          const baseFs = parseFloat(cs.fontSize) || 10.5;
          probe.style.fontFamily = cs.fontFamily;
          probe.style.fontWeight = cs.fontWeight;
          probe.style.fontStyle = cs.fontStyle;
          probe.style.letterSpacing = cs.letterSpacing;
          probe.style.fontSize = baseFs + 'px';

          const lines = text.split('\n');
          const longSingle = lines.length === 1 && !/\s/.test(lines[0]) && lines[0].length >= 12;
          const sideAir = longSingle
            ? Math.max(2.6, cw * 0.042)
            : Math.max(cw >= 82 ? 5.5 : 4.2, cw * 0.064);
          const maxTitleW = Math.max(24, cw - sideAir * 2);
          let maxLineW = 0;
          for (const ln of lines) {
            probe.textContent = ln;
            const w = probe.getBoundingClientRect().width;
            if (w > maxLineW) maxLineW = w;
          }

          if (maxLineW > maxTitleW) {
            let fitted = Math.max(minFs, Math.floor((baseFs * (maxTitleW / maxLineW)) * 100) / 100);
            probe.style.fontSize = fitted + 'px';
            let recheck = 0;
            for (const ln of lines) {
              probe.textContent = ln;
              const w = probe.getBoundingClientRect().width;
              if (w > recheck) recheck = w;
            }
            if (recheck > maxTitleW) {
              fitted = Math.max(minFs, Math.floor((fitted * (maxTitleW / recheck) - 0.05) * 100) / 100);
            }
            title.style.fontSize = fitted.toFixed(2) + 'px';
            if (fitted <= 8.5) {
              title.style.letterSpacing = '-0.03em';
            }
          }
        });
        probe.remove();
        finishGeometry(g, W);
      }
      function elTxReset(i) {
        els[i].style.setProperty('--tx', '0px');
      }
      let painted = false;
      let motionTimer = 0;
      let openingTimer = 0;
      let hintPlayed = false;
      const hintTimers = [];
      let hintTargetEl = null;

      function cancelTapHint() {
        while (hintTimers.length) {
          const id = hintTimers.pop();
          clearTimeout(id);
          timers.delete(id);
        }
        if (hintTargetEl) {
          hintTargetEl.classList.remove('is-hint-enter', 'is-hint-peak', 'is-hint-out', 'is-hint-peek', 'is-hint-play');
          const overlay = hintTargetEl.querySelector('.tc__hint');
          if (overlay) overlay.remove();
          hintTargetEl = null;
        }
      }

      function scheduleTapHint(lastCardEndMs) {
        if (hintPlayed || RM.matches || tapHintVariant === 'OFF') return;
        if (window.__bzTarotFlippedOnce || st.sel >= 0 || st.active >= 0) return;
        hintPlayed = true;
        const preferredSlug = key === 'senti' ? 'tristezza' : 'serenita';
        let idx = deckCards.findIndex(c => c.slug === preferredSlug);
        if (idx < 0) idx = Math.floor(deckCards.length / 2);
        const targetEl = els[idx];
        if (!targetEl) return;

        const startDelay = lastCardEndMs + 280;
        const peakOffset = 340; // t = +620ms dalla posa (280 + 340)
        const outOffset = tapHintVariant === 'A' ? 820 : 1350; // t = +1100ms (A) / +950ms (B)
        const cleanupOffset = outOffset + 320;

        hintTimers.push(later(() => {
          if (RM.matches || window.__bzTarotFlippedOnce || st.sel >= 0 || st.active >= 0) return;
          hintTargetEl = targetEl;
          const overlay = document.createElement('span');
          overlay.className = 'tc__hint';
          overlay.setAttribute('aria-hidden', 'true');
          overlay.innerHTML = '<span class="tc__hint-ring"></span>' + (tapHintVariant === 'A' ? '' : '<span class="tc__hint-ring tc__hint-ring--2"></span>')
            + (tapHintVariant === 'A' ? `<span class="tc__hint-hand">${LUCIDE_POINTER_SVG}</span>` : '');
          targetEl.appendChild(overlay);
          // forza reflow prima di attivare le transizioni
          void overlay.offsetWidth;
          if (tapHintVariant === 'A') targetEl.classList.add('is-hint-enter'); else targetEl.classList.add('is-hint-play');

          hintTimers.push(later(() => {
            if (!hintTargetEl || window.__bzTarotFlippedOnce || st.sel >= 0 || tapHintVariant !== 'A') return;
            targetEl.classList.remove('is-hint-enter');
            targetEl.classList.add('is-hint-peak', 'is-hint-peek');
          }, peakOffset));

          hintTimers.push(later(() => {
            if (!hintTargetEl) return;
            targetEl.classList.remove('is-hint-peak', 'is-hint-peek');
            targetEl.classList.add('is-hint-out');
          }, outOffset));

          hintTimers.push(later(() => {
            cancelTapHint();
          }, cleanupOffset));
        }, startDelay));
      }

      function armFanMotion(durationMs = 1000, isOpening = false) {
        if (RM.matches) {
          root.classList.remove('is-fan-motion', 'is-fan-opening');
          return;
        }
        root.classList.add('is-fan-motion');
        if (isOpening) {
          root.classList.add('is-fan-opening');
          if (openingTimer) {
            clearTimeout(openingTimer);
            timers.delete(openingTimer);
          }
          openingTimer = later(() => {
            openingTimer = 0;
            root.classList.remove('is-fan-opening');
          }, Math.max(200, durationMs - 80));
        }
        if (motionTimer) {
          clearTimeout(motionTimer);
          timers.delete(motionTimer);
        }
        motionTimer = later(() => {
          motionTimer = 0;
          root.classList.remove('is-fan-motion');
        }, durationMs);
      }

      function render(instant, isOpening = false){
        const open=st.open||RM.matches;
        root.classList.toggle('is-open',open);
        const mobileRaise=MOB() && !G.desktop;
        const act=st.active>=0?st.active:st.sel;
        const ret=(mobileRaise && !RM.matches && act<0) ? st.returning : -1;
        const prevActive=els.findIndex(el => el.classList.contains('is-active'));
        const isMobileSwap=mobileRaise && !RM.matches && prevActive>=0 && act>=0 && prevActive!==act;
        const isMobileReturn=mobileRaise && !RM.matches && prevActive>=0 && act<0 && ret===prevActive;
        const o={open,act,ret};
        let maxStagger = 0;
        if (isOpening && !instant && !RM.matches) {
          els.forEach((_, i) => {
            const p0 = pose(i, o, G);
            const stg = Math.round(Math.abs(p0.rel) * 75 + rowOf(i)[0] * 110);
            if (stg > maxStagger) maxStagger = stg;
          });
          const lastCardEndMs = maxStagger + FAN_OPEN_DUR;
          armFanMotion(lastCardEndMs + 140, true);
          scheduleTapHint(lastCardEndMs);
        } else if (painted) {
          armFanMotion(700, false);
        }
        els.forEach((el,i)=>{ const p=pose(i,o,G);
          el.style.transform=`translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0) rotate(${p.rot.toFixed(2)}deg) scale(${p.sc})`;
          const was=el.classList.contains('is-active');
          el.style.opacity = '';
          clearZTimer(i);
          el.classList.toggle('is-active', p.isA);
          el.classList.toggle('is-returning', mobileRaise && ((isMobileReturn && i === ret) || (isMobileSwap && was)));
          el.classList.toggle('is-swapping-out', isMobileSwap && was);
          const zb=stackOrder(i,S1()&&open);
          el.style.zIndex=mobileRaise
            ? (p.isA ? 60 : (((isMobileReturn && i === ret) || (isMobileSwap && was) || ret === i) ? 55 : zb))
            : (p.isA ? 50 : (was ? 49 : zb));
          // Apertura cerimoniale: stagger 75ms centro->lati + 110ms per fila.
          // Desktop: scelta con flip a 140ms, rientro a 260ms. Mobile: scambio a 90ms, rientro a 80ms.
          let d=instant||RM.matches?0:Math.round(Math.abs(p.rel)*75+rowOf(i)[0]*110), fd=0;
          if(!RM.matches){
            if(mobileRaise){
              if(p.isA&&!was){ d=isMobileSwap?90:0; fd=isMobileSwap?160:100; }
              else if(was&&!p.isA){ d=isMobileSwap?0:80; fd=0; }
              else d=0;
            } else if(p.isA&&!was){ d=0; fd=140; }
            else if(was&&!p.isA){ d=260; fd=0; }
          }
          el.style.setProperty('--d',d+'ms'); el.style.setProperty('--fd',fd+'ms');
          if(!p.isA&&was){
            const zDelay=mobileRaise ? (isMobileSwap ? 260 : 340) : 900;
            zTimers[i]=later(()=>{
              zTimers[i]=0;
              if(!el.classList.contains('is-active')){
                el.classList.remove('is-returning','is-swapping-out');
                el.style.zIndex=stackOrder(i,S1()&&(st.open||RM.matches));
              }
            }, zDelay);
          }
          if(i===st.sel) links[i].setAttribute('aria-current','true'); else links[i].removeAttribute('aria-current');
          if (mobileRaise && st.sel >= 0 && i !== st.sel) {
            links[i].tabIndex = -1;
            el.setAttribute('aria-hidden', 'true');
          } else {
            links[i].tabIndex = 0;
            el.removeAttribute('aria-hidden');
          }
        });
        root.classList.toggle('has-sel',st.sel>=0&&open);
        root.classList.toggle('is-welcoming', mobileRaise && ret>=0);
        openBtn.tabIndex = st.sel>=0&&open ? 0 : -1;
        openBtn.setAttribute('aria-hidden', String(!(st.sel>=0&&open)));
        if(st.sel>=0){ openBtn.href=deckCards[st.sel].href; openBtn.setAttribute('aria-label',`Vedi i prodotti: ${label(deckCards[st.sel].title || '')}`); }
        painted = true;
      }
      function setOpen(v){ if(st.open===v) return; const opening = v && !st.open; st.open=v; if(!v){st.active=-1;st.sel=-1;cancelTapHint();} render(false, opening); }
      function setActive(i){ if(st.active===i) return; st.active=i; render(true); }
      function closeOpen(){
        if(st.sel<0) return;
        const closing=st.sel;
        clearReturn();
        st.sel=-1;
        st.active=-1;
        if(MOB() && !G.desktop && !RM.matches){
          st.returning=closing;
          render(true);
          returnTimer=later(()=>{
            returnTimer=0;
            if(st.sel<0 && st.returning===closing){
              st.returning=-1;
              render(true);
            }
          }, 340);
        } else render(true);
      }
      function select(i){
        window.__bzTarotFlippedOnce = true;
        decks.forEach(deck => deck.cancelTapHint && deck.cancelTapHint());
        cancelTapHint();
        clearReturn();
        st.sel=i;
        render(true); // una sola carta scelta nella sezione
        decks.forEach(deck => {
          if (deck.root !== root && deck.st.sel >= 0) {
            if (deck.closeOpen) deck.closeOpen();
            else if (deck.closeMobile) deck.closeMobile();
            else {
              deck.st.sel = -1;
              deck.render(true);
            }
          }
        });
      }
      function go(i) { location.href = deckCards[i].href; }
      /* desktop: la carta (posa aperta) sotto il puntatore; priorità alla carta attiva per evitare zone morte tra le file */
      function pickFromPointer(e){
        const r=stage.getBoundingClientRect(), px=e.clientX-r.left-r.width/2, py=e.clientY-r.top;
        const hitPose = (p, pad = 0) => {
          const t=-rad(p.rot), dx=px-p.x, dy=py-(G.top+p.y+G.ch/2);
          const u=dx*Math.cos(t)-dy*Math.sin(t), v=dx*Math.sin(t)+dy*Math.cos(t);
          return Math.abs(u)<=G.cw*p.sc/2+pad && Math.abs(v)<=G.ch*p.sc/2+pad;
        };
        if (st.active >= 0 && hitPose(pose(st.active, { open: true, act: st.active }, G), 4)) return st.active;
        const zOf=i=>stackOrder(i,G.desktop);
        for(const i of [...Array(n).keys()].sort((a,b)=>zOf(b)-zOf(a))){
          if (hitPose(pose(i,{open:true,act:-1},G))) return i;
        }
        return -1;
      }
      listen(stage, 'pointermove',e=>{ if(e.pointerType!=='mouse'&&e.pointerType!=='pen') return; lastPtr='mouse';
        if(!st.open) setOpen(true); setActive(pickFromPointer(e)); stage.style.cursor=st.active>=0?'pointer':''; });
      listen(stage, 'pointerleave',e=>{ if(e.pointerType==='mouse'||e.pointerType==='pen') setActive(-1); });
      listen(stage, 'pointerenter',e=>{ cancelTapHint(); if(e.pointerType==='mouse') setOpen(true); });
      listen(stage, 'mouseenter', () => { cancelTapHint(); });
      listen(stage, 'focusin', () => { cancelTapHint(); });
      listen(stage, 'pointerdown',e=>{ cancelTapHint(); if(e.pointerType==='mouse') return; lastPtr='touch';
        // il touch di Chrome «aggiusta» il bersaglio verso la carta vicina: prendo quella che sta davvero sotto il dito
        const h=document.elementFromPoint(e.clientX,e.clientY), tc=h&&h.closest('.tc'); downIdx=tc&&fan.contains(tc)?+tc.dataset.i:-1; });
      listen(stage, 'click',e=>{
        const a=e.target.closest('.tc__hit');
        if(lastPtr==='mouse'&&e.detail>0){ e.preventDefault(); if(st.active>=0) go(st.active); return; }
        if(!a&&!(lastPtr==='touch'&&downIdx>=0&&e.detail>0)) return;
        e.preventDefault();
        const i=(lastPtr==='touch'&&downIdx>=0&&e.detail>0)?downIdx:+a.dataset.i;
        if(e.detail===0){ go(i); return; } // tastiera: Invio
        if(!st.open) setOpen(true);
        if (DISMISS() && st.sel >= 0 && st.sel !== i) { closeOpen(); return; }
        if(st.sel===i) go(i); else select(i);
      });
      links.forEach((l,i)=>{
        listen(l, 'focus',()=>{ if(!l.matches(':focus-visible')) return; if(!st.open) st.open=true;
          if(FINE.matches||lastPtr==='mouse'){ st.active=i; render(true); } else select(i); });
        listen(l, 'blur',()=>{ later(()=>{
          if(!root.contains(document.activeElement)){
            // Il blur mobile arriva ~10ms dopo closeMobile/select: un render azzererebbe
            // is-returning, is-swapping-out e --d. Vale se la carta è già chiusa, in rientro, o se active è già -1.
            if(MOB() && !G.desktop && ((st.sel<0 && st.active<0) || st.returning>=0 || st.active<0)) return;
            st.active=-1;
            render(true);
          }
        },0); });
        listen(l, 'keydown',e=>{
          if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); links[Math.max(0,Math.min(n-1,i+(e.key==='ArrowRight'?1:-1)))].focus(); }
          else if(e.key===' '||e.key==='Spacebar'){ e.preventDefault(); go(i); }
          else if(e.key==='Escape'){ e.preventDefault();
            if (DISMISS()) { closeOpen(); return; }
            st.active=-1; st.sel=-1; st.open=false; render(); } });
      });
      listen(openBtn, 'click',e=>{ e.preventDefault(); if(st.sel>=0) go(st.sel); });
      listen(document, 'click', e => {
        if (e.target.closest('.deck__open') && root.contains(e.target)) return;
        if (DISMISS() && st.sel >= 0) {
          if (e.target.closest('.tc.is-active') && root.contains(e.target)) return;
          closeOpen();
          return;
        }
        if (!FINE.matches && innerWidth >= 1024 && innerWidth < 1280 && st.sel >= 0) {
          if (e.target.closest('.tc') && root.contains(e.target)) return;
          st.sel = -1;
          st.active = -1;
          render(true);
        }
      });
      geom();
      render(true);
      observer.observe(stage);
      return { root, stage, st, setOpen, render, geom, cancelTapHint, closeMobile: closeOpen, closeOpen, get G() { return G; } };
    }

    function equalize() {
      if (decks.length < 2 || !TWOCOL()) return;
      const maxH = Math.max(...decks.map(deck => deck.G.H));
      for (const deck of decks) {
        const g = deck.G;
        g.oy = (g.oy || 0) + (maxH - g.H) / 2;
        g.H = maxH;
        deck.stage.style.height = maxH + 'px';
        deck.stage.style.setProperty('--top', '0px');
      }
    }

    function relayout() {
      columns();
      for (const deck of decks) deck.geom();
      equalize();
      for (const deck of decks) deck.render(true);
    }

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(relayout, 80);
    };

    columns();
    for (const root of section.querySelectorAll('.deck[data-deck]')) {
      const deck = Deck(root);
      if (deck) decks.push(deck);
    }
    equalize();
    for (const deck of decks) deck.render(true);
    listen(window, 'resize', onResize);
    listen(window, 'orientationchange', onResize);
    listen(RM, 'change', relayout);
    listen(FINE, 'change', relayout);
    if (document.fonts) {
      document.fonts.ready.then(() => { if (!signal.aborted) relayout(); });
      listen(document.fonts, 'loadingdone', relayout);
    }

    instances.set(section, () => {
      controller.abort();
      observer.disconnect();
      clearTimeout(resizeTimer);
      timers.forEach(id => clearTimeout(id));
      instances.delete(section);
    });
  }

  window.BZTarocchi = { init };
  document.querySelectorAll(selector).forEach(init);
  document.addEventListener('shopify:section:load', event => {
    if (event.target.matches(selector)) init(event.target);
    else event.target.querySelectorAll(selector).forEach(init);
  });
  document.addEventListener('shopify:section:unload', event => {
    if (event.target.matches(selector)) instances.get(event.target)?.();
    else event.target.querySelectorAll(selector).forEach(section => instances.get(section)?.());
  });
})();
