import { STORAGE_KEY } from "./variables.js";

export function saveStudents(students) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(students)
    );
}

export function loadStudents() {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
        return [];
    }

    return JSON.parse(data);
}

export function clearStudents() {
    localStorage.removeItem(STORAGE_KEY);
}