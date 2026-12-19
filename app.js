const translations = {
  en: {
    language: 'Language', currency: 'Currency', campaignStart: 'Campaign Start', campaignEnd: 'Campaign End',
    totalRevenue: 'Total Revenue', avgOrderValue: 'Avg. Order Value', liveHint: 'Your forecast updates as you make changes.',
    live: 'Live forecast', eyebrow: 'CAMPAIGN PLANNER', title: 'Lead forecast', projection: 'PROJECTION',
    chartTitle: 'Audience funnel', prospects: 'Prospects', leads: 'Leads', customers: 'Customers',
    leadResponseRate: 'Lead Response Rate', prospectResponseRate: 'Prospect Response Rate',
    formulaNote: 'Forecast: revenue ÷ order value → customers → leads → prospects',
    people: 'people', month: 'Month', months: 'Months', selectDate: 'Select a date', day: 'day', days: 'days',
    invalidDates: 'Campaign end must be after the start date.'
  },
  bg: {
    language: 'Език', currency: 'Валута', campaignStart: 'Начало на кампанията', campaignEnd: 'Край на кампанията',
    totalRevenue: 'Общ оборот', avgOrderValue: 'Средна стойност на поръчка', liveHint: 'Прогнозата се обновява при всяка промяна.',
    live: 'Прогноза на живо', eyebrow: 'ПЛАНИРАНЕ НА КАМПАНИЯ', title: 'Прогноза за клиенти', projection: 'ПРОГНОЗА',
    chartTitle: 'Фуния на аудиторията', prospects: 'Контакти', leads: 'Потенциални клиенти', customers: 'Клиенти',
    leadResponseRate: 'Процент отговор от потенциални клиенти', prospectResponseRate: 'Процент отговор от контакти',
    formulaNote: 'Прогноза: оборот ÷ средна поръчка → клиенти → потенциални клиенти → контакти',
    people: 'души', month: 'Месец', months: 'Месеци', selectDate: 'Изберете дата', day: 'ден', days: 'дни',
    invalidDates: 'Крайната дата трябва да е след началната.'
  },
  de: {
    language: 'Sprache', currency: 'Währung', campaignStart: 'Kampagnenstart', campaignEnd: 'Kampagnenende',
    totalRevenue: 'Gesamtumsatz', avgOrderValue: 'Durchschnittlicher Bestellwert', liveHint: 'Deine Prognose wird bei jeder Änderung aktualisiert.',
    live: 'Live-Prognose', eyebrow: 'KAMPAGNENPLANER', title: 'Lead-Prognose', projection: 'PROGNOSE',
    chartTitle: 'Zielgruppen-Trichter', prospects: 'Kontakte', leads: 'Leads', customers: 'Kunden',
    leadResponseRate: 'Lead-Antwortrate', prospectResponseRate: 'Kontakt-Antwortrate',
    formulaNote: 'Prognose: Umsatz ÷ Bestellwert → Kunden → Leads → Kontakte',
    people: 'Personen', month: 'Monat', selectDate: 'Datum auswählen', day: 'Tag', days: 'Tage',
    invalidDates: 'Das Kampagnenende muss nach dem Startdatum liegen.'
  }
};

const languageLocales = {
  en: { number: 'en-US', date: 'en-GB', duration: 'en-US' },
  bg: { number: 'bg-BG', date: 'bg-BG', duration: 'bg-BG' },
  de: { number: 'de-DE', date: 'de-DE', duration: 'de-DE' }
};

const currencyOptions = {
  USD: { symbol: '$', locale: 'en-US' },
  EUR: { symbol: '€', locale: 'de-DE' },
  GBP: { symbol: '£', locale: 'en-GB' },
  BGN: { symbol: 'лв.', locale: 'bg-BG' }
};

const $ = id => document.getElementById(id);
const form = $('calculator-form');
const languageSelect = $('language');
const currencySelect = $('currency');
let language = languageSelect.value;

function formatNumber(value, maximumFractionDigits = 0) {
  return new Intl.NumberFormat(languageLocales[language].number, { maximumFractionDigits }).format(value);
}

