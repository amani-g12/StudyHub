import { refreshView } from "./router.js";
import { initializeTheme } from "./theme.js";
import { showAssignments } from "./views/assignments.js";
import { showCalendar } from "./views/calendar.js";
import { showCourses } from "./views/courses.js";
import { showDashboard } from "./views/dashboard.js";

// Entry point: connects the navigation and draws the current page.

const dashboardLink = document.getElementById("dashboard-link");
const coursesLink = document.getElementById("courses-link");
const assignmentsLink = document.getElementById("assignments-link");
const calendarLink = document.getElementById("calendar-link");

dashboardLink.addEventListener("click", function(event){

    event.preventDefault();
    showDashboard();
});

coursesLink.addEventListener("click", function(event){

    event.preventDefault();
    showCourses();
});

assignmentsLink.addEventListener("click", function(event){

    event.preventDefault();
    showAssignments();
});

calendarLink.addEventListener("click", function(event){

    event.preventDefault();
    showCalendar();
});

document.addEventListener("DOMContentLoaded", initializeTheme);

refreshView();
