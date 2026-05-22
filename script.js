let students =
JSON.parse(localStorage.getItem("students")) || [];

let attendance =
JSON.parse(localStorage.getItem("attendance")) || [];

document.getElementById("studentCount")
.innerText = students.length;

let present = 0;
let absent = 0;

attendance.forEach(item => {

if(item.status === "Present"){
present++;
}

if(item.status === "Absent"){
absent++;
}

});

document.getElementById("presentCount")
.innerText = present;

document.getElementById("absentCount")
.innerText = absent;