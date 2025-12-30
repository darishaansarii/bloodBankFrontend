import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Donor cannot access dashboard if profile not completed
 * If seeker, no effect
 */
const ProfileGuardRoute = ({ children }) => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  if (user.role === "donor" && !user.isProfileComplete) {
    return <Navigate to="/profile-donor" replace />;
  }

  return children;
};

export default ProfileGuardRoute;
