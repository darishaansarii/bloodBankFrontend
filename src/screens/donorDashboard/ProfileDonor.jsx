import React, { useState, useEffect } from "react";
import Navbar from "../../components/navbar/Navbar";
import Swal from "sweetalert2";
import axios from "axios";

const ProfileDonor = () => {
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

  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.email) {
      window.location.href = "/login";
      return;
    }

    axios
      .get(`http://localhost:4000/api/donor?email=${user.email}`)
      .then((res) => {
        if (res.data) {
          setFormData({
            fullName: res.data.fullName || "",
            age: res.data.age || "",
            gender: res.data.gender || "",
            mobile: res.data.mobile || "",
            email: res.data.userEmail || "",
            bloodGroup: res.data.bloodGroup || "",
            weight: res.data.weight || "",
            lastDonation: res.data.lastDonation || "",
            medicalOk: res.data.medicalOk || false,
            city: res.data.city || "",
            zip: res.data.zip || "",
            address: res.data.address || "",
          });
          if (res.data.profileImage) {
            setImagePreview(`http://localhost:4000/uploads/${res.data.profileImage}`);
          }
        }
      })
      .catch((err) => console.log(err));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSave = async () => {
    try {
      const fd = new FormData();
      Object.keys(formData).forEach((key) => fd.append(key, formData[key]));
      if (imageFile) fd.append("profileImage", imageFile);

      const res = await axios.post("http://localhost:4000/api/donor", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      Swal.fire("Success", "Profile updated successfully!", "success");
    } catch (err) {
      console.log(err);
      Swal.fire("Error", "Profile update failed", "error");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 flex justify-center py-10">
        <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg p-8 space-y-6">
          <h2 className="text-2xl font-bold text-red-600">My Profile</h2>

          {/* Profile Image */}
          <div className="flex flex-col items-center gap-3">
            <label className="relative cursor-pointer">
              <div className="w-32 h-32 rounded-full border-4 border-gray-400 bg-gray-200 overflow-hidden shadow-md">
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
            <p className="text-sm text-gray-500">Click image to change</p>
          </div>

          {/* Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              readOnly
              className="border px-4 py-2 rounded-lg bg-gray-100"
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
            />
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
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
              className="border px-4 py-2 rounded-lg"
            />
            <input
              type="email"
              value={formData.email}
              readOnly
              className="border px-4 py-2 rounded-lg bg-gray-100 md:col-span-2"
            />
            <input
              type="number"
              name="weight"
              placeholder="Weight (kg)"
              value={formData.weight}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
            />
            <input
              type="date"
              name="lastDonation"
              value={formData.lastDonation}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
            />
            <select
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
            >
              <option value="">Select Blood Group</option>
              {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
                <option key={bg}>{bg}</option>
              ))}
            </select>
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
            />
            <input
              type="text"
              name="zip"
              placeholder="Zip Code"
              value={formData.zip}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg"
            />
            <input
              type="text"
              name="address"
              placeholder="Area / Street Address"
              value={formData.address}
              onChange={handleChange}
              className="border px-4 py-2 rounded-lg md:col-span-2"
            />
            <label className="flex items-center gap-2 text-sm md:col-span-2">
              <input
                type="checkbox"
                name="medicalOk"
                checked={formData.medicalOk}
                onChange={handleChange}
              />
              I confirm I have no severe medical conditions
            </label>
          </div>

          {/* Save Button */}
          <div className="flex justify-end mt-4">
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-red-600 text-white rounded-lg"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfileDonor;
