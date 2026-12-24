import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Router from './router/Router'
import './App.css'

function AppContent() {
  // Manage the profile editing mode
  const [isEditing, setIsEditing] = useState(false)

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

function App() {
  // Retrieve the current page location
  const location = useLocation()

  // Reset local state when navigating to another page
  return <AppContent key={location.pathname} />
}

export default App