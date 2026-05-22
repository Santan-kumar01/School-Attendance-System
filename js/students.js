let students =
JSON.parse(localStorage.getItem("students")) || [];

function addStudent(){

let name =
document.getElementById("studentName").value;

students.push(name);

localStorage.setItem(
"students",
JSON.stringify(students)
);

showStudents();
}

function showStudents(){

let list =
document.getElementById("studentList");

list.innerHTML = "";

students.forEach(student => {

list.innerHTML += `
<li>${student}</li>
`;

});

}

showStudents();