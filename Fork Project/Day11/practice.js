const user = {
    name: "Dipak",
    age: 30,

    introduce() {
        console.log("My name is " + this.name);
        console.log("I am " + this.age + " years old.");
    }
};

user.introduce();
class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log("My name is " + this.name);
        console.log("I am " + this.age + " years old.");
    }
}

const dipak = new User("Dipak", 30);
const ram = new User("Ram", 25);


dipak.introduce();
ram.introduce();
class Student {
    constructor(name, rollNo, className) {
        this.name = name;
        this.rollNo = rollNo;
        this.className = className;
        this.attendance = 0;
    }

    addAttendance() {
        this.attendance++;
    }

    getStudentInfo() {
        console.log("Name:", this.name);
        console.log("Roll No:", this.rollNo);
        console.log("Class:", this.className);
        console.log("Attendance:", this.attendance);
    }
}

const student1 = new Student("Dipak", 1, "10");

student1.addAttendance();
student1.addAttendance();
student1.addAttendance();

student1.getStudentInfo();