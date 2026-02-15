export const stats = [
    { label: 'Total Users', value: '1,284', change: '+12%', icon: 'Users' },
    { label: 'Present Today', value: '1,156', change: '92%', icon: 'UserCheck' },
    { label: 'Absent Today', value: '128', change: '8%', icon: 'UserX' },
    { label: 'Attendance Rate', value: '94.2%', change: '+2.4%', icon: 'BarChart' },
];

export const attendanceTrend = [
    { date: 'Mon', rate: 92 },
    { date: 'Tue', rate: 94 },
    { date: 'Wed', rate: 91 },
    { date: 'Thu', rate: 95 },
    { date: 'Fri', rate: 93 },
    { date: 'Sat', rate: 85 },
    { date: 'Sun', rate: 88 },
];

export const departmentAttendance = [
    { name: 'Engineering', present: 450, total: 480 },
    { name: 'Design', present: 120, total: 130 },
    { name: 'Marketing', present: 85, total: 100 },
    { name: 'Sales', present: 210, total: 240 },
    { name: 'HR', present: 45, total: 50 },
];

export const recentActivity = [
    { id: 1, user: 'Ahmed Khan', action: 'Marked Present', time: '2 mins ago', type: 'present' },
    { id: 2, user: 'Sara Williams', action: 'Requested Leave', time: '15 mins ago', type: 'leave' },
    { id: 3, user: 'John Doe', action: 'Late Arrival (15m)', time: '1 hour ago', type: 'late' },
    { id: 4, user: 'Maria Garcia', action: 'Marked Absent', time: '2 hours ago', type: 'absent' },
    { id: 5, user: 'Zubair Raza', action: 'Marked Present', time: '3 hours ago', type: 'present' },
];

export const users = [
    { id: 1, name: 'Ahmed Khan', email: 'ahmed@example.com', dept: 'Engineering', status: 'Active', role: 'Developer' },
    { id: 2, name: 'Sara Williams', email: 'sara@example.com', dept: 'Design', status: 'Active', role: 'Lead Designer' },
    { id: 3, name: 'John Doe', email: 'john@example.com', dept: 'Engineering', status: 'Active', role: 'Senior Dev' },
    { id: 4, name: 'Maria Garcia', email: 'maria@example.com', dept: 'Marketing', status: 'Inactive', role: 'Manager' },
    { id: 5, name: 'Zubair Raza', email: 'zubair@example.com', dept: 'Engineering', status: 'Active', role: 'Intern' },
];

export const notifications = [
    { id: 1, title: 'Check-in Warning', message: 'Ahmed Khan checked in 20 minutes late.', time: '10:15 AM', read: false },
    { id: 2, title: 'New Leave Request', message: 'Sara Williams requested 2 days leave.', time: '09:30 AM', read: false },
    { id: 3, title: 'System Update', message: 'Attendance report for July is now available.', time: 'Yesterday', read: true },
];
