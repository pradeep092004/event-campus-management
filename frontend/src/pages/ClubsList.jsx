import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Info, ArrowRight } from 'lucide-react';

const ClubsList = () => {
    const [clubs, setClubs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchClubs = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/clubs');
                setClubs(res.data);
            } catch (error) {
                console.error("Error fetching clubs", error);
            } finally {
                setLoading(false);
            }
        };
        fetchClubs();
    }, []);

    if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 rounded-full border-4 border-primary-200 border-t-primary-600 animate-spin"></div></div>;

    // Categorize clubs visually (mock logic if club_type isn't widely populated, though we can just render the list)
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="bg-gradient-to-r from-secondary-600 to-secondary-800 rounded-3xl p-8 md:p-12 text-white shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <h1 className="text-3xl md:text-5xl font-extrabold mb-4 relative z-10">Campus Clubs & Societies</h1>
                <p className="text-secondary-100 max-w-2xl text-lg relative z-10">
                    Find your community. Engaging in clubs enhances your college experience and builds essential teamwork skills.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {clubs.map(club => (
                    <div key={club._id} className="card group hover:-translate-y-1 transition-all duration-300 flex flex-col h-full border hover:border-secondary-200">
                        <div className="p-6 flex flex-col flex-1">
                            <div className="w-14 h-14 rounded-2xl bg-secondary-50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                                <Users className="w-7 h-7 text-secondary-600" />
                            </div>
                            <h3 className="font-bold text-xl text-slate-800 mb-2">{club.club_name}</h3>
                            <span className="inline-block px-2 py-1 bg-slate-100 text-slate-500 text-xs font-semibold rounded mb-3 w-max">
                                {club.club_type || 'General'}
                            </span>
                            <p className="text-sm text-slate-600 line-clamp-3 mb-6 flex-1">
                                {club.description}
                            </p>

                            <div className="flex justify-between items-center pt-4 border-t border-slate-100 mt-auto">
                                <div className="flex items-center gap-1 text-xs font-medium text-slate-500">
                                    <Users className="w-4 h-4" /> {club.members?.length || 0} Members
                                </div>
                                <button className="text-secondary-600 p-2 rounded-full hover:bg-secondary-50 transition-colors">
                                    <ArrowRight className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {clubs.length === 0 && (
                <div className="text-center p-12 bg-white rounded-2xl border border-dashed border-slate-300">
                    <Info className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-slate-700">No Clubs Found</h3>
                    <p className="text-slate-500">There are currently no clubs registered in the system.</p>
                </div>
            )}
        </div>
    );
};

export default ClubsList;
