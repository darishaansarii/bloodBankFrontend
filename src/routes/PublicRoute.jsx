import { Navigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const PublicRoute = ({ children }) => {
  const { user } = useAuth()

  if (user) {
    if (user.role === "donor") {
      return <Navigate to="/donor-registration" replace />
    }
    if (user.role === "seeker") {
      return <Navigate to="/bloodDonors" replace />
    }
  }

  return children
}

export default PublicRoute
