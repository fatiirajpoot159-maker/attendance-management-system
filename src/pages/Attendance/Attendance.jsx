import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Search,
    Filter,
    Download,
    Calendar as CalendarIcon,
    CheckCircle2,
    XCircle,
    Clock,
    ExternalLink,
    ChevronDown,
    MoreHorizontal
} from 'lucide-react';
import { users } from '../../data/mockData';

const Attendance = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDept, setSelectedDept] = useState('All Departments');

    return (
        <div className="space-y-6 animate-slide-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-text">Attendance Tracking</h1>
                    <p className="text-text-muted mt-1">Manage and monitor daily attendance records.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="bg-surface border border-border px-4 py-2 rounded-lg flex items-center gap-2 text-sm text-text-muted hover:text-text transition-colors">
                        <Download size={16} />
                        <span>Export CSV</span>
                    </button>
                    <button className="btn-primary">
                        Mark Bulk Attendance
                    </button>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="glass-card p-4 flex flex-col md:flex-row items-center gap-4">
                <div className="relative flex-1 w-full">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        className="input-field pl-10 h-10 text-sm"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-48">
                        <select
                            className="input-field h-10 text-sm appearance-none pr-10"
                            value={selectedDept}
                            onChange={(e) => setSelectedDept(e.target.value)}
                        >
                            <option>All Departments</option>
                            <option>Engineering</option>
                            <option>Design</option>
                            <option>Marketing</option>
                            <option>Sales</option>
                        </select>
                        <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
                    </div>
                    <div className="bg-surface border border-border px-4 py-2 rounded-lg flex items-center gap-2 text-sm text-text-muted cursor-pointer hover:bg-surface-hover">
                        <CalendarIcon size={16} />
                        <span>Aug 12, 2024</span>
                    </div>
                </div>
            </div>

            {/* Attendance Table */}
            <div className="glass-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-border/50 bg-surface/30">
                                <th className="px-6 py-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Employee</th>
                                <th className="px-6 py-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Department</th>
                                <th className="px-6 py-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Check In</th>
                                <th className="px-6 py-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-text-muted uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/30">
                            {users.map((user, index) => (
                                <motion.tr
                                    key={user.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="hover:bg-surface-hover/30 transition-colors group"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center text-xs font-bold text-primary">
                                                {user.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-text">{user.name}</p>
                                                <p className="text-xs text-text-muted">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-text-muted">{user.dept}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="text-sm text-text">09:{15 + index} AM</span>
                                            <span className="text-[10px] text-text-muted">On Time</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${index % 4 === 0 ? 'bg-green-500/10 text-green-500' :
                                                index % 4 === 1 ? 'bg-amber-500/10 text-amber-500' :
                                                    index % 4 === 2 ? 'bg-blue-500/10 text-blue-500' :
                                                        'bg-red-500/10 text-red-500'
                                            }`}>
                                            {index % 4 === 0 && <CheckCircle2 size={12} />}
                                            {index % 4 === 1 && <Clock size={12} />}
                                            {index % 4 === 2 && <ExternalLink size={12} />}
                                            {index % 4 === 3 && <XCircle size={12} />}
                                            {index % 4 === 0 ? 'Present' : index % 4 === 1 ? 'Late' : index % 4 === 2 ? 'On Leave' : 'Absent'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 text-text-muted hover:text-text hover:bg-surface-hover rounded-lg transition-all">
                                            <MoreHorizontal size={18} />
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Skeleton */}
                <div className="px-6 py-4 border-t border-border/30 flex items-center justify-between bg-surface/10">
                    <p className="text-xs text-text-muted">Showing <span className="text-text font-medium">1-10</span> of <span className="text-text font-medium">1,284</span></p>
                    <div className="flex items-center gap-2">
                        <button className="px-3 py-1.5 rounded-lg border border-border text-xs text-text-muted hover:bg-surface-hover disabled:opacity-50">Previous</button>
                        <button className="px-3 py-1.5 rounded-lg border border-border text-xs text-text-muted hover:bg-surface-hover">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Attendance;
