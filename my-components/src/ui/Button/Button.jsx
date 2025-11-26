import './btn.css';

export function Button({
  children,
  onClick,
  variant = "solid",
  size = "md",
  full = false,
  disabled = false,
  leftIcon,
  rightIcon,
  ...props
}) {
  return (
    <button
      className={`ui-btn ${variant} ${size} ${full ? "full" : ""}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {leftIcon && <span className="btn-icon">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="btn-icon">{rightIcon}</span>}
    </button>
  );
}
