import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import axios from 'axios';
import { Calendar as CalendarIcon, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CalendarView = () => {
    const [date, setDate] = useState(new Date());
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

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

    const tileClassName = ({ date, view }) => {
        if (view === 'month') {
            const dayEvents = events.filter(e => new Date(e.date).toDateString() === date.toDateString());
            if (dayEvents.length > 0) {
                // Color code based on category of the first event on that day
                const cat = dayEvents[0].category;
                if (cat === 'Technical') return '!bg-blue-100 !text-blue-800 font-bold border-b-2 border-blue-500';
                if (cat === 'Cultural') return '!bg-purple-100 !text-purple-800 font-bold border-b-2 border-purple-500';
                if (cat === 'Social Service') return '!bg-green-100 !text-green-800 font-bold border-b-2 border-green-500';
                return '!bg-primary-100 !text-primary-800 font-bold';
            }
        }
        return null;
    };

    const selectedDayEvents = events.filter(e => new Date(e.date).toDateString() === date.toDateString());

    if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div></div>;

    return (
        <div className="space-y-6 animate-fade-in max-w-6xl mx-auto">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        <CalendarIcon className="w-6 h-6 text-primary-600" /> Event Calendar
                    </h1>
                    <p className="text-slate-500 mt-1">Select a date to view scheduled campus events.</p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 card p-6">
                    <Calendar
                        onChange={setDate}
                        value={date}
                        tileClassName={tileClassName}
                        className="w-full font-sans border-0"
                    />

                    <div className="mt-8 flex gap-4 text-xs font-semibold text-slate-600 justify-center">
                        <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-blue-500"></div> Technical</span>
                        <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-purple-500"></div> Cultural</span>
                        <span className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-green-500"></div> Social Service</span>
                    </div>
                </div>

                <div className="space-y-4">
                    <h2 className="text-lg font-bold text-slate-800 mb-4 px-1">Events on {date.toLocaleDateString()}</h2>

                    {selectedDayEvents.length > 0 ? selectedDayEvents.map(event => (
                        <div key={event._id} className="card p-5 border-l-4 hover:shadow-md transition-shadow" style={{
                            borderLeftColor: event.category === 'Technical' ? '#3b82f6' : event.category === 'Cultural' ? '#a855f7' : '#22c55e'
                        }}>
                            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 block">{event.category}</span>
                            <h3 className="font-bold text-slate-800 mb-2">{event.event_name}</h3>
                            <p className="text-sm text-slate-600 mb-4 line-clamp-2">{event.description}</p>
                            <Link to={`/events/${event._id}`} className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1">
                                View Event <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    )) : (
                        <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300 text-slate-500">
                            No events scheduled for this date.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CalendarView;
