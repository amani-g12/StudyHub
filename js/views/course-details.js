import { mainContent } from "../dom.js";
import { rememberPage } from "../router.js";
import { state } from "../state.js";
import { updateThemeIcons } from "../theme.js";
import { showAssignmentForm } from "./assignments.js";
import { showCourses } from "./courses.js";
import { showExamForm } from "./exams.js";

export function showCourseDetails(course) {

    rememberPage("course/" + course.id);

    mainContent.innerHTML = `
    
        <div class="course-page">
    
            <button class="back-to-courses" id="back-to-courses">←</button>
    
            <div class="course-header">
                <span class="course-header-code">${course.code}</span>
                <h2>${course.name}</h2>
            </div>
    
            <section>
    
                <h3>Grade Summary</h3>
    
                <div class="grade-summary-grid">
    
                    <div class="grade-stat current-grade-stat">
                        <span class="grade-stat-value" id="current-grade">-</span>
                        <span class="grade-stat-label">Grade so far</span>
                    </div>
    
                    <div class="grade-stat">
                        <span class="grade-stat-value" id="marks-earned">-</span>
                        <span class="grade-stat-label">Marks earned</span>
                    </div>
    
                    <div class="grade-stat">
                        <span class="grade-stat-value" id="marks-remaining">-</span>
                        <span class="grade-stat-label">Course weight remaining</span>
                    </div>
    
    
                </div>
    
    
                <div class="grade-progress">
    
                    <div class="grade-progress-label">
                        <span>Course Progress</span>
                        <span id="graded-progress">-</span>
                    </div>
    
    
                    <div class="grade-progress-fill">
                        <div id="graded-progress-fill"></div>
                    </div>
    
                </div>
    
    
    
            </section>
    
            <section class="course-assignments">
    
                <h3>Assignments & Exams</h3>
    
                <div class="course-grade-header">
                    <span>Name</span>
                    <span>Grade</span>
                    <span>Weight</span>
                    <span></span>
                </div>
    
                <div id="course-assignment-list"></div>
    
            </section>
    
            <section class="extra-marks">
    
                <h3>Extra Marks (%)</h3>
    
                <div id="extra-marks-list" class="extra-marks-list"></div>

                <div id="total-extra-marks"></div>
    
                <button class="add-extra-mark" id="add-extra-mark">+ Add Extra Mark</button>
    
            </section>

        </div>
    `;

    mainContent.style.setProperty("--course-color", course.color);

    const backButton = document.getElementById("back-to-courses");

    backButton.addEventListener("click", function() {
        showCourses();
    });

    const addExtraMarkButton = document.getElementById("add-extra-mark");

    addExtraMarkButton.addEventListener("click", function() {
        showExtraMarkForm(course);
    })

    renderCourseGrades(course);
    renderExtraMarks(course);
}

export function showExtraMarkForm(course) {

    mainContent.innerHTML = `

        <button class="back-to-course" id="back-to-course">←</button>

        <h2>Add Extra Mark</h2>

        <form id="extra-mark-form">

            <label>Name</label>
            <input type="text" id="extra-mark-name">

            <label>Extra Marks (%)</label>
            <input type="number" id="extra-mark-value" step="any">

            <button type="submit" class="save-extra-mark-button">
                Add Extra Mark
            </button>

        </form>

    `

    const backButton = document.getElementById("back-to-course");

    backButton.addEventListener("click", function() {
        showCourseDetails(course);
    });

    const extraMarkForm = document.getElementById("extra-mark-form");

    extraMarkForm.addEventListener("submit", function(event) {
        
        event.preventDefault();

        const name = document.getElementById("extra-mark-name").value.trim();
        const value = document.getElementById("extra-mark-value").value;

        if (name === "" || value === "") {
            alert("Please fill in all of the required fields.");
            return;
        }

        if (Number(value) <= 0) {
            alert("Extra marks must be greater than 0.");
            return;
        }

        const newExtraMark = {
            id: Date.now(),
            course: course.code,
            name: name,
            value: Number(value),
        };


        state.extraMarks.push(newExtraMark);

        localStorage.setItem("extraMarks", JSON.stringify(state.extraMarks));

        console.log(state.extraMarks);

        showCourseDetails(course);

    });
}

export function getCourseGradeData (course) {

    const courseAssignments = state.assignments.filter(function(assignment) {
        return assignment.course === course;
    });

    const courseExams = state.exams.filter(function(exam) {
        return exam.course === course;
    });

    console.log("Assignments:", courseAssignments);
    console.log("Exams:", courseExams);

    let marksEarned = 0;
    let marksGraded = 0;

    for (const assignment of courseAssignments) {

        if(assignment.gradeEarned != null) {
            marksEarned += assignment.weight * (assignment.gradeEarned/100);
            marksGraded += assignment.weight;
        }
    }

    for (const exam of courseExams) {

        if(exam.gradeEarned != null) {
            marksEarned += exam.weight * (exam.gradeEarned/100);
            marksGraded += exam.weight;
        }
    }

    const marksRemaining = 100 - marksGraded;

    const gradeSoFar = marksGraded > 0 ? (marksEarned/marksGraded *100) : null;

    return {
        marksEarned: Number(marksEarned.toFixed(2)),
        marksGraded: Number(marksGraded.toFixed(2)),
        marksRemaining: Number(marksRemaining.toFixed(2)),
        gradeSoFar: gradeSoFar === null ? null : Number(gradeSoFar.toFixed(2))
    };

}

