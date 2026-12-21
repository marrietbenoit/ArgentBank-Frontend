import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import SignIn from "../pages/SignIn";
import Profile from "../pages/Profile";
import Error from "../pages/Error";
import ProtectedRoute from "./ProtectedRoute";

function Router({ isEditing, setIsEditing }) {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/sign-in" element={<SignIn />} />

      {/* Protected user profile */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile isEditing={isEditing} setIsEditing={setIsEditing} />
          </ProtectedRoute>
        }
      />

      {/* Fallback route for unknown URLs */}
      <Route path="*" element={<Error />} />
    </Routes>
  );
}

export default Router;
