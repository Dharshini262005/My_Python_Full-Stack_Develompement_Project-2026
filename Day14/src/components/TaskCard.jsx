import Badge from "./Badge";
import Button from "./Button";
function TaskCard({ task, onEdit, onDelete }) 
{
  return (
    <div className="task-card">
      <div className="card-header">
        <h3>{task.title}</h3>
        <Badge status={task.status} />
      </div>
      <p>{task.description}</p>
      <p className="task-date"> Due Date: {task.date || "Not specified"} </p>
      <div className="card-actions">
        <Button text="Edit" variant="edit" onClick={() => onEdit(task)}/>
        <Button text="Delete" variant="delete" onClick={() => onDelete(task.id)} />
      </div>
    </div>
  );
}
export default TaskCard;