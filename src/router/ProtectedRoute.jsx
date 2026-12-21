import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

// Prevent unauthenticated users from accessing protected pages
function ProtectedRoute({ children }) {
  const { isAuthenticated, isRestoring } = useSelector(
    (state) => state.auth
  )

  // Wait until session restoration is complete
  if (isRestoring) {
    return <main className="main">Loading...</main>
  }

  // Redirect unauthenticated users to the sign-in page
  if (!isAuthenticated) {
    return <Navigate to="/sign-in" replace />
  }

  return children
}

export default ProtectedRoute