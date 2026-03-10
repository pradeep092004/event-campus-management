import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Award, Download, AlertCircle } from 'lucide-react';

const Certificates = () => {
    const { user } = useContext(AuthContext);
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAttendedEvents = async () => {
            try {
                // To display certificates for a student, we fetch their profile to get participated_events,
                // or optimally we fetch registrations. Since we don't have a direct endpoint for user's registrations populated,
                // we'll fetch the profile, then all events, and filter.

                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const profileRes = await axios.get('http://localhost:5000/api/auth/profile', config);
                const participatedIds = profileRes.data.participated_events || [];

                if (participatedIds.length > 0) {
                    const eventsRes = await axios.get('http://localhost:5000/api/events');
                    const attended = eventsRes.data.filter(e => participatedIds.includes(e._id));
                    setEvents(attended);
                }
            } catch (error) {
                console.error("Error fetching certificates", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) fetchAttendedEvents();
    }, [user]);

    const handleDownload = async (eventId, eventName) => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
                responseType: 'blob'
            };
            const response = await axios.get(`http://localhost:5000/api/certificates/${eventId}`, config);

            // Create a blob from the response
            const file = new Blob([response.data], { type: 'application/pdf' });
            const fileURL = URL.createObjectURL(file);

            // Trigger download
            const a = document.createElement('a');
            a.href = fileURL;
            a.download = `Certificate_${eventName}.pdf`;
            a.click();
        } catch (error) {
            alert('Error downloading certificate');
            console.error(error);
        }
    };

    if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div></div>;

    return (
        <div className="space-y-6 animate-fade-in max-w-5xl mx-auto">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        <Award className="w-6 h-6 text-primary-600" /> My Certificates
                    </h1>
                    <p className="text-slate-500 mt-1">Download and verify your digital participation certificates.</p>
                </div>
            </div>

            {events.length > 0 ? (
                <div className="card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200">
                                    <th className="p-4 font-semibold text-slate-600 text-sm">Event Name</th>
                                    <th className="p-4 font-semibold text-slate-600 text-sm">Category</th>
                                    <th className="p-4 font-semibold text-slate-600 text-sm">Date</th>
                                    <th className="p-4 font-semibold text-slate-600 text-sm text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {events.map(event => (
                                    <tr key={event._id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="p-4 font-medium text-slate-800">{event.event_name}</td>
                                        <td className="p-4 text-slate-600 text-sm">
                                            <span className="bg-slate-100 px-2 py-1 rounded-md">{event.category}</span>
                                        </td>
                                        <td className="p-4 text-slate-600 text-sm">{new Date(event.date).toLocaleDateString()}</td>
                                        <td className="p-4 text-right flex justify-end">
                                            <button
                                                onClick={() => handleDownload(event._id, event.event_name)}
                                                className="btn-secondary flex items-center gap-2 text-sm"
                                            >
                                                <Download className="w-4 h-4" /> Download
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="text-center py-16 px-4 bg-white rounded-2xl border border-dashed border-slate-300">
                    <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-slate-700">No Certificates Yet</h3>
                    <p className="text-slate-500 mt-2 max-w-md mx-auto">
                        Attend events and ensure your coordinator marks your attendance to automatically receive your verifiable certificates here.
                    </p>
                </div>
            )}
        </div>
    );
};

export default Certificates;
