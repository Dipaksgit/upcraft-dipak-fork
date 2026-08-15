import { PASS_MARKS } from "./variables.js";

export class Student {
    constructor(name, age, marks) {
        this.name = name;
        this.age = age;
        this.marks = marks;
    }

    isPassed() {
        return this.marks >= PASS_MARKS;
    }

    getGrade() {
        if (this.marks >= 90) return "A+";
        if (this.marks >= 80) return "A";
        if (this.marks >= 70) return "B+";
        if (this.marks >= 60) return "B";
        if (this.marks >= 50) return "C+";
        if (this.marks >= 40) return "C";

        return "F";
    }
}