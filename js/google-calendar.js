// One-way sync: StudyHub -> a separate "StudyHub" calendar in Google Calendar.

import { state } from "./state.js";


const GOOGLE_CLIENT_ID = "174040931315-otr031ovv578qtqc3pof3s0vmq69ntfd.apps.googleusercontent.com";
const TIME_ZONE = "America/Toronto";

// Only allows access to calendars that this app creates.
const SCOPE = "https://www.googleapis.com/auth/calendar.app.created";
const API = "https://www.googleapis.com/calendar/v3";

function getAccessToken() {
    return new Promise(function(resolve, reject) {
        if (!window.google?.accounts?.oauth2) {
            reject(new Error("Google's sign-in script has not loaded."));
            return;
        }

        const client = google.accounts.oauth2.initTokenClient({
            client_id: GOOGLE_CLIENT_ID,
            scope: SCOPE,
            callback: function(response) {
                response.error ? reject(new Error(response.error)) : resolve(response.access_token);
            },
            error_callback: function(error) {
                reject(new Error(error.message || error.type));
            }
        });

        client.requestAccessToken();
    });
}

async function request(token, method, path, body) {
    const response = await fetch(API + path, {
        method: method,
        headers: {
            Authorization: "Bearer " + token,
            "Content-Type": "application/json"
        },
        body: body ? JSON.stringify(body) : undefined
    });

    // 404 (not found) and 410 (already deleted) are handled by the caller
    if (response.status === 404 || response.status === 410) return null;

    if (!response.ok) {
        throw new Error(`Google Calendar error ${response.status}: ${await response.text()}`);
    }

    return response.status === 204 ? {} : response.json();
}

async function getCalendarId(token) {
    const savedId = localStorage.getItem("studyHubCalendarId");

    if (savedId && await request(token, "GET", `/calendars/${encodeURIComponent(savedId)}`)) {
        return savedId;
    }

    const calendar = await request(token, "POST", "/calendars", { summary: "StudyHub" });
    localStorage.setItem("studyHubCalendarId", calendar.id);
    return calendar.id;
}

function toDateTime(date) {
    const pad = number => String(number).padStart(2, "0");

    return {
        dateTime: `${date.toLocaleDateString("en-CA")}T${pad(date.getHours())}:${pad(date.getMinutes())}:00`,
        timeZone: TIME_ZONE
    };
}

// Google only allows these 11 event colours, identified by number
const GOOGLE_COLOURS = {
    1: "#7986cb",  // Lavender
    2: "#33b679",  // Sage
    3: "#8e24aa",  // Grape
    4: "#e67c73",  // Flamingo
    5: "#f6bf26",  // Banana
    6: "#f4511e",  // Tangerine
    7: "#039be5",  // Peacock
    8: "#616161",  // Graphite
    9: "#3f51b5",  // Blueberry
    10: "#0b8043", // Basil
    11: "#d50000"  // Tomato
};

// Converts "#rrggbb" into hue (0-360), saturation and lightness (0-1)
// 
function toHsl(hex) {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
    const max = Math.max(r, g, b);
    const range = max - Math.min(r, g, b);
    const lightness = max - range / 2;

    if (range === 0) return { hue: 0, saturation: 0, lightness };

    let sector;
    if (max === r) sector = (g - b) / range;
    else if (max === g) sector = (b - r) / range + 2;
    else sector = (r - g) / range + 4;

    return {
        hue: (sector * 60 + 360) % 360,
        saturation: range / (1 - Math.abs(2 * lightness - 1)),
        lightness
    };
}

// How different two colours look (bigger = more different). Hue matters most.
function colourDistance(a, b) {
    const first = toHsl(a);
    const second = toHsl(b);
    const hueGap = Math.abs(first.hue - second.hue);

    return Math.min(hueGap, 360 - hueGap) +
        30 * Math.abs(first.lightness - second.lightness);
}

// Finds the Google colour closest to the course's colour
function getColourId(courseCode) {
    const course = state.courses.find(c => c.code === courseCode);
    if (!course) return "8"; // grey for deleted courses

    // Greys, black and white have no real hue
    if (toHsl(course.color).saturation < 0.15) return "8";

    const ids = Object.keys(GOOGLE_COLOURS).filter(id => id !== "8");
    ids.sort((a, b) =>
        colourDistance(course.color, GOOGLE_COLOURS[a]) -
        colourDistance(course.color, GOOGLE_COLOURS[b])
    );

    return ids[0];
}

function baseEvent(id, summary, description) {
    return {
        id: id,
        summary: summary,
        description: description,
        status: "confirmed", // brings back an event that was deleted earlier
        extendedProperties: { private: { studyhub: "1" } }
    };
}

// Event IDs may only use the letters a-v and digits
function assignmentEvent(assignment) {
    const due = new Date(`${assignment.dueDate}T${assignment.dueTime}`);
    const start = due;
    const done = assignment.completed ? "✓ " : "";

    return {
        ...baseEvent(
            "sha" + assignment.id,
            `${done}${assignment.course}: ${assignment.name} due`,
            `Weight: ${assignment.weight}%`
        ),
        colorId: getColourId(assignment.course),
        start: toDateTime(start),
        end: toDateTime(due)
    };
}

function examEvent(exam) {
    const event = {
        ...baseEvent("she" + exam.id, `${exam.course}: ${exam.name}`, `Weight: ${exam.weight}%`),
        location: exam.location,
        colorId: getColourId(exam.course)
    };

    if (exam.time) {
        const start = new Date(`${exam.date}T${exam.time}`);
        const end = new Date(start.getTime() + 2 * 60 * 60 * 1000); // assumes a 2 hour exam

        return { ...event, start: toDateTime(start), end: toDateTime(end) };
    }

    // No time entered: make it an all-day event
    const nextDay = new Date(`${exam.date}T00:00:00`);
    nextDay.setDate(nextDay.getDate() + 1);

    return {
        ...event,
        start: { date: exam.date },
        end: { date: nextDay.toLocaleDateString("en-CA") }
    };
}

async function syncEvents(token) {
    const calendarId = await getCalendarId(token);
    const eventsPath = `/calendars/${encodeURIComponent(calendarId)}/events`;

    const events = [
        ...state.assignments.map(assignmentEvent),
        ...state.exams.map(examEvent)
    ];

    // Add or update everything in StudyHub
    for (const event of events) {
        const updated = await request(token, "PUT", `${eventsPath}/${event.id}`, event);

        if (!updated) {
            await request(token, "POST", eventsPath, event);
        }
    }

    // Remove events for things that were deleted in StudyHub
    const wantedIds = new Set(events.map(event => event.id));
    let pageToken = "";

    do {
        const page = await request(
            token,
            "GET",
            `${eventsPath}?maxResults=2500&privateExtendedProperty=studyhub%3D1&pageToken=${pageToken}`
        );

        for (const event of page.items) {
            if (!wantedIds.has(event.id)) {
                await request(token, "DELETE", `${eventsPath}/${event.id}`);
            }
        }

        pageToken = page.nextPageToken || "";
    } while (pageToken);

    return events.length;
}

export async function syncToGoogleCalendar(button) {
    button.disabled = true;
    button.textContent = "Syncing...";

    try {
        const token = await getAccessToken();
        const count = await syncEvents(token);
        alert(`Synced ${count} assignments and exams to Google Calendar.`);
    } catch (error) {
        console.error(error);
        alert("Sync failed: " + error.message);
    } finally {
        button.disabled = false;
        button.textContent = "Sync to Google Calendar";
    }
}
