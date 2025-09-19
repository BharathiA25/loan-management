import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../api";

function UserBanks() {
  const [banks, setBanks] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Ensure we always have the full loan object
  const loan = location.state?.loan;

  useEffect(() => {
    API.get("/bank/all")
      .then((res) => setBanks(res.data))
      .catch((err) => console.error(err.response?.data || err.message));
  }, []);

  const applyLoan = async (bankId) => {
    const userId = localStorage.getItem("userId");
    const token = localStorage.getItem("token");

    if (!userId || !token) {
      navigate("/login");
      return;
    }

    if (!loan?._id) {
      alert("Loan details missing. Please go back and select a loan again.");
      navigate("/");
      return;
    }

    try {
      const res = await API.post(
        "/loanstatus/apply",
        {
          userId: userId,
          bankId: bankId,
          loanId: loan._id, // ✅ now guaranteed
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert(res.data.message);
      navigate("/user/loans");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Server error while applying loan.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">
      <h2 className="text-2xl font-bold text-blue-900 mb-6 text-center">
        Select a Bank for {loan?.loanName || "Loan"}
      </h2>

      {banks.length === 0 ? (
        <p className="text-center text-gray-600">No banks available.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {banks.map((bank) => (
            <div
              key={bank._id}
              className="bg-white shadow rounded-lg p-5 text-center hover:shadow-lg transition"
            >
              {bank.bankImage ? (
                <img
                  src={`http://localhost:3002/uploads/${bank.bankImage}`}
                  alt={bank.bankName}
                  className="h-24 mx-auto mb-3"
                />
              ) : (
                <div className="text-4xl mb-3">🏦</div>
              )}
              <h3 className="text-lg font-semibold">{bank.bankName}</h3>
              <p className="text-gray-500 text-sm">{bank.bankDescription}</p>

              <button
                onClick={() => applyLoan(bank._id)}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Apply Here
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserBanks;
