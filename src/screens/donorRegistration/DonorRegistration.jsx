import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";
import Swal from "sweetalert2";
import axios from "axios";

const DonorRegistration = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    gender: "",
    mobile: "",
    email: "",
    bloodGroup: "",
    weight: "",
    lastDonation: "",
    medicalOk: false,
    city: "",
    zip: "",
    address: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  /* ================= LOAD USER + DONOR DATA ================= */
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.email) {
      window.location.href = "/login";
      return;
    }

    setFormData((prev) => ({
      ...prev,
      email: user.email,
      fullName: user.name || "",
    }));

    axios
      .get(`http://localhost:4000/api/donor?email=${user.email}`)
      .then((res) => {
        if (res.data) {
          setFormData((prev) => ({
            ...prev,
            fullName: res.data.fullName || prev.fullName,
            age: res.data.age || "",
            gender: res.data.gender || "",
            mobile: res.data.mobile || "",
            bloodGroup: res.data.bloodGroup || "",
            weight: res.data.weight || "",
            lastDonation: res.data.lastDonation || "",
            medicalOk: res.data.medicalOk || false,
            city: res.data.city || "",
            zip: res.data.zip || "",
            address: res.data.address || "",
          }));
          if (res.data.image) setImagePreview(`http://localhost:4000${res.data.image}`);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  /* ================= HANDLE INPUT ================= */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  /* ================= IMAGE HANDLER ================= */
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  /* ================= VALIDATION ================= */
  const validateStep = () => {
    let requiredFields = [];
    if (step === 1) requiredFields = ["fullName", "age", "gender", "mobile", "email"];
    if (step === 2) requiredFields = ["bloodGroup", "weight"];
    if (step === 3) requiredFields = ["city", "zip", "address"];

    if (!imagePreview) {
      Swal.fire("Error", "Please upload a profile image!", "error");
      return false;
    }

    for (let field of requiredFields) {
      if (!formData[field]) {
        Swal.fire("Error", "Please fill all required fields!", "error");
        return false;
      }
    }

    if (step === 2 && !formData.medicalOk) {
      Swal.fire("Error", "Please confirm you have no severe medical conditions", "error");
      return false;
    }

    return true;
  };

  /* ================= SAVE PROGRESS ================= */
  const saveProgress = async () => {
    try {
      const fd = new FormData();
      Object.keys(formData).forEach((key) => fd.append(key, formData[key]));
      if (imageFile) fd.append("profileImage", imageFile);

      await axios.post("http://localhost:4000/api/donor", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    } catch (err) {
      console.error("Auto save failed:", err.response?.data || err.message);
    }
  };

  /* ================= STEP HANDLERS ================= */
  const nextStep = async () => {
    if (!validateStep()) return;
    await saveProgress();
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  /* ================= FINAL SUBMIT ================= */
  const submitHandler = async () => {
    if (!validateStep()) return;
    await saveProgress();
    Swal.fire({
      title: "Success!",
      text: "Donor profile completed! We'll contact you soon.",
      icon: "success",
      confirmButtonColor: "#d63636",
    }).then(() => {
      navigate("/your-profile"); // Redirect to YourProfile page
    });
  };

  /* ================= UI ================= */
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 flex justify-center py-10">
        <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-10 space-y-8">
          <h2 className="text-3xl font-bold text-red-600 text-center mb-4">
            Become a Hero: Donor Registration
          </h2>

          {/* PROFILE IMAGE */}
          <div className="flex flex-col items-center gap-3">
            <label className="relative cursor-pointer group">
              <div className="w-32 h-32 rounded-full border-4 border-red-300 bg-gray-200 overflow-hidden shadow-lg group-hover:scale-105 transition-transform duration-300">
                {imagePreview && (
                  <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
                )}
              </div>
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-red-600 text-white text-xs px-3 py-1 rounded-full shadow-md">
                Upload Photo
              </span>
            </label>
          </div>

          {/* STEP INDICATORS */}
          <div className="flex justify-between mb-6">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 mx-1 rounded-full transition-all duration-300 ${
                  step >= s ? "bg-red-600 shadow-md" : "bg-gray-300"
                }`}
              />
            ))}
          </div>

          {/* FORM STEPS */}
          {step === 1 && (
            <div className="space-y-5">
              <h3 className="font-semibold text-lg">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={formData.fullName}
                  readOnly
                  className="border px-4 py-3 rounded-lg bg-gray-100 focus:ring-2 focus:ring-red-300 outline-none"
                />
                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  value={formData.age}
                  onChange={handleChange}
                  className="border px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-300 outline-none"
                />
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="border px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-300 outline-none"
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile Number"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="border px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-300 outline-none"
                />
                <input
                  type="email"
                  value={formData.email}
                  readOnly
                  className="border px-4 py-3 rounded-lg bg-gray-100 focus:ring-2 focus:ring-red-300 outline-none md:col-span-2"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <h3 className="font-semibold text-lg">Medical Information</h3>
              <div className="grid grid-cols-4 gap-2">
                {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
                  <button
                    key={bg}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, bloodGroup: bg }))}
                    className={`py-2 rounded-lg font-semibold border shadow-sm transition-all duration-200 ${
                      formData.bloodGroup === bg
                        ? "bg-red-600 text-white shadow-md"
                        : "bg-gray-100 hover:bg-red-100"
                    }`}
                  >
                    {bg}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="number"
                  name="weight"
                  placeholder="Weight (kg)"
                  value={formData.weight}
                  onChange={handleChange}
                  className="border px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-300 outline-none"
                />
                <input
                  type="date"
                  name="lastDonation"
                  value={formData.lastDonation}
                  onChange={handleChange}
                  className="border px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-300 outline-none"
                />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="medicalOk" checked={formData.medicalOk} onChange={handleChange} />
                I confirm I have no severe medical conditions
              </label>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <h3 className="font-semibold text-lg">Location Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  className="border px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-300 outline-none"
                />
                <input
                  type="text"
                  name="zip"
                  placeholder="Zip Code"
                  value={formData.zip}
                  onChange={handleChange}
                  className="border px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-300 outline-none"
                />
                <input
                  type="text"
                  name="address"
                  placeholder="Area / Street Address"
                  value={formData.address}
                  onChange={handleChange}
                  className="border px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-300 outline-none md:col-span-2"
                />
              </div>
            </div>
          )}

          {/* BUTTONS */}
          <div className="flex justify-between mt-6">
            {step > 1 && (
              <button className="px-5 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition" onClick={prevStep}>
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                onClick={nextStep}
                className="ml-auto px-5 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition transform hover:scale-105"
              >
                Next
              </button>
            ) : (
              <button
                onClick={submitHandler}
                className="ml-auto px-5 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition transform hover:scale-105"
              >
                Register as Donor
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default DonorRegistration;
