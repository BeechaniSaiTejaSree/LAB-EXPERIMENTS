let marks = [85, 92, 75];
let average = marks.reduce(
    (sum, mark) => sum + mark,
    0
)/marks.length;
console.log(average);
