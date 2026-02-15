import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    UserPlus,
    Search,
    MoreVertical,
    Edit2,
    Trash2,
    Shield,
    Eye,
    Filter,
    Check,
    X
} from 'lucide-react';
import { users } from '../../data/mockData';

const UsersPage = () => {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="space-y-6 animate-slide-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-text">User Management</h1>
                    <p className="text-text-muted mt-1">Add, edit, and manage your organization's employees.</p>
                </div>
                <button className="btn-primary">
                    <UserPlus size={18} />
                    Add New User
                </button>
            </div>

            {/* Grid of User Cards (Mobile) / Table (Desktop) */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {users.map((user, index) => (
                    <motion.div
                        key={user.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="glass-card p-6 relative group"
                    >
                        <button className="absolute top-4 right-4 p-1.5 text-text-muted hover:text-text hover:bg-surface-hover rounded-lg transition-all opacity-0 group-hover:opacity-100">
                            <MoreVertical size={16} />
                        </button>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center text-primary font-bold text-lg border border-primary/20 overflow-hidden relative group-hover:border-primary/50 transition-colors">
                                {user.name.split(' ').map(n => n[0]).join('')}
                                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-text leading-tight">{user.name}</h3>
                                <p className="text-xs text-text-muted">{user.role}</p>
                                <div className={`inline-flex items-center gap-1 mt-2 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${user.status === 'Active' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                                    }`}>
                                    <span className={`w-1 h-1 rounded-full ${user.status === 'Active' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                    {user.status}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3 mb-6">
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-text-muted">Department</span>
                                <span className="text-text font-medium">{user.dept}</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                                <span className="text-text-muted">Email</span>
                                <span className="text-text font-medium truncate ml-4">{user.email}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border/30">
                            <button className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-surface border border-border text-xs font-medium text-text-muted hover:text-text hover:bg-surface-hover transition-all">
                                <Edit2 size={14} />
                                Edit
                            </button>
                            <button className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-red-500/5 border border-red-500/10 text-xs font-medium text-red-400 hover:bg-red-500/10 transition-all">
                                <Trash2 size={14} />
                                Delete
                            </button>
                        </div>
                    </motion.div>
                ))}

                {/* Add Section */}
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center p-8 gap-4 text-text-muted hover:border-primary hover:text-primary transition-all group min-h-[220px]"
                >
                    <div className="w-12 h-12 rounded-full bg-surface-hover flex items-center justify-center group-hover:bg-primary/10 group-hover:scale-110 transition-all">
                        <UserPlus size={24} />
                    </div>
                    <span className="text-sm font-medium">Add New Organization Member</span>
                </motion.button>
            </div>
        </div>
    );
};

export default UsersPage;
