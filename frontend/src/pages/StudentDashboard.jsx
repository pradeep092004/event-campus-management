import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Calendar, Award, Star, Bell, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({ registeredEvents: 0, attendedEvents: 0, certificatesEarned: 0 });
    const [recommended, setRecommended] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);

    const fetchDashboardData = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const statsRes = await axios.get('http://localhost:5000/api/dashboard/student-stats', config);
            setStats(statsRes.data);

            const recRes = await axios.get('http://localhost:5000/api/events/recommended', config);
            setRecommended(recRes.data);
        } catch (error) {
            console.error("Failed to fetch dashboard data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) fetchDashboardData();
    }, [user]);

    const handleResumeUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('resume', file);

        setUploading(true);
        try {
            const config = {
                headers: {
                    'Authorization': `Bearer ${user.token}`,
                    'Content-Type': 'multipart/form-data'
                }
            };
            await axios.post('http://localhost:5000/api/resume/upload', formData, config);
            alert('Resume uploaded and analyzed! Your tags have been updated.');
            fetchDashboardData();
        } catch (error) {
            console.error("Upload failed", error);
            alert("Failed to process resume.");
        } finally {
            setUploading(false);
        }
    };

    if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div></div>;

    const statCards = [
        { title: 'Registered Events', value: stats.registeredEvents, icon: <Calendar className="w-6 h-6 text-blue-500" />, bg: 'bg-blue-50' },
        { title: 'Attended Events', value: stats.attendedEvents, icon: <Star className="w-6 h-6 text-amber-500" />, bg: 'bg-amber-50' },
        { title: 'Certificates Earned', value: stats.certificatesEarned, icon: <Award className="w-6 h-6 text-green-500" />, bg: 'bg-green-50' },
        { title: 'AI Recommendations', value: recommended.length, icon: <Star className="w-6 h-6 text-purple-500" />, bg: 'bg-purple-50' }
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Welcome back, {user?.name}!</h1>
                    <p className="text-slate-500">Here's your activity overview and personalized recommendations.</p>
                </div>
                <div className="relative">
                    <input type="file" id="resume-upload" className="hidden" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} disabled={uploading} />
                    <label htmlFor="resume-upload" className={`btn-primary flex items-center gap-2 cursor-pointer ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}>
                        {uploading ? 'Analyzing...' : 'Upload Resume'}
                    </label>
                </div>
            </div>

            {/* Statistics Row */}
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

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* AI Recommendations */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                            <Star className="w-5 h-5 text-amber-500 fill-amber-500" /> AI Recommended For You
                        </h2>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {recommended.length > 0 ? recommended.slice(0, 4).map(event => (
                            <div key={event._id} className="card p-5 border-l-4 border-l-primary-500 flex flex-col">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-semibold px-2 py-1 bg-primary-50 text-primary-700 rounded-md">
                                        {event.category}
                                    </span>
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100">
                                            Match: {event.recommendation_score}%
                                        </span>
                                    </div>
                                </div>
                                <h3 className="font-bold text-lg text-slate-800 mb-1 leading-tight">{event.event_name}</h3>
                                <p className="text-sm text-slate-500 mb-3 line-clamp-2">{event.description}</p>

                                {event.missing_skills?.length > 0 && (
                                    <div className="mb-4">
                                        <p className="text-[10px] font-bold text-amber-600 uppercase tracking-wider mb-1">Recommended for learning:</p>
                                        <div className="flex flex-wrap gap-1">
                                            {event.missing_skills.slice(0, 3).map(skill => (
                                                <span key={skill} className="text-[10px] bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded border border-amber-100 italic">
                                                    #{skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="mt-auto pt-3 border-t border-slate-50">
                                    <Link to={`/events/${event._id}`} className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1">
                                        View Details <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </div>
                        )) : (
                            <div className="col-span-2 text-center p-8 bg-slate-50 rounded-xl border border-dashed border-slate-300 text-slate-500">
                                No recommendations found. Upload your resume to get personalized event suggestions!
                            </div>
                        )}
                    </div>
                </div>

                {/* Notifications & Quick Actions */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <Bell className="w-5 h-5 text-slate-500" /> Recent Alerts
                    </h2>
                    <div className="card divide-y divide-slate-100">
                        {['Upcoming Event Reminder: Hackathon tomorrow', 'Your Certificate for UI/UX Workshop is ready!', 'Registration confirmed for AI Seminar'].map((noti, i) => (
                            <div key={i} className="p-4 flex gap-3 hover:bg-slate-50 transition-colors">
                                <div className="w-2 h-2 mt-2 rounded-full bg-primary-500 flex-shrink-0"></div>
                                <p className="text-sm text-slate-700">{noti}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
