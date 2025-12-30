import React, { useState, useEffect } from "react";
import Navbar from "../../components/navbar/Navbar";
import Swal from "sweetalert2";
import axios from "axios";
import { API_BASE_URL } from "../../utils/api";

const YourProfile = () => {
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
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));
        if (!user || !user.email) {
            window.location.href = "/login";
            return;
        }

        axios
            .get(`${API_BASE_URL}/api/donor?email=${user.email}`)
            .then((res) => {
                if (res.data) {
                    setFormData({
                        fullName: res.data.fullName || "",
                        age: res.data.age || "",
                        gender: res.data.gender || "",
                        mobile: res.data.mobile || "",
                        email: res.data.userEmail || res.data.email || "",
                        bloodGroup: res.data.bloodGroup || "",
                        weight: res.data.weight || "",
                        lastDonation: res.data.lastDonation || "",
                        medicalOk: res.data.medicalOk || false,
                        city: res.data.city || "",
                        zip: res.data.zip || "",
                        address: res.data.address || "",
                    });
                    if (res.data.profileImage) {
                        setImagePreview(res.data.profileImage);

                    }
                }
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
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
            if (imageFile) fd.append("profileImage", imageFile); // optional

            await axios.post(`${API_BASE_URL}/api/donor`, fd, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            Swal.fire("Success", "Profile updated successfully!", "success");
            setIsEditing(false);
        } catch (err) {
            console.error(err);
            Swal.fire("Error", "Profile update failed", "error");
        }
    };


    if (loading) return <p className="text-center mt-20 text-gray-500">Loading profile...</p>;

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gray-50 flex justify-center py-10 px-2 sm:px-4">
                <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Cover */}
                    <div className="relative h-40 bg-[#d63636] flex justify-center">
                        {/* Profile Image */}
                        <div className="absolute -top-0 flex flex-col items-center py-20">
                            <label className="relative cursor-pointer group">
                                <div className="w-36 sm:w-44 h-36 sm:h-44 rounded-full border-4 border-white bg-gray-200 overflow-hidden shadow-lg group-hover:scale-105 transition-transform duration-300">
                                    {imagePreview && (
                                        <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
                                    )}
                                </div>
                                {isEditing && (
                                    <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                                )}
                            </label>
                            <h2 className="mt-2 text-lg sm:text-2xl font-bold text-black text-center">{formData.fullName}</h2>
                        </div>
                    </div>

                    <div className="mt-24 px-4 sm:px-8 py-6 space-y-4">
                        {/* Edit / Save Button */}
                        <div className="flex justify-end mb-4">
                            {!isEditing ? (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="px-4 py-2 sm:px-5 sm:py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition text-sm sm:text-base"
                                >
                                    Edit Profile
                                </button>
                            ) : (
                                <button
                                    onClick={handleSave}
                                    className="px-4 py-2 sm:px-5 sm:py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition text-sm sm:text-base"
                                >
                                    Save Changes
                                </button>
                            )}
                        </div>

                        {/* Form */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} className={`border px-3 py-2 rounded-lg outline-none ${!isEditing ? "bg-gray-100 cursor-not-allowed" : ""}`} readOnly={!isEditing} />
                            <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} className={`border px-3 py-2 rounded-lg outline-none ${!isEditing ? "bg-gray-100 cursor-not-allowed" : ""}`} readOnly={!isEditing} />
                            <select name="gender" value={formData.gender} onChange={handleChange} className={`border px-3 py-2 rounded-lg outline-none ${!isEditing ? "bg-gray-100 cursor-not-allowed" : ""}`} disabled={!isEditing}>
                                <option value="">Select Gender</option>
                                <option>Male</option>
                                <option>Female</option>
                                <option>Other</option>
                            </select>
                            <input type="tel" name="mobile" placeholder="Mobile Number" value={formData.mobile} onChange={handleChange} className={`border px-3 py-2 rounded-lg outline-none ${!isEditing ? "bg-gray-100 cursor-not-allowed" : ""}`} readOnly={!isEditing} />
                            <input type="email" value={formData.email} readOnly className="border px-3 py-2 rounded-lg bg-gray-100 sm:col-span-2" />
                            <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} className={`border px-3 py-2 rounded-lg outline-none ${!isEditing ? "bg-gray-100 cursor-not-allowed" : ""}`} disabled={!isEditing}>
                                <option value="">Select Blood Group</option>
                                {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
                                    <option key={bg}>{bg}</option>
                                ))}
                            </select>
                            <input type="number" name="weight" placeholder="Weight (kg)" value={formData.weight} onChange={handleChange} className={`border px-3 py-2 rounded-lg outline-none ${!isEditing ? "bg-gray-100 cursor-not-allowed" : ""}`} readOnly={!isEditing} />
                            <input type="date" name="lastDonation" value={formData.lastDonation} onChange={handleChange} className={`border px-3 py-2 rounded-lg outline-none ${!isEditing ? "bg-gray-100 cursor-not-allowed" : ""}`} readOnly={!isEditing} />
                            <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} className={`border px-3 py-2 rounded-lg outline-none ${!isEditing ? "bg-gray-100 cursor-not-allowed" : ""}`} readOnly={!isEditing} />
                            <input
                                type="text"
                                name="zip"
                                placeholder="Zip Code"
                                value={formData.zip}
                                onChange={handleChange}
                                className={`border px-3 py-2 rounded-lg outline-none sm:col-span-2 ${!isEditing ? "bg-gray-100 cursor-not-allowed" : ""}`}
                                readOnly={!isEditing}
                            />

                            <input type="text" name="address" placeholder="Area / Street Address" value={formData.address} onChange={handleChange} className={`border px-3 py-2 rounded-lg outline-none sm:col-span-2 ${!isEditing ? "bg-gray-100 cursor-not-allowed" : ""}`} readOnly={!isEditing} />
                            <label className="flex items-center gap-2 text-sm sm:col-span-2">
                                <input type="checkbox" name="medicalOk" checked={formData.medicalOk} onChange={handleChange} disabled={!isEditing} />
                                I confirm I have no severe medical conditions
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default YourProfile;