function formatMoney(value) {
  const currency = currencyOptions[currencySelect.value];
  return new Intl.NumberFormat(currency.locale, {
    style: 'currency',
    currency: currencySelect.value,
    maximumFractionDigits: 2
  }).format(value);
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;
  $('language-flag').innerHTML = language === 'bg'
    ? '<svg viewBox="0 0 24 16" role="img" aria-label="Bulgarian flag"><rect width="24" height="16" fill="#d62612"/><rect width="24" height="10.67" fill="#fff"/><rect y="5.33" width="24" height="5.34" fill="#00966e"/></svg>'
    : language === 'de'
      ? '<svg viewBox="0 0 24 16" role="img" aria-label="German flag"><rect width="24" height="5.33" fill="#000"/><rect y="5.33" width="24" height="5.34" fill="#dd0000"/><rect y="10.67" width="24" height="5.33" fill="#ffce00"/></svg>'
      : '<svg viewBox="0 0 24 16" role="img" aria-label="United States flag"><rect width="24" height="16" fill="#fff"/><path fill="#b22234" d="M0 0h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24v1.23H0zm0 2.46h24V16H0"/><rect width="10" height="8.62" fill="#3c3b6e"/><g fill="#fff"><circle cx="2" cy="1.7" r=".42"/><circle cx="5" cy="1.7" r=".42"/><circle cx="8" cy="1.7" r=".42"/><circle cx="3.5" cy="3.8" r=".42"/><circle cx="6.5" cy="3.8" r=".42"/><circle cx="2" cy="6" r=".42"/><circle cx="5" cy="6" r=".42"/><circle cx="8" cy="6" r=".42"/></g></svg>';
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    element.textContent = translations[language][key];
  });
  updateForecast();
}

function getCampaignDates() {
  const startValue = $('campaign-start').value;
  const endValue = $('campaign-end').value;
  if (!startValue || !endValue) return null;

  const start = new Date(`${startValue}T00:00:00`);
  const end = new Date(`${endValue}T00:00:00`);
  const days = Math.round((end - start) / 86400000) + 1;
  if (!Number.isFinite(days) || days < 1) return null;
  return { start, end, days };
}

function updateDateDisplays() {
  const locale = languageLocales[language].date;
  const formatter = new Intl.DateTimeFormat(locale, { day: '2-digit', year: 'numeric' });
  const monthFormatter = new Intl.DateTimeFormat(locale, { month: 'long' });
  ['campaign-start', 'campaign-end'].forEach(id => {
    const value = $(id).value;
    const date = value ? new Date(`${value}T00:00:00`) : null;
    const parts = date && Number.isFinite(date.getTime())
      ? Object.fromEntries(formatter.formatToParts(date).map(part => [part.type, part.value]))
      : null;
    $(`${id}-display`).textContent = !value
      ? translations[language].selectDate
      : parts ? `${parts.day}-${Array.from(parts.month).slice(0, 3).join('')}-${parts.year}` : value;
  });
}

function formatCampaignDuration() {
  const dates = getCampaignDates();
  const error = $('date-error');
  if (!dates) {
    error.textContent = translations[language].invalidDates;
    error.hidden = false;
    $('campaign-duration').textContent = translations[language].invalidDates;
    return false;
  }

  error.hidden = true;
  const dateFormatter = new Intl.DateTimeFormat(languageLocales[language].duration, { month: 'long', day: 'numeric', year: 'numeric' });
  const durationLabel = dates.days === 1 ? translations[language].day : translations[language].days;
  $('campaign-duration').innerHTML = `${dateFormatter.format(dates.start)} – ${dateFormatter.format(dates.end)} <span>·</span> ${formatNumber(dates.days)} ${durationLabel}`;
  return true;
}

function updateRange(input, output) {
  const percentage = Number(input.value);
  output.value = `${percentage.toFixed(2)}%`;
  input.style.setProperty('--range-progress', `${percentage}%`);
}

function updateMetric(id, value, share, max) {
  $(id).textContent = formatNumber(value);
  const percentage = max > 0 ? Math.max(0, Math.min(100, value / max * 100)) : 0;
  $(`${id.replace('-total', '')}-share`).textContent = `${formatNumber(percentage)}%`;
  $(`${id.replace('-total', '')}-progress`).style.width = `${percentage}%`;
}

