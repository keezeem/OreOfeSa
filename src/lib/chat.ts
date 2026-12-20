import { format, subDays } from 'date-fns';
import { timeAgo } from './util';

// Messages arrive from the server as strings like "29 Jul 26 1:05:PM" (see formatShortDateTime).
// These helpers split and label them without relying on browser-specific Date parsing.
export function splitStamp(created: string) {
    const match = /^(.*?)\s+(\d{1,2}):(\d{2}):?\s*(AM|PM)$/i.exec(created.trim());

    if (!match) return { date: created, time: '' };

    return {
        date: match[1],
        time: `${match[2]}:${match[3]} ${match[4].toUpperCase()}`
    };
}

export function dayLabel(date: string) {
    const now = new Date();
    if (date === format(now, 'dd MMM yy')) return 'Today';
    if (date === format(subDays(now, 1), 'dd MMM yy')) return 'Yesterday';
    return date;
}

// timeAgo() throws on dates the browser cannot parse (Safari and Firefox are stricter than Chrome).
export function safeTimeAgo(date: string | null) {
    if (!date) return null;
    try {
        return timeAgo(date);
    } catch {
        return null;
    }
}
