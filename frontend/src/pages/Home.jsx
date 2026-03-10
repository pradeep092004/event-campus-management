import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Users, Award } from 'lucide-react';

const Home = () => {
    return (
        <div className="animate-fade-in space-y-12 pb-12">
            {/* Hero Section */}
            <section className="relative bg-dark-900 rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-900/40 to-secondary-900/40 mix-blend-multiply"></div>
                <div className="relative px-8 py-20 md:py-32 flex flex-col items-center text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-primary-100 text-sm font-medium mb-6 backdrop-blur-sm border border-white/10">
                        <span className="w-2 h-2 rounded-full bg-primary-400 animate-pulse"></span>
                        New AI Recommendation Engine Live
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
                        Campus Event & Club <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-200">Management System</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10">
                        Discover campus events that boost your skills and resume. Connect with clubs, track your attendance, and earn verifiable certificates.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/events" className="btn-primary text-lg px-8 py-3 flex items-center justify-center gap-2 group">
                            Explore Events <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link to="/clubs" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium py-3 px-8 rounded-lg transition-colors flex items-center justify-center backdrop-blur-sm">
                            Join Clubs
                        </Link>
                    </div>
                </div>
            </section>

            {/* Popular Clubs Section */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        <Users className="w-6 h-6 text-secondary-500" /> Popular Clubs
                    </h2>
                    <Link to="/clubs" className="text-sm font-medium text-primary-600 hover:text-primary-700">View All</Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {['NSS Club', 'Coding Club', 'Cultural Club', 'Robotics Club'].map((club, i) => (
                        <div key={i} className="card p-6 flex flex-col items-center text-center group cursor-pointer border hover:border-primary-200 translate-y-0 hover:-translate-y-1 transition-all duration-300">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Users className="w-8 h-8 text-slate-600 group-hover:text-primary-600 transition-colors" />
                            </div>
                            <h3 className="font-bold text-lg text-slate-800 mb-1">{club}</h3>
                            <p className="text-sm text-slate-500 line-clamp-2">Join a community of like-minded individuals and grow together.</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Upcoming Events Section */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        <Calendar className="w-6 h-6 text-primary-500" /> Upcoming Events
                    </h2>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="card overflow-hidden group border hover:border-primary-200">
                            <div className="h-48 bg-slate-200 relative">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                <div className="absolute bottom-4 left-4 text-white">
                                    <span className="text-xs font-semibold px-2 py-1 rounded bg-primary-500 mb-2 inline-block">Technical</span>
                                    <h3 className="font-bold text-lg leading-tight">Annual Hackathon 2026</h3>
                                </div>
                            </div>
                            <div className="p-5 bg-white">
                                <div className="flex justify-between items-center mb-4 text-sm text-slate-500">
                                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Mar 15, 2026</span>
                                    <span>Coding Club</span>
                                </div>
                                <div className="flex gap-2">
                                    <Link to="/events/1" className="btn-secondary flex-1 text-center text-sm py-2">Details</Link>
                                    <button className="btn-primary flex-1 py-2 text-sm">Register</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
