import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { DeviceProvider } from './core/device/DeviceProvider';
import { App } from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DeviceProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App />
      </BrowserRouter>
    </DeviceProvider>
  </StrictMode>
);

