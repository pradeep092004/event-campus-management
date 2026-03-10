import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Search, Filter, Calendar, MapPin, Tag } from 'lucide-react';

const EventsList = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterCategory, setFilterCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/events');
                setEvents(res.data);
            } catch (error) {
                console.error("Error fetching events", error);
            } finally {
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    const filteredEvents = events.filter(e => {
        const matchesCategory = filterCategory === 'All' || e.category === filterCategory;
        const matchesSearch = e.event_name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div></div>;

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Explore Events</h1>
                    <p className="text-slate-500 text-sm mt-1">Discover opportunities to network, learn, and grow.</p>
                </div>

                <div className="flex w-full md:w-auto gap-3">
                    <div className="relative flex-1 md:w-64">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-slate-400" />
                        </div>
                        <input
                            type="text"
                            className="input-field pl-9 text-sm"
                            placeholder="Search events..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <select
                        className="input-field text-sm w-auto"
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Technical">Technical</option>
                        <option value="Cultural">Cultural</option>
                        <option value="Social Service">Social Service</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEvents.map(event => (
                    <div key={event._id} className="card flex flex-col hover:-translate-y-1 transition-transform duration-300">
                        <div className="h-48 bg-slate-200 relative">
                            {/* Placeholder gradient for image */}
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-secondary-500 opacity-80"></div>
                            <div className="absolute top-4 right-4">
                                <span className={`text-xs font-semibold px-2 py-1 rounded-md shadow-sm ${event.category === 'Technical' ? 'bg-blue-100 text-blue-700' :
                                        event.category === 'Cultural' ? 'bg-purple-100 text-purple-700' :
                                            'bg-green-100 text-green-700'
                                    }`}>
                                    {event.category}
                                </span>
                            </div>
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                            <h3 className="font-bold text-xl text-slate-800 mb-2 line-clamp-1" title={event.event_name}>{event.event_name}</h3>
                            <div className="space-y-2 mb-4 flex-1">
                                <p className="text-sm text-slate-600 flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-slate-400" /> {new Date(event.date).toLocaleDateString()}
                                </p>
                                <p className="text-sm text-slate-600 flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-slate-400" /> {event.location}
                                </p>
                                <p className="text-sm text-slate-600 flex items-center gap-2">
                                    <Tag className="w-4 h-4 text-slate-400" /> {event.club_id?.club_name || 'Campus Club'}
                                </p>
                            </div>

                            <div className="flex gap-2 mt-auto">
                                <Link to={`/events/${event._id}`} className="btn-secondary flex-1 text-center py-2 text-sm">View Details</Link>
                            </div>
                        </div>
                    </div>
                ))}

                {filteredEvents.length === 0 && (
                    <div className="col-span-full py-12 text-center text-slate-500 bg-white rounded-2xl border border-dashed border-slate-300">
                        <Filter className="w-10 h-10 mx-auto text-slate-300 mb-3" />
                        <p>No events found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EventsList;
