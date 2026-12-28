const menuItems = [
  "Dashboard",
  "My Tasks",
  "Projects",
  "Completed Tasks",
  "Settings"
];
function Sidebar({ activeMenu, setActiveMenu })
 {
  return (
    <aside className="sidebar">
      <h3>Menu</h3>
      <ul>
        {menuItems.map((item) => (
          <li key={item}>
            <button className={activeMenu === item ? "active" : ""}onClick={() => setActiveMenu(item)}>
              {item}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
export default Sidebar;