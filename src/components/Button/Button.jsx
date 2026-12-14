import './Button.css'

// Reusable button component
// Receives button text, click function, type, and CSS class from its parent
function Button({
  children,
  onClick,
  type = 'button',
  className = ''
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`reusable-button ${className}`}
    >
      {children}
    </button>
  )
}

export default Button