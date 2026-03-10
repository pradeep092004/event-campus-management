import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { UserPlus, Mail, Lock, User, BookOpen, Star } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'Student',
        course: '',
        interests: ''
    });
    const [error, setError] = useState(null);
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const registryData = {
                ...formData,
                interests: formData.interests ? formData.interests.split(',').map(i => i.trim()) : []
            };
            const user = await register(registryData);
            navigate(`/dashboard/${user.role.toLowerCase()}`);
        } catch (err) {
            setError(err);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 absolute inset-0 bg-slate-50 z-50 overflow-y-auto">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none fixed">
                <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary-200/50 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-secondary-200/50 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-md w-full glass-panel p-8 relative z-10 animate-slide-up bg-white my-8">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-100 text-primary-600 mb-4">
                        <UserPlus className="w-6 h-6" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Create Account</h2>
                    <p className="text-sm text-slate-500 mt-2">Join the campus ecosystem</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-700 p-3 rounded-lg mb-6 text-sm font-medium border border-red-100">
                        {error}
                    </div>
                )}

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                        <label className="label-text">Full Name</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <User className="h-5 w-5 text-slate-400" />
                            </div>
                            <input name="name" type="text" onChange={handleChange} required className="input-field pl-10" placeholder="John Doe" />
                        </div>
                    </div>

                    <div>
                        <label className="label-text">Email address</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-slate-400" />
                            </div>
                            <input name="email" type="email" onChange={handleChange} required className="input-field pl-10" placeholder="student@college.edu" />
                        </div>
                    </div>

                    <div>
                        <label className="label-text">Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-slate-400" />
                            </div>
                            <input name="password" type="password" onChange={handleChange} required className="input-field pl-10" placeholder="••••••••" />
                        </div>
                    </div>

                    <div>
                        <label className="label-text">Role</label>
                        <select name="role" onChange={handleChange} value={formData.role} className="input-field">
                            <option value="Student">Student</option>
                            <option value="Coordinator">Club Coordinator</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </div>

                    {formData.role === 'Student' && (
                        <div className="animate-fade-in space-y-4">
                            <div>
                                <label className="label-text">College Name</label>
                                <select name="college" onChange={handleChange} className="input-field">
                                    <option value="College of Engineering">College of Engineering (Default)</option>
                                    <option value="Institute of Technology">Institute of Technology</option>
                                    <option value="School of Management">School of Management</option>
                                </select>
                            </div>
                            <div>
                                <label className="label-text">Course</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <BookOpen className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input name="course" type="text" onChange={handleChange} className="input-field pl-10" placeholder="Computer Science" />
                                </div>
                            </div>
                            <div>
                                <label className="label-text">Interests (comma separated)</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Star className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input name="interests" type="text" onChange={handleChange} className="input-field pl-10" placeholder="AI, Coding, Music" />
                                </div>
                            </div>
                        </div>
                    )}

                    <button type="submit" className="btn-primary w-full py-2.5 text-base mt-4">
                        Register Account
                    </button>

                    <div className="text-center mt-6">
                        <span className="text-sm text-slate-500">Already have an account? </span>
                        <Link to="/login" className="text-sm font-medium text-primary-600 hover:text-primary-500">
                            Log in
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
