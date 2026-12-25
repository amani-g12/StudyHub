//GLOBAL VARIABLES

const mainContent = document.getElementById("main-content");
const dashboardLink = document.getElementById("dashboard-link");
const coursesLink = document.getElementById("courses-link");
const assignmentsLink = document.getElementById("assignments-link");
const calendarLink = document.getElementById("calendar-link");

let extraMarks = JSON.parse(localStorage.getItem("extraMarks")) || [];

let currentCalendarDate = new Date();

let selectedCourseFilter = "All";
let selectedStatusFilter = "All";
let selectedPriorityFilter = "All";


//Default course colours in case the user is not interested in manually assigning colours.
const courseColours = [
    "#eb6b66",
    "#d4ab3a",
    "#67a055",
    "#71a1ce",
    "#6aaca9",
    "#a873d3"
]

//TOGGLE THEMES

function applyTheme(theme) {
    const isDark = (theme === "dark");

    document.documentElement.classList.toggle("dark-mode", isDark);

    localStorage.setItem("studyHubTheme", isDark ? "dark" : "light");

    const themeToggle = document.querySelector("#theme-toggle input");

    if (themeToggle) {
        themeToggle.checked = isDark;
    };

    updateThemeIcons(isDark ? "dark" : "light");
}

function updateThemeIcons(theme) {
    document.querySelectorAll("[data-light][data-dark]").forEach(img => {
        img.src = (theme === "dark") ? img.dataset.dark : img.dataset.light;
    });
}

function initializeTheme() {
    const savedTheme = localStorage.getItem("studyHubTheme") || "light";

    const themeToggle = document.querySelector("#theme-toggle input");

    if (themeToggle) {
        themeToggle.addEventListener("change", function () {
            applyTheme(this.checked ? "dark" : "light");
        });
    }

    applyTheme(savedTheme);
}

document.addEventListener("DOMContentLoaded", initializeTheme);


// STORAGE/DEMO DATA

function getDemoDate(daysFromToday) {
    const date = new Date();
    date.setDate(date.getDate() + daysFromToday);
    return date.toLocaleDateString("en-CA"); // YYYY-MM-DD
}

