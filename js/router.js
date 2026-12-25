import { state } from "./state.js";
import { showAssignments } from "./views/assignments.js";
import { showCalendar } from "./views/calendar.js";
import { showCourseDetails } from "./views/course-details.js";
import { showCourses } from "./views/courses.js";
import { showDashboard } from "./views/dashboard.js";

export function rememberPage(page) {
    history.replaceState(null, "", "#" + page);
}

export function refreshView() {
    const [page, id] = location.hash.slice(1).split("/");

    if (page === "courses") {
        showCourses();
    } else if (page === "course") {
        const course = state.courses.find(c => c.id === Number(id));
        course ? showCourseDetails(course) : showCourses();
    } else if (page === "assignments") {
        showAssignments();
    } else if (page === "calendar") {
        showCalendar();
    } else {
        showDashboard();
    }
}
