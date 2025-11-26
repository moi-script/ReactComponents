

export function Drawer({ open, onClose, children }) {
  return (
    <>
      <div className={`drawer-overlay ${open ? "open" : ""}`} onClick={onClose}></div>

      <div className={`drawer ${open ? "open" : ""}`}>
        {children}
      </div>
    </>
  );
}
