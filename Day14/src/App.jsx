import { useState } from "react";
import TaskCard from "./components/TaskCard";
import Button from "./components/Button";
import "./App.css";
function App()
 {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Learn React",
      description: "Learn Props and Components",
      status: "Completed",
      date: "2026-12-30"
    },
    {
      id: 2,
      title: "Build Website",
      description: "Create a responsive website",
      status: "In Progress",
      date: "2027-01-02"
    },
    {
      id: 3,
      title: "Practice JavaScript",
      description: "Practice JavaScript concepts",
      status: "Pending",
      date: "2027-01-05"
    }
  ]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [date, setDate] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editId, setEditId] = useState(null);
  function handleSubmit(e) 
  {
    e.preventDefault();
    if (!title.trim() || !description.trim())
       {
      alert("Please fill all required fields");
      return;
    }
    const taskData = {
      id: editId || Date.now(),
      title,
      description,
      status,
      date
    };
    if (editId !== null) 
      {
      setTasks(tasks.map(task => task.id === editId ? taskData : task ));
    } 
    else 
      {
      setTasks([...tasks, taskData]);
    }
    resetForm();
  }
  function handleEdit(task) 
  {
    setTitle(task.title);
    setDescription(task.description);
    setStatus(task.status);
    setDate(task.date);
    setEditId(task.id);
  }
  function handleDelete(id) 
  {
    const confirmDelete = window.confirm("Are you sure you want to delete this task?" );
    if (confirmDelete) 
      {
      setTasks(tasks.filter(task => task.id !== id));
    }
  }
  function resetForm() 
  {
    setTitle("");
    setDescription("");
    setStatus("Pending");
    setDate("");
    setEditId(null);
  }
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =filter === "All" || task.status === filter;
    return matchesSearch && matchesFilter;
  });
  return (
    <div className="app">
      <h1>TaskFlow Management</h1>
      <p className="subtitle"> Manage your daily tasks easily</p>
      <div className="form-container">
        <h2>{editId ? "Edit Task" : "Add New Task"}</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Enter task title" value={title} onChange={e => setTitle(e.target.value)}/>
          <textarea placeholder="Enter task description" value={description} onChange={e => setDescription(e.target.value)}/>
          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
          <input type="date" value={date} onChange={e => setDate(e.target.value)}/>
          <Button text={editId ? "Update Task" : "Add Task"}type="submit" variant="primary"/>
          {editId !== null && (
            <Button text="Cancel" variant="secondary" onClick={resetForm}/>
          )}
        </form>
      </div>
      <h2 className="section-title">My Tasks</h2>
      <div className="task-container">
        {filteredTasks.length > 0 ? (filteredTasks.map(task => (
            <TaskCard key={task.id} task={task} onEdit={handleEdit} onDelete={handleDelete} />
          ))
        ) : (
          <p className="empty-message">No Tasks Found!</p>
        )}
      </div>
      <p className="task-count"> Total Tasks: {tasks.length}</p>
    </div>
  );
}
export default App;