let studentsDatabase = [];

export function insertStudent(student) {
    studentsDatabase.push(student);
}

export function getStudents() {
    return studentsDatabase;
}

export function deleteAllStudents() {
    studentsDatabase = [];
}