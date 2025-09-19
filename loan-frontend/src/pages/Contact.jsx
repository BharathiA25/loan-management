import React, { useState } from "react";
import {
  Mail,
  User,
  MessageSquare
} from "lucide-react";
import {
  FaFacebookSquare,
  FaPhoneAlt,
  FaWhatsapp
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoInstagram } from "react-icons/io5";
import { MdEmail } from "react-icons/md";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

const loanQuotes = [
  "“A small loan today can build a big future tomorrow.”",
  "“Smart borrowing is the first step toward smart living.”",
  "“Loans are bridges — use them to reach your goals, not to stay on them.”",
  "“Borrow only what you need, repay as fast as you can.”",
  "“A loan is a tool, not a trap — use it wisely.”",
];
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center py-12 px-6 bg-blue-100"
    >
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-lg">
        {/* Heading */}
        <h1 className="text-4xl font-extrabold text-blue-900 mb-4 text-center">
          📬 Get in Touch
        </h1>
        <p className="text-center text-gray-600 mb-10">
          Have questions, feedback, or need help? Fill out the form or reach us
          through our support channels!
        </p>

        {/* Support Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gray-50 p-6 text-center rounded-xl shadow hover:shadow-lg transition">
            <MdEmail className="text-pink-500 text-4xl mx-auto mb-2" />
            <h3 className="font-semibold text-lg">Email Support</h3>
            <p>
              <a
                href="mailto:support@loanlink.com"
                className="text-blue-600 font-semibold hover:underline"
              >
                support@loanlink.com
              </a>
            </p>
          </div>
          <div className="bg-gray-50 p-6 text-center rounded-xl shadow hover:shadow-lg transition">
            <FaPhoneAlt className="text-green-600 text-4xl mx-auto mb-2" />
            <h3 className="font-semibold text-lg">Phone Assistance</h3>
            <p>
              <a
                href="tel:+18001234567"
                className="text-green-700 font-semibold hover:underline"
              >
                +1 800 123 4567
              </a>
            </p>
          </div>
          <div className="bg-gray-50 p-6 text-center rounded-xl shadow hover:shadow-lg transition">
            <FaWhatsapp className="text-green-500 text-4xl mx-auto mb-2" />
            <h3 className="font-semibold text-lg">WhatsApp Support</h3>
            <p>
              <a
                href="https://wa.me/18001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-500 font-semibold hover:underline"
              >
                Chat with us on WhatsApp
              </a>
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left Side */}
          <div className="flex-1 bg-blue-50 p-6 rounded-xl">
            <h3 className="font-bold text-xl mb-2">Message Us</h3>
            <p className="text-gray-600 mb-4">
              We'd love to hear from you. Please fill out the form to get in
              touch!
            </p>

            {/* Travel Quotes */}
            <h4 className="font-semibold mb-2">Loan 🔗 Link Quotes</h4>
            <ul className="list-disc list-inside text-gray-700 space-y-1 mb-6">
              {loanQuotes.map((quote, index) => (
                <li key={index}>{quote}</li>
              ))}
            </ul>

            {/* Social Icons */}
            <h4 className="font-semibold mb-2">Follow Us</h4>
            <div className="flex gap-4 text-2xl text-gray-700">
              <FaFacebookSquare className="hover:text-blue-600 cursor-pointer" />
              <FaXTwitter className="hover:text-black cursor-pointer" />
              <IoLogoInstagram className="hover:text-pink-500 cursor-pointer" />
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="flex-1 bg-white p-6 rounded-xl shadow-md">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Name
                  </label>
                  <div className="relative">
                    <User className="absolute top-2.5 left-3 text-gray-400" size={20} />
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="block w-full pl-10 pr-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute top-2.5 left-3 text-gray-400" size={20} />
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="block w-full pl-10 pr-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      required
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Message
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute top-3 left-3 text-gray-400" size={20} />
                    <textarea
                      rows="4"
                      placeholder="Type your message here..."
                      className="block w-full pl-10 pr-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      required
                    ></textarea>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:from-blue-700 hover:to-blue-800 transform hover:scale-[1.02] transition"
                >
                  Send Message ✉️
                </button>
              </form>
            ) : (
              <h3 className="text-green-600 text-lg font-semibold">
                ✅ Our team will reach you soon!
              </h3>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
