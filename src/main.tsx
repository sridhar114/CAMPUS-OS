import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {AuthProvider} from './context/AuthContext.tsx';
import {CampusDataProvider} from './context/CampusDataContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <CampusDataProvider>
        <App />
      </CampusDataProvider>
    </AuthProvider>
  </StrictMode>,
);
