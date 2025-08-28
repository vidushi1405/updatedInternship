import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';

const PrivateRoute = () => {
    // Get the authentication state from your context
    const { user, loading } = useAuth();

    // While we're checking the auth status, don't render anything
    if (loading) {
        return <div>Loading...</div>; // Or a loading spinner
    }

    // If the user is authenticated (a user object exists), render the child routes
    // using the <Outlet /> component.
    // If not, redirect them to the login page.
    return user ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;