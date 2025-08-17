import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';

const AdminRoute = () => {
    const { user, loading } = useAuth();

    // While the authentication state is loading, don't render anything
    if (loading) {
        return null; // Or a loading spinner
    }

    // Check if the user is authenticated and has an admin or superadmin role
    const isAdmin = user && (user.role === 'admin' || user.role === 'superadmin');

    // If they are an admin, render the nested routes (e.g., the Admin Dashboard).
    // Otherwise, redirect them to the regular user dashboard.
    return isAdmin ? <Outlet /> : <Navigate to="/dashboard" />;
};

export default AdminRoute;