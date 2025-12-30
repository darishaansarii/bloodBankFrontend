import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/footer";

const AboutUs = () => {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section className="bg-gradient-to-r from-red-600 to-red-500 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-wide">
            About BloodBank
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-95">
            Connecting blood donors with those in need —{" "}
            <span className="font-semibold">every drop saves a life</span>.
          </p>
        </div>
      </section>

      {/* ================= ABOUT CONTENT ================= */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-5">Who We Are</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              BloodBank is a digital platform designed to make blood donation faster, safer, and more accessible during emergencies.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We connect genuine donors with seekers when every second matters.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: "Our Mission",
                icon: "🩸",
                text: "Make blood donation quick, reliable, and accessible for all."
              },
              {
                title: "Our Vision",
                icon: "❤️",
                text: "A world where no life is lost due to lack of blood."
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-100 text-2xl mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-14">
            Why Choose BloodBank?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { title: "Verified Users", desc: "Only genuine donors & seekers.", icon: "✅" },
              { title: "Fast Access", desc: "Quick donor search.", icon: "⚡" },
              { title: "Secure Data", desc: "Privacy & data protection.", icon: "🔒" },
              { title: "Life Saving", desc: "Every match saves lives.", icon: "🫀" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-7 text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-l-4 border-transparent hover:border-red-500"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-lg text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TEAM SECTION ================= */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Meet the Team</h2>
          <p className="text-gray-600 max-w-3xl mx-auto mb-14">
            BloodBank is built by a passionate team focused on saving lives through technology, trust, and fast response systems.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            {[
              {
                name: "Darisha Ansari",
                role: "MERN Stack Developer",
                icon: "💻",
                desc: "Handles both frontend and backend tasks, ensuring smooth performance and seamless user experience."
              },
              {
                name: "Arhama Mehmood",
                role: "MERN Stack Developer",
                icon: "💻",
                desc: "Collaborates in developing server logic, databases, and UI for a fully functional platform."
              },
            ].map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-red-100 flex items-center justify-center text-3xl mb-5">
                  {member.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                <p className="text-red-600 text-sm mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm mb-6">{member.desc}</p>

                <button className="px-6 py-2 rounded-full border border-red-500 text-red-600 font-medium hover:bg-red-500 hover:text-white transition">
                  Just a Fun Note
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="bg-gradient-to-r from-red-700 to-red-600 py-14 px-6 text-white mb-10">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Become a Lifesaver Today
          </h2>
          <p className="mb-6 text-base opacity-95">
            Join BloodBank and help save lives by donating blood.
          </p>
          <button
            
            className="bg-white text-red-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Donate blood & become HERO
          </button>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default AboutUs;
