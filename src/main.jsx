import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { DeviceProvider } from './core/device/DeviceProvider';
import { App } from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DeviceProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </DeviceProvider>
  </StrictMode>
);

