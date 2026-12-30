function getStudent() 
{
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const student = {
                id: 101,
                name: "Dharshini",
                department: "MCA"
            };
            if (student)
                 {
                resolve(student);
            } 
            else 
                {
                reject(new Error("Student details not found"));
            }
        }, 1000);
    });
}
function getMarks(studentId)
 {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (studentId === 101) {
                const marks = {
                    JavaScript: 85,
                    Python: 90,
                    HTML: 80,
                    CSS: 75,
                    MySQL: 88
                };
                resolve(marks);
            } 
            else 
                {
               reject(new Error("Student marks not found"));

            }
        }, 1000);
    });
}
async function loadStudentData()
 {
    const output = document.getElementById("output");
    output.innerHTML = "<p>Loading student data...</p>";
    try
     {
        const student = await getStudent();
        console.log("Student details received");
        const marks = await getMarks(student.id);
        console.log("Student marks received");
        const total = Object.values(marks)
            .reduce((sum, mark) => sum + mark, 0);
        const average = total / Object.keys(marks).length;
        output.innerHTML = `
            <h2>Student Information</h2>
            <p><b>Name:</b> ${student.name}</p>
            <p><b>Department:</b> ${student.department}</p>
            <h3>Subject Marks</h3>
            <ul>
                ${Object.entries(marks).map(([subject, mark]) =>
                    `<li>${subject}: ${mark}</li>`
                ).join("")
            }
            </ul>
            <h3>Total: ${total}</h3>
            <h3>Average: ${average}</h3>
            <p class="success">
                Data fetched successfully!
            </p>
        `;
    }
    catch(error)
     {
        output.innerHTML = `
            <p class="error">
                Error: ${error.message || error}
            </p>
        `;
        console.log("Error:", error);
    }
}
document.getElementById("loadBtn")
    .addEventListener("click", loadStudentData);
function showMessage(callback)
{
    callback();
}
showMessage(function() 
{
    console.log("Callback executed successfully");
});
console.log("Start");
setTimeout(() => {
    console.log("Timer completed");
}, 0);
console.log("End");
