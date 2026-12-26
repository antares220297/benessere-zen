/** Coppie di compatibilità. Stesse regole di snippets/bz-compat.liquid. */
const FORMATS = [
  'formato:bruciatore-riflusso',
  'formato:coni-riflusso',
  'formato:mattoncini',
  'formato:diffusore-mattoncini',
  'formato:brucia-essenze',
  'formato:candela-vaso',
  'formato:candela-stelo',
  'formato:portacandela'
];
const EXCLUSIVE = new Set([
  'formato:bruciatore-riflusso',
  'formato:coni-riflusso',
  'formato:mattoncini',
  'formato:diffusore-mattoncini',
  'formato:brucia-essenze',
  'formato:portacandela'
]);

function has(product, tag) {
  return product.tags.includes(tag);
}

function kind(product) {
  const type = (product.type || '').toLowerCase();
  return {
    pelle: has(product, 'uso:pelle'),
    stone: /pietr|gioiell|mala|braccial|ciondol|collan|pendol/.test(type),
    oil: /olio|essenz|profum|fragran/.test(type),
    incense: type.includes('incens'),
    candle: type.includes('candel') || has(product, 'formato:candela-vaso') || has(product, 'formato:candela-stelo'),
    exclusive: product.tags.some(tag => EXCLUSIVE.has(tag)),
    rule: product.tags.some(tag => tag.startsWith('uso:') || tag.startsWith('formato:'))
  };
}

function pair(anchor, candidate) {
  if (!anchor || !candidate || anchor.id === candidate.id) return 'no';
  const a = kind(anchor);
  const c = kind(candidate);
  if (a.pelle) {
    if (c.pelle) return 'ok';
    if (c.stone && !c.exclusive && !has(candidate, 'formato:candela-vaso') && !has(candidate, 'formato:candela-stelo')) return 'ok';
    return 'no';
  }
  if (c.pelle) return a.stone && !a.rule ? 'ok' : 'no';
  if (has(anchor, 'formato:bruciatore-riflusso')) return has(candidate, 'formato:coni-riflusso') ? 'ok' : 'no';
  if (has(anchor, 'formato:coni-riflusso')) return has(candidate, 'formato:bruciatore-riflusso') ? 'ok' : 'no';
  if (has(anchor, 'formato:mattoncini')) return has(candidate, 'formato:diffusore-mattoncini') ? 'ok' : 'no';
  if (has(anchor, 'formato:diffusore-mattoncini')) return has(candidate, 'formato:mattoncini') ? 'ok' : 'no';
  if (has(anchor, 'formato:brucia-essenze')) return c.oil && !c.exclusive ? 'ok' : 'no';
  if (c.exclusive && has(candidate, 'formato:brucia-essenze')) return a.oil && !a.rule ? 'ok' : 'no';
  if (has(anchor, 'formato:candela-vaso') || has(anchor, 'formato:candela-stelo') || has(anchor, 'formato:portacandela')) return 'no';
  if (has(candidate, 'formato:portacandela') || c.exclusive) return 'no';
  if (a.rule) return 'no';
  if (a.stone && (c.stone || c.incense || c.candle) && !c.exclusive && !c.pelle && !has(candidate, 'formato:portacandela')) return 'ok';
  return 'no';
}

const cases = [
  ['ok', 'roll-on + roll-on', { id: 1, type: 'Roll-on', tags: ['uso:pelle'] }, { id: 2, type: 'Fiori di Bach', tags: ['uso:pelle'] }],
  ['ok', 'roll-on + bracciale', { id: 1, type: 'Roll-on', tags: ['uso:pelle'] }, { id: 2, type: 'Bracciali', tags: [] }],
  ['ok', 'bruciatore + coni', { id: 1, type: 'Brucia incenso', tags: ['formato:bruciatore-riflusso'] }, { id: 2, type: 'Incensi', tags: ['formato:coni-riflusso'] }],
  ['ok', 'coni + bruciatore', { id: 1, type: 'Incensi', tags: ['formato:coni-riflusso'] }, { id: 2, type: 'Brucia incenso', tags: ['formato:bruciatore-riflusso'] }],
  ['ok', 'mattoncini + diffusore', { id: 1, type: 'Incensi', tags: ['formato:mattoncini'] }, { id: 2, type: 'Diffusore', tags: ['formato:diffusore-mattoncini'] }],
  ['ok', 'pietra + incenso senza formato', { id: 1, type: 'Pietre grezze', tags: [] }, { id: 2, type: 'Incensi', tags: [] }],
  ['no', 'roll-on + bruciatore', { id: 1, type: 'Roll-on', tags: ['uso:pelle'] }, { id: 2, type: 'Brucia incenso', tags: ['formato:bruciatore-riflusso'] }],
  ['no', 'roll-on + candela', { id: 1, type: 'Roll-on', tags: ['uso:pelle'] }, { id: 2, type: 'Candele', tags: ['formato:candela-vaso'] }],
  ['no', 'bruciatore + mattoncini', { id: 1, type: 'Brucia incenso', tags: ['formato:bruciatore-riflusso'] }, { id: 2, type: 'Incensi', tags: ['formato:mattoncini'] }],
  ['no', 'diffusore Aromafume + coni', { id: 1, type: 'Diffusore', tags: ['formato:diffusore-mattoncini'] }, { id: 2, type: 'Incensi', tags: ['formato:coni-riflusso'] }],
  ['no', 'brucia-essenze + coni', { id: 1, type: 'Brucia essenze', tags: ['formato:brucia-essenze'] }, { id: 2, type: 'Incensi', tags: ['formato:coni-riflusso'] }],
  ['no', 'candela stelo + portacandela', { id: 1, type: 'Candele', tags: ['formato:candela-stelo'] }, { id: 2, type: 'Portacandela', tags: ['formato:portacandela', 'portacandela:stelo'] }]
];

let failed = 0;
for (const [expect, name, anchor, candidate] of cases) {
  const got = pair(anchor, candidate);
  const mark = got === expect ? 'OK' : 'KO';
  if (got !== expect) failed += 1;
  console.log(`${mark}\t${expect}\t${got}\t${name}`);
}
if (failed) {
  console.error(failed + ' coppie diverse dal previsto');
  process.exit(1);
}
