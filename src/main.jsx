import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {HeroUIProvider} from "@heroui/react";
import AuthContextProvider from './Context/AuthContext.jsx';
import CounterContextProvider from './Context/CounterContext.jsx';



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HeroUIProvider>
      <AuthContextProvider>
        <CounterContextProvider>
          <App />
        </CounterContextProvider>
      </AuthContextProvider>
    </HeroUIProvider>

  </StrictMode>,
)
