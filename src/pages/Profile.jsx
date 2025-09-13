// src/pages/Profile.jsx
import { useEffect, useState } from "react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [updatedData, setUpdatedData] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    avatar: "",
  });

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setUpdatedData(parsedUser);
    }
  }, []);

  const handleChange = (e) => {
    setUpdatedData({ ...updatedData, [e.target.name]: e.target.value });
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUpdatedData({ ...updatedData, avatar: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setUser(updatedData);
    localStorage.setItem("user", JSON.stringify(updatedData));
    setIsEditing(false);
  };

  if (!user) {
    return (
      <div className="p-6 text-center">
        <h1 className="text-2xl font-bold text-indigo-600 mb-4">My Profile</h1>
        <p className="text-gray-600">No user data found. Please log in.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-indigo-600 mb-6">My Profile</h1>

      <div className="bg-white shadow-md rounded-lg p-6 space-y-6">
        {/* Avatar */}
        <div className="flex flex-col items-center">
          <img
            src={updatedData.avatar || "https://via.placeholder.com/150"}
            alt="Avatar"
            className="w-24 h-24 rounded-full object-cover border border-gray-300 mb-3"
          />
          {isEditing && (
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="text-sm"
            />
          )}
        </div>

        {/* Editable fields */}
        <div>
          <label className="block font-semibold text-gray-800">Full Name</label>
          {isEditing ? (
            <input
              type="text"
              name="name"
              value={updatedData.name}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-400"
            />
          ) : (
            <p className="text-gray-600">{user.name || "N/A"}</p>
          )}
        </div>

        <div>
          <label className="block font-semibold text-gray-800">Username</label>
          {isEditing ? (
            <input
              type="text"
              name="username"
              value={updatedData.username}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-400"
            />
          ) : (
            <p className="text-gray-600">{user.username || "N/A"}</p>
          )}
        </div>

        <div>
          <label className="block font-semibold text-gray-800">Email</label>
          {isEditing ? (
            <input
              type="email"
              name="email"
              value={updatedData.email}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-400"
            />
          ) : (
            <p className="text-gray-600">{user.email || "N/A"}</p>
          )}
        </div>

        <div>
          <label className="block font-semibold text-gray-800">Phone</label>
          {isEditing ? (
            <input
              type="tel"
              name="phone"
              value={updatedData.phone}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-400"
            />
          ) : (
            <p className="text-gray-600">{user.phone || "N/A"}</p>
          )}
        </div>

        {/* Action Buttons */}
        {isEditing ? (
          <div className="flex justify-end gap-3 mt-4">
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Save
            </button>
          </div>
        ) : (
          <div className="flex justify-end mt-4">
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Edit Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