function demoData() {

    const defaultCourses = [
        {
            id: 1,
            code: "CEG 2136",
            name: "Computer Architecture",
            color: "#ee4266"
        },
        {
            id: 2,
            code: "ENG 1112",
            name: "Technical Report Writing",
            color: "#9f45bf"
        },
        {
            id: 3,
            code: "CSI 2110",
            name: "Data Structures and Algorithms",
            color: "#ffd23f"
        },
        {
            id: 4,
            code: "MAT 1322",
            name: "Calculus II",
            color: "#3bceac"
        }
    ];



    const defaultAssignments = [

        // CEG 2136
        {
            id: 101,
            name: "Lab 1 - Number Systems",
            course: "CEG 2136",
            dueDate: getDemoDate(-10),
            dueTime: "23:59",
            weight: 2,
            gradeEarned: 92,
            priority: "Medium",
            completed: true,
            notes: ""
        },

        {
            id: 102,
            name: "Lab 2 - CPU Components",
            course: "CEG 2136",
            dueDate: getDemoDate(3),
            dueTime: "23:59",
            weight: 2,
            gradeEarned: null,
            priority: "Medium",
            completed: false,
            notes: ""
        },

        {
            id: 103,
            name: "Assignment 1 - Instruction Set Architecture",
            course: "CEG 2136",
            dueDate: getDemoDate(8),
            dueTime: "23:59",
            weight: 8,
            gradeEarned: null,
            priority: "High",
            completed: false,
            notes: ""
        },


        // ENG 1112
        {
            id: 104,
            name: "Technical Memo",
            course: "ENG 1112",
            dueDate: getDemoDate(-5),
            dueTime: "23:59",
            weight: 10,
            gradeEarned: 88,
            priority: "High",
            completed: true,
            notes: ""
        },

        {
            id: 105,
            name: "Lab Report Draft",
            course: "ENG 1112",
            dueDate: getDemoDate(4),
            dueTime: "23:59",
            weight: 5,
            gradeEarned: null,
            priority: "High",
            completed: false,
            notes: ""
        },

        {
            id: 106,
            name: "Technical Report",
            course: "ENG 1112",
            dueDate: getDemoDate(14),
            dueTime: "23:59",
            weight: 20,
            gradeEarned: null,
            priority: "High",
            completed: false,
            notes: ""
        },


        // CSI 2110
        {
            id: 107,
            name: "Lab 1 - Linked Lists",
            course: "CSI 2110",
            dueDate: getDemoDate(-8),
            dueTime: "23:59",
            weight: 0.2,
            gradeEarned: 100,
            priority: "Low",
            completed: true,
            notes: ""
        },

        {
            id: 108,
            name: "Lab 2 - Stacks and Queues",
            course: "CSI 2110",
            dueDate: getDemoDate(-2),
            dueTime: "23:59",
            weight: 0.2,
            gradeEarned: 95,
            priority: "Low",
            completed: true,
            notes: ""
        },

        {
            id: 109,
            name: "Assignment 1 - Algorithm Analysis",
            course: "CSI 2110",
            dueDate: getDemoDate(6),
            dueTime: "23:59",
            weight: 5,
            gradeEarned: null,
            priority: "High",
            completed: false,
            notes: ""
        },

        {
            id: 110,
            name: "Lab 3 - Binary Trees",
            course: "CSI 2110",
            dueDate: getDemoDate(10),
            dueTime: "23:59",
            weight: 0.2,
            gradeEarned: null,
            priority: "Medium",
            completed: false,
            notes: ""
        },


        // MAT 1322
        {
            id: 111,
            name: "Problem Set 1 - Integration",
            course: "MAT 1322",
            dueDate: getDemoDate(-4),
            dueTime: "23:59",
            weight: 3,
            gradeEarned: 94,
            priority: "Medium",
            completed: true,
            notes: ""
        },

        {
            id: 112,
            name: "Problem Set 2 - Applications of Integration",
            course: "MAT 1322",
            dueDate: getDemoDate(5),
            dueTime: "23:59",
            weight: 3,
            gradeEarned: null,
            priority: "Medium",
            completed: false,
            notes: ""
        },

        {
            id: 113,
            name: "Assignment 1 - Improper Integrals",
            course: "MAT 1322",
            dueDate: getDemoDate(12),
            dueTime: "23:59",
            weight: 5,
            gradeEarned: null,
            priority: "High",
            completed: false,
            notes: ""
        }
    ];



    const defaultExams = [

        // CEG 2136
        {
            id: 201,
            course: "CEG 2136",
            name: "Midterm Exam",
            date: getDemoDate(9),
            time: "19:00",
            weight: 20,
            gradeEarned: null,
            location: "STE 0130"
        },

        {
            id: 202,
            course: "CEG 2136",
            name: "Final Exam",
            date: getDemoDate(55),
            time: "19:00",
            weight: 35,
            gradeEarned: null,
            location: "TBD"
        },


        // ENG 1112
        {
            id: 203,
            course: "ENG 1112",
            name: "Midterm Test",
            date: getDemoDate(16),
            time: "14:30",
            weight: 15,
            gradeEarned: null,
            location: "DRO 2010"
        },

        {
            id: 204,
            course: "ENG 1112",
            name: "Final Exam",
            date: getDemoDate(60),
            time: "14:30",
            weight: 25,
            gradeEarned: null,
            location: "TBD"
        },


        // CSI 2110
        {
            id: 205,
            course: "CSI 2110",
            name: "Midterm Exam",
            date: getDemoDate(20),
            time: "10:00",
            weight: 20,
            gradeEarned: null,
            location: "STE 0130"
        },

        {
            id: 206,
            course: "CSI 2110",
            name: "Final Exam",
            date: getDemoDate(62),
            time: "10:00",
            weight: 40,
            gradeEarned: null,
            location: "TBD"
        },


        // MAT 1322
        {
            id: 207,
            course: "MAT 1322",
            name: "Midterm Exam",
            date: getDemoDate(13),
            time: "18:00",
            weight: 20,
            gradeEarned: null,
            location: "STEM 125"
        },

        {
            id: 208,
            course: "MAT 1322",
            name: "Final Exam",
            date: getDemoDate(58),
            time: "18:00",
            weight: 35,
            gradeEarned: null,
            location: "TBD"
        }
    ];



    const defaultTasks = [

        {
            id: 301,
            course: "CEG 2136",
            dueDate: getDemoDate(1),
            description: "Review lecture notes",
            completed: false
        },

        {
            id: 302,
            course: "CEG 2136",
            dueDate: getDemoDate(3),
            description: "Start Assignment 1",
            completed: false
        },

        {
            id: 303,
            course: "ENG 1112",
            dueDate: getDemoDate(4),
            description: "Review technical report guidelines",
            completed: false
        },

        {
            id: 304,
            course: "MAT 1322",
            dueDate: getDemoDate(2),
            description: "Practice integration problems",
            completed: false
        },

        {
            id: 305,
            course: "CSI 2110",
            dueDate: getDemoDate(5),
            description: "Review linked lists and stacks",
            completed: false
        },

        {
            id: 306,
            course: "CEG 2136",
            dueDate: getDemoDate(7),
            description: "Study for midterm",
            completed: false
        },

        {
            id: 307,
            course: "MAT 1322",
            dueDate: getDemoDate(8),
            description: "Review applications of integration",
            completed: false
        },

        {
            id: 308,
            course: "CSI 2110",
            dueDate: getDemoDate(9),
            description: "Practice binary tree problems",
            completed: false
        }

    ];


    for (const item of [...defaultAssignments, ...defaultExams, ...defaultTasks]) {
        const itemDate = new Date(item.dueDate || item.date);
        item.demoOffset = Math.round((itemDate - new Date(getDemoDate(0))) / 86400000);
    }


    return {
        courses: defaultCourses,
        assignments: defaultAssignments,
        tasks: defaultTasks,
        exams: defaultExams 
    };
}

