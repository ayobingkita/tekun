// Builds an .ics file: one weekly repeating reminder on the chosen days, in the phone's local time.
import { nextPlannedDay } from './schedule.js';

const BYDAY = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
export const validTime = (t) => /^([01]\d|2[0-3]):[0-5]\d$/.test(t);

export function makeICS({ weekdays, time, minutes, today, now = new Date() }) {
  const start = nextPlannedDay(weekdays, today, false);
  const at = (validTime(time) ? time : '19:00').replace(':', '');
  const stamp = `${now.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`;
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SENP.AI//AI course//EN',
    'BEGIN:VEVENT',
    'UID:tekun-learning-days@tekun',
    `DTSTAMP:${stamp}`,
    `DTSTART:${start.replaceAll('-', '')}T${at}00`,
    `DURATION:PT${minutes}M`,
    `RRULE:FREQ=WEEKLY;BYDAY=${[...weekdays].sort().map((d) => BYDAY[d]).join(',')}`,
    'SUMMARY:SENP.AI: AI lesson',
    'DESCRIPTION:One session today. Open SENP.AI and pick up where you left off.',
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    'DESCRIPTION:SENP.AI lesson',
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
