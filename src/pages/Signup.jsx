import React, { useState } from 'react';
import { Layers, ArrowRight, User, Mail, Lock, X, Github, Globe } from 'lucide-react';

export default function Signup({ onLogin, onSignupSuccess }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [passwordStrength, setPasswordStrength] = useState(0);
    const [passwordError, setPasswordError] = useState('');

    const calculateStrength = (password) => {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;
        return strength;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        if (name === 'password') {
            setPasswordStrength(calculateStrength(value));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setPasswordError('');

        if (passwordStrength < 3) {
            setPasswordError('Please choose a stronger password.');
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            setPasswordError('Passwords do not match.');
            return;
        }

        try {
            const response = await fetch('http://localhost:8000/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: formData.email,
                    name: formData.name,
                    password: formData.password,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.detail || 'Signup failed');
            }

            const data = await response.json();
            onSignupSuccess(data); // Pass data to App
        } catch (error) {
            setPasswordError(error.message);
        }
    };

    const getInitials = (name) => {
        return name
            ? name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
            : 'JD';
    };

    const strengthColor = () => {
        if (passwordStrength < 2) return 'bg-red-500';
        if (passwordStrength === 2) return 'bg-yellow-500';
        if (passwordStrength === 3) return 'bg-accent';
        return 'bg-green-500';
    };

    const strengthText = () => {
        if (passwordStrength < 2) return 'Weak';
        if (passwordStrength === 2) return 'Fair';
        if (passwordStrength === 3) return 'Good';
        return 'Strong';
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex bg-app-bg text-primary-text">
            <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24 border-r border-white/5 bg-surface/50 backdrop-blur-sm z-10 w-full lg:w-1/2 max-w-[600px]">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <div className="mb-8">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-lg shadow-primary/30 mb-6">
                            <Layers size={24} />
                        </div>
                        <h2 className="text-4xl font-bold tracking-tight text-white mb-2">Create an account</h2>
                        <p className="text-muted-text text-lg">
                            Join the community of top-tier developers.
                        </p>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div>
                            <label className="block text-sm font-medium text-slate-300">Full Name</label>
                            <div className="mt-2 relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User size={18} className="text-slate-500" />
                                </div>
                                <input
                                    name="name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="block w-full rounded-xl border-0 bg-surface py-3 pl-10 pr-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-muted-text focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition-all"
                                    placeholder="Your Name"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300">Email address</label>
                            <div className="mt-2 relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail size={18} className="text-slate-500" />
                                </div>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="block w-full rounded-xl border-0 bg-surface py-3 pl-10 pr-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-muted-text focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition-all"
                                    placeholder="you@company.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300">Password</label>
                            <div className="mt-2 relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock size={18} className="text-slate-500" />
                                </div>
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="block w-full rounded-xl border-0 bg-surface py-3 pl-10 pr-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-muted-text focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                            {/* Password Strength Indicator */}
                            {formData.password && (
                                <div className="mt-3 bg-surface p-3 rounded-lg border border-white/5">
                                    <div className="flex items-center gap-1 mb-2">
                                        <div className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${passwordStrength >= 1 ? strengthColor() : 'bg-slate-700'}`}></div>
                                        <div className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${passwordStrength >= 2 ? strengthColor() : 'bg-slate-700'}`}></div>
                                        <div className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${passwordStrength >= 3 ? strengthColor() : 'bg-slate-700'}`}></div>
                                        <div className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${passwordStrength >= 4 ? strengthColor() : 'bg-slate-700'}`}></div>
                                    </div>
                                    <div className="flex justify-between text-xs font-medium">
                                        <span className={`${passwordStrength < 3 ? 'text-muted-text' : 'text-green-400'}`}>
                                            Strength: {strengthText()}
                                        </span>
                                        <span className="text-slate-500">Min 8 chars, numbers & symbols</span>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-300">Confirm Password</label>
                            <div className="mt-2 relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock size={18} className="text-slate-500" />
                                </div>
                                <input
                                    name="confirmPassword"
                                    type="password"
                                    required
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="block w-full rounded-xl border-0 bg-surface py-3 pl-10 pr-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-muted-text focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        {passwordError && (
                            <div className="rounded-lg bg-red-900/20 p-3 text-red-300 text-sm flex items-center gap-2 border border-red-500/20">
                                <X size={14} /> {passwordError}
                            </div>
                        )}

                        <div>
                            <button
                                type="submit"
                                className="flex w-full justify-center rounded-xl bg-primary px-3 py-3.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all hover:scale-[1.02] active:scale-[0.98]"
                            >
                                Create Account <ArrowRight size={16} className="ml-2 mt-0.5" />
                            </button>
                        </div>
                    </form>

                    <div className="mt-8">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                <div className="w-full border-t border-white/5" />
                            </div>
                            <div className="relative flex justify-center text-sm font-medium leading-6">
                                <span className="bg-surface px-6 text-muted-text rounded-full">Or sign up with</span>
                            </div>
                        </div>
                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <button className="flex w-full items-center justify-center gap-3 rounded-xl bg-surface px-3 py-2.5 text-white hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white border border-white/10 transition-all hover:border-primary/50">
                                <Github size={20} />
                                <span className="text-sm font-semibold">GitHub</span>
                            </button>
                            <button className="flex w-full items-center justify-center gap-3 rounded-xl bg-surface px-3 py-2.5 text-white hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white border border-white/10 transition-all hover:border-primary/50">
                                <Globe size={20} />
                                <span className="text-sm font-semibold">Google</span>
                            </button>
                        </div>
                    </div>

                    <p className="mt-10 text-center text-sm text-muted-text">
                        Already have an account?{' '}
                        <button onClick={onLogin} className="font-semibold leading-6 text-accent hover:text-white">
                            Sign in
                        </button>
                    </p>
                </div>
            </div>

            {/* Right Side - Visuals */}
            <div className="relative hidden w-0 flex-1 lg:block overflow-hidden bg-app-bg">
                {/* Background Gradients */}
                <div className="absolute inset-0 h-full w-full bg-app-bg">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] animate-pulse"></div>
                </div>

                {/* Grid */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center p-20">
                    <div className="relative w-full max-w-lg">
                        {/* Central Hub Card */}
                        <div className="bg-surface border border-white/10 rounded-2xl shadow-2xl p-6 relative z-10 animate-float">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-lg">
                                    {getInitials(formData.name)}
                                </div>
                                <div>
                                    <div className="font-bold text-white text-lg">{formData.name || 'Your Name'}</div>
                                    <div className="text-muted-text text-sm">Senior Software Engineer</div>
                                </div>
                                <div className="ml-auto">
                                    <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-full font-bold">Open to Work</div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-text">Problem Solving</span>
                                    <span className="text-white font-bold">Top 1%</span>
                                </div>
                                <div className="w-full bg-app-bg rounded-full h-2">
                                    <div className="bg-primary h-2 rounded-full w-[95%]"></div>
                                </div>

                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-muted-text">System Design</span>
                                    <span className="text-white font-bold">Top 5%</span>
                                </div>
                                <div className="w-full bg-app-bg rounded-full h-2">
                                    <div className="bg-accent h-2 rounded-full w-[88%]"></div>
                                </div>
                            </div>
                        </div>

                        {/* Connected Peers (Floating) */}
                        <div className="absolute -top-12 -right-12 bg-surface border border-white/10 p-3 rounded-xl shadow-xl flex items-center gap-3 animate-float animation-delay-2000">
                            <div className="flex -space-x-3">
                                <div className="w-8 h-8 rounded-full bg-primary border-2 border-surface"></div>
                                <div className="w-8 h-8 rounded-full bg-accent border-2 border-surface"></div>
                                <div className="w-8 h-8 rounded-full bg-secondary border-2 border-surface"></div>
                            </div>
                            <div className="text-xs font-bold text-slate-300">
                                +420 Connections
                            </div>
                        </div>

                        {/* Recent Activity Badge */}
                        <div className="absolute -bottom-8 -left-8 bg-surface border border-white/10 p-4 rounded-xl shadow-xl flex items-center gap-3 animate-float animation-delay-4000">
                            <div className="p-2 bg-primary/20 rounded-lg text-primary">
                                <Globe size={20} />
                            </div>
                            <div>
                                <div className="text-xs text-muted-text uppercase tracking-wider font-bold">Just Joined</div>
                                <div className="text-sm font-bold text-white">Google, Ex-Meta</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
