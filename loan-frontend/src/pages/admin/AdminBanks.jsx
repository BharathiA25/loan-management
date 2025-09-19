import React, { useEffect, useState } from "react";
import API from "../../api";

const AdminBanks = () => {
  const [banks, setBanks] = useState([]);
  const [form, setForm] = useState({
    bankName: "",
    bankDescription: "",
    bankImage: null,
  });
  const [editingId, setEditingId] = useState(null);

  // Fetch banks
  const fetchBanks = async () => {
    try {
      const res = await API.get("/bank/all");
      setBanks(res.data);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  useEffect(() => {
    fetchBanks();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setForm({ ...form, [name]: files[0] });
    else setForm({ ...form, [name]: value });
  };

  // Submit create or update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("bankName", form.bankName);
      formData.append("bankDescription", form.bankDescription);
      if (form.bankImage) formData.append("bankImage", form.bankImage);

     if (editingId) {
          await API.put(`/bank/admin/${editingId}`, formData, {
           headers: { "Content-Type": "multipart/form-data" },
        });
        alert("✅ Bank updated successfully");
        }    
        else {
            await API.post("/bank/admin", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
          alert("✅ Bank created successfully");
}


      setForm({ bankName: "", bankDescription: "", bankImage: null });
      setEditingId(null);
      fetchBanks();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  const handleEdit = (bank) => {
  setEditingId(bank._id);
  setForm({
    bankName: bank.bankName,
    bankDescription: bank.bankDescription,
    bankImage: bank.bankImage || null, // keep existing image reference
  });
};

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await API.delete(`/bank/admin/${id}`);
      alert("🗑️ Bank deleted");
      fetchBanks();
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Title */}
      <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
        Admin - Manage Banks
      </h2>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-xl p-6 mb-10 space-y-4 max-w-2xl mx-auto"
      >
        <input
          type="text"
          name="bankName"
          placeholder="Bank Name"
          value={form.bankName}
          onChange={handleChange}
          required
          className="border rounded-lg p-2 w-full focus:ring focus:ring-blue-300"
        />
        <textarea
          name="bankDescription"
          placeholder="Description"
          value={form.bankDescription}
          onChange={handleChange}
          required
          className="border rounded-lg p-2 w-full focus:ring focus:ring-blue-300"
        />
        <input
          type="file"
          name="bankImage"
          onChange={handleChange}
          className="border rounded-lg p-2 w-full"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition w-full"
        >
          {editingId ? "Update Bank" : "Add Bank"}
        </button>
      </form>

      {/* Bank List */}
      <h3 className="text-xl font-semibold mb-4">All Banks</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {banks.map((bank) => (
          <div
            key={bank._id}
            className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition"
          >
            {bank.bankImage && (
              <img
                src={`http://localhost:3002/uploads/${bank.bankImage}`}
                alt={bank.bankName}
                className="h-32 w-full object-contain mb-3"
              />
            )}
            <h4 className="text-lg font-bold">{bank.bankName}</h4>
            <p className="text-sm text-gray-600 mt-1">{bank.bankDescription}</p>
            <div className="flex justify-between mt-4">
              <button
                onClick={() => handleEdit(bank)}
                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(bank._id)}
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

export default AdminBanks;
