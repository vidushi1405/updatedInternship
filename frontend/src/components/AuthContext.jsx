import React, { createContext, useState, useContext, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import api from '../api/axios';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    // --- Authentication State ---
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(() => localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    // --- Shared Data State ---
    const [excelData, setExcelData] = useState([]);
    const [columnHeaders, setColumnHeaders] = useState([]);
    const [fileName, setFileName] = useState('');

    useEffect(() => {
        if (token) {
            try {
                const decoded = jwtDecode(token);
                if (Date.now() >= decoded.exp * 1000) {
                    localStorage.removeItem('token');
                    setUser(null);
                    setToken(null);
                } else {
                    setUser(decoded.user);
                    api.defaults.headers.common['x-auth-token'] = token;
                }
            } catch (e) {
                localStorage.removeItem('token');
                setUser(null);
                setToken(null);
            }
        }
        setLoading(false);
    }, [token]);

    // ✅ UPDATED LOGIN FUNCTION
    // It now accepts the user object directly from the API response,
    // which is more efficient than decoding the token again.
    const login = (userData, newToken) => {
        localStorage.setItem('token', newToken);
        setUser(userData); // Use the user object directly
        setToken(newToken);
        api.defaults.headers.common['x-auth-token'] = newToken;
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        setToken(null);
        setExcelData([]);
        setColumnHeaders([]);
        setFileName('');
        delete api.defaults.headers.common['x-auth-token'];
    };

    const value = {
        user,
        token,
        login,
        logout,
        loading,
        isAuthenticated: !!token,
        excelData,
        setExcelData,
        columnHeaders,
        setColumnHeaders,
        fileName,
        setFileName,
        isAdmin: user?.role === 'admin' || user?.role === 'superadmin',
        isSuperAdmin: user?.role === 'superadmin',
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

