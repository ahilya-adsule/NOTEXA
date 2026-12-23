import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import Auth from './pages/Auth.jsx'
import Notes from './pages/Notes.jsx'
import History from './pages/History.jsx'
import Pricing from './pages/Pricing.jsx'
import { getCurrentUser } from './services/api.js'
import { useDispatch, useSelector } from 'react-redux'

export const serverUrl = "https://notexa-server.onrender.com"

function App() {
  const dispatch = useDispatch()
  useEffect(() => {
    getCurrentUser(dispatch)
  }, [dispatch])

  const {userData} = useSelector((state)=>state.user)
  return (
    <>
    <Routes>
      <Route path="/" element={userData? <HomePage /> : <Navigate to="/auth" replace/>} />
      <Route path="/auth" element={userData ? <Navigate to="/" replace/> : <Auth />} />
      <Route path="/notes" element={userData ? <Notes /> : <Navigate to="/auth" replace/>} />
      <Route path="/history" element={userData ? <History /> : <Navigate to="/auth" replace/>} />
      <Route path="/pricing" element={userData ? <Pricing /> : <Navigate to="/auth" replace/>} />
    </Routes>
    </>
  )
}

export default App
