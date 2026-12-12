interface Student {
    id: number;
    name: string;
    age: number;
    course: string;
    marks: number;
}

let student1: Student = {
    id: 101,
    name: "Ravi",
    age: 18,
    course: "CSE",
    marks: 85
};

console.log("Student ID:", student1.id);
console.log("Name:", student1.name);
console.log("Age:", student1.age);
console.log("Course:", student1.course);
console.log("Marks:", student1.marks);
