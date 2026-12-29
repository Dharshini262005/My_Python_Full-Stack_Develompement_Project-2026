function Badge({ status })
 {
  let badgeClass = "";
  if (status === "Pending")
     {
    badgeClass = "pending";
  }
  else if (status === "In Progress")
     {
    badgeClass = "in-progress";
  }
  else if (status === "Completed")
     {
    badgeClass = "completed";
  }
  return (
    <span className={`badge ${badgeClass}`}> {status} </span>
  );
}
export default Badge;