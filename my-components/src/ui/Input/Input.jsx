import './input.css';
export function Input({
  label,
  placeholder,
  error,
  icon,
  ...props
}) {
  return (
    <div className="ui-input-group">
      {label && <label>{label}</label>}
      
      <div className="ui-input-wrapper">
        {icon && <span className="input-icon">{icon}</span>}
        <input placeholder={placeholder} {...props} />
      </div>

      {error && <p className="input-error">{error}</p>}
    </div>
  );
}
