import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Users, Ticket, Award, ShieldAlert, Activity } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({ totalStudents: 0, totalEvents: 0, totalClubs: 0, totalRegistrations: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const res = await axios.get('http://localhost:5000/api/dashboard/stats', config);
                setStats(res.data);
            } catch (error) {
                console.error("Failed to fetch admin stats", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) fetchStats();
    }, [user]);

    if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div></div>;

    const statCards = [
        { title: 'Total Students', value: stats.totalStudents, icon: <Users className="w-6 h-6 text-blue-500" />, bg: 'bg-blue-50' },
        { title: 'Total Events', value: stats.totalEvents, icon: <Ticket className="w-6 h-6 text-green-500" />, bg: 'bg-green-50' },
        { title: 'Total Clubs', value: stats.totalClubs, icon: <Award className="w-6 h-6 text-purple-500" />, bg: 'bg-purple-50' },
        { title: 'Total Registrations', value: stats.totalRegistrations, icon: <Activity className="w-6 h-6 text-amber-500" />, bg: 'bg-amber-50' },
    ];

    const barChartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Events Conducted',
            data: [12, 19, 3, 5, 2, 3],
            backgroundColor: 'rgba(34, 197, 94, 0.5)',
            borderColor: 'rgb(34, 197, 94)',
            borderWidth: 1,
            borderRadius: 6
        }]
    };

    const doughnutChartData = {
        labels: ['Technical', 'Cultural', 'Social Service'],
        datasets: [{
            data: [300, 50, 100],
            backgroundColor: ['#3b82f6', '#8b5cf6', '#10b981'],
            borderWidth: 0,
            hoverOffset: 4
        }]
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        <ShieldAlert className="w-6 h-6 text-primary-600" /> System Analytics
                    </h1>
                    <p className="text-slate-500">Monitor campus-wide engagement and platform usage.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, i) => (
                    <div key={i} className="card p-6 flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${stat.bg}`}>
                            {stat.icon}
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold text-slate-800">{stat.value}</h3>
                            <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 card p-6">
                    <h2 className="text-lg font-bold text-slate-800 mb-4">Events Overview (Monthly)</h2>
                    <div className="h-[300px] flex items-center justify-center w-full">
                        <Bar data={barChartData} options={{ maintainAspectRatio: false }} />
                    </div>
                </div>
                <div className="card p-6">
                    <h2 className="text-lg font-bold text-slate-800 mb-4">Events by Category</h2>
                    <div className="h-[250px] flex items-center justify-center w-full">
                        <Doughnut data={doughnutChartData} options={{ maintainAspectRatio: false }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
