import { mainContent } from "../dom.js";
import { closeModal, openModal } from "../modal.js";
import { refreshView, rememberPage } from "../router.js";
import { state } from "../state.js";
import { updateThemeIcons } from "../theme.js";
import { formatDate, formatTime } from "../utils.js";
import { renderCalendar } from "./calendar.js";

let selectedCourseFilter = "All";
let selectedStatusFilter = "All";
let selectedPriorityFilter = "All";

export function showAssignments() {

    rememberPage("assignments");

    mainContent.innerHTML = `

    <h2>Assignments</h2>

    <button class="add-assignment-button" id="add-assignment-button">+ Add Assignment</button>

    <div class="assignment-filters">

        <label>

            Course:
            <select id="course-filter">
                <option value="All">All Courses</option>
            </select>

        </label>

         <label>

            Status:
            <select id="status-filter">
                <option value="All">All</option>
                <option value="Incomplete">Incomplete</option>
                <option value="Completed">Completed</option>
            </select>

        </label>

        <label>

            <div class="priority-filter">
                Priority:
                <select id="priority-filter">
                    <option value="All">All</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>
            </div>

        </label>

    </div>


        <div class="assignment-header">
            <span class="empty-column"></span> 
            <span>Course</span>
            <span>Assignment</span>
            <span>Weight</span>
            <span>Due-Date</span>
            <span>Grade</span>
        </div>

    <div class="assignment-list" id="assignment-list"></div>
    `;

    const addAssignmentButton = document.getElementById("add-assignment-button");

    addAssignmentButton.addEventListener("click", function() {
        showAssignmentForm();
    });


    populateCourseFilter();

    const courseFilter = document.getElementById("course-filter");
    const statusFilter = document.getElementById("status-filter");
    const priorityFilter = document.getElementById("priority-filter");

    courseFilter.value = selectedCourseFilter;
    statusFilter.value = selectedStatusFilter;
    priorityFilter.value = selectedPriorityFilter;


    courseFilter.addEventListener("change", function() {
        selectedCourseFilter = courseFilter.value;
        renderAssignments();
    });

    statusFilter.addEventListener("change", function() {
        selectedStatusFilter = statusFilter.value;
        renderAssignments();
    });

    priorityFilter.addEventListener("change", function() {
        selectedPriorityFilter = priorityFilter.value;
        renderAssignments();
    });

    renderAssignments();
}

