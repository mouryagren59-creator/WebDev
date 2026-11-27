import { student } from './students.js';
import { getMarks } from './result.js';

async function main() {
    try {
        let marks = await getMarks();
        let total = marks.reduce((a, b) => a + b, 0);
        let average = total / marks.length;
        let result = marks.every(mark => mark >= 40) ? "PASS" : "FAIL";

        document.getElementById("result").innerHTML = `
            <p>Name: ${student.name}</p>
            <p>Roll No: ${student.rollNo}</p>
            <p>Marks: ${marks.join(", ")}</p>
            <p>Total: ${total}</p>
            <p>Average: ${average}</p>
            <p>Result: ${result}</p>
        `;
    } catch (error) {
        document.getElementById("result").innerHTML = "Error: " + error;
    }
}
main();