import { closeModal, openModal } from "../modal.js";
import { refreshView } from "../router.js";
import { state } from "../state.js";
import { updateThemeIcons } from "../theme.js";
import { formatDate, formatTime } from "../utils.js";
import { renderCalendar } from "./calendar.js";

export function showExamForm(examToEdit = null) { /*optional parameter, when we do send in something, the form 
    knows we're editing an already existing exam, otherwise, we add a new exam */

    openModal(`

        <div class="modal-header">

            <h2 id="modal-title">
                ${examToEdit ? "Edit Exam" : "Add Exam"}
            </h2>
            <div class="modal-accent-bar"></div>

        </div>


        <form id="exam-form" novalidate>

            <div class="form-field">
                <label for="exam-course">Course *</label>
                <select id="exam-course">
                    <option value="">Select a course</option>
                </select>
            </div>

            <div class="form-field">
                <label for="exam-name">Exam Name *</label>
                <input
                    type="text"
                    id="exam-name"
                    value="${examToEdit ? examToEdit.name : ""}"
                    placeholder="e.g. Midterm Exam"
                >
            </div>

            <div class="form-row">
                <div class="form-field">
                    <label for="exam-date">Date *</label>
                    <input
                        type="date"
                        id="exam-date"
                        value="${examToEdit ? examToEdit.date : ""}"
                    >
                </div>

                <div class="form-field">
                    <label for="exam-time">Time</label>
                    <input
                        type="time"
                        id="exam-time"
                        value="${examToEdit ? examToEdit.time : ""}"
                    >
                </div>
            </div>

            <div class="form-row">
                <div class="form-field">
                    <label for="exam-weight">Weight (%) *</label>
                    <input
                        type="number"
                        id="exam-weight"
                        value="${examToEdit ? examToEdit.weight : ""}"
                        placeholder="e.g. 25"
                        min="0"
                        step="any"
                    >
                </div>

                <div class="form-field">
                    <label for="exam-grade-earned">Grade Earned (%)</label>
                    <input
                        type="number"
                        id="exam-grade-earned"
                        value="${examToEdit && examToEdit.gradeEarned != null ? examToEdit.gradeEarned : ""}"
                        placeholder="e.g. 80"
                        min="0"
                        step="any"
                    >
                </div>
            </div>

            <div class="form-field">
                <label for="exam-location">Location</label>
                <input
                    type="text"
                    id="exam-location"
                    value="${examToEdit ? examToEdit.location : ""}"
                    placeholder="e.g. SITE 2020"
                >
            </div>

            <button type="submit" class="save-exam-button">
                ${examToEdit ? "Save changes" : "Add Exam"}
            </button>

        </form>
    `);


    const examForm = document.getElementById("exam-form");

    const courseSelect = document.getElementById("exam-course");

    for (const course of state.courses) {

        const option = document.createElement("option");

        option.value = course.code;
        option.textContent = `${course.code} - ${course.name}`;

        courseSelect.appendChild(option);
    }

    if (examToEdit) {
        courseSelect.value = examToEdit.course;
    }


    examForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const course = document.getElementById("exam-course").value.trim();
        const name = document.getElementById("exam-name").value.trim();
        const date = document.getElementById("exam-date").value;
        const time = document.getElementById("exam-time").value;
        const weight = document.getElementById("exam-weight").value;
        const gradeEarned = document.getElementById("exam-grade-earned").value;
        const location = document.getElementById("exam-location").value.trim();

        if (course === "" || name === "" || date === "" || weight === ""){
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

        if (examToEdit) {

            if (examToEdit.date !== date) delete examToEdit.demoOffset;

            examToEdit.name = name;
            examToEdit.course = course;
            examToEdit.date = date;
            examToEdit.time = time;
            examToEdit.weight = Number(weight);
            examToEdit.gradeEarned = gradeEarned === "" ? null : Number(gradeEarned);
            examToEdit.location = location;     

        } else {

            const newExam = {

                id: Date.now(),
                course: course,
                name: name,
                date: date,
                weight: Number(weight),
                gradeEarned: gradeEarned === "" ? null : Number(gradeEarned),
                time: time,
                location: location
            }
            state.exams.push(newExam);
        }

        localStorage.setItem("exams", JSON.stringify(state.exams));
        closeModal();

        refreshView();

        });
}

export function showExamDetails (exam) {

    const examDetails = document.createElement("div");

    examDetails.classList.add("exam-modal");

    examDetails.innerHTML = `
        
        <div class="exam-card">

            <button class="close-exam-button" id="close-exam-button">x</button>
    
            <div class="exam-card-header">
                <span class="exam-course">${exam.course}</span>
                <h2>${exam.name}</h2>
            </div>


            <div class="exam-details">

                <div class="exam-detail">
                    <span class="detail-label">Date</span>
                    <span>${formatDate(exam.date)}</span>
                </div>

                <div class="exam-detail">
                    <span class="detail-label">Time</span>
                    <span>${exam.time === "" ? "TBD" : formatTime(exam.time)}</span>
                </div>

                <div class="exam-detail">
                    <span class="detail-label">Weight</span>
                    <span>${exam.weight}%</span>
                </div>

                <div class="exam-detail">
                    <span class="detail-label">Location</span>
                    <span>${exam.location === "" ? "TBD" : exam.location}</span>
                </div>

                <div class="exam-detail">
                    <span class="detail-label">Grade Earned</span>
                    <span>${exam.gradeEarned != null ? exam.gradeEarned + "%" : "-"}</span>
                </div>
            

            </div>


            <div class="exam-actions">
                
                <button class="edit-exam" id="edit-exam">
                    <img
                        src="images/edit-icon.svg"
                        data-light="images/edit-icon.svg"
                        data-dark="images/edit-icon-white.svg"
                        alt="Edit"
                    >
                </button>

                <button class="delete-exam" id="delete-exam">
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

    document.body.appendChild(examDetails);

    const closeButton = document.getElementById("close-exam-button");

    closeButton.addEventListener("click", function() {
        examDetails.remove();
    });

    const editButton = document.getElementById("edit-exam");
    const deleteButton = document.getElementById("delete-exam");

    editButton.addEventListener("click", function() {
        examDetails.remove();
        showExamForm(exam);
    });


    deleteButton.addEventListener("click", function() {
        
        const userConfirm = confirm("Are you sure you would like to delete?");

        if(!userConfirm){
            return;
        }

        state.exams = state.exams.filter(function(item) {
            return item.id !== exam.id;
        });

        localStorage.setItem("exams", JSON.stringify(state.exams));

        examDetails.remove();

        renderCalendar();
    })
    
    updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");
}