const demo = demoData();


let courses = JSON.parse(localStorage.getItem("courses")) || [];
let assignments = JSON.parse(localStorage.getItem("assignments")) || [];
let exams = JSON.parse(localStorage.getItem("exams")) || [];
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


if (localStorage.getItem("studyHubInitialized") === null &&
    localStorage.getItem("courses") === null &&
    localStorage.getItem("assignments") === null &&
    localStorage.getItem("exams") === null &&
    localStorage.getItem("tasks") === null
    ) {

        courses = demo.courses;
        assignments = demo.assignments;
        exams = demo.exams;
        tasks = demo.tasks;

        localStorage.setItem("courses", JSON.stringify(courses));
        localStorage.setItem("assignments", JSON.stringify(assignments));
        localStorage.setItem("exams", JSON.stringify(exams));
        localStorage.setItem("tasks", JSON.stringify(tasks));

        localStorage.setItem("studyHubInitialized", "true");
}

for (const item of [...assignments, ...exams, ...tasks]) {
    if (item.demoOffset === undefined) continue; // user's own item

    const dateKey = "date" in item ? "date" : "dueDate";
    item[dateKey] = getDemoDate(item.demoOffset);
}


// FORMS MODALS

function openModal(content) {
    const modalOverlay = document.getElementById("modal-overlay");
    const modalContent = document.getElementById("modal-content");

    modalContent.innerHTML = content;
    modalOverlay.classList.remove("hidden");

    document.body.classList.add("modal-open");
}

function closeModal() {
    const modalOverlay = document.getElementById("modal-overlay");

    modalOverlay.classList.add("hidden");
    document.body.classList.remove("modal-open");
}


document.addEventListener("DOMContentLoaded", function() {

    const modalCloseButton = document.querySelector(".modal-close");
    const modalOverlay = document.getElementById("modal-overlay");

    if (!modalCloseButton || !modalOverlay) {
        console.error("Modal HTML elements could not be found.");
        return;
    }

    modalCloseButton.addEventListener("click", closeModal);

    // Close when clicking the backdrop
    modalOverlay.addEventListener("click", function(event) {
        if (event.target === modalOverlay) {
            closeModal();
        }
    });

    // Close when pressing Escape
    document.addEventListener("keydown", function(event) {
        if (
            event.key === "Escape" &&
            !modalOverlay.classList.contains("hidden")
        ) {
            closeModal();
        }
    });

});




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


