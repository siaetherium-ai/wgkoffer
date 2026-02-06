
import React, { useState, useEffect } from 'react';
import { StorageService } from '../../services/storage';
import { Profile } from '../../types';
import { Search, Shield, Ban, UserCheck, CheckCircle } from 'lucide-react';

export const AdminUsers = () => {
  const [users, setUsers] = useState<Profile[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  const refreshUsers = () => {
    setUsers(StorageService.getUsers());
  };

  useEffect(() => {
    refreshUsers();
  }, []);

  const handleRoleChange = (userId: string, newRole: string) => {
    if (confirm(`¿Cambiar rol a ${newRole}?`)) {
        StorageService.updateUser(userId, { role: newRole as any });
        refreshUsers();
    }
  };

  const toggleVerification = (userId: string, currentStatus: boolean) => {
      StorageService.updateUser(userId, { verified: !currentStatus });
      refreshUsers();
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = (user.full_name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          user.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="animate-fade-in pb-12">
        <div className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-3xl font-display font-bold uppercase text-gray-900">Usuarios</h1>
                <p className="text-gray-500 text-sm">Gestión de roles y permisos.</p>
            </div>
            <div className="bg-white border p-1 rounded-lg flex gap-2">
                <span className="px-3 py-1 text-xs font-bold text-gray-500">Total: {users.length}</span>
            </div>
        </div>

        {/* Toolbar */}
        <div className="bg-white rounded-t-lg border border-gray-200 p-4 flex gap-4">
            <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                    type="text" 
                    placeholder="Buscar usuario..." 
                    className="w-full pl-9 pr-4 py-2 border rounded text-sm focus:outline-none focus:border-black"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>
            <select 
                className="border rounded px-4 py-2 text-sm bg-white"
                value={roleFilter}
                onChange={e => setRoleFilter(e.target.value)}
            >
                <option value="all">Todos los Roles</option>
                <option value="admin">Admins</option>
                <option value="verified_buyer">Verificados</option>
                <option value="user">Usuarios</option>
            </select>
        </div>

        {/* Table */}
        <div className="bg-white border-x border-b border-gray-200 rounded-b-lg overflow-hidden">
            <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-200 text-xs text-gray-500 uppercase">
                    <tr>
                        <th className="p-4">Usuario</th>
                        <th className="p-4">Info</th>
                        <th className="p-4">Rol</th>
                        <th className="p-4">Verificación</th>
                        <th className="p-4">Puntos</th>
                        <th className="p-4 text-right">Acciones</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {filteredUsers.map(user => (
                        <tr key={user.id} className="hover:bg-gray-50">
                            <td className="p-4">
                                <div className="flex items-center gap-3">
                                    <img src={user.avatar_url || 'https://via.placeholder.com/40'} className="w-10 h-10 rounded-full object-cover" />
                                    <div>
                                        <div className="font-bold text-sm text-gray-900">{user.full_name}</div>
                                        <div className="text-xs text-gray-500">@{user.username}</div>
                                    </div>
                                </div>
                            </td>
                            <td className="p-4">
                                <div className="text-xs text-gray-600 space-y-1">
                                    <div>{user.email}</div>
                                    <div>ID: {user.id.substring(0,8)}</div>
                                </div>
                            </td>
                            <td className="p-4">
                                <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase ${
                                    user.role === 'super_admin' ? 'bg-purple-100 text-purple-700' :
                                    user.role === 'admin' ? 'bg-blue-100 text-blue-700' :
                                    'bg-gray-100 text-gray-600'
                                }`}>
                                    {user.role.replace('_', ' ')}
                                </span>
                            </td>
                            <td className="p-4">
                                <button 
                                    onClick={() => toggleVerification(user.id, user.verified)}
                                    className={`flex items-center gap-1 text-xs font-bold border px-2 py-1 rounded transition-colors ${
                                        user.verified 
                                        ? 'border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100' 
                                        : 'border-gray-200 text-gray-400 hover:bg-gray-100'
                                    }`}
                                >
                                    <CheckCircle size={12} /> {user.verified ? 'Verificado' : 'No Verif.'}
                                </button>
                            </td>
                            <td className="p-4">
                               <span className="font-mono text-sm">{user.points.toLocaleString()}</span>
                            </td>
                            <td className="p-4 text-right">
                                <div className="flex justify-end gap-2">
                                    <button 
                                        onClick={() => handleRoleChange(user.id, 'admin')}
                                        className="p-1.5 hover:bg-blue-50 text-blue-600 rounded"
                                        title="Promover a Admin"
                                    >
                                        <Shield size={16} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  );
};
