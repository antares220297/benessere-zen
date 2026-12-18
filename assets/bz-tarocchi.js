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
  const mobileDesOrder = [
    'intuizione', 'gioia', 'abbondanza', 'concentrazione', 'comunicazione',
    'coraggio', 'amore', 'protezione', 'purificazione', 'serenita'
  ];
  const mobileDesSlots = new Map(mobileDesOrder.map((slug, slot) => [slug, slot]));
  const mobileTitles = new Map([
    ['concentrazione', 'Focus'], ['comunicazione', 'Dialogo'], ['purificazione', 'Purezza'],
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
  const S1=()=>!MOB() && innerWidth<1280;
  const RAT=()=>MOB()?P.ratMobile:1.5; // 19/11 22:46 (Michael): carta corta e piena (2:3) ovunque, come rif-arco-michael.png; le pietre stanno sul retro
  const rotNow=()=>MOB()?P.rotMobile:P.rot, curveNow=()=>MOB()?P.curveMobile:P.curve, wideNow=()=>MOB()?P.wideMobile:P.wide, stagNow=()=>MOB()?P.stagMobile:0;
  /* 20/11 00:12 (Michael): mantieni il margine laterale del ventaglio mobile. */
  const sideMob=W=>Math.max(7,Math.min(11,7+(W-318)/70*4));
  function fit10(W,spk){
    const sp=spk||P.sp, avail=P.fw*W;
    for(let cw=P.cap;cw>=50;cw-=.5){ const ch=cw*RAT(); let a=0;
      for(let i=0;i<10;i++){ const row=i<5?0:1,rel=i%5-2,x=rel*sp*cw*(row?P.wide:1),r=rad(rel*P.rot);
        a=Math.max(a,Math.abs(x)+cw/2*Math.cos(r)+ch/2*Math.abs(Math.sin(r))); }
      if(2*a<=avail) return cw; }
    return 50; }
  function fitMobile(width) {
    const [offset, , rotation] = P.arcMobile[2];
    const angle = rad(rotation);
    const extent = offset + .5 * Math.cos(angle) + RAT() / 2 * Math.sin(angle);
    const referenceWidth = Math.max(P.cwMinRef, (width - 2 * P.sideRef) / (2 * extent));
    const targetWidth = (width - 2 * sideMob(width)) / (2 * extent);
    let cw = Math.max(targetWidth, referenceWidth * P.cwShrink);
    const vw = document.documentElement.clientWidth;
    if (vw >= P.cwBoostFrom && vw < 768) {
      cw = Math.max(cw, Math.min(cw * P.cwBoost, P.cwBoostCap));
    }
    return Math.floor(cw * 10) / 10;
  }
  function init(section) {
    if (instances.has(section)) return;

    const { cards, backs } = JSON.parse(section.querySelector('[data-deck-data]').textContent);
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
    const entry_stage_visible = deck => {
      const r = deck.stage.getBoundingClientRect();
      return r.bottom > 0 && r.top < innerHeight;
    };
    // Allo scroll ogni ventaglio si apre una volta e resta aperto: chiuderlo e riaprirlo
    // a ogni passaggio tiene will-change acceso e costa un frame lungo.
    const revealed = new WeakSet();
    function revealOnce(deck) {
      if (!deck || revealed.has(deck)) return;
      revealed.add(deck);
      observer.unobserve(deck.stage);
      const head = deck.root.querySelector('.deck__head h2');
      if (head) headObserver.unobserve(head);
      deck.setOpen(true);
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < .32) continue;
        revealOnce(decks.find(item => item.stage === entry.target));
      }
    }, { threshold: [0, .08, .32, .55, .8, 1], rootMargin: '0px 0px -8% 0px' });
    // Il ventaglio si apre quando il titolo entra in alto e lo stage è già visibile.
    const headObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const deck = decks.find(item => item.root.contains(entry.target));
        if (!deck || revealed.has(deck)) continue;
        const above = entry.boundingClientRect.top < (entry.rootBounds ? entry.rootBounds.top : 0);
        if ((entry.isIntersecting || above) && entry_stage_visible(deck)) revealOnce(deck);
      }
    }, { threshold: 0, rootMargin: '0px 0px -60% 0px' });

    function columns() {
      section.classList.toggle('tar-1col', MOB());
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
      const mobileSlots = [];
      if (key === 'desideri') {
        const rank = card => mobileDesSlots.get(card.slug) ?? mobileDesSlots.size;
        deckCards.map((_, i) => i)
          .sort((a, b) => rank(deckCards[a]) - rank(deckCards[b]))
          .forEach((i, slot) => { mobileSlots[i] = slot; });
      }
      const rowsArr=n%2===0?[n/2,n/2]:[Math.floor(n/2),Math.ceil(n/2)];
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
        let col = MOB() ? (mobileSlots[i] ?? i) : i;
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
        if(!open) return {rel,isA:false,x:0,y:g.rowGap/2-i*.6,rot:0,sc:1};
        const k=open?1:g.ck, wf=row===rowsArr.length-1?g.wide:1, st=rowsArr.length>1?(row===0?1:-1)*g.stag/2:0;
        let x=(rel*wf*Math.min(1,4/Math.max(1,cnt-1))+st)*(cnt<=3?g.sp3:g.sp)*k, a=rel*g.rot*(open?1:.45), y=row*g.rowGap+g.curve*rel*rel*(open?1:.45)+(open?0:g.ch*.03);
        if(g.arc){ const edge = (cnt-1)/2;
          const index = cnt > 5 ? Math.abs(rel)*2/edge : Math.abs(rel);
          const t=g.arc[Math.round(index)], sg=Math.sign(rel);
          const offset = index % 1 === 0 ? t : g.arc[Math.floor(index)].map((value,j) => value+(g.arc[Math.ceil(index)][j]-value)*(index%1));
          x=sg*offset[0]*g.cw; a=sg*offset[2]; y=row*g.rowGap+offset[1]*g.ch; }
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
        // Solo sotto i 768 px: la carta scelta si alza al centro dello stage (scale 2,15).
        // Le altre si scostano di 6 px (carta aperta) o accolgono il rientro di 14 px.
        if (MOB() && !g.desktop && open) {
          const refIdx = act >= 0 ? act : (o.ret >= 0 ? o.ret : -1);
          if (isA && Number.isFinite(g.H) && Number.isFinite(g.top)) {
            x = 0;
            rot = 0;
            sc = 2.15;
            y = g.H / 2 - g.top - g.ch / 2;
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

      function s1Geometry(width) {
        const maxRel = (Math.ceil(n / 2) - 1) / 2;
        const spacedRows = key === 'senti' && n === 6;
        const widthMaxRel = maxRel;
        const angle = rad(2 * widthMaxRel);
        let cw = spacedRows ? 154 : Math.min(154, Math.floor((width - 8) / (1 + 1.925 * widthMaxRel)));
        const availableStep = () => {
          if (spacedRows) return cw + 12;
          const extra = cw * .75 * Math.sin(angle) + 2;
          return (width - cw - 2 * extra) / Math.max(1, 2 * widthMaxRel);
        };
        let step = availableStep();
        while (step < 120 && cw > 128) {
          cw -= 2;
          step = availableStep();
        }
        const ch = cw * 1.5;
        const sp = spacedRows ? step : Math.min(step, cw * .88);
        const curve = 6;
        const rowGap = spacedRows
          ? Math.ceil(ch * Math.cos(angle) + cw * Math.sin(angle) + curve * maxRel ** 2)
          : Math.round(ch * .94);
        const top = 8;
        const height = top + rowGap + ch + curve * maxRel ** 2 + 10;
        return { cw, ch, sp, sp3: sp, rot: 2, rowGap, curve, top, height };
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
        const angleT = key === 'desideri' ? clamp01((390 - viewportWidth) / 15) : 0;
        const reductions = [0, 1.5, 2.5];
        const angles = P.arcMobile.map(([, , angle], index) => angle * .75 - reductions[index] * angleT);
        const r = rad(angles[maxRel >= 2 ? 2 : 1]);
        const edge = g.cw / 2 * Math.cos(r) + g.ch / 2 * Math.sin(r);
        const side = viewportWidth >= P.cwBoostFrom
          ? Math.max(sideMob(width), P.sideWideMobile)
          : sideMob(width);
        const maxOffset = width / 2 - side - edge;
        const step = Math.min(g.cw * .98, Math.max(0, maxOffset / Math.max(1, Math.min(2, maxRel))));
        g.arc = P.arcMobile.map(([, drop], index) => [
          step * index / g.cw, drop, angles[index]
        ]);
      }

      function finishGeometry(g, width) {
        fitBacks(root);
        const bounds = extent(g);
        g.top = -bounds.minY + 2;
        g.H = Math.ceil(bounds.maxY - bounds.minY + 4);
        G = { W: width, top: g.top, H: g.H, H0: g.H, ...g, ext: bounds };
        stage.style.setProperty('--top', g.top + 'px');
        stage.style.height = g.H + 'px';
      }

      function geom(){
        const W = stage.clientWidth;
        const desktop = !MOB();
        const s1 = S1() ? s1Geometry(W) : null;
        let spk = P.sp;
        const cw = s1 ? s1.cw : desktop
          ? (function(){ let cw=fit10(W,spk); if(cw>=P.cap) while(spk+.01<=P.spMax&&fit10(W,spk+.01)>=P.cap) spk+=.01; return cw; })()
          : fitMobile(W);
        const ch = cw * RAT();
        const fine = FINE.matches;
        const openDesktop = desktop && !s1;
        const g = {
          cw, ch, sp: openDesktop ? cw * spk : cw * P.spMobile, sp3: openDesktop ? cw * Math.max(P.sp3,spk) : cw * P.sp3Mobile, desktop, rot:openDesktop ? rotNow() : (desktop ? 3 : rotNow()), wide:wideNow(), stag:stagNow(),
          rowGap:ch * (MOB() ? P.rowGapRef : P.rowGap), arc:MOB() ? P.arcMobile : null,
          curve:ch * (openDesktop ? curveNow() : (desktop ? .01 : curveNow())), ck:.34,
          pushX:MOB() ? 0 : cw * .05, lift:ch * (fine ? .05 : .07),
          scale:desktop || fine ? 1.1 : (MOB() ? 1.3 : 1.15), hw:W / 2 - (MOB() ? P.edgeMobile : P.edge)
        };
        root.style.setProperty('--cw', cw + 'px');
        root.style.setProperty('--sa', desktop ? g.scale : 2.15);
        titles.forEach((title, i) => {
          const original = originalTitles[i];
          const text = desktop ? (s1 ? label(original) : original)
            : (mobileTitles.get(deckCards[i].slug) ?? label(original));
          if (title.textContent !== text) title.textContent = text;
          if (key === 'senti') title.style.removeProperty('font-size');
        });

        if (!desktop) {
          const viewportWidth = document.documentElement.clientWidth;
          if (key === 'desideri') {
            const fontT = clamp01((430 - viewportWidth) / 55);
            root.style.setProperty('--bz-mobile-title-size', (11 - .5 * fontT).toFixed(2) + 'px');
          }
          mobileGeometry(g, W, viewportWidth);
          finishGeometry(g, W);
          return;
        }
        root.style.removeProperty('--bz-mobile-title-size');

        if (s1) {
          if (key === 'senti') titles.forEach(title => { title.style.fontSize = '12.5px'; });
          fitBacks(root);
          const { top, height } = s1;
          G = { ...g, ...s1, s1: true, W, H: height, H0: height };
          stage.style.setProperty('--top', top + 'px');
          stage.style.height = height + 'px';
          return;
        }

        const metrics = titles.map(titleMetrics);
        const clipX=(pts,y0,y1)=>{ const cut=(P,f,k)=>{ const o=[]; for(let q=0;q<P.length;q++){ const A=P[q],B=P[(q+1)%P.length],ia=f(A),ib=f(B);
            if(ia) o.push(A); if(ia!==ib){ const t=(k-A[1])/(B[1]-A[1]); o.push([A[0]+t*(B[0]-A[0]),k]); } } return o; };
          let P=cut(pts,v=>v[1]>=y0,y0); if(P.length) P=cut(P,v=>v[1]<=y1,y1); return P.length?[Math.min(...P.map(v=>v[0])),Math.max(...P.map(v=>v[0]))]:null; };
        function visibleBands() {
          const poses = els.map((_, i) => pose(i, { open: true, act: -1 }, g));
          const order = els.map((_, i) => stackOrder(i, false));
          return titles.map((title, i) => {
            const front = title.parentElement.parentElement;
            const inset = .036 * cw;
            const center = title.parentElement.offsetTop + title.offsetTop + front.clientTop +
              metrics[i].height / 2 - ch / 2;
            const half = metrics[i].height / 2 + 1;
            let segments = [[inset, cw - inset]];
            for (let j = 0; j < n; j++) {
              if (order[j] < order[i] || (order[j] === order[i] && j <= i)) continue;
              const a = rad(poses[i].rot), b = rad(poses[j].rot);
              const dx = poses[j].x - poses[i].x, dy = poses[j].y - poses[i].y;
              const corners = [[-cw/2,-ch/2],[cw/2,-ch/2],[cw/2,ch/2],[-cw/2,ch/2]].map(([u, v]) => {
                const x = dx + u * Math.cos(b) - v * Math.sin(b);
                const y = dy + u * Math.sin(b) + v * Math.cos(b);
                return [x * Math.cos(a) + y * Math.sin(a) + cw / 2, -x * Math.sin(a) + y * Math.cos(a)];
              });
              const covered = clipX(corners, center - half, center + half);
              if (!covered) continue;
              const [left, right] = covered;
              segments = segments.flatMap(([start, end]) => [
                [start, Math.min(end, left - 1)], [Math.max(start, right + 1), end]
              ].filter(([from, to]) => to > from));
            }
            segments.sort(([a, b], [c, d]) => (d - c) - (b - a));
            return segments[0] || [cw / 2, cw / 2];
          });
        }

        const bands = visibleBands();

        els.forEach((el, i) => {
          const [left, right] = bands[i];
          const width = Math.floor(right - left);
          el.style.setProperty('--title-min-width', metrics[i].width + 'px');
          el.style.setProperty('--title-width', Math.max(metrics[i].width, width) + 'px');
          el.style.setProperty('--tx', ((left + right - cw) / 2).toFixed(2) + 'px');
        });
        finishGeometry(g, W);
      }
      let painted = false;
      let motionTimer = 0;
      function armFanMotion() {
        if (RM.matches) {
          root.classList.remove('is-fan-motion');
          return;
        }
        root.classList.add('is-fan-motion');
        if (motionTimer) {
          clearTimeout(motionTimer);
          timers.delete(motionTimer);
        }
        motionTimer = setTimeout(() => {
          timers.delete(motionTimer);
          motionTimer = 0;
          root.classList.remove('is-fan-motion');
        }, 1000);
        timers.add(motionTimer);
      }
      function render(instant){
        if (painted) armFanMotion();
        const open=st.open||RM.matches;
        root.classList.toggle('is-open',open);
        const mobileRaise=MOB() && !G.desktop;
        const act=st.active>=0?st.active:st.sel;
        const ret=(mobileRaise && !RM.matches && act<0) ? st.returning : -1;
        const prevActive=els.findIndex(el => el.classList.contains('is-active'));
        const isMobileSwap=mobileRaise && !RM.matches && prevActive>=0 && act>=0 && prevActive!==act;
        const isMobileReturn=mobileRaise && !RM.matches && prevActive>=0 && act<0 && ret===prevActive;
        const o={open,act,ret};
        els.forEach((el,i)=>{ const p=pose(i,o,G);
          el.style.transform=`translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0) rotate(${p.rot.toFixed(2)}deg) scale(${p.sc})`;
          const was=el.classList.contains('is-active');
          if (mobileRaise && act >= 0 && !p.isA) el.style.opacity = '0.5';
          else el.style.opacity = '';
          clearZTimer(i);
          el.classList.toggle('is-active', p.isA);
          el.classList.toggle('is-returning', mobileRaise && ((isMobileReturn && i === ret) || (isMobileSwap && was)));
          el.classList.toggle('is-swapping-out', isMobileSwap && was);
          const zb=stackOrder(i,S1()&&open);
          el.style.zIndex=mobileRaise
            ? (p.isA ? 60 : (((isMobileReturn && i === ret) || (isMobileSwap && was) || ret === i) ? 55 : zb))
            : (p.isA ? 50 : (was ? 49 : zb));
          // Desktop: scelta con flip a 140ms, rientro a 260ms. Mobile: scambio a 90ms, rientro a 80ms.
          let d=instant||RM.matches?0:Math.round(Math.abs(p.rel)*45+rowOf(i)[0]*60), fd=0;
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
          if(i===st.sel) links[i].setAttribute('aria-current','true'); else links[i].removeAttribute('aria-current'); });
        root.classList.toggle('has-sel',st.sel>=0&&open);
        root.classList.toggle('is-welcoming', mobileRaise && ret>=0);
        openBtn.tabIndex = st.sel>=0&&open ? 0 : -1;
        openBtn.setAttribute('aria-hidden', String(!(st.sel>=0&&open)));
        if(st.sel>=0){ openBtn.href=deckCards[st.sel].href; openBtn.setAttribute('aria-label',`Vedi i prodotti: ${label(deckCards[st.sel].title || '')}`); }
        painted = true;
      }
      function setOpen(v){ if(st.open===v) return; st.open=v; if(!v){st.active=-1;st.sel=-1;} render(); }
      function setActive(i){ if(st.active===i) return; st.active=i; render(true); }
      function closeMobile(){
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
        clearReturn();
        st.sel=i;
        render(true); // una sola carta scelta nella sezione
        decks.forEach(deck => {
          if (deck.root !== root && deck.st.sel >= 0) {
            if (deck.closeMobile) deck.closeMobile();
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
      listen(stage, 'pointerenter',e=>{ if(e.pointerType==='mouse') setOpen(true); });
      listen(stage, 'pointerdown',e=>{ if(e.pointerType==='mouse') return; lastPtr='touch';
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
          else if(e.key==='Escape'){ e.preventDefault(); st.active=-1; st.sel=-1; st.open=false; render(); } });
      });
      listen(openBtn, 'click',e=>{ e.preventDefault(); if(st.sel>=0) go(st.sel); });
      listen(document, 'click', e => {
        if (!(MOB() && !G.desktop && st.sel >= 0)) return;
        if (e.target.closest('.tc') && root.contains(e.target)) return;
        if (e.target.closest('.deck__open') && root.contains(e.target)) return;
        closeMobile();
      });
      geom();
      render(true);
      observer.observe(stage);
      const head = root.querySelector('.deck__head h2');
      if (head) headObserver.observe(head);
      return { root, stage, st, setOpen, render, geom, closeMobile, get G() { return G; } };
    }

    function equalize() {
      if (decks.length < 2 || S1() || section.classList.contains('tar-1col')) return;
      const height = Math.max(...decks.map(deck => deck.G.H0));
      for (const deck of decks) {
        const g = deck.G;
        g.top += (height - g.H) / 2;
        g.H = height;
        deck.stage.style.height = height + 'px';
        deck.stage.style.setProperty('--top', g.top + 'px');
      }
    }

    function relayout() {
      columns();
      for (const deck of decks) {
        deck.geom();
        deck.render(true);
      }
      equalize();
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
      headObserver.disconnect();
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
