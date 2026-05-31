import React from "react";

const Register = () => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Register
      </h2>

      <input
        type="text"
        placeholder="Full Name"
        className="w-full border p-3 rounded mb-4"
      />

      <input
        type="email"
        placeholder="Email"
        className="w-full border p-3 rounded mb-4"
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full border p-3 rounded mb-4"
      />

      <button className="w-full bg-green-600 text-white p-3 rounded">
        Create Account
      </button>
    </div>
  );
};

export default Register;