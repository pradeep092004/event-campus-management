import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Bell, UserCircle, LogOut, CalendarDays } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold">
                                CE
                            </div>
                            <span className="font-bold text-xl text-slate-800 tracking-tight hidden sm:block">
                                Campus Event
                            </span>
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link to="/events" className="text-slate-600 hover:text-primary-600 font-medium text-sm transition-colors">Events</Link>
                        <Link to="/clubs" className="text-slate-600 hover:text-primary-600 font-medium text-sm transition-colors">Clubs</Link>

                        {user ? (
                            <>
                                <Link to="/calendar" className="text-slate-500 hover:text-primary-600 transition-colors">
                                    <CalendarDays className="w-5 h-5" />
                                </Link>
                                <button className="text-slate-500 hover:text-primary-600 relative transition-colors">
                                    <Bell className="w-5 h-5" />
                                    <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                                </button>

                                <div className="border-l border-slate-200 h-6 mx-2"></div>

                                <Link to={`/dashboard/${user.role.toLowerCase()}`} className="flex items-center gap-2 text-slate-700 hover:text-primary-600 transition-colors">
                                    <UserCircle className="w-6 h-6" />
                                    <span className="text-sm font-medium hidden sm:block">{user.name}</span>
                                </Link>

                                <button onClick={handleLogout} className="text-slate-500 hover:text-red-500 transition-colors" title="Logout">
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </>
                        ) : (
                            <div className="flex items-center gap-3 ml-2">
                                <Link to="/login" className="text-primary-600 font-medium text-sm hover:text-primary-700 transition-colors">Login</Link>
                                <Link to="/register" className="btn-primary text-sm py-1.5 px-3">Sign Up</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
