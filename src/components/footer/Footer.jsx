import React from 'react'
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-red-600 text-white border-t-4 border-red-700">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:px-8">
        {/* Flex container */}
        <div className="flex flex-wrap justify-between items-start gap-8">
          {/* Logo & Description */}
          <div className="flex-1 min-w-[200px]">
            <h2 className="text-2xl font-bold tracking-wide">Blood Bank</h2>
            <p className="mt-2 text-red-100 text-sm sm:text-base">
              Join our mission to save lives through blood donation. Find donors, organize drives, and make a difference in your community.
            </p>
            <div className="flex gap-4 mt-4 text-lg">
              <a href="#" className="hover:text-red-300 transition"><FaFacebookF /></a>
              <a href="#" className="hover:text-red-300 transition"><FaTwitter /></a>
              <a href="#" className="hover:text-red-300 transition"><FaInstagram /></a>
              <a href="#" className="hover:text-red-300 transition"><FaLinkedinIn /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex-1 min-w-[150px]">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-2 space-y-1">
              <li><a href="#" className="text-red-100 hover:text-red-300 transition text-sm sm:text-base">Home</a></li>
              <li><a href="#" className="text-red-100 hover:text-red-300 transition text-sm sm:text-base">About Us</a></li>
              <li><a href="#" className="text-red-100 hover:text-red-300 transition text-sm sm:text-base">Find Donors</a></li>
              <li><a href="#" className="text-red-100 hover:text-red-300 transition text-sm sm:text-base">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex-1 min-w-[180px]">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <p className="mt-2 text-red-100 text-sm sm:text-base">123 Blood Street, Karachi, Pakistan</p>
            <p className="text-red-100 text-sm sm:text-base">Email: info@bloodbank.com</p>
            <p className="text-red-100 text-sm sm:text-base">Phone: +92 343 1382200</p>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-red-700 pt-6 text-center text-red-100 text-xs sm:text-sm">
          &copy; {new Date().getFullYear()} Blood Bank. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