function rememberPage(page) {
    history.replaceState(null, "", "#" + page);
}

function refreshView() {
    const [page, id] = location.hash.slice(1).split("/");

    if (page === "courses") {
        showCourses();
    } else if (page === "course") {
        const course = courses.find(c => c.id === Number(id));
        course ? showCourseDetails(course) : showCourses();
    } else if (page === "assignments") {
        showAssignments();
    } else if (page === "calendar") {
        showCalendar();
    } else {
        showDashboard();
    }
}


function showDashboard() {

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

function showAssignments() {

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

function showCourses() {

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

function showCalendar() {

    rememberPage("calendar");

    mainContent.innerHTML = `
        <h2>Calendar</h2>

        <div class="calendar">
            <div class="calendar-header">
                <button id="previous-month">←</button>
                <h3 id="calendar-month"></h3>
                <button id="next-month">→</button>
            </div>

            <div class="calendar-weekdays">
                <span>Sun</span>
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
            </div>

            <div class="calendar-grid" id="calendar-grid"></div>

            <button class="add-exam-button" id="add-exam-button">+ Add Exam</button>
        </div>
    `;

    const addExamButton = document.getElementById("add-exam-button");

    addExamButton.addEventListener("click", function() {
        showExamForm();
    });

    renderCalendar();

    const previousMonthButton = document.getElementById("previous-month");
    const nextMonthButton = document.getElementById("next-month");

    previousMonthButton.addEventListener("click", function() {
        currentCalendarDate.setDate(1); // avoids skipping short months
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
        renderCalendar();
    });

    nextMonthButton.addEventListener("click", function(){
        currentCalendarDate.setDate(1); // avoids skipping short months
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
        renderCalendar();
    });
}



// COURSES PAGE 



function renderCourses() {

    const courseList = document.getElementById("course-list");

    courseList.innerHTML = "";

    for (const course of courses) {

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

            courses = courses.filter(function(item) {
                return item.id !== course.id;
            });

            localStorage.setItem("courses", JSON.stringify(courses));

            showCourses();

        });

        

        courseList.appendChild(courseElement);
        updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");

    }

}

function showCourseDetails(course) {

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

function showCourseForm(courseToEdit = null) {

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

            for (const list of [assignments, exams, tasks, extraMarks]) {
                for (const item of list) {
                    if (item.course === oldCode) item.course = code;
                }
            }

            localStorage.setItem("assignments", JSON.stringify(assignments));
            localStorage.setItem("exams", JSON.stringify(exams));
            localStorage.setItem("tasks", JSON.stringify(tasks));
            localStorage.setItem("extraMarks", JSON.stringify(extraMarks));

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

            courses.push(newCourse);
        }

        localStorage.setItem("courses", JSON.stringify(courses));
        closeModal();
        showCourses();

    });
}

