(function (root) {
  const WEEKDAYS = ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'];
  const MONTHS = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
  const FIXED_HOLIDAYS = [
    [1, 1], [1, 6], [4, 25], [5, 1], [6, 2], [8, 15], [11, 1], [12, 8], [12, 25], [12, 26]
  ];

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  function ymdKey(parts) {
    return parts.year + '-' + pad(parts.month) + '-' + pad(parts.day);
  }

  function utcDate(parts) {
    return new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
  }

  function fromUtc(date) {
    return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1, day: date.getUTCDate() };
  }

  function addCalendarDays(parts, amount) {
    const date = utcDate(parts);
    date.setUTCDate(date.getUTCDate() + amount);
    return fromUtc(date);
  }

  function weekday(parts) {
    return utcDate(parts).getUTCDay();
  }

  function easterSunday(year) {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31);
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return { year: year, month: month, day: day };
  }

  function easterMonday(year) {
    return addCalendarDays(easterSunday(year), 1);
  }

  function isHoliday(parts) {
    if (FIXED_HOLIDAYS.some(pair => pair[0] === parts.month && pair[1] === parts.day)) return true;
    const monday = easterMonday(parts.year);
    return monday.month === parts.month && monday.day === parts.day;
  }

  function isBusinessDay(parts) {
    const day = weekday(parts);
    return day >= 1 && day <= 5 && !isHoliday(parts);
  }

  function nextBusinessDay(parts) {
    let cursor = addCalendarDays(parts, 1);
    while (!isBusinessDay(cursor)) cursor = addCalendarDays(cursor, 1);
    return cursor;
  }

  function ensureBusinessDay(parts) {
    return isBusinessDay(parts) ? parts : nextBusinessDay(parts);
  }

  function addBusinessDays(parts, amount) {
    let cursor = { year: parts.year, month: parts.month, day: parts.day };
    let left = Math.max(0, amount);
    while (left > 0) {
      cursor = addCalendarDays(cursor, 1);
      if (isBusinessDay(cursor)) left -= 1;
    }
    return cursor;
  }

  function romeNow(date) {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Rome',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    });
    const bag = {};
    formatter.formatToParts(date || new Date()).forEach(part => {
      if (part.type !== 'literal') bag[part.type] = part.value;
    });
    return {
      year: Number(bag.year),
      month: Number(bag.month),
      day: Number(bag.day),
      hour: Number(bag.hour),
      minute: Number(bag.minute)
    };
  }

  function parseResumeDate(value) {
    const match = String(value || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return null;
    const parts = { year: Number(match[1]), month: Number(match[2]), day: Number(match[3]) };
    const check = utcDate(parts);
    if (check.getUTCFullYear() !== parts.year || check.getUTCMonth() + 1 !== parts.month || check.getUTCDate() !== parts.day) {
      return null;
    }
    return parts;
  }

  function compareYmd(a, b) {
    return ymdKey(a).localeCompare(ymdKey(b));
  }

  function formatDay(parts, withMonth) {
    const label = WEEKDAYS[weekday(parts)] + ' ' + parts.day;
    return withMonth ? label + ' ' + MONTHS[parts.month - 1] : label;
  }

  function formatRange(minParts, maxParts) {
    if (minParts.month === maxParts.month && minParts.year === maxParts.year) {
      return formatDay(minParts, false) + ' – ' + formatDay(maxParts, true);
    }
    return formatDay(minParts, true) + ' – ' + formatDay(maxParts, true);
  }

  function preparationStart(now, config) {
    const today = { year: now.year, month: now.month, day: now.day };
    if (config.closure) {
      const resume = parseResumeDate(config.resumeDate);
      if (resume && compareYmd(resume, today) >= 0) return ensureBusinessDay(resume);
    }
    const afterCutoff = now.hour >= Number(config.cutoff);
    if (!isBusinessDay(today) || afterCutoff) return nextBusinessDay(today);
    return today;
  }

  function deliveryEstimate(config, date) {
    const now = romeNow(date);
    if (config.closure && String(config.closureNotice || '').trim()) {
      return { kind: 'notice', text: String(config.closureNotice).trim(), now: now };
    }
    const start = preparationStart(now, config);
    const minDays = Math.max(1, Number(config.minDays) || 2);
    const maxDays = Math.max(minDays, Number(config.maxDays) || 3);
    const minDate = addBusinessDays(start, minDays);
    const maxDate = addBusinessDays(start, maxDays);
    return {
      kind: 'range',
      text: formatRange(minDate, maxDate),
      start: start,
      minDate: minDate,
      maxDate: maxDate,
      now: now
    };
  }

  function discountPercent(quantity, config) {
    if (quantity === 2) return Number(config.discount2) || 0;
    if (quantity === 3) return Number(config.discount3) || 0;
    return 0;
  }

  function discountedLine(unitCents, quantity, config) {
    const qty = Math.max(1, quantity);
    const line = Math.round(Number(unitCents) || 0) * qty;
    const percent = discountPercent(qty, config);
    if (!percent) return line;
    return Math.round(line * (100 - percent) / 100);
  }

  function discountedUnit(unitCents, quantity, config) {
    const qty = Math.max(1, quantity);
    return Math.round(discountedLine(unitCents, qty, config) / qty);
  }

  function trackedStock(info) {
    const managed = info && info.inventory_management != null && String(info.inventory_management).trim() !== '';
    const policy = String((info && info.inventory_policy) || 'deny').toLowerCase();
    if (!managed || policy === 'continue') return null;
    return Number(info.inventory_quantity) || 0;
  }

  function bundleCapacity(info, available) {
    if (!available) return 0;
    const stock = trackedStock(info);
    if (stock == null) return 0;
    return stock;
  }

  root.BzPdpOffer = {
    romeNow: romeNow,
    easterMonday: easterMonday,
    isBusinessDay: isBusinessDay,
    isHoliday: isHoliday,
    deliveryEstimate: deliveryEstimate,
    discountedLine: discountedLine,
    discountedUnit: discountedUnit,
    discountPercent: discountPercent,
    bundleCapacity: bundleCapacity,
    formatRange: formatRange
  };
})(window);
