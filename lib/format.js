export const MINUTES_PER_DAY = 1440;

// Same wording as hafrontend/src/TelegramDashboard.jsx — keep in sync.
export function formatInterval(minutes) {
    if (minutes === 0) return 'Instant (as soon as you send)';
    if (minutes < 1) return `Every ${minutes * 60} seconds`;
    if (minutes === 1) return 'Every minute';
    if (minutes === MINUTES_PER_DAY) return 'Once a day';
    if (minutes > MINUTES_PER_DAY && minutes % MINUTES_PER_DAY === 0) return `Every ${minutes / MINUTES_PER_DAY} days`;
    if (minutes % 60 === 0) return minutes === 60 ? 'Every hour' : `Every ${minutes / 60} hours`;
    return `Every ${minutes} minutes`;
}

// hour12: always AM/PM. Without it Android follows the phone's 24-hour setting, while iOS shows AM/PM.
export const formatDateTime = (value) => new Date(value).toLocaleString([], {
    day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true,
});

// When the waiting post at `position` (0 = next in line) should publish, if the bot stays
// active: the next slot, plus one interval for every post ahead of it.
export function estimatePostTime(bot, position) {
    if (bot.isPaused) return 'Paused';
    if (bot.intervalMinutes === 0) return 'Within a minute';
    const firstAt = bot.nextPostAt ? new Date(bot.nextPostAt).getTime() : Date.now();
    const at = firstAt + position * bot.intervalMinutes * 60 * 1000;
    if (at - Date.now() < 60 * 1000) return 'Within a minute';
    const sameYear = new Date(at).getFullYear() === new Date().getFullYear();
    return new Date(at).toLocaleString([], {
        day: 'numeric', month: 'short', ...(sameYear ? {} : { year: 'numeric' }), hour: 'numeric', minute: '2-digit', hour12: true,
    });
}

// The "when it goes out" line under a waiting post in the queue.
export function postTimeLabel(bot, position) {
    if (bot.isPaused) return 'Paused: posts after you resume';
    const eta = estimatePostTime(bot, position);
    return eta === 'Within a minute' ? 'Posts within a minute' : `Posts around ${eta}`;
}