function drawChart(prospects, leads, customers) {
  const chart = $('chart');
  const axis = $('chart-axis');
  const t = translations[language];
  const periods = 6;
  const maxValue = Math.max(5, Math.ceil(prospects / periods) * periods);
  const rows = [];

  for (let index = 0; index < periods; index++) {
    const portion = (index + 1) / periods;
    const periodProspects = Math.round(prospects * portion);
    const periodLeads = Math.min(periodProspects, Math.round(leads * portion));
    const periodCustomers = Math.min(periodLeads, Math.round(customers * portion));
    const width = prospects > 0 ? Math.min(100, periodProspects / maxValue * 100) : 0;
    const leadWidth = periodProspects > 0 ? periodLeads / periodProspects * 100 : 0;
    const customerWidth = periodProspects > 0 ? periodCustomers / periodProspects * 100 : 0;
    const month = `${t.month} #${index + 1}`;
    const title = `${month}, ${t.prospects}: ${formatNumber(periodProspects)}, ${t.leads}: ${formatNumber(periodLeads)}, ${t.customers}: ${formatNumber(periodCustomers)}`;
    rows.push(`
      <div class="chart-row">
        <span class="chart-month">${index + 1}</span>
        <div class="bar-track">
          <div class="bar-stack" style="width:${width}%" role="img" tabindex="0" aria-label="${title}" aria-describedby="chart-tooltip-${index + 1}">
            <span class="bar-segment leads" style="width:${leadWidth}%"></span>
            <span class="bar-segment customers" style="width:${customerWidth}%"></span>
          </div>
          <div class="chart-tooltip" id="chart-tooltip-${index + 1}" role="tooltip">
            <div>${month}</div>
            <div>${t.prospects}: ${formatNumber(periodProspects)}</div>
            <div>${t.leads}: ${formatNumber(periodLeads)}</div>
            <div>${t.customers}: ${formatNumber(periodCustomers)}</div>
          </div>
        </div>
      </div>`);
  }
  chart.innerHTML = `<span class="chart-y-label">${t.months}</span>${rows.join('')}`;
  chart.setAttribute('aria-label', `${t.chartTitle}: ${formatNumber(prospects)} ${t.prospects.toLowerCase()}, ${formatNumber(leads)} ${t.leads.toLowerCase()}, ${formatNumber(customers)} ${t.customers.toLowerCase()}`);

  const rawStep = maxValue / 6;
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const normalizedStep = rawStep / magnitude;
  const step = Math.max(1, (normalizedStep >= 5 ? 5 : normalizedStep >= 2 ? 2 : 1) * magnitude);
  const ticks = Array.from({ length: Math.floor(maxValue / step) + 1 }, (_, index) => {
    const value = index * step;
    return `<span style="left:${value / maxValue * 100}%">${formatNumber(value)} ${t.people}</span>`;
  });
  axis.innerHTML = ticks.join('');
}

function updateForecast() {
  const revenue = Math.max(0, Number($('revenue').value) || 0);
  const orderValue = Math.max(0.01, Number($('order-value').value) || 0.01);
  const leadRate = Number($('lead-rate').value);
  const prospectRate = Number($('prospect-rate').value);

  updateRange($('lead-rate'), $('lead-rate-output'));
  updateRange($('prospect-rate'), $('prospect-rate-output'));
  updateDateDisplays();
  formatCampaignDuration();

  const customers = Math.ceil(revenue / orderValue);
  const leads = Math.ceil(customers * 100 / leadRate);
  const prospects = Math.ceil(leads * 100 / prospectRate);
  updateMetric('prospect-total', prospects, null, prospects);
  updateMetric('lead-total', leads, null, prospects);
  updateMetric('customer-total', customers, null, prospects);
  drawChart(prospects, leads, customers);
}

form.addEventListener('input', updateForecast);
form.addEventListener('change', updateForecast);
['lead-rate', 'prospect-rate'].forEach(id => {
  $(id).addEventListener('input', updateForecast);
});
languageSelect.addEventListener('change', event => setLanguage(event.target.value));
currencySelect.addEventListener('change', () => {
  const mark = currencyOptions[currencySelect.value].symbol;
  document.querySelectorAll('.currency-mark').forEach(element => {
    element.textContent = mark;
  });
});

setLanguage(language);
document.documentElement.classList.add('js');
