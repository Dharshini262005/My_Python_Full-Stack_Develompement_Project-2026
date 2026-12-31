import { useState } from "react";
import "./App.css";
function App() 
{
    const [tasks, setTasks] = useState([
        {
            id: 1,
            title: "Learn React Hooks",
            completed: true
        },
        {
            id: 2,
            title: "Practice JavaScript",
            completed: false
        },
        {
            id: 3,
            title: "Build TaskFlow App",
            completed: false
        }
    ]);
    const [newTask, setNewTask] = useState("");
    function addTask(e) 
    {
        e.preventDefault();
        if (!newTask.trim()) 
          {
            return;
        }
        const task = {id: Date.now(), title: newTask.trim(), completed: false};
        setTasks(prevTasks => [...prevTasks, task]);
        setNewTask("");
    }
    function completeTask(id) 
    {
        setTasks(prevTasks =>
            prevTasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task)
        );
    }
    function deleteTask(id) 
    {
        setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    }
    const completedCount = tasks.filter(task => task.completed).length;
    const pendingCount = tasks.filter(task => !task.completed).length;
    return (
        <div className="container">
            <header className="header">
                <h1>TaskFlow</h1>
                <p>Manage Your Daily Tasks</p>
            </header>
            <div className="summary">
                <div className="summary-card">
                    <h2>{tasks.length}</h2>
                    <p>Total Tasks</p>
                </div>
                <div className="summary-card completed-card">
                    <h2>{completedCount}</h2>
                    <p>Completed</p>
                </div>
                <div className="summary-card pending-card">
                    <h2>{pendingCount}</h2>
                    <p>Pending</p>
                </div>
            </div>
            <form className="task-form" onSubmit={addTask}>
                <input type="text" placeholder="Enter your new task..." value={newTask} onChange={(e) => setNewTask(e.target.value)}/>
                <button type="submit" className="add-btn">Add Task</button>
            </form>
            <section className="task-section">
                <h2>My Tasks</h2>
                {tasks.length === 0 ? (
                    <p className="empty-message"> No tasks available. Add a new task!</p>
                ) : (
                    tasks.map(task => (
                        <div className="task-card" key={task.id}>
                            <div className="task-details">
                                <h3 className={task.completed ? "completed"  : ""}>{task.title}</h3>
                                <span className=
                                {task.completed ? "status completed-status": "status pending-status"}>
                                {task.completed ? "Completed" : "Pending"}
                                </span>
                            </div>
                            <div className="task-actions">
                                <button className="complete-btn" onClick={() => completeTask(task.id)}>{task.completed ? "Undo" : "Complete"}</button>
                                <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
                            </div>
                        </div>
                    ))
                )}
            </section>
        </div>
    );
}
export default App;