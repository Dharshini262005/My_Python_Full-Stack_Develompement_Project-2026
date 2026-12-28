function Header({ darkMode, setDarkMode })
 {
  return (
    <header className="header">
      <div>
        <h2>TaskFlow</h2>
        <p>Task Management System</p>
      </div>
      <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
}
export default Header;