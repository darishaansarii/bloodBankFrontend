import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FaMapMarkerAlt, FaPhoneAlt, FaTint } from "react-icons/fa";
import Navbar from "../../components/navbar/Navbar";

const BloodDonors = () => {
  const [donors, setDonors] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [bloodGroup, setBloodGroup] = useState("All");
  const [city, setCity] = useState("");

  const [visibleCount, setVisibleCount] = useState(6);

  /* ================= FETCH DONORS ================= */
  useEffect(() => {
    axios
      .get("http://localhost:4000/api/donor/all")
      .then((res) => {
        setDonors(res.data || []);
        setFiltered(res.data || []);
      })
      .catch((err) => console.log(err));
  }, []);

  /* ================= SEARCH ================= */
  const handleSearch = () => {
    let data = [...donors];

    if (bloodGroup !== "All") {
      data = data.filter((d) => d.bloodGroup === bloodGroup);
    }

    if (city) {
      data = data.filter(
        (d) => d.city?.toLowerCase() === city.toLowerCase()
      );
    }

    setFiltered(data);
    setVisibleCount(6);
  };

  /* ================= CONTACT ================= */
  const contactDonor = (donor) => {
    Swal.fire({
      title: donor.fullName,
      html: `
        <p style="margin-bottom:8px;">You can contact this donor using the number below:</p>
        <h3 style="color:#dc2626;">📞 ${donor.mobile}</h3>
        <p style="margin-top:10px;font-size:13px;color:#555;">
          Please be respectful and contact only in case of genuine need.
        </p>
      `,
      confirmButtonColor: "#dc2626",
    });
  };

  return (
    <>
      <Navbar />

      <div className="bg-gray-50 min-h-screen px-6 py-10">
        <div className="max-w-7xl mx-auto">

          {/* ================= HEADER ================= */}
          <h1 className="text-3xl font-bold text-gray-800">
            Find Blood Donors
          </h1>
          <p className="text-gray-500 mt-1">
            Quickly locate available donors near you for emergency situations.
          </p>

          {/* ================= FILTER BAR ================= */}
          <div className="bg-white shadow-md rounded-2xl mt-6 p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">

            {/* Blood Group */}
            <div className="md:col-span-3">
              <label className="text-sm text-gray-600">Blood Group</label>
              <select
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
                className="w-full mt-1 px-4 py-2 rounded-xl bg-gray-100 focus:ring-2 focus:ring-red-500 outline-none"
              >
                <option value="All">All Blood Groups</option>
                {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map((bg) => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
            </div>

            {/* Location */}
            <div className="md:col-span-6">
              <label className="text-sm text-gray-600">Location</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full mt-1 px-4 py-2 rounded-xl bg-gray-100 focus:ring-2 focus:ring-red-500 outline-none"
              >
                <option value="">All Cities</option>
                <option value="Karachi">Karachi</option>
                <option value="Islamabad">Islamabad</option>
                <option value="Lahore">Lahore</option>
              </select>
            </div>

            {/* Search */}
            <div className="md:col-span-3">
              <button
                onClick={handleSearch}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition"
              >
                🔍 Search Donors
              </button>
            </div>
          </div>

          {/* ================= RESULT INFO ================= */}
          <div className="flex justify-between items-center mt-8">
            <p className="text-gray-600">
              Showing results for{" "}
              <span className="text-red-600 font-semibold">
                {bloodGroup === "All" ? "All Blood Groups" : bloodGroup}
              </span>
              {city && <> in <span className="font-semibold">{city}</span></>}
            </p>

            <span className="text-sm bg-gray-200 px-4 py-1 rounded-full">
              {filtered.length} Donors Found
            </span>
          </div>

          {/* ================= DONOR CARDS ================= */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              ❌ No blood donors available for selected criteria.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                {filtered.slice(0, visibleCount).map((d) => (
                  <div
                    key={d._id}
                    className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition p-5 relative"
                  >
                    {/* Blood Badge */}
                    <span className="absolute top-4 right-4 bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full">
                      {d.bloodGroup}
                    </span>

                    {/* Profile */}
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full overflow-hidden border">
                        <img
                          src={d.image
                            ? `http://localhost:4000${d.image}`
                            : "/default-avatar.png"}
                          alt="donor"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div>
                        <h3 className="font-semibold text-gray-800">
                          {d.fullName}
                        </h3>
                        <p className="text-xs text-green-600">
                          ✔ Verified Donor
                        </p>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="mt-4 space-y-2 text-sm text-gray-600">
                      <p className="flex items-center gap-2">
                        <FaMapMarkerAlt /> {d.city}
                      </p>
                      <p className="flex items-center gap-2">
                        <FaTint /> Last Donation: {d.lastDonation || "Not Available"}
                      </p>
                    </div>

                    {/* Contact */}
                    <button
                      onClick={() => contactDonor(d)}
                      className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                    >
                      <FaPhoneAlt /> Contact Donor
                    </button>
                  </div>
                ))}
              </div>

              {/* ================= SHOW MORE ================= */}
              {visibleCount < filtered.length && (
                <div className="text-center mt-10">
                  <button
                    onClick={() => setVisibleCount((p) => p + 6)}
                    className="px-6 py-3 bg-gray-200 hover:bg-gray-300 rounded-xl font-semibold transition"
                  >
                    Show more donors
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* ================= FOOTER ================= */}
        <footer className="mt-20 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} BloodBank • Saving Lives Together
        </footer>
      </div>
    </>
  );
};

export default BloodDonors;