function showExtraMarkForm(course) {

    mainContent.innerHTML = `

        <button class="back-to-course" id="back-to-course">←</button>

        <h2>Add Extra Mark</h2>

        <form id="extra-mark-form">

            <label>Name</label>
            <input type="text" id="extra-mark-name">

            <label>Extra Marks (%)</label>
            <input type="number" id="extra-mark-value">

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


        extraMarks.push(newExtraMark);

        localStorage.setItem("extraMarks", JSON.stringify(extraMarks));

        console.log(extraMarks);

        showCourseDetails(course);

    });
}

function getCourseGradeData (course) {

    const courseAssignments = assignments.filter(function(assignment) {
        return assignment.course === course;
    });

    const courseExams = exams.filter(function(exam) {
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

function renderCourseGrades(course) {

    const gradeData = getCourseGradeData(course.code)


    const courseExtraMarks = extraMarks.filter(function(extraMark) {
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

    const courseAssignments = assignments.filter(function(assignment) {
        return assignment.course === course.code;
    });

    const courseExams = exams.filter(function(exam) {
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

function renderExtraMarks(course) {
    const extraMarksList = document.getElementById("extra-marks-list");

    extraMarksList.innerHTML = "";

    const courseExtraMarks = extraMarks.filter(function(extraMark) {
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

            extraMarks = extraMarks.filter(function(item) {
                return item.id !== extraMark.id;
            });

                localStorage.setItem("extraMarks", JSON.stringify(extraMarks));

                showCourseDetails(course);
        });

        

        extraMarksList.appendChild(extraMarkElement);
        updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");

    }
}

function getCourseColor () {
    const usedColours = courses.map(function(course) {
        return course.color;
    });

    for (const color of courseColours) {
        if (!usedColours.includes(color)) {
            return color;
        }
    }

    return courseColours[courses.length % courseColours.length];
}




// ASSIGNMENTS PAGE


function renderUpcomingAssignments() {

    const assignmentList = document.getElementById("assignment-list");

    assignmentList.innerHTML = "";


    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 6);


    const upcomingAssignments = assignments.filter(function(assignment) {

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

        const course = courses.find(function(courseItem) {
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

            localStorage.setItem("assignments", JSON.stringify(assignments));

            renderUpcomingAssignments();
    });

        assignmentList.appendChild(assignmentElement);
    }
}


function renderAssignments(){

    const assignmentList = document.getElementById("assignment-list");

    assignmentList.innerHTML = "";

    const courseFilter = document.getElementById("course-filter");
    const statusFilter = document.getElementById("status-filter");
    const priorityFilter = document.getElementById("priority-filter");

    const selectedCourse = courseFilter.value;
    const selectedStatus = statusFilter.value;
    const selectedPriority = priorityFilter.value;


    const filteredAssignments = assignments.filter(function(assignment) {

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
        const course = courses.find(function(courseItem) {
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

            localStorage.setItem("assignments", JSON.stringify(assignments));
            renderAssignments();
        });


        deleteButton.addEventListener("click", function() {

            const userConfirm = confirm("Are you sure you would like to delete?");

            if(!userConfirm){
                return;
            }

            assignments = assignments.filter(function(item) {
                return item.id !== assignment.id;
            });

            localStorage.setItem("assignments", JSON.stringify(assignments));

            showAssignments();
        });
        

        editButton.addEventListener("click", function() {
            showAssignmentForm(assignment);
        });


        assignmentList.appendChild(assignmentElement);
        updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");
    }
}


function showAssignmentForm(assignmentToEdit = null) {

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

    for (const course of courses) {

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
            assignments.push(newAssignment);
        }

        localStorage.setItem("assignments", JSON.stringify(assignments));
        closeModal();

        refreshView();

        });
}


function populateCourseFilter() {

    const courseFilter = document.getElementById("course-filter");

    const uniqueCourses = [];

    for (const assignment of assignments) {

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


function formatDate(dateString) {

    const date = new Date (dateString + "T00:00:00");


    return date.toLocaleDateString("en-CA", {
        month: "short",
        day: "numeric"
    });
}


function formatTime(timeString) {
    const [hours, minutes] = timeString.split(":");

    const date = new Date();
    date.setHours(hours, minutes);

    return date.toLocaleTimeString("en-CA", {
        hour: "numeric",
        minute: "2-digit"
    });
}



// TASKS


function renderTasks() {

    const tasksList = document.getElementById("task-list");

    tasksList.innerHTML = "";

    const sortedTasks = [...tasks];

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

        const course = courses.find(function(courseItem) {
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

            localStorage.setItem("tasks", JSON.stringify(tasks));

        });

        editButton.addEventListener("click", function() {
            showTaskForm(task);
        });

        deleteButton.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            localStorage.setItem("tasks", JSON.stringify(tasks));

            renderTasks();
        });

        taskGroups[dateGroup].appendChild(taskElement);
        updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");

    }
}


function getTaskDateGroup(dueDate) {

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


function showTaskForm(taskToEdit = null) {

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

    for (const course of courses) {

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

            tasks.push(newTask);
        }

        localStorage.setItem("tasks", JSON.stringify(tasks));
        closeModal();
        showDashboard();

    });
}



// CALENDAR 

function renderCalendar() {

    const calendarGrid = document.getElementById("calendar-grid");
    const calendarMonth  = document.getElementById("calendar-month");

    calendarGrid.innerHTML = "";

    const year = currentCalendarDate.getFullYear();

    //JS months are indexed from 0 to 11
    const month = currentCalendarDate.getMonth(); 

    const monthName = currentCalendarDate.toLocaleDateString("en-CA", {
        month: "long",
        year: "numeric"
    });

    calendarMonth.textContent = monthName;

    const firstDay = new Date(year, month, 1).getDay();

    const daysInMonth = new Date(year, month+1, 0).getDate();  /*the 0th day of October - JS interprets 
    that as the day immediately before Oct 1s which is sept 30.*/


    /*To add empty spaces before Day 1 of the month*/

    for (let i = 0; i < firstDay; i++) {

        const emptyDay = document.createElement("div");

        emptyDay.classList.add("calendar-day", "empty");

        calendarGrid.appendChild(emptyDay);
    }


    for (let day = 1; day <= daysInMonth; day++) {

        const dayElement = document.createElement("div");

        dayElement.classList.add("calendar-day");

        dayElement.textContent = day;

        const today = new Date();

       if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
       ) {
            dayElement.classList.add("today");
       }

       //Check if the day we're creating has any exam scheduled for that date

       const calendarDate = new Date(year, month, day).toLocaleDateString("en-CA"); //date being created 

       const dayExams = exams.filter(function(exam) {
            return exam.date === calendarDate;
       });

       const dayAssignments = assignments.filter(function(assignment) {
            return assignment.dueDate === calendarDate;
       });



       for (const exam of dayExams) {

        const course = courses.find(function(courseItem) {
            return courseItem.code === exam.course;
        });

        const courseColor = course ? course.color : "#ccc";
        
        const examElement = document.createElement("div");

        examElement.classList.add("calendar-exam");

        examElement.style.setProperty("--course-color", courseColor);

        examElement.innerHTML = `
            <strong>${exam.course}</strong>
            <span>${exam.name}</span>
            <span class="exam-weight">${exam.weight}%</span>
        `;

        examElement.addEventListener("click", function() {
            showExamDetails(exam);
        });


        dayElement.appendChild(examElement);
       }

       
       for (const assignment of dayAssignments) {

        const course = courses.find(function(courseItem) {
            return courseItem.code === assignment.course;
        });

        const courseColor = course ? course.color : "#ccc";
        
        const assignmentElement = document.createElement("div");
        assignmentElement.classList.add("calendar-assignment");

        assignmentElement.style.setProperty("--course-color", courseColor);

        assignmentElement.innerHTML = `
            <strong>${assignment.course}</strong>
            <span>${assignment.name}</span>
        `;

        assignmentElement.addEventListener("click", function() {
            showAssignmentDetails(assignment);
        });


        dayElement.appendChild(assignmentElement);
       }


        calendarGrid.appendChild(dayElement);
    }
}


function showAssignmentDetails (assignment) {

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

        assignments = assignments.filter(function(item) {
            return item.id !== assignment.id;
        });

        localStorage.setItem("assignments", JSON.stringify(assignments));

        assignmentDetails.remove();

        renderCalendar();
    })
    updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");

}


// EXAMS

function showExamForm(examToEdit = null) { /*optional parameter, when we do send in something, the form 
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

    for (const course of courses) {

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
            exams.push(newExam);
        }

        localStorage.setItem("exams", JSON.stringify(exams));
        closeModal();

        refreshView();

        });
}


function showExamDetails (exam) {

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

        exams = exams.filter(function(item) {
            return item.id !== exam.id;
        });

        localStorage.setItem("exams", JSON.stringify(exams));

        examDetails.remove();

        renderCalendar();
    })
    
    updateThemeIcons(document.documentElement.classList.contains("dark-mode") ? "dark": "light");
}


refreshView();
