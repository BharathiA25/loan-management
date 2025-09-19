import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

// ✅ Reusable Modal
function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50"
      style={{ animation: "fadeIn 0.3s ease-in-out" }}
    >
      <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>
      <div
        className="relative bg-white rounded-2xl shadow-xl p-6 w-[90%] max-w-md z-10"
        style={{ animation: "scaleIn 0.25s ease-out" }}
      >
        {children}
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
          onClick={onClose}
        >
          ✖
        </button>
      </div>
    </div>
  );
}

function Home() {
  const [loans, setLoans] = useState([]);
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [income, setIncome] = useState("");
  const [result, setResult] = useState("");
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  // ✅ Fetch dynamic loans from backend
  useEffect(() => {
    API.get("/categories/allloans")
      .then((res) => setLoans(res.data))
      .catch((err) => console.error(err.response?.data || err.message));
  }, []);

  // ✅ Click Loan Card
  const handleClick = (loan) => {
    setSelectedLoan(loan);
    setIncome("");
    setResult("");
    setShowModal(true);
  };

  // ✅ Close Modal
  const handleCloseModal = () => {
    setShowModal(false);
    setIncome("");
    setResult("");
  };

  // ✅ Eligibility Check
  const handleCheckEligibility = () => {
    const incomeValue = parseFloat(income);

    if (!selectedLoan) {
      setResult("⚠️ Please select a loan type first.");
      return;
    }

    if (isNaN(incomeValue)) {
      setResult("⚠️ Please enter a valid income.");
    } else if (incomeValue >= 300000) {
      navigate("/user/banks", { state: { loan: selectedLoan } });
      setShowModal(false);
    } else {
      setResult(
        <span className="inline-block bg-red-100 text-red-700 px-3 py-1 rounded-full font-medium">
          ❌ Not Eligible for {selectedLoan.loanName}
        </span>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-900 mb-2">
          Apply for a Loan 🔗 Link
        </h1>
        <p className="text-lg text-gray-600">
          Choose a loan category and check your eligibility instantly.
        </p>
      </div>

      {/* Loan Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {loans.map((loan, index) => (
          <div
            key={index}
            onClick={() => handleClick(loan)}
            className="cursor-pointer rounded-xl p-6 bg-white border shadow-md hover:shadow-lg transform hover:scale-105 transition duration-300 ease-in-out"
          >
            {loan.loanImage ? (
              <img
                src={`http://localhost:3002/uploads/${loan.loanImage}`}
                alt={loan.loanName}
                className="h-32 w-full object-cover rounded-lg mb-4"
              />
            ) : (
              <div className="text-5xl text-center mb-4">💰</div>
            )}
            <h2 className="text-2xl font-semibold text-center text-gray-800">
              {loan.loanName}
            </h2>
            <p className="text-center mt-2 text-gray-600 text-sm">
              Interest: {loan.loanRate}% <br />
              Click to check eligibility.
            </p>
          </div>
        ))}
      </div>

      {/* Modal for Eligibility */}
      <Modal isOpen={showModal} onClose={handleCloseModal}>
        <h2 className="text-xl font-bold mb-4 text-blue-900 text-center">
          Check Eligibility for {selectedLoan?.loanName}
        </h2>
        <label className="block text-gray-700 font-medium mb-2">
          Enter your yearly income (₹):
        </label>
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          placeholder="e.g., 400000"
          className="w-full px-4 py-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleCheckEligibility}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Check Eligibility
        </button>
        {result && <div className="mt-4 text-center">{result}</div>}
      </Modal>
    </div>
  );
}

export default Home;
