import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Login from './components/Login.jsx'
import SignUp from './components/SignUp.jsx'
import { useState } from 'react'
import { Route , Routes, BrowserRouter} from 'react-router-dom'

 


function ReactApp() {

  const [users, setusers] = useState(
        [
            {
                username: "admin",
                password: "admin123"
            }
        ]);
      
  return (
    <div>
      <BrowserRouter>
      
      <Routes>
        
        <Route path='/' element={<Login users={users} setusers={setusers} />} />
        <Route path='/signup' element={<SignUp users={users} setusers={setusers} />} />
        <Route path='/App' element={<App />} />

      </Routes>
    </BrowserRouter>  
    </div>
  )
}


createRoot(document.getElementById('root')).render(
  
    <ReactApp />
 
)
   

