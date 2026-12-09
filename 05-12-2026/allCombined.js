let average =
students
.filter(student => student.marks > 80)
.map(student => student.marks)
.reduce((sum, mark) => sum + mark, 0)
/ students.filter(
    student => student.marks > 80
).length;
console.log(average);
