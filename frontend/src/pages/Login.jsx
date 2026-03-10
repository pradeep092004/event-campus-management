import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Mail, Lock, AlertCircle } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.submitter?.setAttribute("disabled", "true");
        e.preventDefault();
        try {
            const user = await login(email, password);
            navigate(`/dashboard/${user.role.toLowerCase()}`);
        } catch (err) {
            setError(err);
        } finally {
            e.submitter?.removeAttribute("disabled");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 absolute inset-0 bg-slate-50 z-50">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-primary-200/50 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-secondary-200/50 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-md w-full glass-panel p-8 relative z-10 animate-slide-up bg-white">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-100 text-primary-600 mb-4">
                        <Lock className="w-6 h-6" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome Back</h2>
                    <p className="text-sm text-slate-500 mt-2">Sign in to your campus account</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-700 p-3 rounded-lg flex items-center gap-2 mb-6 text-sm font-medium border border-red-100">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" /> {error}
                    </div>
                )}

                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div>
                        <label className="label-text" htmlFor="email">Email address</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-slate-400" />
                            </div>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="input-field pl-10"
                                placeholder="student@college.edu"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <label className="label-text mb-0" htmlFor="password">Password</label>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Lock className="h-5 w-5 text-slate-400" />
                            </div>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="input-field pl-10"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-primary w-full py-2.5 text-base mt-2">
                        Sign In
                    </button>

                    <div className="text-center mt-6">
                        <span className="text-sm text-slate-500">Don't have an account? </span>
                        <Link to="/register" className="text-sm font-medium text-primary-600 hover:text-primary-500">
                            Register now
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
