import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Signup = () => {
  const [role, setRole] = useState("donor");
  const navigate = useNavigate();

  const [signupUser, setSignupuser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    checked: false,
    role: "donor"
  });

  const signupHandler = async () => {
    const { name, email, password, confirmPassword, checked, role } = signupUser;

    if (!name || !email || !password || !confirmPassword) {
      Swal.fire("Error", "All fields are required!", "error");
      return;
    }

    if (password !== confirmPassword) {
      Swal.fire("Error", "Passwords do not match!", "error");
      return;
    }

    if (!checked) {
      Swal.fire("Error", "Please confirm the information!", "error");
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/api/signup", {
        name, email, password, role
      });

      Swal.fire("Success", res.data.message, "success").then(() => {
        navigate("/login");
      });
    } catch (error) {
      Swal.fire("Error", error.response?.data?.message || "Signup failed", "error");
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* LEFT SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
          {/* Logo */}
          <h2 className="text-3xl font-bold text-red-600 mb-1">🩸 BloodBank</h2>
          <h3 className="text-xl font-semibold text-gray-800">Create Your Account</h3>
          <p className="text-gray-500 text-sm mb-6">
            Sign up to donate blood or find donors near you
          </p>

          {/* Tabs */}
          <div className="flex bg-gray-100 rounded-lg mb-6">
            <button
              onClick={() => navigate("/login")}
              className="w-1/2 py-2 text-sm font-semibold text-gray-600"
            >
              Sign In
            </button>
            <button className="w-1/2 py-2 text-sm font-semibold bg-white shadow rounded-lg text-red-600">
              Register
            </button>
          </div>

          {/* Role Selection */}
          <p className="text-sm font-medium text-gray-700 mb-2">I am a</p>
          <div className="flex gap-4 mb-5">
            <button
              onClick={() => {
                setRole("donor");
                setSignupuser({ ...signupUser, role: "donor" });
              }}
              className={`flex-1 p-4 rounded-xl border transition-all shadow-sm ${
                role === "donor"
                  ? "border-red-500 bg-red-50 shadow-md"
                  : "border-gray-300 hover:shadow"
              }`}
            >
              <p className="text-lg font-semibold text-red-600">🩸 Blood Donor</p>
              <p className="text-xs text-gray-500">I want to donate blood</p>
            </button>

            <button
              onClick={() => {
                setRole("seeker");
                setSignupuser({ ...signupUser, role: "seeker" });
              }}
              className={`flex-1 p-4 rounded-xl border transition-all shadow-sm ${
                role === "seeker"
                  ? "border-red-500 bg-red-50 shadow-md"
                  : "border-gray-300 hover:shadow"
              }`}
            >
              <p className="text-lg font-semibold text-red-600">🔍 Blood Seeker</p>
              <p className="text-xs text-gray-500">I need blood urgently</p>
            </button>
          </div>

          {/* Form */}
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              onChange={(e) => setSignupuser({ ...signupUser, name: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <input
              type="email"
              placeholder="Email Address"
              onChange={(e) => setSignupuser({ ...signupUser, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <input
              type="password"
              placeholder="Password (min 8 characters)"
              onChange={(e) => setSignupuser({ ...signupUser, password: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <input
              type="password"
              placeholder="Confirm password"
              onChange={(e) => setSignupuser({ ...signupUser, confirmPassword: e.target.value })}
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />

            <div className="flex items-start gap-2 text-xs text-gray-500">
              <input
                type="checkbox"
                className="mt-1"
                onChange={(e) =>
                  setSignupuser({ ...signupUser, checked: e.target.checked })
                }
              />
              <p>
                I agree that the above information is{" "}
                <span className="text-red-500 font-medium">correct</span>
              </p>
            </div>

            <button
              type="button"
              className="w-full bg-red-600 text-white py-2.5 rounded-lg font-semibold shadow-md hover:bg-red-700 transition"
              onClick={signupHandler}
            >
              Create Account
            </button>
          </form>

          <p className="text-center text-sm mt-5">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-red-600 font-medium cursor-pointer"
            >
              Sign In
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
        <div className="absolute bottom-10 left-10 right-10 bg-white/90 p-6 rounded-xl shadow-lg">
          <p className="text-gray-800 italic text-sm">
            “A single donation can save multiple lives. Be someone’s hero today.”
          </p>
          <p className="text-xs mt-2 font-medium text-gray-600">— BloodBank Care Team</p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
