
import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#17121f] border-t border-purple-900/40 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-bold text-purple-400">
              MediCare
            </Link>

            <p className="mt-4 text-sm text-gray-400 leading-7">
              Your health is our priority. Find trusted doctors and
              book appointments easily with MediCare.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-purple-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="hover:text-purple-400 transition">
                  Doctors
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-purple-400 transition">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-purple-400 transition">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Our Services
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>Find Doctors</li>
              <li>Online Appointments</li>
              <li>Healthcare Support</li>
              <li>Medical Consultation</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact Us
            </h3>

            <ul className="space-y-3 text-sm text-gray-400">
              <li>Email: support@medicare.com</li>
              <li>Phone: +91 98765 43210</li>
              <li>Available: Monday - Saturday</li>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-purple-900/40 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-gray-500 text-center">
            © {new Date().getFullYear()} MediCare. All rights reserved.
          </p>

          <p className="text-sm text-purple-400">
            Your Health, Our Priority.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
