import { createPortal } from "react-dom";
import './modal.css';


export function Modal({ show, onClose, children, width = "400px" }) {
  if (!show) return null;

  return createPortal(
    <div className="ui-modal-overlay" onClick={onClose}>
      <div
        className="ui-modal-content"
        style={{ width }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    document.getElementById("modal-root")
  );
}
