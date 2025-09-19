import React, { useEffect, useState } from "react";
import API from "../api";

const statusColors = {
  Pending: "bg-yellow-100 text-yellow-800",
  Approved: "bg-green-100 text-green-800",
  Rejected: "bg-red-100 text-red-800",
};

const UserLoans = () => {
  const [loans, setLoans] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    API.get(`/loanstatus/user/${userId}`)
      .then((res) => setLoans(res.data.loans))
      .catch((err) => alert(err.response?.data?.message || "Error fetching loans"));
  }, [userId]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">
          My Loans
        </h2>

        {loans.length === 0 ? (
          <p className="text-center text-gray-600">No loans found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loans.map((loan) => (
              <div
                key={loan._id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg p-6 transition"
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {loan.userLoanCategories.loanName}
                </h3>
                <p className="text-gray-600 mb-1">
                  <span className="font-medium">Bank:</span>{" "}
                  {loan.userBank.bankName}
                </p>
                <p className="text-gray-600 mb-3">
                  <span className="font-medium">Interest:</span>{" "}
                  {loan.userLoanCategories.loanRate}%
                </p>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    statusColors[loan.loanStatus] || "bg-gray-200 text-gray-700"
                  }`}
                >
                  {loan.loanStatus}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserLoans;
