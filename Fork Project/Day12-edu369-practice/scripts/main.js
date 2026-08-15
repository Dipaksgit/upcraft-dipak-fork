import { StudentManager } from "./studentManager.js";

import {
    saveStudents,
    loadStudents,
    clearStudents
} from "./storage.js";

import {
    createStudentCounter,
    loopOver
} from "./utils.js";


// -------------------------
// Student Manager
// -------------------------

const manager = new StudentManager();


// -------------------------
// Student Counter
// -------------------------

const studentCounter = createStudentCounter();


// -------------------------
// Load saved students
// -------------------------

const savedStudents = loadStudents();

savedStudents.forEach((student) => {
    manager.addStudent(student);
});


// -------------------------
// DOM Elements
// -------------------------

const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const marksInput = document.getElementById("marks");

const addStudentButton =
    document.getElementById("addStudent");

const sortButton =
    document.getElementById("sortMarks");

const passedButton =
    document.getElementById("showPassed");

const clearButton =
    document.getElementById("clearAll");

const studentList =
    document.getElementById("studentList");

const studentCount =
    document.getElementById("studentCount");


// -------------------------
// Render Students
// -------------------------

function renderStudents(students = manager.getAllStudents()) {

    studentList.innerHTML = "";

    loopOver(students, (student, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${index + 1}. ${student.name}</strong>
            -
            Age: ${student.age}
            -
            Marks: ${student.marks}
            -
            Grade: ${student.getGrade()}
            -
            ${student.isPassed() ? "PASSED" : "FAILED"}
        `;

        studentList.appendChild(li);
    });

    studentCount.textContent =
        `Total Students: ${students.length}`;
}


// -------------------------
// Add Student
// -------------------------

addStudentButton.addEventListener("click", () => {

    const name = nameInput.value.trim();

    const age = Number(ageInput.value);

    const marks = Number(marksInput.value);


    if (!name) {
        alert("Please enter student name.");
        return;
    }

    if (!age || age < 1) {
        alert("Please enter valid age.");
        return;
    }

    if (marks < 0 || marks > 100 || Number.isNaN(marks)) {
        alert("Marks must be between 0 and 100.");
        return;
    }


    const student =
        manager.createStudent(
            name,
            age,
            marks
        );


    saveStudents(
        manager.getAllStudents()
    );


    console.log("Student added:", student);

    console.log(
        "Student number:",
        studentCounter()
    );


    renderStudents();


    nameInput.value = "";
    ageInput.value = "";
    marksInput.value = "";
});


// -------------------------
// Sort By Marks
// -------------------------

sortButton.addEventListener("click", () => {

    manager.sortByMarks();

    saveStudents(
        manager.getAllStudents()
    );

    renderStudents();
});


// -------------------------
// Show Passed
// -------------------------

passedButton.addEventListener("click", () => {

    const passedStudents =
        manager.getPassedStudents();

    renderStudents(passedStudents);
});


// -------------------------
// Clear All
// -------------------------

clearButton.addEventListener("click", () => {

    manager.clearStudents();

    clearStudents();

    renderStudents();
});


// -------------------------
// Initial Render
// -------------------------

renderStudents();