export function renderCourseGrades(course) {

    const gradeData = getCourseGradeData(course.code)


    const courseExtraMarks = state.extraMarks.filter(function(extraMark) {
        return extraMark.course === course.code;
    });

    let totalExtraMarks = 0;

    for (const extraMark of courseExtraMarks) {
        totalExtraMarks += extraMark.value;
    }

    
    const adjustedGrade = gradeData.gradeSoFar === null ? null : gradeData.gradeSoFar + totalExtraMarks;

    const adjustedMarksEarned = gradeData.marksEarned + totalExtraMarks;


    const currentGrade = document.getElementById("current-grade");
    const marksEarned = document.getElementById("marks-earned");
    const marksRemaining = document.getElementById("marks-remaining");


    if (adjustedGrade === null) {
        currentGrade.textContent = "-";
    } else {
        currentGrade.textContent = `${adjustedGrade.toFixed(1)}%`;
    }

    marksEarned.textContent = `${adjustedMarksEarned.toFixed(1)} / ${gradeData.marksGraded}%`;

    marksRemaining.textContent = `${gradeData.marksRemaining}%`;


    const gradedProgress = document.getElementById("graded-progress");
    const gradedProgressFill = document.getElementById("graded-progress-fill");

    gradedProgress.textContent = `${gradeData.marksGraded}% graded`;
    gradedProgressFill.style.width = `${gradeData.marksGraded}%`;




    // Render assignments and exams

    const assignmentList = document.getElementById("course-assignment-list");

    assignmentList.innerHTML = "";

    const courseAssignments = state.assignments.filter(function(assignment) {
        return assignment.course === course.code;
    });

    const courseExams = state.exams.filter(function(exam) {
        return exam.course === course.code;
    });



     for (const assignment of courseAssignments) {

        const assignmentElement = document.createElement("div");

        assignmentElement.classList.add("course-grade-item");

        assignmentElement.innerHTML = `
            <span>${assignment.name}</span>
            <span>${assignment.gradeEarned != null ? assignment.gradeEarned + "%" : "-"}</span>
            <span>${assignment.weight}%</span>
            <button class="edit-grade-item">
                <img
                    src="images/edit-icon.svg"
                    data-light="images/edit-icon.svg"
                    data-dark="images/edit-icon-white.svg"
                    alt="Edit"
                >
            </button>
        `;

        assignmentList.appendChild(assignmentElement);

        updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");
        

        const editGradeButton = assignmentElement.querySelector(".edit-grade-item");

        editGradeButton.addEventListener("click", function(){
            showAssignmentForm(assignment, course);
        })
    }



    for (const exam of courseExams) {

        const examElement = document.createElement("div");

        examElement.classList.add("course-grade-item");

        examElement.innerHTML = `
            <span>${exam.name}</span>
            <span>${exam.gradeEarned != null ? exam.gradeEarned + "%" : "-"}</span>
            <span>${exam.weight}%</span>
            <button class="edit-grade-item">
                <img
                    src="images/edit-icon.svg"
                    data-light="images/edit-icon.svg"
                    data-dark="images/edit-icon-white.svg"
                    alt="Edit"
                >
            </button>
        `;

        assignmentList.appendChild(examElement);

        updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");

        const editGradeButton = examElement.querySelector(".edit-grade-item");

        editGradeButton.addEventListener("click", function(){
            showExamForm(exam, course);
        })
    }
}

export function renderExtraMarks(course) {
    const extraMarksList = document.getElementById("extra-marks-list");

    extraMarksList.innerHTML = "";

    const courseExtraMarks = state.extraMarks.filter(function(extraMark) {
        return extraMark.course === course.code;
    });


    for (const extraMark of courseExtraMarks) {

        const extraMarkElement = document.createElement("div");

        extraMarkElement.classList.add("extra-mark-item");

        extraMarkElement.innerHTML = `
            <span>${extraMark.name}</span>
            <span>+${extraMark.value}%</span>

            <button class="delete-extra-mark">
                <img
                    src="images/delete-icon.svg"
                    data-light="images/delete-icon.svg"
                    data-dark="images/delete-icon-white.svg"
                    alt="Delete"
                >
            </button>

        `;

        
    

        const deleteButton = extraMarkElement.querySelector(".delete-extra-mark");

        deleteButton.addEventListener("click", function() {
            
            const userConfirm = confirm("Are you sure you would like to delete?");

            if(!userConfirm){
                return;
            }

            state.extraMarks = state.extraMarks.filter(function(item) {
                return item.id !== extraMark.id;
            });

                localStorage.setItem("extraMarks", JSON.stringify(state.extraMarks));

                showCourseDetails(course);
        });

        

        extraMarksList.appendChild(extraMarkElement);
        updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");

    }
}
