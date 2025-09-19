import React, { useEffect, useState } from "react";
import API from "../../api";

const AdminLoanManagement = () => {
  const [loans, setLoans] = useState([]);

  // Fetch all loans
  const fetchLoans = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.get("/loanstatus/loans", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLoans(res.data.loans);
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to fetch loans");
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  // Update loan status
  const handleStatusChange = async (appId, status) => {
    if (!window.confirm(`Are you sure you want to ${status} this loan?`)) return;

    try {
      const token = localStorage.getItem("token");
      const res = await API.put(
        `/loanstatus/${appId}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(res.data.message);
      fetchLoans(); // refresh list
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.message || "Failed to update loan status");
    }
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
        Admin - Loan Applications
      </h2>

      {loans.length === 0 ? (
        <p className="text-center text-gray-500">No loan applications found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loans.map((loan) => (
            <div
              key={loan._id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
            >
              {/* User Info */}
              <div className="mb-4 border-b pb-3">
                <h3 className="font-semibold text-lg text-gray-800">
                  {loan.userName?.userName || "N/A"}
                </h3>
                <p className="text-sm text-gray-600">
                  Aadhar: {loan.userName?.userAadhar || "N/A"}
                </p>
                <p className="text-sm text-gray-600">
                  Phone: {loan.userName?.userPhone || "N/A"}
                </p>
              </div>

              {/* Bank Info */}
              <div className="mb-4">
                <h4 className="font-semibold text-gray-700">
                  {loan.userBank?.bankName || "N/A"}
                </h4>
                {loan.userBank?.bankImage && (
                  <img
                    src={`http://localhost:3002/uploads/${loan.userBank.bankImage}`}
                    alt={loan.userBank.bankName}
                    className="h-16 object-contain mt-2"
                  />
                )}
                <p className="text-sm text-gray-500 mt-1">
                  {loan.userBank?.bankDescription || ""}
                </p>
              </div>

              {/* Loan Category */}
              <div className="mb-4">
                <h4 className="font-semibold text-gray-700">
                  {loan.userLoanCategories?.loanName || "N/A"}
                </h4>
                <p className="text-sm text-gray-600">
                  Rate: {loan.userLoanCategories?.loanRate || "N/A"}%
                </p>
                <p className="text-sm text-gray-500">
                  {loan.userLoanCategories?.description || ""}
                </p>
                {loan.userLoanCategories?.loanImage && (
                  <img
                    src={`http://localhost:3002/uploads/${loan.userLoanCategories.loanImage}`}
                    alt={loan.userLoanCategories.loanName}
                    className="h-16 object-contain mt-2"
                  />
                )}
              </div>

              {/* Status & Actions */}
              <div className="flex items-center justify-between">
                <span
                  className={`px-3 py-1 text-sm font-semibold rounded-full ${
                    loan.loanStatus === "Approved"
                      ? "bg-green-100 text-green-700"
                      : loan.loanStatus === "Rejected"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {loan.loanStatus || "N/A"}
                </span>

                {loan.loanStatus === "Pending" ? (
                  <div className="flex gap-2">
                    <button
                      className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600"
                      onClick={() => handleStatusChange(loan._id, "Approved")}
                    >
                      Approve
                    </button>
                    <button
                      className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                      onClick={() => handleStatusChange(loan._id, "Rejected")}
                    >
                      Reject
                    </button>
                  </div>
                ) : (
                  <span className="text-gray-400 text-sm">No actions</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminLoanManagement;
