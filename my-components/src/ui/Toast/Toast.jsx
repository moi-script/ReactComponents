import { useEffect, useState } from "react";
import { listenToToast } from "./index.js";
import './toast.css';

export function ToastProvider() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    return listenToToast((toast) => {
      setToasts((prev) => [...prev, { id: Date.now(), ...toast }]);


      setTimeout(() => {
        setToasts((prev) => prev.slice(1));
      }, 3000);

      
    });
  }, []);

  return (
    <div className="ui-toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`ui-toast ${t.type}`}>
          {t.message}
        </div>
      ))}
    </div>
  );
}
