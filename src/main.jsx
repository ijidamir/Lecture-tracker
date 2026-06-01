
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { NotificationProvider } from './context/notificationContext'
import {BrowserRouter as Router} from 'react-router'




createRoot(document.getElementById('root')).render(

   <Router>
  <NotificationProvider>
   <App />
 </NotificationProvider>
  </Router>
 
    
 
)
