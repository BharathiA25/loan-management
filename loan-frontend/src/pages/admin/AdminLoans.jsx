import React, { useEffect, useState } from "react";
import API from "../../api";

const AdminLoans = () => {
  const [loans, setLoans] = useState([]);
  const [form, setForm] = useState({
    loanName: "",
    loanRate: "",
    description: "",
    loanImage: null,
  });
  const [editingId, setEditingId] = useState(null);

  const fetchLoans = async () => {
    try {
      const res = await API.get("/categories/allloans");
      setLoans(res.data);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  useEffect(() => {
    fetchLoans();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setForm({ ...form, [name]: files[0] });
    else setForm({ ...form, [name]: value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const formData = new FormData();
    formData.append("loanName", form.loanName);
    formData.append("loanRate", form.loanRate);
    formData.append("description", form.description);

    if (form.loanImage && form.loanImage instanceof File) {
      formData.append("loanImage", form.loanImage);
    }

    if (editingId) {
      await API.put(`/categories/admin/categories/${editingId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Loan updated successfully");
    } else {
      await API.post("/categories/admin/categories", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Loan created successfully");
    }

    setForm({ loanName: "", loanRate: "", description: "", loanImage: null });
    setEditingId(null);
    fetchLoans();
  } catch (err) {
    alert(err.response?.data?.message || err.message);
  }
};


const handleEdit = (loan) => {
  setEditingId(loan._id);
  setForm({
    loanName: loan.loanName,
    loanRate: loan.loanRate,
    description: loan.description,
    loanImage: loan.loanImage || null, // keep current image reference
  });
};

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await API.delete(`/categories/admin/categories/${id}`);
      alert("🗑️ Loan deleted");
      fetchLoans();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Title */}
      <h2 className="text-2xl font-bold mb-6 text-center text-green-700">
        Admin - Manage Loan Categories
      </h2>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-xl p-6 mb-10 space-y-4 max-w-2xl mx-auto"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="loanName"
            placeholder="Loan Name"
            value={form.loanName}
            onChange={handleChange}
            required
            className="border rounded-lg p-2 focus:ring focus:ring-green-300"
          />
          <input
            type="number"
            name="loanRate"
            placeholder="Loan Rate (%)"
            value={form.loanRate}
            onChange={handleChange}
            required
            className="border rounded-lg p-2 focus:ring focus:ring-green-300"
          />
        </div>
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border rounded-lg p-2 w-full focus:ring focus:ring-green-300"
        />
        <input
          type="file"
          name="loanImage"
          onChange={handleChange}
          className="border rounded-lg p-2 w-full"
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition w-full"
        >
          {editingId ? "Update Loan" : "Add Loan"}
        </button>
      </form>

      {/* Loan List */}
      <h3 className="text-xl font-semibold mb-4">All Loans</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {loans.map((loan) => (
          <div
            key={loan._id}
            className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition"
          >
            {loan.loanImage && (
              <img
                src={`http://localhost:3002/uploads/${loan.loanImage}`}
                alt={loan.loanName}
                className="h-32 w-full object-contain mb-3"
              />
            )}
            <h4 className="text-lg font-bold">{loan.loanName}</h4>
            <p className="text-gray-600">Rate: {loan.loanRate}%</p>
            <p className="text-sm text-gray-500 mt-1">{loan.description}</p>
            <div className="flex justify-between mt-4">
              <button
                onClick={() => handleEdit(loan)}
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(loan._id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminLoans;
