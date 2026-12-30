import { useState, useEffect } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import "./App.css";
function App() 
{
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : [
    { id: 1, title: "Learn React Fundamentals", completed: false },
    { id: 2, title: "Practice JSX", completed: true },
    { id: 3, title: "Create React Components", completed: false }
  ];
});
 useEffect(() => {localStorage.setItem("tasks", JSON.stringify(tasks));}, [tasks]);
  const [newTask, setNewTask] = useState("");
  function addTask(e) 
  {
    e.preventDefault();
    if (newTask.trim() === "") 
      {
      alert("Please enter a task!");
      return;
    }
    const task = 
    {
      id: Date.now(),
      ttitle: newTask.trim(),
      completed: false
    };
    setTasks((prevTasks) => [...prevTasks, task]);
    setNewTask("");
  }
  function toggleTask(id) {
  setTasks((prevTasks) =>
    prevTasks.map((task) => task.id === id ? { ...task, completed: !task.completed }: task )
  );
}
  function deleteTask(id) {
  setTasks((prevTasks) =>
    prevTasks.filter((task) => task.id !== id)
  );
}
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode}/>
      <div className="layout">
        <Sidebar activeMenu={activeMenu} setActiveMenu={setActiveMenu}/>
        <main className="main-content"> {activeMenu === "Dashboard" && (
            <section>
              <h1>Welcome to TaskFlow!</h1>
              <p>Manage your daily activities easily.</p>
              <div className="cards">
                <div className="card">
                  <h3>Total Tasks</h3>
                  <h2>{totalTasks}</h2>
                </div>
                <div className="card">
                  <h3>Pending Tasks</h3>
                  <h2>{pendingTasks}</h2>
                </div>
                <div className="card">
                  <h3>Completed Tasks</h3>
                  <h2>{completedTasks}</h2>
                </div>
              </div>
              <h3 className="section-title">Recent Tasks</h3>
              {tasks.slice(-3).reverse().map((task) => (
                <div className="task-item" key={task.id}>
                  <span>{task.title}</span>
                  <span className={task.completed ? "completed" : "pending"}>
                    {task.completed ? "Completed" : "Pending"}
                  </span>
                </div>
              ))}
            </section>
          )}
          {activeMenu === "My Tasks" && (
            <section>
              <h1>My Tasks</h1>
              <p>Add and manage your daily tasks.</p>
              <form className="task-form" onSubmit={addTask}>
                <input type="text" placeholder="Enter a new task" value={newTask} onChange={(e) => setNewTask(e.target.value)}/>
                <button type="submit">+ Add Task</button>
              </form>
              <h3 className="section-title">Task List</h3>
              {tasks.length === 0 ? (<p>No tasks available. Add your first task!</p>) : (tasks.map((task) => (
                  <div className="task-item" key={task.id}>
                    <span className={task.completed ? "task-done" : ""}>
                      {task.title}
                    </span>
                    <div className="task-actions">
                      <button className="complete-btn" onClick={() => toggleTask(task.id)} >
                        {task.completed ? "Undo" : "Complete"}
                      </button>
                      <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
                    </div>
                  </div>
                )))}
            </section>
          )}
          {activeMenu === "Projects" && (
            <section>
              <h1>My Projects</h1>
              <p>View your current projects.</p>
              <div className="project-card">
                <h3>TaskFlow Application</h3>
                <p>Technology: React.js</p>
                <span className="project-status">In Progress</span>
              </div>
              <div className="project-card">
                <h3>Student Management System</h3>
                <p>Technology: Python, MySQL</p>
                <span className="project-status">Planning</span>
              </div>
            </section>
          )}
          {activeMenu === "Completed Tasks" && (
            <section>
              <h1>Completed Tasks</h1>
              {completedTasks === 0 ? (<p>No completed tasks yet.</p>) : (tasks .filter((task) => task.completed).map((task) => (
                    <div className="task-item" key={task.id}>
                      <span className="task-done">{task.title}</span>
                      <button className="complete-btn" onClick={() => toggleTask(task.id)}>Undo</button>
                    </div>
                    )))}
            </section>
          )}
          {activeMenu === "Settings" && (
            <section>
              <h1>Settings</h1>
              <div className="setting-item">
                <div>
                  <h3>Dark Mode</h3>
                  <p>Change your application appearance.</p>
                </div>
                <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>{darkMode ? "Turn Off" : "Turn On"}
                </button>
              </div>
              <div className="setting-item">
                <div>
                  <h3>Task Summary</h3>
                  <p>Total tasks: {totalTasks}</p>
                  <p>Completed: {completedTasks}</p>
                  <p>Pending: {pendingTasks}</p>
                </div>
              </div>
            </section>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );}
export default App;