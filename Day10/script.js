const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
function displayTasks()
 {
    taskList.innerHTML = "";
    tasks.forEach(function(task, index) 
    {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        const span = document.createElement("span");
        span.className = "task-text";
        span.innerText = task.name;
        if (task.completed) 
        {
            span.classList.add("completed");
        }
        checkbox.addEventListener("change", function() 
        {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });
        const deleteButton = document.createElement("button");
        deleteButton.innerText = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", function()
         {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}
taskForm.addEventListener("submit", function(event)
 {
    event.preventDefault();
    const taskName = taskInput.value.trim();
    if (taskName === "") 
    {
        alert("Please enter a task!");
        return;
    }
    const newTask = {name: taskName, completed: false};
    tasks.push(newTask);
    saveTasks();
    taskInput.value = "";
    displayTasks();
});
function saveTasks() 
{
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
displayTasks();