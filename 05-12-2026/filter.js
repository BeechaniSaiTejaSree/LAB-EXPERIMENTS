let students = [
    {name:"John", marks:85},
    {name:"Alice", marks:92},
    {name:"David", marks:75}
];
let toppers = students.filter(
    student => student.marks >= 80
);
console.log(toppers);
