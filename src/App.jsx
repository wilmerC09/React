import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react'
import LoginPage from './assets/Pages/LoginPage/LoginPage'
import RegisterPage from './assets/Pages/RegisterPage/RegisterPage'
import ForgotPage from './assets/Pages/ForgoPages/ForgoPage';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Dashboard from './assets/Pages/Dashboard/Dashboard';
import ResetPage from './assets/Pages/ResetPage/ResetPage';



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LoginPage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route path='/forgot' element={<ForgotPage/>} />
        <Route path='/reset' element={<ResetPage />} />
        <Route path='/dashboard' element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
