(() => {
  'use strict';

  /* ───────────── Configuration ───────────── */
  const SLIDERS = [
    { key: 'launchingCustomers', group: 'revenue', min: 0, max: 1000, step: 1, value: 119 },
    { key: 'revenuePerConversion', group: 'revenue', min: 0, max: 1000, step: 0.1, value: 64.8 },
    { key: 'growthRate', group: 'revenue', min: 0, max: 1, step: 0.01, value: 0.15 },
    { key: 'responseRate', group: 'revenue', min: 0, max: 1, step: 0.01, value: 0.2 },
    { key: 'churnRate', group: 'expenses', min: 0, max: 1, step: 0.01, value: 0.02 },
    { key: 'variableCost', group: 'expenses', min: 0, max: 1000, step: 0.1, value: 10.8 },
    { key: 'fixedCosts', group: 'expenses', min: 0, max: 1000, step: 1, value: 175 },
    { key: 'startingCost', group: 'expenses', min: 0, max: 1000, step: 1, value: 0 },
  ];

  const CURRENCY = { USD: '$', EUR: '€', GBP: '£', JPY: '¥' };

  const FLAGS = {
    en: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 18'%3E%3Crect width='30' height='18' fill='%23fff'/%3E%3Cpath d='M0 1.400h30M0 4.200h30M0 7h30M0 9.800h30M0 12.600h30M0 15.400h30M0 17.600h30' stroke='%23d2374a' stroke-width='1.400'/%3E%3Crect width='13' height='9.700' fill='%233c4f9d'/%3E%3C/svg%3E\")",
    bg: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 18'%3E%3Crect width='30' height='6' fill='%23fff'/%3E%3Crect y='6' width='30' height='6' fill='%2300966e'/%3E%3Crect y='12' width='30' height='6' fill='%23d62612'/%3E%3Crect width='30' height='18' fill='none' stroke='%23ddd'/%3E%3C/svg%3E\")",
    de: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 18'%3E%3Crect width='30' height='6' fill='%23111'/%3E%3Crect y='6' width='30' height='6' fill='%23dd0000'/%3E%3Crect y='12' width='30' height='6' fill='%23ffce00'/%3E%3C/svg%3E\")",
    es: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 18'%3E%3Crect width='30' height='18' fill='%23c60b1e'/%3E%3Crect y='4.5' width='30' height='9' fill='%23ffc400'/%3E%3C/svg%3E\")",
  };

  const I18N = {
    en: {
      timeUnit: 'Time Unit', periods: 'Number of Periods', currency: 'Currency',
      'unit.day': 'Day', 'unit.week': 'Week', 'unit.month': 'Month', 'unit.year': 'Year',
      units: { day: ['day', 'days'], week: ['week', 'weeks'], month: ['month', 'months'], year: ['year', 'years'] },
      'promo.title': 'Would you like to leverage a widget like this one in your campaigns?',
      'promo.p1': 'Widget like this are always valued by customers.',
      'promo.p2': 'They are a great way to stimulate engagement and get more people to talk about your products.',
      'promo.p3': "It's also a great way to generate leads.",
      'promo.link': 'Click here to learn more about how to get one.',
      credit: 'Logo: Designed by',
      'chart.title': 'Metrics Over Time', 'chart.profit': 'Profit', 'chart.customers': 'Customers', 'chart.period': 'Period',
      revenue: 'Revenue', expenses: 'Expenses',
      launchingCustomers: 'Launching Customers', revenuePerConversion: 'Revenue Per Conversion',
      growthRate: 'Customer Growth Rate', responseRate: 'Average Response Rate',
      churnRate: 'Customer Churn Rate', variableCost: 'Variable Cost',
      fixedCosts: 'Fixed Costs', startingCost: 'Starting Cost',
      'tip.launchingCustomers': 'Number of subscribers on your list when the campaign starts.',
      'tip.revenuePerConversion': 'Average revenue earned each time a subscriber converts.',
      'tip.growthRate': 'Share of new subscribers gained each period (0.15 = 15%).',
      'tip.responseRate': 'Share of subscribers who convert each period (0.2 = 20%).',
      'tip.churnRate': 'Share of subscribers lost each period (0.02 = 2%).',
      'tip.variableCost': 'Cost incurred for every conversion.',
      'tip.fixedCosts': 'Costs paid every period regardless of results.',
      'tip.startingCost': 'One-off cost paid before the campaign starts.',
      'summary.title': 'Campaign Summary',
      profitableIn: (u, n) => `Profitable in ${u} #${n}`,
      notProfitable: (us, n) => `Not profitable within ${n} ${us}`,
      atPeriod: (u, n) => `At ${u} #${n}:`,
      'summary.customers': 'Customers:', 'summary.revenue': 'Revenue:', 'summary.expenses': 'Expenses:',
      'summary.profit': 'Total Profit', 'summary.retention': 'Average Retention', 'summary.roi': 'Return on Investment',
      'export.title': 'Export Data', 'export.btn': 'Download CSV',
      'load.title': 'Load Data', 'load.btn': 'Load CSV', 'load.error': 'This file does not look like a Results Predictor CSV.',
      'connect.title': "Let's connect",
    },
    bg: {
      timeUnit: 'Период', periods: 'Брой периоди', currency: 'Валута',
      'unit.day': 'Ден', 'unit.week': 'Седмица', 'unit.month': 'Месец', 'unit.year': 'Година',
      units: { day: ['ден', 'дни'], week: ['седмица', 'седмици'], month: ['месец', 'месеца'], year: ['година', 'години'] },
      'promo.title': 'Искате ли да използвате подобен инструмент във вашите кампании?',
      'promo.p1': 'Клиентите винаги ценят подобни инструменти.',
      'promo.p2': 'Те стимулират ангажираността и карат повече хора да говорят за вашите продукти.',
      'promo.p3': 'Освен това са чудесен начин за генериране на контакти.',
      'promo.link': 'Научете как да получите такъв.',
      credit: 'Лого: дизайн на',
      'chart.title': 'Показатели във времето', 'chart.profit': 'Печалба', 'chart.customers': 'Клиенти', 'chart.period': 'Период',
      revenue: 'Приходи', expenses: 'Разходи',
      launchingCustomers: 'Начални клиенти', revenuePerConversion: 'Приход на конверсия',
      growthRate: 'Ръст на клиентите', responseRate: 'Среден отклик',
      churnRate: 'Отлив на клиенти', variableCost: 'Променлив разход',
      fixedCosts: 'Постоянни разходи', startingCost: 'Начален разход',
      'tip.launchingCustomers': 'Брой абонати в списъка при старта на кампанията.',
      'tip.revenuePerConversion': 'Среден приход от всяка конверсия.',
      'tip.growthRate': 'Дял нови абонати за период (0.15 = 15%).',
      'tip.responseRate': 'Дял абонати, които конвертират за период (0.2 = 20%).',
      'tip.churnRate': 'Дял изгубени абонати за период (0.02 = 2%).',
      'tip.variableCost': 'Разход за всяка конверсия.',
      'tip.fixedCosts': 'Разходи за всеки период, независимо от резултатите.',
      'tip.startingCost': 'Еднократен разход преди старта.',
      'summary.title': 'Обобщение',
      profitableIn: (u, n) => `Печалба от ${u} №${n}`,
      notProfitable: (us, n) => `Без печалба за ${n} ${us}`,
      atPeriod: (u, n) => `Към ${u} №${n}:`,
      'summary.customers': 'Клиенти:', 'summary.revenue': 'Приходи:', 'summary.expenses': 'Разходи:',
      'summary.profit': 'Обща печалба', 'summary.retention': 'Средно задържане', 'summary.roi': 'Възвръщаемост',
      'export.title': 'Експорт', 'export.btn': 'Изтегли CSV',
      'load.title': 'Зареждане', 'load.btn': 'Зареди CSV', 'load.error': 'Файлът не е CSV от Results Predictor.',
      'connect.title': 'Връзка с нас',
    },
    de: {
      timeUnit: 'Zeiteinheit', periods: 'Anzahl Perioden', currency: 'Währung',
      'unit.day': 'Tag', 'unit.week': 'Woche', 'unit.month': 'Monat', 'unit.year': 'Jahr',
      units: { day: ['Tag', 'Tage'], week: ['Woche', 'Wochen'], month: ['Monat', 'Monate'], year: ['Jahr', 'Jahre'] },
      'promo.title': 'Möchten Sie ein Widget wie dieses in Ihren Kampagnen nutzen?',
      'promo.p1': 'Solche Widgets werden von Kunden immer geschätzt.',
      'promo.p2': 'Sie fördern das Engagement und bringen mehr Menschen dazu, über Ihre Produkte zu sprechen.',
      'promo.p3': 'Außerdem generieren sie hervorragend Leads.',
      'promo.link': 'Erfahren Sie hier, wie Sie eines bekommen.',
      credit: 'Logo: Design von',
      'chart.title': 'Kennzahlen im Zeitverlauf', 'chart.profit': 'Gewinn', 'chart.customers': 'Kunden', 'chart.period': 'Periode',
      revenue: 'Umsatz', expenses: 'Kosten',
      launchingCustomers: 'Kunden zum Start', revenuePerConversion: 'Umsatz pro Conversion',
      growthRate: 'Kundenwachstum', responseRate: 'Mittlere Antwortrate',
      churnRate: 'Abwanderungsrate', variableCost: 'Variable Kosten',
      fixedCosts: 'Fixkosten', startingCost: 'Startkosten',
      'tip.launchingCustomers': 'Anzahl der Abonnenten beim Start der Kampagne.',
      'tip.revenuePerConversion': 'Durchschnittlicher Umsatz je Conversion.',
      'tip.growthRate': 'Anteil neuer Abonnenten pro Periode (0.15 = 15 %).',
      'tip.responseRate': 'Anteil der Abonnenten, die pro Periode konvertieren (0.2 = 20 %).',
      'tip.churnRate': 'Anteil verlorener Abonnenten pro Periode (0.02 = 2 %).',
      'tip.variableCost': 'Kosten je Conversion.',
      'tip.fixedCosts': 'Kosten pro Periode, unabhängig vom Ergebnis.',
      'tip.startingCost': 'Einmalige Kosten vor dem Start.',
      'summary.title': 'Kampagnenübersicht',
      profitableIn: (u, n) => `Profitabel ab ${u} #${n}`,
      notProfitable: (us, n) => `Nicht profitabel in ${n} ${us}`,
      atPeriod: (u, n) => `In ${u} #${n}:`,
      'summary.customers': 'Kunden:', 'summary.revenue': 'Umsatz:', 'summary.expenses': 'Kosten:',
      'summary.profit': 'Gesamtgewinn', 'summary.retention': 'Mittlere Bindung', 'summary.roi': 'Kapitalrendite',
      'export.title': 'Daten exportieren', 'export.btn': 'CSV laden',
      'load.title': 'Daten laden', 'load.btn': 'CSV öffnen', 'load.error': 'Diese Datei ist keine Results-Predictor-CSV.',
      'connect.title': 'Kontakt',
    },
    es: {
      timeUnit: 'Unidad de tiempo', periods: 'Número de períodos', currency: 'Moneda',
      'unit.day': 'Día', 'unit.week': 'Semana', 'unit.month': 'Mes', 'unit.year': 'Año',
      units: { day: ['día', 'días'], week: ['semana', 'semanas'], month: ['mes', 'meses'], year: ['año', 'años'] },
      'promo.title': '¿Le gustaría usar un widget como este en sus campañas?',
      'promo.p1': 'Los clientes siempre valoran widgets como este.',
      'promo.p2': 'Son una excelente forma de estimular la interacción y lograr que más personas hablen de sus productos.',
      'promo.p3': 'También son una excelente forma de generar contactos.',
      'promo.link': 'Haga clic aquí para saber cómo conseguir uno.',
      credit: 'Logotipo: diseñado por',
      'chart.title': 'Métricas a lo largo del tiempo', 'chart.profit': 'Beneficio', 'chart.customers': 'Clientes', 'chart.period': 'Período',
      revenue: 'Ingresos', expenses: 'Gastos',
      launchingCustomers: 'Clientes iniciales', revenuePerConversion: 'Ingreso por conversión',
      growthRate: 'Crecimiento de clientes', responseRate: 'Tasa de respuesta media',
      churnRate: 'Tasa de abandono', variableCost: 'Coste variable',
      fixedCosts: 'Costes fijos', startingCost: 'Coste inicial',
      'tip.launchingCustomers': 'Número de suscriptores en su lista al iniciar la campaña.',
      'tip.revenuePerConversion': 'Ingreso medio obtenido cada vez que un suscriptor convierte.',
      'tip.growthRate': 'Proporción de nuevos suscriptores ganados en cada período (0.15 = 15 %).',
      'tip.responseRate': 'Proporción de suscriptores que convierten en cada período (0.2 = 20 %).',
      'tip.churnRate': 'Proporción de suscriptores perdidos en cada período (0.02 = 2 %).',
      'tip.variableCost': 'Coste asumido por cada conversión.',
      'tip.fixedCosts': 'Costes que se pagan en cada período, sin importar los resultados.',
      'tip.startingCost': 'Coste único que se paga antes de iniciar la campaña.',
      'summary.title': 'Resumen de la campaña',
      profitableIn: (u, n) => `Rentable desde ${u} n.º ${n}`,
      notProfitable: (us, n) => `No rentable en ${n} ${us}`,
      atPeriod: (u, n) => `En ${u} n.º ${n}:`,
      'summary.customers': 'Clientes:', 'summary.revenue': 'Ingresos:', 'summary.expenses': 'Gastos:',
      'summary.profit': 'Beneficio total', 'summary.retention': 'Retención media', 'summary.roi': 'Retorno de la inversión',
      'export.title': 'Exportar datos', 'export.btn': 'Descargar CSV',
      'load.title': 'Cargar datos', 'load.btn': 'Cargar CSV', 'load.error': 'Este archivo no parece un CSV de Results Predictor.',
      'connect.title': 'Conectemos',
    },
  };

  /* ───────────── State ───────────── */
  const state = { lang: 'bg', timeUnit: 'week', periods: 12, currency: 'USD' };
  SLIDERS.forEach((s) => { state[s.key] = s.value; });

  const $ = (id) => document.getElementById(id);
  const t = (key) => I18N[state.lang][key] ?? I18N.en[key] ?? key;
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const money = (v) => (v < 0 ? '-' : '') + CURRENCY[state.currency] +
    Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  /* ───────────── Model ─────────────
     Each period: customers grow by (growth − churn); a share of them (response
     rate) converts; every conversion earns revenue and incurs the variable cost;
     fixed costs are paid every period and the starting cost once, up front. */
  function simulate() {
    const rows = [];
    let customers = state.launchingCustomers;
    let cumProfit = 0;
    for (let p = 1; p <= state.periods; p++) {
      const conversions = customers * state.responseRate;
      const revenue = conversions * state.revenuePerConversion;
      const expenses = state.fixedCosts + conversions * state.variableCost + (p === 1 ? state.startingCost : 0);
      const profit = revenue - expenses;
      cumProfit += profit;
      rows.push({ period: p, customers, conversions, revenue, expenses, profit, cumProfit });
      customers = Math.max(0, customers * (1 + state.growthRate - state.churnRate));
    }
    const sum = (k) => rows.reduce((a, r) => a + r[k], 0);
    const totals = { customers: sum('customers'), revenue: sum('revenue'), expenses: sum('expenses') };
    totals.profit = totals.revenue - totals.expenses;
    totals.roi = totals.expenses > 0 ? (totals.profit / totals.expenses) * 100 : null;
    totals.retention = state.churnRate > 0 ? 1 / state.churnRate : null;
    // A campaign that ends in the red is never reported as profitable, even if
    // an early period was briefly ahead.
    totals.breakEven = totals.profit > 0 ? (rows.find((r) => r.cumProfit > 0) || {}).period ?? null : null;
    return { rows, totals };
  }

  /* ───────────── Chart ─────────────
     Both series are drawn as each period's share (%) of the campaign total, so
     profit and customers fit on one axis. */
  // The chart is drawn in the card's own CSS pixels. The 100px probe converts
  // the measured size back to local pixels when the page is magnified (zoom).
  function chartSize() {
    const svg = $('chart').getBoundingClientRect();
    const k = $('chartProbe').getBoundingClientRect().width / 100 || 1;
    return { W: svg.width / k || 549, H: svg.height / k || 310 };
  }

  function niceStep(span, target) {
    const raw = span / target;
    const pow = Math.pow(10, Math.floor(Math.log10(raw)));
    const f = raw / pow;
    return (f >= 7.07 ? 10 : f >= 3.16 ? 5 : f >= 1.41 ? 2 : 1) * pow;
  }

  function drawChart(rows, totals) {
    const share = (v, total) => (total ? (v / Math.abs(total)) * 100 : 0);
    const cust = rows.map((r) => share(r.customers, totals.customers));
    const prof = rows.map((r) => share(r.profit, totals.profit));
    const hi = Math.max(0, ...cust, ...prof) || 1;
    const lo = Math.min(0, ...cust, ...prof);
    const { W, H } = chartSize();
    const left = 53, top = 76, bottom = H - 48.5;
    const right = W - Math.max(16, (W * 96) / 549);
    $('chart').setAttribute('viewBox', `0 0 ${W} ${H}`);
    const y = (v) => bottom - ((v - lo) / (hi - lo)) * (bottom - top);
    const band = (right - left) / rows.length;
    const cx = (i) => left + band * (i + 0.5);
    const f = (n) => +n.toFixed(2);
    const out = [];

    const step = niceStep(hi - lo, Math.max(2, Math.round((bottom - top) / 26.5)));
    const decimals = Math.max(0, -Math.floor(Math.log10(step)));
    for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) {
      const yy = f(y(v));
      out.push(`<line class="grid" x1="${left}" x2="${right}" y1="${yy}" y2="${yy}"/>`,
        `<line class="tick" x1="44.5" x2="48" y1="${yy}" y2="${yy}"/>`,
        `<text x="41.5" y="${yy}" dy=".34em" text-anchor="end">${v.toFixed(Math.min(decimals, 4))}</text>`);
    }
    const labelEvery = Math.ceil(rows.length / Math.max(1, (right - left) / 20));
    rows.forEach((r, i) => {
      out.push(`<line class="grid" x1="${f(cx(i))}" x2="${f(cx(i))}" y1="${top}" y2="${bottom}"/>`);
      if (i % labelEvery === 0) out.push(`<text x="${f(cx(i))}" y="${bottom + 11.5}" text-anchor="middle">${r.period}</text>`);
    });
    const gap = Math.min(2.3, band * 0.07);
    cust.forEach((v, i) => {
      const y0 = y(0), y1 = y(v);
      out.push(`<rect class="bar" x="${f(left + band * i + gap / 2)}" y="${f(Math.min(y0, y1))}" width="${f(band - gap)}" height="${f(Math.abs(y1 - y0))}"/>`);
    });
    out.push(`<polyline class="line" points="${prof.map((v, i) => `${f(cx(i))},${f(y(v))}`).join(' ')}"/>`);
    const r = Math.min(5, band * 0.32);
    prof.forEach((v, i) => out.push(`<circle class="pt" cx="${f(cx(i))}" cy="${f(y(v))}" r="${f(r)}"/>`));
    out.push(`<text x="${(left + right) / 2}" y="${bottom + 35}" text-anchor="middle" style="font-size:8px">${t('chart.period')}</text>`);
    $('chart').innerHTML = out.join('');
  }

  /* ───────────── Rendering ───────────── */
  function render() {
    const { rows, totals } = simulate();
    const L = I18N[state.lang];
    const [unit, unitPlural] = L.units[state.timeUnit];

    $('profitableIn').textContent = totals.breakEven
      ? L.profitableIn(unit, totals.breakEven)
      : L.notProfitable(unitPlural, state.periods);
    $('atPeriod').textContent = L.atPeriod(unit, state.periods);
    $('sumCustomers').textContent = Math.round(totals.customers);
    $('sumRevenue').textContent = money(totals.revenue);
    $('sumExpenses').textContent = money(totals.expenses);
    $('sumProfit').textContent = money(totals.profit);
    $('sumRetention').textContent = totals.retention === null ? '∞' : `${totals.retention.toFixed(2)} ${unitPlural}`;
    $('sumRoi').textContent = totals.roi === null ? '—' : `${totals.roi.toFixed(2)}%`;
    drawChart(rows, totals);
    return { rows, totals };
  }

  function applyLanguage() {
    document.documentElement.lang = state.lang;
    $('language').style.setProperty('--flag', FLAGS[state.lang]);
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-tip]').forEach((el) => { el.dataset.tip = t(el.dataset.i18nTip); });
  }

  /* ───────────── Sliders ───────────── */
  const controls = {};

  function setValue(key, raw) {
    const cfg = SLIDERS.find((s) => s.key === key);
    let v = parseFloat(raw);
    if (!Number.isFinite(v)) v = cfg.min;
    v = clamp(v, cfg.min, cfg.max);
    v = +v.toFixed(4);
    state[key] = v;
    const c = controls[key];
    c.range.value = v;
    c.fill.style.width = `${((v - cfg.min) / (cfg.max - cfg.min)) * 100}%`;
    if (document.activeElement !== c.num) c.num.value = v;
  }

  function buildSliders() {
    SLIDERS.forEach((cfg) => {
      const card = document.createElement('div');
      card.className = 'card slider-card';
      card.innerHTML = `
        <label class="name" for="num-${cfg.key}">
          <span data-i18n="${cfg.key}"></span>
          <span class="help" tabindex="0" data-i18n-tip="tip.${cfg.key}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.100 9a3 3 0 0 1 5.800 1c0 2-3 3-3 3M12 17h.01"/></svg></span>
        </label>
        <input class="num" id="num-${cfg.key}" type="number" min="${cfg.min}" max="${cfg.max}" step="${cfg.step}">
        <div class="track"><i></i></div>
        <input type="range" min="${cfg.min}" max="${cfg.max}" step="${cfg.step}" aria-label="${cfg.key}">
        <div class="ends"><span>${cfg.min}</span><span>${cfg.max}</span></div>`;
      $(cfg.group === 'revenue' ? 'revenueSliders' : 'expenseSliders').appendChild(card);

      const c = controls[cfg.key] = {
        num: card.querySelector('.num'),
        range: card.querySelector('input[type=range]'),
        fill: card.querySelector('.track i'),
      };
      c.range.addEventListener('input', () => { setValue(cfg.key, c.range.value); render(); });
      c.num.addEventListener('input', () => { setValue(cfg.key, c.num.value); render(); });
      c.num.addEventListener('blur', () => { c.num.value = state[cfg.key]; });
      setValue(cfg.key, cfg.value);
    });
  }

  /* ───────────── CSV ───────────── */
  const PARAM_KEYS = ['timeUnit', 'periods', 'currency', ...SLIDERS.map((s) => s.key)];

  function downloadCsv() {
    const { rows, totals } = simulate();
    const n = (v) => v.toFixed(2);
    const lines = ['parameter,value', ...PARAM_KEYS.map((k) => `${k},${state[k]}`), '',
      'period,customers,conversions,revenue,expenses,profit,cumulative_profit',
      ...rows.map((r) => [r.period, n(r.customers), n(r.conversions), n(r.revenue), n(r.expenses), n(r.profit), n(r.cumProfit)].join(',')),
      ['total', n(totals.customers), '', n(totals.revenue), n(totals.expenses), n(totals.profit), ''].join(',')];
    const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'results-predictor.csv' });
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function loadCsv(text) {
    const found = {};
    text.split(/\r?\n/).forEach((line) => {
      const [k, v] = line.split(',').map((s) => (s || '').trim());
      if (PARAM_KEYS.includes(k) && v !== '') found[k] = v;
    });
    if (!Object.keys(found).length) { alert(t('load.error')); return; }

    if (found.timeUnit in I18N.en.units) state.timeUnit = found.timeUnit;
    if (found.currency in CURRENCY) state.currency = found.currency;
    if (found.periods) state.periods = clamp(Math.round(+found.periods) || 12, 1, 60);
    $('timeUnit').value = state.timeUnit;
    $('currency').value = state.currency;
    $('periods').value = state.periods;
    SLIDERS.forEach((s) => { if (s.key in found) setValue(s.key, found[s.key]); });
    render();
  }

  /* ───────────── Init ───────────── */
  function init() {
    const periods = $('periods');
    for (let i = 1; i <= 60; i++) periods.add(new Option(i, i, i === state.periods, i === state.periods));

    buildSliders();
    $('language').value = state.lang;
    applyLanguage();
    render();

    $('language').addEventListener('change', (e) => { state.lang = e.target.value; applyLanguage(); render(); });
    $('timeUnit').addEventListener('change', (e) => { state.timeUnit = e.target.value; render(); });
    periods.addEventListener('change', (e) => { state.periods = +e.target.value; render(); });
    $('currency').addEventListener('change', (e) => { state.currency = e.target.value; render(); });

    // Redraw the chart whenever its card changes size.
    let lastWidth = 0;
    new ResizeObserver(() => {
      const { W } = chartSize();
      if (Math.abs(W - lastWidth) > 0.5) { lastWidth = W; render(); }
    }).observe($('chart'));

    $('downloadCsv').addEventListener('click', downloadCsv);
    $('loadCsv').addEventListener('click', () => $('csvFile').click());
    $('csvFile').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (file) loadCsv(await file.text());
      e.target.value = '';
    });
  }

  init();
})();
