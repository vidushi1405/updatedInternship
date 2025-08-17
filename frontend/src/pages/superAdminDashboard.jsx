import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';
import { FiUsers, FiTrash2, FiShield } from 'react-icons/fi';

const SuperAdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/api/superadmin/users');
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
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await api.delete(`/api/superadmin/users/${userId}`);
        setUsers(users.filter(user => user._id !== userId));
        toast.success('User deleted successfully.');
      } catch (err) {
        toast.error('Failed to delete user.');
      }
    }
  };

  const handleRoleChange = async (userId, role) => {
    try {
      await api.put(`/api/superadmin/users/${userId}/role`, { role });
      const updatedUsers = users.map(user =>
        user._id === userId ? { ...user, role } : user
      );
      setUsers(updatedUsers);
      toast.success('User role updated successfully.');
    } catch (err) {
      toast.error('Failed to update user role.');
    }
  };


  if (isLoading) {
    return <div className="text-center p-10">Loading Super Admin Panel...</div>;
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <FiShield className="mr-3 text-red-600" />
        Super Admin - User and Admin Management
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
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user._id, e.target.value)}
                    className="p-2 border rounded"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                    <option value="superadmin">Super Admin</option>
                  </select>
                </td>
                <td className="py-3 px-4 text-center">
                  {user.role !== 'superadmin' && (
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

export default SuperAdminDashboard;