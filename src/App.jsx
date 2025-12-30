import { Routes, Route } from "react-router-dom";
import Home from "./screens/home/Home";
import Login from "./screens/login/Login";
import Signup from "./screens/signup/Signup";
import DonorRegistration from "./screens/donorRegistration/DonorRegistration";
import BloodDonors from "./screens/bloodDonors/BloodDonors";
import About from "./screens/about/About";
import Contact from "./screens/contact/Contact";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";
import PublicRoute from "./routes/PublicRoute";
import ProfileGuardRoute from "./routes/ProfileGuardRoute";
import ProfileDonor from "./screens/donorDashboard/ProfileDonor";
import  YourProfile  from "./screens/donorDashboard/YourProfile";

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />

      {/* Common Protected */}
      <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
      <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
<Route path="/your-profile" element={<YourProfile />} />
      {/* Seeker */}
      <Route path="/bloodDonors" element={
        <RoleRoute allowedRole="seeker">
          <BloodDonors />
        </RoleRoute>
      } />

      {/* Donor Registration (first-time) */}
      <Route path="/donor-registration" element={
        <RoleRoute allowedRole="donor">
          <DonorRegistration />
        </RoleRoute>
      } />

      {/* Donor Dashboard */}
      <Route path="/profile-donor" element={
        <ProfileGuardRoute>
          <RoleRoute allowedRole="donor">
            <ProfileDonor />
          </RoleRoute>
        </ProfileGuardRoute>
      } />
    </Routes>
  );
}

export default App;
