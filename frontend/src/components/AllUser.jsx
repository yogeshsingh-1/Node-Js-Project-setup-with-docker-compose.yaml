import React, { useEffect, useState } from "react";
import axios from "axios";

const AllUser = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/v1/allUser", {
        withCredentials: true,
      });
      setUsers(res.data);
    } catch (err) {
      console.error("API error:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUpdate = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) => (u._id === updatedUser._id ? updatedUser : u))
    );
    setEditingUser(null);
  };

  const handleDelete = async (userId) => {
    if (!window.confirm("Are you sure to delete this user?")) return;
    try {
      await axios.delete(`http://localhost:8080/api/v1/delete/${userId}`, {
        withCredentials: true,
      });
      setUsers((prev) => prev.filter((u) => u._id !== userId));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };
  const downloadPDF = () => {
    window.open("http://localhost:8080/api/v1/download-pdf", "_blank");
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-lg font-semibold">Admin Panel - Users</h1>
        <button
          onClick={downloadPDF}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Download PDF
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="table-auto w-full border border-gray-300 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-2 py-1">S.no</th>
              <th className="border px-2 py-1">Name</th>
              <th className="border px-2 py-1">Mobile</th>
              <th className="border px-2 py-1">Email</th>
              <th className="border px-2 py-1">Image</th>
              <th className="border px-2 py-1">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user._id}>
                <td className="border px-2 py-1 text-center">{index + 1}</td>
                <td className="border px-2 py-1">{user.name}</td>
                <td className="border px-2 py-1">{user.mobile}</td>
                <td className="border px-2 py-1 text-blue-500 underline">
                  <a href={`mailto:${user.email}`}>{user.email}</a>
                </td>
                <td className="border px-2 py-1 text-center">
                  <img
                    src={`http://localhost:8080/uploads/${user.image}`}
                    alt={user.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                </td>
                <td className="border px-2 py-1 text-center">
                  <button
                    onClick={() => setEditingUser(user)}
                    className="mr-2 hover:underline"
                  >
                    Edit
                  </button>
                  |
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="ml-2 hover:underline text-red-500"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingUser && (
        <EditUserModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
          onSave={handleUpdate}
        />
      )}
    </div>
  );
};

const EditUserModal = ({ user, onClose, onSave }) => {
  const [formData, setFormData] = useState({ ...user });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.put(
        `http://localhost:8080/api/v1/update/${user._id}`,
        formData,
        { withCredentials: true }
      );
      onSave(res.data.user || res.data); // backend ke hisab se
      onClose(); // modal close
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-96 p-6">
        <h2 className="text-lg font-semibold mb-4">Edit User</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            name="name"
            value={formData.name || ""}
            onChange={handleChange}
            placeholder="Name"
            className="w-full border px-3 py-2 rounded"
          />
          <input
            type="number"
            name="mobile"
            value={formData.mobile || ""}
            onChange={handleChange}
            placeholder="Mobile"
            className="w-full border px-3 py-2 rounded"
          />
          <input
            type="text"
            name="state"
            value={formData.state || ""}
            onChange={handleChange}
            placeholder="State"
            className="w-full border px-3 py-2 rounded"
          />
          <input
            type="text"
            name="city"
            value={formData.city || ""}
            onChange={handleChange}
            placeholder="City"
            className="w-full border px-3 py-2 rounded"
          />
          <textarea
            name="description"
            value={formData.description || ""}
            onChange={handleChange}
            placeholder="Description"
            className="w-full border px-3 py-2 rounded"
          />

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AllUser;
