import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const SuperAdminRoute = ({ children }) => {
  const { isSuperAdmin, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  return isSuperAdmin ? children : <Navigate to="/dashboard" />;
};

export default SuperAdminRoute;