export function renderAssignments(){

    const assignmentList = document.getElementById("assignment-list");

    assignmentList.innerHTML = "";

    const courseFilter = document.getElementById("course-filter");
    const statusFilter = document.getElementById("status-filter");
    const priorityFilter = document.getElementById("priority-filter");

    const selectedCourse = courseFilter.value;
    const selectedStatus = statusFilter.value;
    const selectedPriority = priorityFilter.value;


    const filteredAssignments = state.assignments.filter(function(assignment) {

        const courseMatches = 
        selectedCourse === "All" || 
        assignment.course === selectedCourse;

        const statusMatches = 
        selectedStatus === "All" ||
        (selectedStatus === "Completed" && assignment.completed) ||
        (selectedStatus === "Incomplete" && !assignment.completed);

        const priorityMatches = 
        selectedPriority === "All" ||
        assignment.priority === selectedPriority;

        return courseMatches && statusMatches && priorityMatches;

    });

    filteredAssignments.sort(function(a,b) {
        return new Date(a.dueDate + "T00:00:00") - new Date(b.dueDate + "T00:00:00");
    })



    for (const assignment of filteredAssignments) {

        //.find() goes through the courses array and returns the first object that matches.
        //This gives access to the course object which contains the color information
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

            <span class="grade-earned">
                ${assignment.gradeEarned != null ? assignment.gradeEarned + "%" : "-"}
            </span>

            <span class="priority">${assignment.priority}</span>
            <span class="notes">${assignment.notes}</span>

            
            <button class="edit-assignment">
                <img
                    src="images/edit-icon.svg"
                    data-light="images/edit-icon.svg"
                    data-dark="images/edit-icon-white.svg"
                    alt="Edit"
                >
            </button>

            <button class="delete-assignment">
                <img
                    src="images/delete-icon.svg"
                    data-light="images/delete-icon.svg"
                    data-dark="images/delete-icon-white.svg"
                    alt="Delete"
                >
            </button>


        `;

        const checkbox = assignmentElement.querySelector("input");
        
        const deleteButton = assignmentElement.querySelector(".delete-assignment");
        const editButton = assignmentElement.querySelector(".edit-assignment");

        checkbox.checked = assignment.completed;
        if (assignment.completed) {
            assignmentElement.classList.add("completed");
            }
        


        checkbox.addEventListener("change", function() {
            assignment.completed = checkbox.checked;

            if (assignment.completed){
            assignmentElement.classList.add("completed");
            }
            else{
                assignmentElement.classList.remove("completed");
            }

            localStorage.setItem("assignments", JSON.stringify(state.assignments));
            renderAssignments();
        });


        deleteButton.addEventListener("click", function() {

            const userConfirm = confirm("Are you sure you would like to delete?");

            if(!userConfirm){
                return;
            }

            state.assignments = state.assignments.filter(function(item) {
                return item.id !== assignment.id;
            });

            localStorage.setItem("assignments", JSON.stringify(state.assignments));

            showAssignments();
        });
        

        editButton.addEventListener("click", function() {
            showAssignmentForm(assignment);
        });


        assignmentList.appendChild(assignmentElement);
        updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");
    }
}

export function populateCourseFilter() {

    const courseFilter = document.getElementById("course-filter");

    const uniqueCourses = [];

    for (const assignment of state.assignments) {

        if (!uniqueCourses.includes(assignment.course)) {
            uniqueCourses.push(assignment.course);
        }
    }


    for (const course of uniqueCourses) {
        
        const option = document.createElement("option");

        option.value = course;
        option.textContent = course;

        courseFilter.appendChild(option);
    }
}

export function showAssignmentForm(assignmentToEdit = null) {

    openModal(`

        <div class="modal-header">

            <h2 class="modal-title" id="modal-title">
                ${assignmentToEdit ? "Edit Assignment" : "Add Assignment"}
            </h2>
            <div class="modal-accent-bar"></div>

        </div>



        <form id="assignment-form" novalidate>

        <div class="form-field">
            <label for="assignment-name">Assignment Name *</label>
            <input
                type="text"
                id="assignment-name"
                value="${assignmentToEdit ? assignmentToEdit.name : ""}"
                placeholder="e.g. Assignment 1"
            >
        </div>

        <div class="form-field">
            <label for="assignment-course">Course *</label>
            <select id="assignment-course">
                <option value="">Select a course</option>
            </select>
        </div>

        <div class="form-row">
            <div class="form-field">
                <label for="assignment-due-date">Due Date *</label>
                <input
                    type="date"
                    id="assignment-due-date"
                    value="${assignmentToEdit ? assignmentToEdit.dueDate : ""}"
                >
            </div>

            <div class="form-field">
                <label for="assignment-due-time">Due Time</label>
                <input
                    type="time"
                    id="assignment-due-time"
                    value="${assignmentToEdit ? assignmentToEdit.dueTime : ""}"
                >
            </div>
        </div>

        <div class="form-row">
            <div class="form-field">
                <label for="assignment-weight">Weight (%) *</label>
                <input
                    type="number"
                    id="assignment-weight"
                    value="${assignmentToEdit ? assignmentToEdit.weight : ""}"
                    placeholder="e.g. 5"
                    min="0"
                    step="any"
                >
            </div>

            <div class="form-field">
                <label for="assignment-grade-earned">Grade Earned (%)</label>
                <input
                    type="number"
                    id="assignment-grade-earned"
                    value="${assignmentToEdit && assignmentToEdit.gradeEarned != null ? assignmentToEdit.gradeEarned : ""}"
                    placeholder="e.g. 67"
                    min="0"
                    step="any"
                >
            </div>
        </div>

        <div class="form-field">
            <label for="assignment-priority" class="priority-field">Priority</label>
            <select class="priority-field" id="assignment-priority">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
            </select>
        </div>

        <div class="form-field">
            <label for="assignment-notes">Notes</label>
            <textarea
                id="assignment-notes"
                placeholder="Add any details or reminders..."
            >${assignmentToEdit ? assignmentToEdit.notes : ""}</textarea>
        </div>

        <button type="submit" class="save-assignment-button">
            ${assignmentToEdit ? "Save changes" : "Add Assignment"}
        </button>

    </form>
    `);

    const assignmentForm = document.getElementById("assignment-form");

    const prioritySelect = document.getElementById("assignment-priority");

    const courseSelect = document.getElementById("assignment-course");

    for (const course of state.courses) {

        const option = document.createElement("option");

        option.value = course.code;
        option.textContent = `${course.code} - ${course.name}`;

        courseSelect.appendChild(option);
    }

    if(assignmentToEdit) {
        courseSelect.value = assignmentToEdit.course;
        prioritySelect.value = assignmentToEdit.priority;
    }


    assignmentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("assignment-name").value.trim();
        const course = document.getElementById("assignment-course").value.trim();
        const dueDate = document.getElementById("assignment-due-date").value;
        const dueTime = document.getElementById("assignment-due-time").value;
        const weight = document.getElementById("assignment-weight").value;
        const gradeEarned = document.getElementById("assignment-grade-earned").value;
        const priority = document.getElementById("assignment-priority").value;
        const notes = document.getElementById("assignment-notes").value.trim();

        //If no due time is entered, assume 11:59 PM is due time
        const finalDueTime = dueTime === "" ? "23:59" : dueTime;

        if (name === "" || course === "" || dueDate === "" || weight === ""){
            alert("Please fill in all of the required fields.");
            return;
        }

        if (gradeEarned !== "" && Number(gradeEarned) < 0) {
            alert("Grade can't be negative.");
            return;
        }

        if (Number(gradeEarned) > 100 &&
            !confirm(`You entered ${gradeEarned}%, which is over 100%. Save it anyway?`)) {
            return;
        }

        if(assignmentToEdit) {

            if (assignmentToEdit.dueDate !== dueDate) delete assignmentToEdit.demoOffset;

            assignmentToEdit.name = name;
            assignmentToEdit.course = course;
            assignmentToEdit.dueDate = dueDate;
            assignmentToEdit.dueTime = finalDueTime;
            assignmentToEdit.weight = Number(weight);
            assignmentToEdit.gradeEarned = gradeEarned === "" ? null : Number(gradeEarned);
            assignmentToEdit.priority = priority;
            assignmentToEdit.notes = notes;

        } else {

            const newAssignment = {

                id: Date.now(),
                name: name,
                course: course,
                dueDate: dueDate,
                dueTime: finalDueTime,
                weight: Number(weight),
                gradeEarned: gradeEarned === "" ? null : Number(gradeEarned),
                priority: priority,
                completed: false,
                notes: notes
            }
            state.assignments.push(newAssignment);
        }

        localStorage.setItem("assignments", JSON.stringify(state.assignments));
        closeModal();

        refreshView();

        });
}

export function showAssignmentDetails (assignment) {

    const assignmentDetails = document.createElement("div");

    assignmentDetails.classList.add("assignment-modal");


    assignmentDetails.innerHTML = `
        
        <div class="assignment-card">

            <button class="close-assignment-button" id="close-assignment-button">x</button>
    
            <div class="assignment-card-header">
                <span class="assignment-course">${assignment.course}</span>
                <h2>${assignment.name}</h2>
            </div>


            <div class="assignment-details">

                <div class="assignment-detail">
                    <span class="detail-label">Due Date</span>
                    <span>${formatDate(assignment.dueDate)}</span>
                </div>

                <div class="assignment-detail">
                    <span class="detail-label">Due Time</span>
                    <span>${formatTime(assignment.dueTime)}</span>
                </div>

                <div class="assignment-detail">
                    <span class="detail-label">Weight</span>
                    <span>${assignment.weight}%</span>
                </div>

                <div class="assignment-detail">
                    <span class="detail-label">Status</span>
                    <span>${assignment.completed ? "Completed" : "Incomplete"}</span>
                </div>

                <div class="assignment-detail">
                    <span class="detail-label">Grade Earned</span>
                    <span>${assignment.gradeEarned != null ? assignment.gradeEarned + "%" : "-"}</span>
                </div>

            </div>

            <div class="assignment-notes">
                <span class="detail-label">Notes</span>
                <p>${assignment.notes || "No notes"}</p>
            </div>


            <div class="assignment-actions">
                
                <button class="edit-assignment" id="edit-assignment">
                    <img
                        src="images/edit-icon.svg"
                        data-light="images/edit-icon.svg"
                        data-dark="images/edit-icon-white.svg"
                        alt="Edit"
                    >
                </button>

                <button class="delete-assignment" id="delete-assignment">
                    <img
                        src="images/delete-icon.svg"
                        data-light="images/delete-icon.svg"
                        data-dark="images/delete-icon-white.svg"
                        alt="Delete"
                    >
                </button>


            </div>

        </div>
    `

    document.body.appendChild(assignmentDetails);

    const closeButton = document.getElementById("close-assignment-button");

    closeButton.addEventListener("click", function() {
        assignmentDetails.remove();
    });

    const editButton = document.getElementById("edit-assignment");
    const deleteButton = document.getElementById("delete-assignment");

    editButton.addEventListener("click", function() {
        assignmentDetails.remove();
        showAssignmentForm(assignment);
    });


    deleteButton.addEventListener("click", function() {
        
        const userConfirm = confirm("Are you sure you would like to delete?");

        if(!userConfirm){
            return;
        }

        state.assignments = state.assignments.filter(function(item) {
            return item.id !== assignment.id;
        });

        localStorage.setItem("assignments", JSON.stringify(state.assignments));

        assignmentDetails.remove();

        renderCalendar();
    })
    updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");

}
