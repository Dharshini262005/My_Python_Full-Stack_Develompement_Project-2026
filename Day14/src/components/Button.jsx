function Button({ text, onClick, type = "button", variant = "primary" }) 
{
  return (
    <button type={type} className={`custom-button ${variant}`} onClick={onClick}> {text} </button>
  );
}
export default Button;