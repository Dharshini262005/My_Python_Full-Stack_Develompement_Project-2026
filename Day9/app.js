import { students,subjects } from "./student.js";
import { calculateStatus,calculateAverage,calculateGrade, calculateTotal } from "./marks.js";
let tableHeader=`
<tr>
  <th>ID</th>
  <th>Studnet Name</th>`;
subjects.forEach(subject=>{tableHeader+=`<th>${subject}</th>`;
});
tableHeader +=`
<th>Total</th>
<th>Average</th>
<th>Grade</th>
<th>Status</th>
</tr>`;
document.getElementById("tableHead").innerHTML=tableHeader;
let tableData="";
students.forEach(student=>{
    let total=calculateTotal(student.marks);
    let average=calculateAverage(student.marks);
    let status=calculateStatus(student.marks);
    let grade=calculateGrade(student.marks);
    tableData+=`
    <tr>
    <td>${student.id}</td>
    <td>${student.name}</td>`;
    student.marks.forEach(mark=>{tableData+=`<td>${mark}</td>`;
    });
    tableData+=`
    <td>${total}</td>
    <td>${average.toFixed(2)}%</td>
    <td>${grade}</td>
    <td class="${status==="P" ? "pass":"arrear"}">${status}</td>
    </tr>`;
});
document.getElementById("tableBody").innerHTML=tableData;
document.getElementById("studentCount").textContent=`Total Students:${students.length}`;