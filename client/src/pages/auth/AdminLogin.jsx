import React from "react";

const AdminLogin = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Admin Login
      </h2>

      <input
        type="email"
        placeholder="Admin Email"
        className="w-full border p-3 rounded mb-4"
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border p-3 rounded mb-4"
      />

      <button className="w-full bg-red-600 text-white p-3 rounded">
        Login
      </button>
    </div>
  );
};

export default AdminLogin;