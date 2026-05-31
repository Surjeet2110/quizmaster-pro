import React from "react";
import { Outlet, Navigate } from "react-router-dom";

const AdminRoute = () => {
  const isAdmin = true;

  return isAdmin ? <Outlet /> : <Navigate to="/" />;
};

export default AdminRoute;