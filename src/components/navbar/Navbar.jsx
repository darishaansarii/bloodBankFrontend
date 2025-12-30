import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/logo.png";
import axios from "axios";
import Swal from "sweetalert2";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();
  const [open, setOpen] = useState(false);

  const logoutHandler = async () => {
    // 🔴 CONFIRMATION ALERT
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out from your account.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626", // red
      cancelButtonColor: "#9ca3af",  // gray
    });

    if (!result.isConfirmed) return;

    try {
      // Auto-save donor data if available
      if (window.formDataForLogout && window.formDataForLogout.email) {
        const { email, ...data } = window.formDataForLogout;
        await axios.post("http://localhost:4000/api/donor", {
          email,
          ...data,
        });
        console.log("Auto-saved donor data on logout");
      }
    } catch (err) {
      console.error(
        "Logout auto-save failed:",
        err.response?.data || err.message
      );
    } finally {
      setUser(null);
      localStorage.removeItem("user");
      navigate("/login");
    }
  };

  const commonLinks = [
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const donorLinks = [
    user?.isProfileComplete
      ? { name: "Profile", path: "/profile-donor" }
      : { name: "Donor Registration", path: "/donor-registration" },
  ];

  const seekerLinks = [{ name: "Blood Donors", path: "/bloodDonors" }];

  const roleLinks =
    user?.role === "donor"
      ? donorLinks
      : user?.role === "seeker"
      ? seekerLinks
      : [];

  const allLinks = [...roleLinks, ...commonLinks];

  return (
    <nav className="bg-white shadow-md px-6 py-3">
      {/* TOP BAR */}
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="Blood Bank Logo" className="h-8 w-8" />
          <span className="text-xl font-bold text-red-600">
            Blood Bank
          </span>
        </div>

        {/* Desktop Links */}
        {user && (
          <div className="hidden md:flex items-center gap-6">
            {allLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive
                      ? "text-red-600"
                      : "text-gray-600 hover:text-red-600"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <button
              onClick={logoutHandler}
              className="bg-red-600 text-white px-4 py-1.5 rounded-lg text-sm font-semibold hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        )}

        {/* Mobile Toggle */}
        {user && (
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-600"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        )}
      </div>

      {/* Mobile Menu */}
      {user && open && (
        <div className="md:hidden mt-4 space-y-3 border-t pt-4">
          {allLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block text-sm font-medium ${
                  isActive
                    ? "text-red-600"
                    : "text-gray-600 hover:text-red-600"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <button
            onClick={logoutHandler}
            className="w-full bg-red-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
