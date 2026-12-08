import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  // Get the object you saved during login
  const userAuth = JSON.parse(localStorage.getItem('userAuth'));

  // Check if the user is logged in and has a token
  const isAuthenticated = userAuth?.isLogin && userAuth?.token;

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
