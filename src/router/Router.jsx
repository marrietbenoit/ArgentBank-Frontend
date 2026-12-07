import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import SignIn from '../pages/SignIn'
import Profile from '../pages/Profile'
import Error from '../pages/Error'

function Router() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/sign-in" element={<SignIn />} />

      {/* User profile - will be protected later */}
      <Route path="/profile" element={<Profile />} />

      {/* Fallback route for unknown URLs */}
      <Route path="*" element={<Error />} />
    </Routes>
  )
}

export default Router