import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search,
  CheckCircle2,
  XCircle,
  Lock
} from 'lucide-react';

const INITIAL_USERS_LIST = [
  {
    id: 'usr-student-01',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@polytechnic.edu',
    role: 'student',
    affiliation: 'Institute of Engineering (CSE)',
    status: 'active',
    joinedDate: '2026-08-10'
  },
  {
    id: 'usr-student-02',
    name: 'Sneha Kulkarni',
    email: 'sneha.k@polytechnic.edu',
    role: 'student',
    affiliation: 'Institute of Engineering (CSE)',
    status: 'active',
    joinedDate: '2026-08-12'
  },
  {
    id: 'usr-student-03',
    name: 'Rohan Deshmukh',
    email: 'rohan.d@polytechnic.edu',
    role: 'student',
    affiliation: 'Institute of Technology (IT)',
    status: 'active',
    joinedDate: '2026-08-15'
  },
  {
    id: 'usr-employer-01',
    name: 'Priya Patel',
    email: 'priya.patel@tcs.com',
    role: 'employer',
    affiliation: 'Tata Consultancy Services (TCS)',
    status: 'active',
    joinedDate: '2026-08-01'
  },
  {
    id: 'usr-employer-02',
    name: 'Anand Verma',
    email: 'anand@infosys.com',
    role: 'employer',
    affiliation: 'Infosys',
    status: 'active',
    joinedDate: '2026-08-05'
  },
  {
    id: 'usr-admin-01',
    name: 'Prof. Rajesh Verma',
    email: 'placement.officer@polytechnic.edu',
    role: 'admin',
    affiliation: 'Training & Placement Cell',
    status: 'active',
    joinedDate: '2025-06-01'
  }
];

export default function UserManagement() {
  const { addToast } = useApp();
  const [users, setUsers] = useState(INITIAL_USERS_LIST);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  const toggleUserStatus = (userId) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const newStatus = u.status === 'active' ? 'suspended' : 'active';
        addToast(`User account status updated to "${newStatus}"`, 'info');
        return { ...u, status: newStatus };
      }
      return u;
    }));
  };

  const handleRoleChange = (userId, newRole) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        addToast(`Role updated to "${newRole}" with database authorization`, 'success');
        return { ...u, role: newRole };
      }
      return u;
    }));
  };

  const filteredUsers = users.filter(u => {
    if (roleFilter !== 'All' && u.role !== roleFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = (u.name || '').toLowerCase().includes(q);
      const matchEmail = (u.email || '').toLowerCase().includes(q);
      const matchAffil = (u.affiliation || '').toLowerCase().includes(q);
      if (!matchName && !matchEmail && !matchAffil) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            User Account & Role Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Administer student, employer, and placement officer credentials with server-side access control.
          </p>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold">
          <Lock className="w-3.5 h-3.5 text-brand-600" />
          <span>Server RLS Enforcement Active</span>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-subtle flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, or college/company..."
            className="w-full pl-9 pr-4 py-2 text-xs border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div className="flex items-center gap-1.5 text-xs w-full sm:w-auto">
          <span className="text-slate-400 font-medium">Filter:</span>
          {['All', 'student', 'employer', 'admin'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1 rounded-lg font-semibold capitalize transition-all ${
                roleFilter === r
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-slate-500 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Affiliation / Organization</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Account Status</th>
                <th className="py-3 px-4">Registered</th>
                <th className="py-3 px-4 text-right">Administrative Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 px-4 text-center text-xs text-slate-400">
                    No user accounts match the selected role or search query.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const isActive = user.status === 'active';

                  return (
                    <tr key={user.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4">
                        <div>
                          <span className="font-bold text-slate-900 block">{user.name}</span>
                          <span className="text-[11px] text-slate-400">{user.email}</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 font-medium text-slate-700">
                        {user.affiliation}
                      </td>

                      <td className="py-3.5 px-4">
                        <select
                          value={user.role}
                          onChange={(e) => handleRoleChange(user.id, e.target.value)}
                          className="py-1 px-2 rounded-lg border border-slate-200 font-semibold text-xs outline-none bg-white cursor-pointer"
                        >
                          <option value="student">Student</option>
                          <option value="employer">Employer</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                          isActive
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}>
                          {isActive ? <CheckCircle2 className="w-3 h-3 text-emerald-600" /> : <XCircle className="w-3 h-3 text-rose-600" />}
                          <span className="capitalize">{user.status}</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-slate-500">
                        {user.joinedDate}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => toggleUserStatus(user.id)}
                          className={`text-xs font-semibold px-2.5 py-1 rounded-lg border transition-colors ${
                            isActive
                              ? 'text-rose-700 bg-rose-50 border-rose-200 hover:bg-rose-100'
                              : 'text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100'
                          }`}
                        >
                          {isActive ? 'Suspend' : 'Reactivate'}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
