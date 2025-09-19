import React from "react";
import { FaCheckCircle, FaMoneyBillWave, FaHome, FaLandmark, FaBolt } from "react-icons/fa";

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white py-12 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-5xl font-extrabold text-blue-900 mb-4">
          About <span className="text-blue-500">Loan 🔗 Link</span>
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
          Loan Link is your smart assistant to instantly check{" "}
          <span className="font-semibold text-blue-700">loan eligibility</span> 
          based on your income and basic details — no paperwork, no long waits.
        </p>

        {/* Intro section */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg p-8 text-left">
          <h2 className="text-2xl font-bold text-blue-800 mb-4">Why Loan Predictor?</h2>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-center gap-3">
              <FaCheckCircle className="text-green-500" />
              Get instant results without visiting a bank.
            </li>
            <li className="flex items-center gap-3">
              <FaCheckCircle className="text-green-500" />
              Compare multiple loan options at a glance.
            </li>
            <li className="flex items-center gap-3">
              <FaCheckCircle className="text-green-500" />
              Save time and avoid unnecessary paperwork.
            </li>
            <li className="flex items-center gap-3">
              <FaCheckCircle className="text-green-500" />
              Available anytime, anywhere — just a few clicks away.
            </li>
          </ul>
        </div>

        {/* Loan Types */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-blue-800 mb-6">Types of Loans We Cover</h2>
          <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-6">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <FaHome className="text-blue-500 text-4xl mb-3" />
              <h3 className="font-semibold text-gray-800">Home Loan</h3>
              <p className="text-sm text-gray-600 mt-1">For buying your dream home with flexible repayment plans.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <FaMoneyBillWave className="text-green-500 text-4xl mb-3" />
              <h3 className="font-semibold text-gray-800">Personal Loan</h3>
              <p className="text-sm text-gray-600 mt-1">Quick funds for your personal needs with minimal checks.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <FaLandmark className="text-yellow-500 text-4xl mb-3" />
              <h3 className="font-semibold text-gray-800">Gold Loan</h3>
              <p className="text-sm text-gray-600 mt-1">Secure funds instantly by pledging your gold assets.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <FaBolt className="text-red-500 text-4xl mb-3" />
              <h3 className="font-semibold text-gray-800">Credit Loan</h3>
              <p className="text-sm text-gray-600 mt-1">Get extra credit based on your spending and repayment history.</p>
            </div>
          </div>
        </div>

        {/* Closing Statement */}
        <div className="mt-12 bg-gradient-to-r from-blue-300 to-indigo-100 text-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-3 text-yellow-900">Our Mission</h2>
          <p className="text-lg max-w-3xl mx-auto text-yellow-700">
            Our journey began with a simple vision — to bring{" "}
            <span className="font-semibold">clarity</span> and{" "}
            <span className="font-semibold">confidence</span> to every loan seeker.
            With technology on your side, you can now make better decisions faster.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
