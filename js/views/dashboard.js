import { mainContent } from "../dom.js";
import { rememberPage } from "../router.js";
import { state } from "../state.js";
import { formatDate, formatTime } from "../utils.js";
import { renderTasks, showTaskForm } from "./tasks.js";

export function showDashboard() {

    rememberPage("dashboard");


    mainContent.innerHTML = `
    
        <h2>Dashboard</h2>

        <section class="upcoming">
          <h3>Upcoming Assignments</h3>

          <div class="assignment-list" id="assignment-list"></div>
        </section>

        <section class="tasks">
          <h3>Tasks</h3>
          <button class="add-task-button" id="add-task-button">+ Add Task</button>
          <div class="tasks-list" id="task-list"></div>
        </section>
    
    `;

    renderUpcomingAssignments();
    renderTasks();

    const addTaskButton = document.getElementById("add-task-button");

    addTaskButton.addEventListener("click", function() {
        showTaskForm();
    });
}

export function renderUpcomingAssignments() {

    const assignmentList = document.getElementById("assignment-list");

    assignmentList.innerHTML = "";


    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 6);


    const upcomingAssignments = state.assignments.filter(function(assignment) {

        const dueDate = new Date(assignment.dueDate + "T00:00:00");
        
        
        return !assignment.completed && 
               dueDate >= today &&
               dueDate <= nextWeek; /*To make sure that the assignments 
               displayed on dashboard are omly ones that are due within the next week.*/
    });


    upcomingAssignments.sort(function(a,b) {

        return new Date(a.dueDate + "T" + a.dueTime) - new Date(b.dueDate + "T" + b.dueTime);

    });


    for (const assignment of upcomingAssignments) {

        const course = state.courses.find(function(courseItem) {
            return courseItem.code === assignment.course;
         });

        const courseColor = course ? course.color : "#ccc";

        const assignmentElement = document.createElement("div");

        assignmentElement.classList.add("assignment");

        assignmentElement.innerHTML = `
            <input type="checkbox">
            <span class="course">
                <span class="course-color-dot" style="background-color: ${courseColor};"></span>
                ${assignment.course}
            </span>
            <span class="assignment-name">${assignment.name}</span>
            <span class="weight">${assignment.weight}%</span>
            <span class="due-date">
                ${formatDate(assignment.dueDate)} - ${formatTime(assignment.dueTime)}
            </span>
            <span class="priority">${assignment.priority}</span>
            <span class="notes">${assignment.notes}</span>
        `;

        const checkbox = assignmentElement.querySelector("input");

        checkbox.addEventListener("change", function() {
            assignment.completed = checkbox.checked;

            localStorage.setItem("assignments", JSON.stringify(state.assignments));

            renderUpcomingAssignments();
    });

        assignmentList.appendChild(assignmentElement);
    }
}
