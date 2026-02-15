import React from 'react';
import { motion } from 'framer-motion';
import {
    Users,
    UserCheck,
    UserX,
    BarChart3,
    TrendingUp,
    Clock,
    ArrowUpRight,
    ArrowDownRight,
    MoreVertical
} from 'lucide-react';
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    BarChart,
    Bar,
    Cell,
    PieChart,
    Pie
} from 'recharts';
import { stats, attendanceTrend, departmentAttendance, recentActivity } from '../../data/mockData';

const StatCard = ({ item, index }) => {
    const Icon = { Users, UserCheck, UserX, BarChart: BarChart3 }[item.icon];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 group hover:border-primary/50 transition-all cursor-pointer"
        >
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl bg-surface-hover text-text-muted group-hover:text-primary group-hover:bg-primary/10 transition-colors`}>
                    <Icon size={24} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${item.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                    {item.change.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {item.change}
                </div>
            </div>
            <div>
                <h3 className="text-text-muted text-sm font-medium mb-1">{item.label}</h3>
                <p className="text-2xl font-bold text-text">{item.value}</p>
            </div>
        </motion.div>
    );
};

const Dashboard = () => {
    return (
        <div className="space-y-8 animate-slide-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-text">Welcome back, Admin!</h1>
                    <p className="text-text-muted mt-1">Here's what's happening with your attendance system today.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="bg-surface border border-border px-4 py-2 rounded-lg flex items-center gap-2 text-sm text-text-muted">
                        <Calendar size={16} />
                        <span>Aug 12, 2024</span>
                    </div>
                    <button className="btn-primary">
                        Export Overview
                    </button>
                </div>
            </div>

            {/* KPI Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((item, index) => (
                    <StatCard key={index} item={item} index={index} />
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Attendance Trend Chart */}
                <div className="lg:col-span-2 glass-card p-6">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-lg font-bold text-text">Attendance Trend</h2>
                            <p className="text-xs text-text-muted">Daily attendance rate for the past week</p>
                        </div>
                        <select className="bg-surface-hover border-none text-xs text-text-muted px-3 py-1.5 rounded-lg focus:ring-1 focus:ring-primary/30">
                            <option>Last 7 Days</option>
                            <option>Last 30 Days</option>
                        </select>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={attendanceTrend}>
                                <defs>
                                    <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                                <XAxis
                                    dataKey="date"
                                    stroke="#71717a"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    stroke="#71717a"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(value) => `${value}%`}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px' }}
                                    itemStyle={{ color: '#fafafa' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="rate"
                                    stroke="#6366f1"
                                    strokeWidth={2}
                                    fillOpacity={1}
                                    fill="url(#colorRate)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Department Distribution */}
                <div className="glass-card p-6">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-lg font-bold text-text">Late Arrivals</h2>
                        <MoreVertical size={18} className="text-text-muted cursor-pointer" />
                    </div>
                    <div className="flex flex-col items-center justify-center h-[250px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={[
                                        { name: 'On Time', value: 85, color: '#10b981' },
                                        { name: 'Late', value: 10, color: '#f59e0b' },
                                        { name: 'Absent', value: 5, color: '#ef4444' }
                                    ]}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {[0, 1, 2].map((index) => (
                                        <Cell key={index} fill={['#10b981', '#f59e0b', '#ef4444'][index]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '12px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                            <p className="text-2xl font-bold text-text">92%</p>
                            <p className="text-[10px] text-text-muted uppercase">Avg Rate</p>
                        </div>
                    </div>
                    <div className="mt-4 space-y-3">
                        {[
                            { label: 'On Time', value: '85%', color: 'bg-green-500' },
                            { label: 'Late', value: '10%', color: 'bg-amber-500' },
                            { label: 'Absent', value: '5%', color: 'bg-red-500' },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2 text-text-muted">
                                    <div className={`w-2 h-2 rounded-full ${item.color}`}></div>
                                    <span>{item.label}</span>
                                </div>
                                <span className="text-text font-medium">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity */}
                <div className="glass-card p-6 lg:col-span-1">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-text">Recent Activity</h2>
                        <button className="text-xs text-primary hover:underline">View All</button>
                    </div>
                    <div className="space-y-6">
                        {recentActivity.map((activity) => (
                            <div key={activity.id} className="flex gap-4">
                                <div className={`min-w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold border ${activity.type === 'present' ? 'bg-green-500/10 text-green-500 border-green-500/20' :
                                        activity.type === 'late' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                                            activity.type === 'absent' ? 'bg-red-500/10 text-red-500 border-red-500/20' :
                                                'bg-blue-500/10 text-blue-500 border-blue-500/20'
                                    }`}>
                                    {activity.user.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-text truncate">
                                        {activity.user} <span className="text-text-muted font-normal">was</span> <span className={`${activity.type === 'present' ? 'text-green-500' :
                                                activity.type === 'late' ? 'text-amber-500' :
                                                    'text-red-500'
                                            }`}>{activity.action.split(' ')[1]}</span>
                                    </p>
                                    <p className="text-xs text-text-muted flex items-center gap-1 mt-0.5">
                                        <Clock size={12} /> {activity.time}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Department Performance */}
                <div className="glass-card p-6 lg:col-span-2">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-text">Department Performance</h2>
                        <TrendingUp size={18} className="text-primary" />
                    </div>
                    <div className="space-y-5">
                        {departmentAttendance.map((dept, i) => (
                            <div key={i} className="space-y-2">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="font-medium text-text">{dept.name}</span>
                                    <span className="text-text-muted">{dept.present} / {dept.total} Present</span>
                                </div>
                                <div className="h-2 w-full bg-surface-hover rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(dept.present / dept.total) * 100}%` }}
                                        transition={{ duration: 1, delay: i * 0.1 }}
                                        className={`h-full rounded-full ${(dept.present / dept.total) > 0.9 ? 'bg-primary' :
                                                (dept.present / dept.total) > 0.8 ? 'bg-secondary' : 'bg-amber-500'
                                            }`}
                                    ></motion.div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
const Calendar = ({ size }) => <Clock size={size} />; // Placeholder as Calendar icon was used incorrectly in one spot
