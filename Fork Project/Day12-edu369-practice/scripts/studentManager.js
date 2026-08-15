import { Student } from "./student.js";

export class StudentManager {
    constructor() {
        this.students = [];
    }

    addStudent(student) {
        this.students.push(student);
    }

    getAllStudents() {
        return this.students;
    }

    getPassedStudents() {
        return this.students.filter((student) => student.isPassed());
    }

    sortByMarks() {
        this.students.sort((a, b) => b.marks - a.marks);
    }

    clearStudents() {
        this.students = [];
    }

    createStudent(name, age, marks) {
        const student = new Student(name, age, marks);

        this.addStudent(student);

        return student;
    }
}