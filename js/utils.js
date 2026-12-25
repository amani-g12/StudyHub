export function getDemoDate(daysFromToday) {
    const date = new Date();
    date.setDate(date.getDate() + daysFromToday);
    return date.toLocaleDateString("en-CA"); // YYYY-MM-DD
}

export function formatDate(dateString) {

    const date = new Date (dateString + "T00:00:00");


    return date.toLocaleDateString("en-CA", {
        month: "short",
        day: "numeric"
    });
}

export function formatTime(timeString) {
    const [hours, minutes] = timeString.split(":");

    const date = new Date();
    date.setHours(hours, minutes);

    return date.toLocaleTimeString("en-CA", {
        hour: "numeric",
        minute: "2-digit"
    });
}
