import React, { useContext } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, Calendar, Users, Award, Ticket, Home, FileText } from 'lucide-react';

const Sidebar = () => {
    const { user } = useContext(AuthContext);
    const location = useLocation();

    // Do not show sidebar on login/register pages
    if (['/login', '/register'].includes(location.pathname)) return null;

    const navItemClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive
            ? 'bg-primary-50 text-primary-700'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }`;

    const renderLinks = () => {
        if (!user) {
            return (
                <>
                    <NavLink to="/" className={navItemClass}><Home className="w-5 h-5" /> Home</NavLink>
                    <NavLink to="/events" className={navItemClass}><Calendar className="w-5 h-5" /> Explore Events</NavLink>
                    <NavLink to="/clubs" className={navItemClass}><Users className="w-5 h-5" /> Browse Clubs</NavLink>
                </>
            );
        }

        const role = user.role;

        return (
            <>
                <NavLink to={`/dashboard/${role.toLowerCase()}`} className={navItemClass} end>
                    <LayoutDashboard className="w-5 h-5" /> Dashboard
                </NavLink>

                {role === 'Student' && (
                    <>
                        <NavLink to="/events" className={navItemClass}><Calendar className="w-5 h-5" /> Events</NavLink>
                        <NavLink to="/calendar" className={navItemClass}><Calendar className="w-5 h-5" /> Calendar View</NavLink>
                        <NavLink to="/certificates" className={navItemClass}><Award className="w-5 h-5" /> My Certificates</NavLink>
                    </>
                )}

                {role === 'Coordinator' && (
                    <>
                        <NavLink to="/events" className={navItemClass}><Ticket className="w-5 h-5" /> Manage Events</NavLink>
                        <NavLink to="/clubs" className={navItemClass}><Users className="w-5 h-5" /> My Clubs</NavLink>
                        <NavLink to="/certificates" className={navItemClass}><FileText className="w-5 h-5" /> Issue Certificates</NavLink>
                    </>
                )}

                {role === 'Admin' && (
                    <>
                        <NavLink to="/events" className={navItemClass}><Calendar className="w-5 h-5" /> All Events</NavLink>
                        <NavLink to="/clubs" className={navItemClass}><Users className="w-5 h-5" /> All Clubs</NavLink>
                        <NavLink to="/certificates" className={navItemClass}><Award className="w-5 h-5" /> Certificates Log</NavLink>
                    </>
                )}
            </>
        );
    };

    return (
        <aside className="w-64 flex-shrink-0 bg-white border-r border-slate-200 hidden md:block min-h-[calc(100vh-4rem)]">
            <div className="h-full px-4 py-6 flex flex-col gap-2">
                <div className="mb-4">
                    <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Main Menu
                    </p>
                </div>
                {renderLinks()}
            </div>
        </aside>
    );
};

export default Sidebar;
