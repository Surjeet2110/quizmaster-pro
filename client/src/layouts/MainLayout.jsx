import React from "react";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-xl font-bold">QuizMaster Pro</h1>
      </header>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;