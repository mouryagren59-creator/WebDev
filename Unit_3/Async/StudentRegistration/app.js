import { createStudent } from "./student.js";

const form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    const student = createStudent(name, age, email, course);
//${value}
//Backticks + ${} = insert a variable/value into a string.
// The ${...} syntax works inside backticks:
    document.getElementById("result").innerHTML = `  
        Name: ${student.name} <br>
        Age: ${student.age} <br>
        Email: ${student.email} <br>
        Course: ${student.course}`;
});