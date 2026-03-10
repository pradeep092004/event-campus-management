import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import EventsList from './pages/EventsList';
import EventDetails from './pages/EventDetails';
import ClubsList from './pages/ClubsList';
import CalendarView from './pages/CalendarView';
import Certificates from './pages/Certificates';
import CoordinatorDashboard from './pages/CoordinatorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-slate-50">
          <Navbar />
          <div className="flex flex-1">
            <Sidebar />
            <main className="flex-1 p-6 md:p-8 overflow-x-hidden">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Dashboards */}
                <Route path="/dashboard/student" element={<StudentDashboard />} />
                <Route path="/dashboard/coordinator" element={<CoordinatorDashboard />} />
                <Route path="/dashboard/admin" element={<AdminDashboard />} />

                {/* Shared Views */}
                <Route path="/events" element={<EventsList />} />
                <Route path="/events/:id" element={<EventDetails />} />
                <Route path="/clubs" element={<ClubsList />} />
                <Route path="/calendar" element={<CalendarView />} />
                <Route path="/certificates" element={<Certificates />} />
              </Routes>
            </main>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
