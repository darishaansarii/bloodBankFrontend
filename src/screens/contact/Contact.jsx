import React, { useState } from "react";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/footer";
import axios from "axios";
import Swal from "sweetalert2";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      Swal.fire("Error", "Please fill all fields", "error");
      return;
    }

    try {
      const res = await axios.post("http://localhost:4000/api/contact", form);

      Swal.fire({
        icon: "success",
        title: "Message Sent Successfully",
        text: res.data.message || "We'll contact you soon",
        footer: "<small>We'll contact you soon</small>",
      });

      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      Swal.fire("Error", err.response?.data?.message || "Server Error", "error");
    }
  };

  const teamMembers = [
    {
      name: "Darisha Ansari",
      role: "MERN Stack Developer",
      email: "darishaansarii@gmail.com",
      emoji: "💻",
    },
    {
      name: "Arhama Mehmood",
      role: "MERN Stack Developer",
      email: "arhamamehmood193@gmail.com",
      emoji: "💻",
    },
  ];

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="bg-gradient-to-r from-red-700 to-red-600 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Contact BloodBank
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-95">
            Every message matters — reach us anytime!
          </p>
        </div>
      </section>

      {/* TEAM CARDS */}
      <section className="py-24 px-6 bg-gradient-to-b from-white to-red-50">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold text-center text-gray-800 mb-16">
            Meet the team behind BloodBank
          </h1>

          <div className="grid md:grid-cols-2 gap-10">
            {teamMembers.map((member, i) => (
              <div
                key={i}
                className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-300 text-center"
              >
                <div className="text-5xl mb-5">{member.emoji}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{member.name}</h3>
                <p className="text-red-600 font-semibold mb-3">{member.role}</p>
                <div className="bg-red-50 rounded-xl p-4 font-medium text-gray-700">
                  📧{" "}
                  <a
                    href={`mailto:${member.email}`}
                    className="hover:underline text-red-600"
                  >
                    {member.email}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-700 mt-12 text-lg max-w-3xl mx-auto">
            Darisha Ansari and Arhama Mehmood collaboratively built this BloodBank platform as MERN Stack Developers,
            handling both frontend and backend tasks to ensure a seamless and efficient user experience for donors and seekers.
          </p>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="py-28 px-6 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-gray-800 mb-6 leading-tight">
              Let’s Start a <span className="text-red-600">Conversation</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8">
              BloodBank is built on trust, urgency, and care.
              Whether you’re a donor, seeker, or supporter — we are here to listen.
            </p>
          </div>

          <div>
            <form className="bg-gradient-to-br from-red-50 to-white p-10 rounded-3xl shadow-xl space-y-6">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Hi, my name is..."
                className="w-full px-5 py-4 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-red-500 outline-none"
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="You can reply to me at..."
                className="w-full px-5 py-4 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-red-500 outline-none"
              />
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                placeholder="I want to talk about..."
                className="w-full px-5 py-4 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-red-500 outline-none resize-none"
              />
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full bg-red-600 text-white py-4 rounded-xl text-lg font-semibold hover:bg-red-700 hover:scale-[1.03] transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;
