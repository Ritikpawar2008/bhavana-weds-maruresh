const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'] as const;

/**
 * Converts Western digits (0-9) into Devanagari digits (०-९)
 * and optionally pads two-digit numbers (e.g. "05" -> "०५").
 */
export function toDevanagariDigits(value: number | string, minLength = 0): string {
  const raw = typeof value === 'number' ? String(Math.max(0, Math.floor(value))) : value;
  const padded = minLength > 0 ? raw.padStart(minLength, '0') : raw;
  return padded.replace(/[0-9]/g, (digit) => DEVANAGARI_DIGITS[Number(digit)]);
}

/**
 * Generates and downloads an .ics calendar file for a wedding ceremony.
 */
export function downloadEventCalendarIcs(params: {
  id: string;
  title: string;
  description: string;
  location: string;
  startIso: string;
  endIso: string;
}): void {
  const toIcsUtc = (iso: string) => {
    const date = new Date(iso);
    return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  };

  const escapeText = (text: string) =>
    text.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal Maharashtrian Wedding//Marathi Invitation//MR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${params.id}-${Date.now()}@shubhavivaha.local`,
    `DTSTAMP:${toIcsUtc(new Date().toISOString())}`,
    `DTSTART:${toIcsUtc(params.startIso)}`,
    `DTEND:${toIcsUtc(params.endIso)}`,
    `SUMMARY:${escapeText(params.title)}`,
    `DESCRIPTION:${escapeText(params.description)}`,
    `LOCATION:${escapeText(params.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${params.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
