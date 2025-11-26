import { useState, useRef, useEffect } from "react";
import './dropdown.css';

export function Dropdown({ label, children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  return (
    <div className="ui-dropdown" ref={ref}>
      <button className="ui-btn" onClick={() => setOpen(!open)}>
        {label}
      </button>

      {open && <div className="ui-dropdown-menu">{children}</div>}
    </div>
  );
}
