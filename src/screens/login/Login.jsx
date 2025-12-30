import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [role, setRole] = useState("donor");
  const [loginUser, setLoginUser] = useState({
    email: "",
    password: "",
    role: "donor",
    checked: false,
  });

  const loginHandler = async () => {
    if (!loginUser.checked) {
      Swal.fire("Error", "Please confirm the information!", "error");
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/api/login", loginUser);
      const loggedInUser = res.data.user;

      // Save user in context & localStorage
      setUser(loggedInUser);
      localStorage.setItem("user", JSON.stringify(loggedInUser));

      Swal.fire("Success", res.data.message, "success").then(() => {
        if (loggedInUser.role === "donor") {
          navigate("/donor-registration", { replace: true });
        } else if (loggedInUser.role === "seeker") {
          navigate("/bloodDonors", { replace: true });
        }
      });
    } catch (error) {
      Swal.fire("Error", error.response?.data?.message || "Login failed", "error");
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* LEFT SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-red-600 mb-1">🩸 BloodBank</h2>
          <h3 className="text-xl font-semibold text-gray-800">
            Join the Lifesavers
          </h3>
          <p className="text-gray-500 text-sm mb-6">
            Donate blood or request help instantly
          </p>

          {/* Tabs */}
          <div className="flex bg-gray-100 rounded-lg mb-6">
            <button className="w-1/2 py-2 text-sm font-semibold bg-white shadow rounded-lg text-red-600">
              Sign In
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="w-1/2 py-2 text-sm font-semibold text-gray-600"
            >
              Register
            </button>
          </div>

          {/* Role Selection */}
          <p className="text-sm font-medium text-gray-700 mb-2">I am a</p>
          <div className="flex gap-4 mb-5">
            <button
              type="button"
              onClick={() => {
                setRole("donor");
                setLoginUser({ ...loginUser, role: "donor" });
              }}
              className={`flex-1 p-4 rounded-xl border transition-all shadow-sm ${
                role === "donor"
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300"
              }`}
            >
              <p className="text-lg font-semibold text-red-600">🩸 Blood Donor</p>
              <p className="text-xs text-gray-500">I want to donate blood</p>
            </button>

            <button
              type="button"
              onClick={() => {
                setRole("seeker");
                setLoginUser({ ...loginUser, role: "seeker" });
              }}
              className={`flex-1 p-4 rounded-xl border transition-all shadow-sm ${
                role === "seeker"
                  ? "border-red-500 bg-red-50"
                  : "border-gray-300"
              }`}
            >
              <p className="text-lg font-semibold text-red-600">🔍 Blood Seeker</p>
              <p className="text-xs text-gray-500">I need blood urgently</p>
            </button>
          </div>

          {/* Form */}
          <form className="space-y-4">
            <input
              type="email"
              placeholder="Email Address"
              value={loginUser.email}
              onChange={(e) =>
                setLoginUser({ ...loginUser, email: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-lg border"
            />

            <input
              type="password"
              placeholder="Password"
              value={loginUser.password}
              onChange={(e) =>
                setLoginUser({ ...loginUser, password: e.target.value })
              }
              className="w-full px-4 py-2.5 rounded-lg border"
            />

            <div className="flex items-start gap-2 text-xs text-gray-500">
              <input
                type="checkbox"
                onChange={(e) =>
                  setLoginUser({ ...loginUser, checked: e.target.checked })
                }
              />
              <p>
                I gave the{" "}
                <span className="text-red-500 font-medium">correct information</span>
              </p>
            </div>

            <button
              type="button"
              onClick={loginHandler}
              className="w-full bg-red-600 text-white py-2.5 rounded-lg font-semibold"
            >
              Login
            </button>
          </form>

          <p className="text-center text-sm mt-5">
            Don't have an account?{" "}
            <span
              onClick={() => navigate("/signup")}
              className="text-red-600 font-medium cursor-pointer"
            >
              Register
            </span>
          </p>
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="hidden lg:block w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1576765607924-3f7b8410a787"
          alt="hospital"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>
    </div>
  );
};

export default Login;
