import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Router from './router/Router'
import './App.css'

function App() {
  // Manage the profile editing mode
  const [isEditing, setIsEditing] = useState(false)

  // Retrieve the current page location
  const location = useLocation()

  // Reset editing mode when leaving the profile page
  useEffect(() => {
    if (location.pathname !== '/profile') {
      setIsEditing(false)
    }
  }, [location.pathname])

  return (
    <>
      {/* Shared navigation */}
      <Header
        isEditing={isEditing}
        setIsEditing={setIsEditing}
      />

      {/* Display the current page */}
      <Router
        isEditing={isEditing}
        setIsEditing={setIsEditing}
      />

      {/* Shared footer */}
      <Footer />
    </>
  )
}

export default App