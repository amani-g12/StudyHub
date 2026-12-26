import { mainContent } from "../dom.js";
import { syncToGoogleCalendar } from "../google-calendar.js";
import { rememberPage } from "../router.js";
import { state } from "../state.js";
import { showAssignmentDetails } from "./assignments.js";
import { showExamDetails, showExamForm } from "./exams.js";

let currentCalendarDate = new Date();

export function showCalendar() {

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
            <button class="add-exam-button" id="google-sync-button">Sync to Google Calendar</button>
        </div>
    `;

    const addExamButton = document.getElementById("add-exam-button");

    addExamButton.addEventListener("click", function() {
        showExamForm();
    });

    const syncButton = document.getElementById("google-sync-button");

    syncButton.addEventListener("click", function() {
        syncToGoogleCalendar(syncButton);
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

export function renderCalendar() {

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

       const dayExams = state.exams.filter(function(exam) {
            return exam.date === calendarDate;
       });

       const dayAssignments = state.assignments.filter(function(assignment) {
            return assignment.dueDate === calendarDate;
       });



       for (const exam of dayExams) {

        const course = state.courses.find(function(courseItem) {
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

        const course = state.courses.find(function(courseItem) {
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
