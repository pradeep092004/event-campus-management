import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Calendar, MapPin, Tag, Users, Star, CheckCircle, AlertCircle, Award } from 'lucide-react';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [registering, setRegistering] = useState(false);
    const [msg, setMsg] = useState({ type: '', text: '' });

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/events`);
                const ev = res.data.find(e => e._id === id);
                setEvent(ev);
            } catch (error) {
                console.error("Error fetching event", error);
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    const handleRegister = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        if (user.role !== 'Student') {
            setMsg({ type: 'error', text: 'Only students can register for events.' });
            return;
        }

        setRegistering(true);
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post(`http://localhost:5000/api/events/${id}/register`, {}, config);
            setMsg({ type: 'success', text: 'Successfully registered for this event!' });
        } catch (error) {
            setMsg({ type: 'error', text: error.response?.data?.message || 'Registration failed' });
        } finally {
            setRegistering(false);
        }
    };

    if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div></div>;
    if (!event) return <div className="text-center py-20 text-slate-500">Event not found.</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-12">
            {/* Header Image Section */}
            <div className="h-64 md:h-80 w-full rounded-3xl bg-gradient-to-r from-primary-600 to-secondary-600 relative overflow-hidden shadow-lg">
                <div className="absolute inset-0 bg-black/20 mix-blend-multiply"></div>
                <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-white z-10 w-full pr-8">
                    <span className="text-xs font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 mb-3 inline-block">
                        {event.category}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-2">{event.event_name}</h1>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                    {/* Main Details */}
                    <div className="card p-6 md:p-8">
                        <h2 className="text-xl font-bold text-slate-800 mb-4">About the Event</h2>
                        <p className="text-slate-600 leading-relaxed max-w-none whitespace-pre-wrap">
                            {event.description}
                        </p>

                        <div className="mt-8 pt-6 border-t border-slate-100">
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Event Tags</h3>
                            <div className="flex flex-wrap gap-2">
                                {event.tags.map((tag, i) => (
                                    <span key={i} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-medium border border-slate-200 flex items-center gap-1">
                                        <Tag className="w-3 h-3" /> {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Action & Info Card */}
                    <div className="card p-6 border-t-4 border-t-primary-500">
                        <div className="space-y-5 mb-6">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                                    <Calendar className="w-5 h-5 text-primary-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-medium">Date & Time</p>
                                    <p className="font-semibold text-slate-800">{new Date(event.date).toLocaleDateString()}</p>
                                    <p className="text-sm text-slate-600">{new Date(event.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                                    <MapPin className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-medium">Location</p>
                                    <p className="font-semibold text-slate-800">{event.location}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center flex-shrink-0">
                                    <Award className="w-5 h-5 text-amber-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-medium">Resume Weightage</p>
                                    <p className="font-semibold text-slate-800">{event.resume_weightage} Points</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0">
                                    <Users className="w-5 h-5 text-slate-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-slate-500 font-medium">Capacity</p>
                                    <p className="font-semibold text-slate-800">{event.max_participants || 'Unlimited'}</p>
                                </div>
                            </div>
                        </div>

                        {msg.text && (
                            <div className={`p-3 rounded-lg mb-4 text-sm font-medium flex items-center gap-2 ${msg.type === 'error' ? 'bg-red-50 text-red-700 border border-red-100' : 'bg-green-50 text-green-700 border border-green-100'}`}>
                                {msg.type === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                                {msg.text}
                            </div>
                        )}

                        <button
                            onClick={handleRegister}
                            disabled={registering || event.status === 'Completed'}
                            className={`w-full py-3 rounded-xl font-bold flex justify-center items-center gap-2 transition-all shadow-sm ${event.status === 'Completed'
                                    ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                                    : 'bg-primary-600 hover:bg-primary-700 text-white hover:shadow-md cursor-pointer'
                                }`}
                        >
                            {registering ? 'Processing...' : event.status === 'Completed' ? 'Registration Closed' : 'Register Now'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
