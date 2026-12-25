import { mainContent } from "../dom.js";
import { closeModal, openModal } from "../modal.js";
import { rememberPage } from "../router.js";
import { state } from "../state.js";
import { updateThemeIcons } from "../theme.js";
import { showCourseDetails } from "./course-details.js";

const courseColours = [
    "#eb6b66",
    "#d4ab3a",
    "#67a055",
    "#71a1ce",
    "#6aaca9",
    "#a873d3"
]

export function showCourses() {

    rememberPage("courses");

    mainContent.innerHTML = `
    
        <h2>Courses</h2>

        <button class="add-course-button" id="add-course-button">+ Add Course</button>

        <div class="course-list" id="course-list"></div>
        
    `;

    const addCourseButton = document.getElementById("add-course-button");

    addCourseButton.addEventListener("click", function() {
        showCourseForm();
    });

    renderCourses();
    
}

export function renderCourses() {

    const courseList = document.getElementById("course-list");

    courseList.innerHTML = "";

    for (const course of state.courses) {

        const courseElement = document.createElement("div");

        courseElement.classList.add("course-card");

        courseElement.innerHTML = `
            <div class="course-color" style="background-color: ${course.color};"></div>
            <h3>${course.code}</h3>
            <p>${course.name}</p>

            
            <button class="edit-course">
                <img
                    src="images/edit-icon.svg"
                    data-light="images/edit-icon.svg"
                    data-dark="images/edit-icon-white.svg"
                    alt="Edit"
                >
            </button>

            <button class="delete-course">
                <img
                    src="images/delete-icon.svg"
                    data-light="images/delete-icon.svg"
                    data-dark="images/delete-icon-white.svg"
                    alt="Delete"
                >
            </button>

        `;

        courseElement.addEventListener("click", function() {
            showCourseDetails(course);
        })

        const editButton = courseElement.querySelector(".edit-course");
        const deleteButton = courseElement.querySelector(".delete-course");


        editButton.addEventListener("click", function(event) {
            event.stopPropagation();

            showCourseForm(course);

        });

        deleteButton.addEventListener("click", function(event) {
            event.stopPropagation();
            const userConfirm = confirm(
                "Are you sure you would like to delete? \n" +
                "Deleting this course will not delete any assignments or tasks that belong to this course. \n" + 
                "Continue?");

            if(!userConfirm){
                return;
            }

            state.courses = state.courses.filter(function(item) {
                return item.id !== course.id;
            });

            localStorage.setItem("courses", JSON.stringify(state.courses));

            showCourses();

        });

        

        courseList.appendChild(courseElement);
        updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");

    }

}

export function showCourseForm(courseToEdit = null) {

    openModal(`
        <div class="modal-header">
            <h2 id="modal-title">
                ${courseToEdit ? "Edit Course" : "Add Course"}
            </h2>
            <div class="modal-accent-bar"></div>
        </div>

        <form id="course-form" novalidate>

            <div class="form-field">
                <label for="course-code">Course Code *</label>
                <input
                    type="text"
                    id="course-code"
                    placeholder="e.g. SEG2105"
                    value="${courseToEdit ? courseToEdit.code : ""}"
                >
            </div>

            <div class="form-field">
                <label for="course-name">Course Name *</label>
                <input
                    type="text"
                    id="course-name"
                    placeholder="e.g. Introduction to Software Engineering"
                    value="${courseToEdit ? courseToEdit.name : ""}"
                >
            </div>

            <div class="form-field">
                <label for="course-color">Course Colour</label>

                <div class="course-color-picker">
                    <div
                        class="course-color-preview"
                        id="course-color-preview"
                        style="background-color: ${courseToEdit ? courseToEdit.color : getCourseColor()};"
                    ></div>

                    <div class="course-color-info">
                        <span class="course-color-name">Choose a colour</span>
                        <span class="course-color-description">
                            Personalize your course
                        </span>
                    </div>

                    <input
                        type="color"
                        id="course-color"
                        value="${courseToEdit ? courseToEdit.color : getCourseColor()}"
                    >

                    <label for="course-color" class="course-color-button">
                        Choose
                    </label>
                </div>
            </div>

            <button type="submit" class="save-course-button">
                ${courseToEdit ? "Save Changes" : "Add Course"}
            </button>

        </form>
    `);

    const courseForm = document.getElementById("course-form");

    const courseColorInput = document.getElementById("course-color");
    const courseColorPreview = document.getElementById("course-color-preview");

    courseColorInput.addEventListener("input", function() {
        courseColorPreview.style.backgroundColor = courseColorInput.value;
    });

    courseForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const code = document.getElementById("course-code").value.trim();
        const name = document.getElementById("course-name").value.trim();
        const color = document.getElementById("course-color").value;

        if (code === "" || name === "") {
            alert("Please fill in all of the required fields.");
            return;
        }

        if (courseToEdit) {

            const oldCode = courseToEdit.code;

            for (const list of [state.assignments, state.exams, state.tasks, state.extraMarks]) {
                for (const item of list) {
                    if (item.course === oldCode) item.course = code;
                }
            }

            localStorage.setItem("assignments", JSON.stringify(state.assignments));
            localStorage.setItem("exams", JSON.stringify(state.exams));
            localStorage.setItem("tasks", JSON.stringify(state.tasks));
            localStorage.setItem("extraMarks", JSON.stringify(state.extraMarks));

            courseToEdit.code = code;
            courseToEdit.name = name;
            courseToEdit.color = color;

        } else {

            const newCourse = {

                id: Date.now(),
                code: code,
                name: name,
                color: color
            }

            state.courses.push(newCourse);
        }

        localStorage.setItem("courses", JSON.stringify(state.courses));
        closeModal();
        showCourses();

    });
}

export function getCourseColor () {
    const usedColours = state.courses.map(function(course) {
        return course.color;
    });

    for (const color of courseColours) {
        if (!usedColours.includes(color)) {
            return color;
        }
    }

    return courseColours[state.courses.length % courseColours.length];
}
