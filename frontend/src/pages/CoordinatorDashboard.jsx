import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Users, Ticket, Award, Plus, Calendar as CalendarIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

const CoordinatorDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({ totalEvents: 0, totalRegistrations: 0, attendanceRate: 0 });
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [eventData, setEventData] = useState({
        event_name: '',
        description: '',
        club_id: '',
        date: '',
        location: 'Main Auditorium',
        tags: '',
        category: 'Technical',
        max_participants: 100
    });
    const [clubs, setClubs] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const res = await axios.get('http://localhost:5000/api/dashboard/coordinator-stats', config);
                setStats(res.data);

                const clubsRes = await axios.get('http://localhost:5000/api/clubs');
                setClubs(clubsRes.data);
            } catch (error) {
                console.error("Failed to fetch data", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) fetchData();
    }, [user]);

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const formattedData = {
                ...eventData,
                tags: eventData.tags.split(',').map(tag => tag.trim())
            };
            await axios.post('http://localhost:5000/api/events', formattedData, config);
            setShowModal(false);
            alert('Event created successfully!');
            window.location.reload();
        } catch (error) {
            console.error("Failed to create event", error);
            alert(error.response?.data?.message || "Failed to create event");
        }
    };

    if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div></div>;

    const statCards = [
        { title: 'Total Events Conducted', value: stats.totalEvents, icon: <Ticket className="w-6 h-6 text-primary-500" />, bg: 'bg-primary-50' },
        { title: 'Total Registrations', value: stats.totalRegistrations, icon: <Users className="w-6 h-6 text-blue-500" />, bg: 'bg-blue-50' },
        { title: 'Avg Attendance Rate', value: `${stats.attendanceRate.toFixed(1)}%`, icon: <Award className="w-6 h-6 text-green-500" />, bg: 'bg-green-50' }
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Coordinator Portal</h1>
                    <p className="text-slate-500">Manage your club events, approve registrations, and track attendance.</p>
                </div>
                <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
                    <Plus className="w-5 h-5" /> Create Event
                </button>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden animate-slide-up shadow-2xl">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <h2 className="text-xl font-bold text-slate-800">Create New Event</h2>
                            <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                                <Plus className="w-6 h-6 rotate-45" />
                            </button>
                        </div>
                        <form onSubmit={handleCreateEvent} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="col-span-2">
                                    <label className="label-text">Event Name</label>
                                    <input required type="text" className="input-field" value={eventData.event_name} onChange={(e) => setEventData({ ...eventData, event_name: e.target.value })} />
                                </div>
                                <div className="col-span-2">
                                    <label className="label-text">Description</label>
                                    <textarea required className="input-field h-24" value={eventData.description} onChange={(e) => setEventData({ ...eventData, description: e.target.value })} />
                                </div>
                                <div>
                                    <label className="label-text">Club</label>
                                    <select required className="input-field" value={eventData.club_id} onChange={(e) => setEventData({ ...eventData, club_id: e.target.value })}>
                                        <option value="">Select Club</option>
                                        {clubs.map(club => <option key={club._id} value={club._id}>{club.club_name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="label-text">Category</label>
                                    <select className="input-field" value={eventData.category} onChange={(e) => setEventData({ ...eventData, category: e.target.value })}>
                                        <option value="Technical">Technical</option>
                                        <option value="Cultural">Cultural</option>
                                        <option value="Social Service">Social Service</option>
                                        <option value="Sports">Sports</option>
                                        <option value="Business">Business</option>
                                        <option value="Arts">Arts</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="label-text">Date</label>
                                    <input required type="datetime-local" className="input-field" value={eventData.date} onChange={(e) => setEventData({ ...eventData, date: e.target.value })} />
                                </div>
                                <div>
                                    <label className="label-text">Location</label>
                                    <input required type="text" className="input-field" value={eventData.location} onChange={(e) => setEventData({ ...eventData, location: e.target.value })} />
                                </div>
                                <div>
                                    <label className="label-text">Tags (comma separated)</label>
                                    <input type="text" className="input-field" placeholder="AI, ML, Python" value={eventData.tags} onChange={(e) => setEventData({ ...eventData, tags: e.target.value })} />
                                </div>
                                <div>
                                    <label className="label-text">Max Participants</label>
                                    <input type="number" className="input-field" value={eventData.max_participants} onChange={(e) => setEventData({ ...eventData, max_participants: e.target.value })} />
                                </div>
                            </div>
                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                                <button type="button" onClick={() => setShowModal(false)} className="px-6 py-2 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-all">Cancel</button>
                                <button type="submit" className="px-6 py-2 rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-700 shadow-lg shadow-primary-200 transition-all">Create Event</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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

            <div className="card p-0 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                        <CalendarIcon className="w-5 h-5 text-slate-500" /> Recent Events Overview
                    </h2>
                    <Link to="/events" className="text-sm font-medium text-primary-600 hover:text-primary-700">View All</Link>
                </div>
                <div className="p-6 text-center text-slate-500">
                    Your recent events will appear here. Create an event to get started.
                </div>
            </div>
        </div>
    );
};

export default CoordinatorDashboard;
