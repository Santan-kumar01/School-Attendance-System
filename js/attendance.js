let students =
JSON.parse(localStorage.getItem("students")) || [];

let attendanceDiv =
document.getElementById("attendanceList");

students.forEach(student => {

attendanceDiv.innerHTML += `

<div style="background:white;
padding:15px;
margin:10px">

<h3>${student}</h3>

<button onclick="markAttendance
('${student}','Present')">

Present
</button>

<button onclick="markAttendance
('${student}','Absent')">

Absent
</button>

</div>
`;

});

function markAttendance(
student,status){

let attendance =
JSON.parse(localStorage
.getItem("attendance")) || [];

attendance.push({
student,
status,
date:new Date()
.toLocaleDateString()
});

localStorage.setItem(
"attendance",
JSON.stringify(attendance)
);

alert("Attendance Saved");

}