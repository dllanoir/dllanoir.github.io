/**
 * Utilitários Puros de Data e Tempo — Fuso America/Sao_Paulo
 */

import { TIMEZONE, KEY_DATES } from '../config/constants.js';

/**
 * Extrai componentes de data e hora atuais no fuso de São Paulo.
 * @param {Date} [referenceDate=new Date()]
 */
export function getSaoPauloDateParts(referenceDate = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: TIMEZONE,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
  });

  const values = Object.fromEntries(
    formatter.formatToParts(referenceDate).map((part) => [part.type, part.value])
  );

  return {
    year: Number(values.year),
    month: Number(values.month),
    day: Number(values.day),
    hour: String(values.hour).padStart(2, '0'),
    minute: String(values.minute).padStart(2, '0'),
    second: String(values.second).padStart(2, '0')
  };
}

/**
 * Calcula o tempo exato de relacionamento desde 07/07/2026 e métricas da Cápsula do Tempo.
 * Função 100% pura, sem acesso ao DOM.
 * @param {Date} [referenceDate=new Date()]
 */
export function calculateRelationshipMetrics(referenceDate = new Date()) {
  const sp = getSaoPauloDateParts(referenceDate);
  const nowUtcMidnight = Date.UTC(sp.year, sp.month - 1, sp.day);

  const start = KEY_DATES.relationshipStart;
  const startUtcMidnight = Date.UTC(start.year, start.month - 1, start.day);

  const rose = KEY_DATES.firstRose;
  const roseUtcMidnight = Date.UTC(rose.year, rose.month - 1, rose.day);

  const totalDaysSinceRose = Math.max(0, Math.floor((nowUtcMidnight - roseUtcMidnight) / 86400000));
  const totalDaysTogether = Math.max(0, Math.floor((nowUtcMidnight - startUtcMidnight) / 86400000));

  if (nowUtcMidnight < startUtcMidnight) {
    return {
      isStarted: false,
      formattedSummary: 'Nossa história começa em 7 de julho de 2026',
      years: 0,
      months: 0,
      totalMonths: 0,
      days: 0,
      hour: sp.hour,
      minute: sp.minute,
      second: sp.second,
      totalDaysTogether: 0,
      totalDaysSinceRose,
      nextMonthversaryDays: 0,
      nextMonthversaryNumber: 1,
      nextMonthversaryLabel: '07 de agosto de 2026'
    };
  }

  const totalMonths = (sp.year - start.year) * 12 + sp.month - start.month - (sp.day < start.day ? 1 : 0);
  const lastAnniversaryUtc = new Date(Date.UTC(start.year, (start.month - 1) + totalMonths, start.day));
  const days = Math.floor((nowUtcMidnight - lastAnniversaryUtc.getTime()) / 86400000);

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts = [];
  if (years >= 1) {
    parts.push(`${years} ${years === 1 ? 'ano' : 'anos'}`);
  }
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? 'mês' : 'meses'}`);
  }
  if (days > 0 || parts.length === 0) {
    parts.push(`${days} ${days === 1 ? 'dia' : 'dias'}`);
  }

  const formattedSummary = `Juntos há ${parts.join(', ')}, ${sp.hour}h ${sp.minute}m ${sp.second}s`;

  // Próximo mesversário (dia 07)
  const nextMonthversaryNumber = totalMonths + 1;
  const nextAnniversaryUtc = new Date(Date.UTC(start.year, (start.month - 1) + nextMonthversaryNumber, start.day));
  const nextMonthversaryDays = Math.max(0, Math.ceil((nextAnniversaryUtc.getTime() - nowUtcMidnight) / 86400000));

  const monthNames = [
    'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
    'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'
  ];
  const nextMonthName = monthNames[nextAnniversaryUtc.getUTCMonth()];
  const nextYear = nextAnniversaryUtc.getUTCFullYear();
  const nextMonthversaryLabel = `07 de ${nextMonthName} de ${nextYear}`;

  return {
    isStarted: true,
    formattedSummary,
    years,
    months,
    totalMonths,
    days,
    hour: sp.hour,
    minute: sp.minute,
    second: sp.second,
    totalDaysTogether,
    totalDaysSinceRose,
    nextMonthversaryDays,
    nextMonthversaryNumber,
    nextMonthversaryLabel,
    isMonthversaryToday: sp.day === start.day && totalMonths >= 1
  };
}
