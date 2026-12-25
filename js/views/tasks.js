import { closeModal, openModal } from "../modal.js";
import { state } from "../state.js";
import { updateThemeIcons } from "../theme.js";
import { formatDate } from "../utils.js";
import { showDashboard } from "./dashboard.js";

export function renderTasks() {

    const tasksList = document.getElementById("task-list");

    tasksList.innerHTML = "";

    const sortedTasks = [...state.tasks];

    sortedTasks.sort(function(a, b) {
        return new Date(a.dueDate + "T00:00:00") - new Date(b.dueDate + "T00:00:00");
    });



    const taskGroups = {};

    for (const task of sortedTasks){


        const dateGroup = getTaskDateGroup(task.dueDate);

        if(!taskGroups[dateGroup]) {

            const taskGroup = document.createElement("div");

            taskGroup.classList.add("task-group");

            taskGroup.innerHTML = `
                <h4>${dateGroup}</h4>
            `;

            tasksList.appendChild(taskGroup);

            taskGroups[dateGroup] = taskGroup;

            }

        const course = state.courses.find(function(courseItem) {
            return courseItem.code === task.course;
         });

        const courseColor = course ? course.color : "#ccc";


        const taskElement = document.createElement("div");
        taskElement.classList.add("task")

        taskElement.innerHTML = `
            <input type="checkbox">
            <span class="task-description">${task.description}</span>

            <span class="course">
                <span class="course-color-dot" style="background-color: ${courseColor};"></span>
                ${task.course}
            </span>

            <span class="task-due-date">${formatDate(task.dueDate)}</span>
            
            <button class="edit-task">
                <img
                    src="images/edit-icon.svg"
                    data-light="images/edit-icon.svg"
                    data-dark="images/edit-icon-white.svg"
                    alt="Edit"
                >
            </button>

            <button class="delete-task">
                <img
                    src="images/delete-icon.svg"
                    data-light="images/delete-icon.svg"
                    data-dark="images/delete-icon-white.svg"
                    alt="Delete"
                >
            </button>

        `;

        const checkbox = taskElement.querySelector("input");
        const editButton = taskElement.querySelector(".edit-task");
        const deleteButton = taskElement.querySelector(".delete-task");


        checkbox.checked = task.completed;

        if (task.completed) {
            taskElement.classList.add("completed");
        }

        checkbox.addEventListener("change", function(){
            task.completed = checkbox.checked;

            if (task.completed){
            taskElement.classList.add("completed");
            }
            else{
                taskElement.classList.remove("completed");
            }

            localStorage.setItem("tasks", JSON.stringify(state.tasks));

        });

        editButton.addEventListener("click", function() {
            showTaskForm(task);
        });

        deleteButton.addEventListener("click", function() {

            state.tasks = state.tasks.filter(function(item) {
                return item.id !== task.id;
            });

            localStorage.setItem("tasks", JSON.stringify(state.tasks));

            renderTasks();
        });

        taskGroups[dateGroup].appendChild(taskElement);
        updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");

    }
}

export function getTaskDateGroup(dueDate) {

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const taskDate = new Date(dueDate + "T00:00:00");

    if(taskDate < today){
        return "Overdue";
    }


    if (taskDate.getTime() === today.getTime()) {
        return "Today";
    }

    
    if (taskDate.getTime() === tomorrow.getTime()) {
        return "Tomorrow";
    }

    return "Upcoming";
}

export function showTaskForm(taskToEdit = null) {

    openModal(`
        <div class="modal-header">
            <h2 id="modal-title">
                ${taskToEdit ? "Edit Task" : "Add Task"}
            </h2>
            <div class="modal-accent-bar"></div>
        </div>

        <form id="task-form" novalidate>

            <div class="form-field">
                <label for="task-course">Course *</label>
                <select id="task-course">
                    <option value="">Select a course</option>
                </select>
            </div>

            <div class="form-field">
                <label for="task-due-date">Due Date *</label>
                <input
                    type="date"
                    id="task-due-date"
                    value="${taskToEdit ? taskToEdit.dueDate : ""}"
                >
            </div>

            <div class="form-field">
                <label for="task-description">Task Description *</label>
                <input
                    type="text"
                    id="task-description"
                    value="${taskToEdit ? taskToEdit.description : ""}"
                    placeholder="e.g. Complete reading for Chapter 3"
                >
            </div>

            <button type="submit" class="add-new-task-button">
                ${taskToEdit ? "Save Changes" : "Add Task"}
            </button>

        </form>
    `);

    const taskForm = document.getElementById("task-form");

    const courseSelect = document.getElementById("task-course");

    for (const course of state.courses) {

        const option = document.createElement("option");

        option.value = course.code;
        option.textContent = `${course.code} - ${course.name}`;

        courseSelect.appendChild(option);
    }

    if (taskToEdit) {
        courseSelect.value = taskToEdit.course;
    }


    taskForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const course = document.getElementById("task-course").value.trim();
        const dueDate = document.getElementById("task-due-date").value;
        const description = document.getElementById("task-description").value.trim();

        if (course === "" || dueDate === "" || description === ""){
            alert("Please fill in all of the required fields.");
            return;
        }

        if (taskToEdit) {

            if (taskToEdit.dueDate !== dueDate) delete taskToEdit.demoOffset;

            taskToEdit.course = course;
            taskToEdit.dueDate = dueDate;
            taskToEdit.description = description;

        } else {

            const newTask = {

                id: Date.now(),
                course: course,
                dueDate: dueDate,
                description: description,
                completed: false
            }

            state.tasks.push(newTask);
        }

        localStorage.setItem("tasks", JSON.stringify(state.tasks));
        closeModal();
        showDashboard();

    });
}
