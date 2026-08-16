import {
    saveLocal,
    getLocal,
    saveSession,
    getSession
} from "./storage.js";

import {
    setCookie,
    getCookies
} from "./cookies.js";

import {
    addStudent,
    getStudents
} from "./database.js";

import {
    copyText,
    getLocation,
    startCamera,
    showNotification
} from "./device.js";

import {
    checkPermission
} from "./permissions.js";


// -----------------------------
// STORAGE
// -----------------------------

document
    .getElementById("saveLocalBtn")
    .addEventListener("click", () => {

        const name =
            document.getElementById("nameInput").value.trim();

        if (!name) {
            alert("Please enter your name.");
            return;
        }

        saveLocal("edu369_user", name);

        document.getElementById("storageOutput")
            .textContent =
            `LocalStorage Saved:\nName: ${name}`;
    });

document
    .getElementById("loadLocalBtn")
    .addEventListener("click", () => {

        const name = getLocal("edu369_user");

        document.getElementById("storageOutput")
            .textContent =
            name
                ? `LocalStorage Data:\nName: ${name}`
                : "No LocalStorage data found.";
    });

document
    .getElementById("saveSessionBtn")
    .addEventListener("click", () => {

        const name =
            document.getElementById("nameInput").value;

        saveSession("session_user", name);

        document.getElementById("storageOutput")
            .textContent = "Saved to SessionStorage";
    });


document
    .getElementById("loadSessionBtn")
    .addEventListener("click", () => {

        const name = getSession("session_user");

        document.getElementById("storageOutput")
            .textContent = `SessionStorage: ${name}`;
    });



// -----------------------------
// COOKIES
// -----------------------------

document
    .getElementById("setCookieBtn")
    .addEventListener("click", () => {

        const key =
            document.getElementById("cookieKey").value;

        const value =
            document.getElementById("cookieValue").value;

        setCookie(key, value);

        document.getElementById("cookieOutput")
            .textContent = "Cookie saved!";
    });


document
    .getElementById("showCookieBtn")
    .addEventListener("click", () => {

        document.getElementById("cookieOutput")
            .textContent = getCookies();
    });


// -----------------------------
// INDEXED DB
// -----------------------------

async function loadStudentList() {

    const students = await getStudents();

    const list = document.getElementById("studentList");

    list.innerHTML = "";

    if (students.length === 0) {
        list.innerHTML = "<p>No students found.</p>";
        return;
    }

    const table = document.createElement("table");

    table.innerHTML = `
        <thead>
            <tr>
                <th>ID</th>
                <th>Student Name</th>
                <th>Marks</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");

    students.forEach(student => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.marks}</td>
        `;

        tbody.appendChild(row);
    });

    list.appendChild(table);
}


document
    .getElementById("addStudentBtn")
    .addEventListener("click", async () => {

        const name =
            document.getElementById("studentName").value.trim();

        const marks =
            Number(
                document.getElementById("studentMarks").value
            );

        if (!name || Number.isNaN(marks)) {
            alert("Please enter student name and marks.");
            return;
        }

        try {

            await addStudent({
                name: name,
                marks: marks
            });

            // तुरुन्त UI refresh
            await loadStudentList();

            // input clear
            document.getElementById("studentName").value = "";
            document.getElementById("studentMarks").value = "";

        } catch (error) {

            console.error(error);

            alert("Student save failed!");
        }
    });


document
    .getElementById("showStudentsBtn")
    .addEventListener("click", async () => {

        try {

            await loadStudentList();

        } catch (error) {

            console.error(error);

            alert("Could not load students.");
        }
    });


// Page खोल्दा पहिलेदेखिका students पनि देखाउने
loadStudentList();


// -----------------------------
// CLIPBOARD
// -----------------------------

document
    .getElementById("copyBtn")
    .addEventListener("click", async () => {

        const text =
            document.getElementById("copyText").value;

        await copyText(text);

        document.getElementById("clipboardOutput")
            .textContent = "Copied!";
    });


document
    .getElementById("pasteBtn")
    .addEventListener("click", async () => {

        const text =
            await navigator.clipboard.readText();

        document.getElementById("clipboardOutput")
            .textContent = text;
    });



// -----------------------------
// GEOLOCATION
// -----------------------------

document
    .getElementById("locationBtn")
    .addEventListener("click", async () => {

        try {

            const location =
                await getLocation();

            document.getElementById("locationOutput")
                .textContent =
                `Latitude: ${location.latitude}
Longitude: ${location.longitude}`;

        } catch (error) {

            document.getElementById("locationOutput")
                .textContent =
                "Location permission denied!";
        }
    });



// -----------------------------
// CAMERA
// -----------------------------

document
    .getElementById("cameraBtn")
    .addEventListener("click", async () => {

        const video =
            document.getElementById("camera");

        await startCamera(video);
    });



// -----------------------------
// NOTIFICATION
// -----------------------------

document
    .getElementById("notificationBtn")
    .addEventListener("click", async () => {

        await showNotification();
    });



// -----------------------------
// PERMISSIONS
// -----------------------------

document
    .getElementById("permissionBtn")
    .addEventListener("click", async () => {
    
        const location =
            await checkPermission("geolocation");

        const notification =
            await checkPermission("notifications");

        document.getElementById("permissionOutput")
            .textContent =
`Geolocation: ${location}
Notification: ${notification}`;
    });
<!-- type="module" हटाउनुस्, सबै files छुट्टाछुट्टै load गर्नुस् -->
<script src="./scripts/storage.js"></script>
<script src="./scripts/cookies.js"></script>
<script src="./scripts/database.js"></script>
<script src="./scripts/device.js"></script>
<script src="./scripts/permissions.js"></script>
<script src="./scripts/main.js"></script>
