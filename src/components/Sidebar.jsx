import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    UserCheck,
    Users,
    BarChart3,
    Calendar,
    Bell,
    Settings,
    LogOut,
    Building2,
    History,
    HelpCircle,
    Menu,
    ChevronLeft
} from 'lucide-react';
import { motion } from 'framer-motion';

const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/attendance', icon: UserCheck, label: 'Attendance' },
    { path: '/users', icon: Users, label: 'Users' },
    { path: '/departments', icon: Building2, label: 'Departments' },
    { path: '/calendar', icon: Calendar, label: 'Calendar' },
    { path: '/reports', icon: BarChart3, label: 'Reports' },
    { path: '/activities', icon: History, label: 'Activity Logs' },
    { path: '/notifications', icon: Bell, label: 'Notifications' },
    { path: '/settings', icon: Settings, label: 'Settings' },
    { path: '/help', icon: HelpCircle, label: 'Help & Docs' },
];

const Sidebar = ({ isOpen, toggleSidebar, onLogout }) => {
    return (
        <aside
            className={`fixed top-0 left-0 h-full z-40 transition-all duration-300 ease-in-out glass-panel ${isOpen ? 'w-64' : 'w-20'
                }`}
        >
            <div className="flex flex-col h-full p-4">
                {/* Logo Section */}
                <div className="flex items-center gap-3 mb-10 px-2 overflow-hidden">
                    <div className="min-w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30">
                        <span className="font-bold text-xl">A</span>
                    </div>
                    {isOpen && (
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="font-bold text-xl text-text whitespace-nowrap"
                        >
                            AMS Portal
                        </motion.span>
                    )}
                </div>

                {/* Navigation Items */}
                <nav className="flex-1 space-y-1 overflow-y-auto no-scrollbar">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-4 px-3 py-3 rounded-xl transition-all duration-200 group relative ${isActive
                                    ? 'bg-primary/20 text-primary border border-primary/20 shadow-sm'
                                    : 'text-text-muted hover:bg-surface-hover hover:text-text'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <item.icon size={22} className={isActive ? 'text-primary' : 'group-hover:scale-110 transition-transform'} />
                                    {isOpen && (
                                        <motion.span
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="font-medium whitespace-nowrap"
                                        >
                                            {item.label}
                                        </motion.span>
                                    )}
                                    {isActive && <div className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"></div>}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                {/* Logout Section */}
                <div className="pt-4 border-t border-border/50">
                    <button
                        onClick={onLogout}
                        className="flex items-center gap-4 w-full px-3 py-3 rounded-xl text-text-muted hover:bg-red-500/10 hover:text-red-400 transition-all group"
                    >
                        <LogOut size={22} className="group-hover:rotate-12 transition-transform" />
                        {isOpen && (
                            <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="font-medium whitespace-nowrap"
                            >
                                Sign Out
                            </motion.span>
                        )}
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
