let updatedMarks = students.map(student => ({
    ...student,
    marks: student.marks + 5
}));
console.log(updatedMarks);
