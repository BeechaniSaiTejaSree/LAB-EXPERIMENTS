interface Student {
    id: number;
    name: string;
    marks: number;
}

let students: Student[] = [
    { id: 101, name: "Ravi", marks: 85 },
    { id: 102, name: "Sita", marks: 92 },
    { id: 103, name: "Kiran", marks: 78 }
];

students.forEach(student => {
    console.log(
        student.id,
        student.name,
        student.marks
    );
});
export {};