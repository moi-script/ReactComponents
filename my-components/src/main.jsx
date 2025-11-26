import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
import { Button } from './ui/Button/Button';
import { Input } from './ui/Input/Input';
import { Loader } from './ui/Spinner/Spinner';
import { Dropdown } from './ui/Dropdown/Dropdown';
import { ToastProvider } from './ui/Toast/Toast';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider/>
  </StrictMode>,
)
