import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';
import { FiUsers, FiTrash2, FiShield } from 'react-icons/fi';
import { useAuth } from '../components/AuthContext';

const AdminDashboard = () => {
    const { user: loggedInUser } = useAuth();
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const fetchUsers = async () => {
        try {
            const res = await api.get('/admin/users');
            setUsers(res.data);
        } catch (err) {
            toast.error(err.response?.data?.msg || 'Failed to fetch users.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDeleteUser = async (userId) => {
        if (window.confirm('Are you sure you want to permanently delete this user?')) {
            try {
                await api.delete(`/admin/users/${userId}`);
                setUsers(users.filter(user => user._id !== userId));
                toast.success('User deleted successfully.');
            } catch (err) {
                toast.error('Failed to delete user.');
            }
        }
    };

    // ✅ NEW: This function is called when a Super Admin changes a user's role.
    const handleRoleChange = async (userId, newRole) => {
        try {
            // This calls the backend route we created: PUT /api/superadmin/users/:id/role
            await api.put(`/superadmin/users/${userId}/role`, { role: newRole });
            
            // This updates the UI instantly without needing a page refresh.
            setUsers(users.map(u => (u._id === userId ? { ...u, role: newRole } : u)));
            toast.success("User role updated successfully!");
        } catch (err) {
            toast.error(err.response?.data?.msg || "Failed to update role. You may not have permission.");
        }
    };

    if (isLoading) {
        return <div className="text-center p-10">Loading Admin Panel...</div>;
    }

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <FiShield className="mr-3 text-red-600" />
                Admin Panel - User Management
            </h2>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">Name</th>
                            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">Email</th>
                            <th className="py-3 px-4 text-left text-xs font-semibold text-gray-600 uppercase">Role</th>
                            <th className="py-3 px-4 text-center text-xs font-semibold text-gray-600 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-700">
                        {users.map(user => (
                            <tr key={user._id} className="border-b border-gray-200 hover:bg-gray-50">
                                <td className="py-3 px-4">{user.name}</td>
                                <td className="py-3 px-4">{user.email}</td>
                                <td className="py-3 px-4">
                                    {/* ✅ CHANGED: If you are a superadmin, you'll see a dropdown to change roles. */}
                                    {loggedInUser?.role === 'superadmin' && loggedInUser?._id !== user._id ? (
                                        <select 
                                            value={user.role} 
                                            onChange={(e) => handleRoleChange(user._id, e.target.value)}
                                            className="w-full p-2 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                        >
                                            <option value="user">User</option>
                                            <option value="admin">Admin</option>
                                        </select>
                                    ) : (
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full capitalize ${
                                            user.role === 'admin' || user.role === 'superadmin' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                                        }`}>
                                            {user.role}
                                        </span>
                                    )}
                                </td>
                                <td className="py-3 px-4 text-center">
                                    {loggedInUser && loggedInUser._id !== user._id && (
                                        <button onClick={() => handleDeleteUser(user._id)} className="text-red-500 hover:text-red-700">
                                            <FiTrash2 size={18} />
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;