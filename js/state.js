import { demoData } from "./demo.js";
import { getDemoDate } from "./utils.js";

// All saved data lives on this one object so every module sees the same copy.
export const state = {
    courses: JSON.parse(localStorage.getItem("courses")) || [],
    assignments: JSON.parse(localStorage.getItem("assignments")) || [],
    exams: JSON.parse(localStorage.getItem("exams")) || [],
    tasks: JSON.parse(localStorage.getItem("tasks")) || [],
    extraMarks: JSON.parse(localStorage.getItem("extraMarks")) || [],
};

const demo = demoData();

if (localStorage.getItem("studyHubInitialized") === null &&
    localStorage.getItem("courses") === null &&
    localStorage.getItem("assignments") === null &&
    localStorage.getItem("exams") === null &&
    localStorage.getItem("tasks") === null
    ) {

        state.courses = demo.courses;
        state.assignments = demo.assignments;
        state.exams = demo.exams;
        state.tasks = demo.tasks;

        localStorage.setItem("courses", JSON.stringify(state.courses));
        localStorage.setItem("assignments", JSON.stringify(state.assignments));
        localStorage.setItem("exams", JSON.stringify(state.exams));
        localStorage.setItem("tasks", JSON.stringify(state.tasks));

        localStorage.setItem("studyHubInitialized", "true");
}

for (const item of [...state.assignments, ...state.exams, ...state.tasks]) {
    if (item.demoOffset === undefined) continue; // user's own item

    const dateKey = "date" in item ? "date" : "dueDate";
    item[dateKey] = getDemoDate(item.demoOffset);
}
