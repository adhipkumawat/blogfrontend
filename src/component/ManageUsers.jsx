import { useEffect, useState } from "react";
import axios from "axios";

function ManageUsers() {
  const [users, setUsers] = useState([]);
   const VITE_SOME_KEY=import.meta.env.VITE_SOME_KEY;
  const role = localStorage.getItem("role");

  useEffect(() => {
    if (role !== "admin") {
      alert("Access denied");
      window.location.href = "/";
    }

    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await axios.get(`${VITE_SOME_KEY}/users`);
    setUsers(res.data);
  };

  const changeRole = async (id, newRole) => {
    await axios.put(
      `${VITE_SOME_KEY}/updateRole/${id}`,
      { newRole },
      {
        headers: {
          role: localStorage.getItem("role"),
        },
      }
    );

    fetchUsers();
  };
const deleteUser = async (id) => {
  const token = localStorage.getItem("token");

  try {
    await axios.delete(
      `${VITE_SOME_KEY}/api/users/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    // update UI
    setUsers(users.filter(u => u._id !== id));

  } catch (err) {
    console.log(err);
    alert("Delete failed ❌");
  }
};
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Title */}
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Manage Users
        </h1>

        {/* Table Header */}
        <div className="grid grid-cols-3 font-semibold text-gray-600 mb-2 px-4">
          <span>Email</span>
          <span>Role</span>
          <span className="text-right">Actions</span>
        </div>

        {/* Users List */}
        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user._id}
              className="bg-white shadow-md rounded-xl p-4 grid grid-cols-3 items-center"
            >
              {/* Email */}
              <p className="text-gray-800 break-words">
                {user.email}
              </p>

              {/* Role */}
              <p className="capitalize font-medium text-gray-600">
                {user.role}
              </p>

              {/* Actions */}
              <div className="flex justify-end gap-2">
  <button
    onClick={() => changeRole(user._id, "admin")}
    className="px-3 py-1 text-sm rounded-lg bg-purple-500 text-white"
  >
    Make Admin
  </button>

  <button
    onClick={() => changeRole(user._id, "user")}
    className="px-3 py-1 text-sm rounded-lg bg-gray-200"
  >
    Make User
  </button>

  <button
    onClick={() => deleteUser(user._id)}
    className="px-3 py-1 text-sm rounded-lg bg-red-500 text-white"
  >
    Delete
  </button>
</div>
              </div>
           
          ))}
        </div>

      </div>
    </div>
  );
}

export default ManageUsers;