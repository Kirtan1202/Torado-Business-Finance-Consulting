import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const ProtectedRoute = ({ children, roles }) => {
  const { token, user, loading } = useAuth();

  if (loading) {
    return <div className="admin-loading-screen">Loading admin panel...</div>;
  }

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  if (roles && user && !roles.includes(user.role)) {
    return <Navigate to="/admin" replace />;
  }

  return children;
};

export default ProtectedRoute;
