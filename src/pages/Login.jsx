import React, { useState } from 'react';
import { Layers, ArrowRight, Github, Code2, Cpu, Globe } from 'lucide-react';

export default function Login({ onLogin, onSignup }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const formData = new FormData();
            formData.append('username', email);
            formData.append('password', password);

            const response = await fetch('http://localhost:8000/token', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Incorrect email or password');
            }

            const data = await response.json();
            const token = data.access_token;
            localStorage.setItem('token', token);

            // Fetch user details
            const userResponse = await fetch('http://localhost:8000/users/me', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (userResponse.ok) {
                const userData = await userResponse.json();
                onLogin(userData);
            } else {
                onLogin(); // Fallback if user fetch fails but token succeeded (unlikely)
            }
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex bg-app-bg text-primary-text">
            {/* Left Side - Form */}
            <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24 border-r border-white/5 bg-surface/50 backdrop-blur-sm z-10 w-full lg:w-1/2 max-w-[600px]">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <div className="mb-10">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-lg shadow-primary/30 mb-6">
                            <Layers size={24} />
                        </div>
                        <h2 className="text-4xl font-bold tracking-tight text-white mb-2">Welcome back</h2>
                        <p className="text-muted-text text-lg">
                            Sign in to continue your coding streak.
                        </p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium">
                            {error}
                        </div>
                    )}

                    <form action="#" className="space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                                Email address
                            </label>
                            <div className="mt-2">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full rounded-xl border-0 bg-surface py-3 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-muted-text focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition-all"
                                    placeholder="you@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between">
                                <label htmlFor="password" className="block text-sm font-medium text-slate-300">
                                    Password
                                </label>
                                <div className="text-sm">
                                    <a href="#" className="font-semibold text-accent hover:text-white">
                                        Forgot password?
                                    </a>
                                </div>
                            </div>
                            <div className="mt-2">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full rounded-xl border-0 bg-surface py-3 px-4 text-white shadow-sm ring-1 ring-inset ring-slate-700 placeholder:text-muted-text focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                className="flex w-full justify-center rounded-xl bg-primary px-3 py-3.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all hover:scale-[1.02] active:scale-[0.98]"
                            >
                                Sign in <ArrowRight size={16} className="ml-2 mt-0.5" />
                            </button>
                        </div>
                    </form>

                    <div className="mt-8">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                <div className="w-full border-t border-white/5" />
                            </div>
                            <div className="relative flex justify-center text-sm font-medium leading-6">
                                <span className="bg-surface px-6 text-muted-text rounded-full">Or continue with</span>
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
                        Not a member?{' '}
                        <button onClick={onSignup} className="font-semibold leading-6 text-accent hover:text-white">
                            Start a 14 day free trial
                        </button>
                    </p>
                </div>
            </div>

            {/* Right Side - Visuals */}
            <div className="relative hidden w-0 flex-1 lg:block overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute inset-0 h-full w-full bg-app-bg">
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-[100px] animate-pulse animation-delay-2000"></div>
                </div>

                {/* Abstract Code Grid */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                <div className="absolute inset-0 flex items-center justify-center p-20">
                    <div className="relative w-full max-w-lg">
                        {/* Code Editor Window */}
                        <div className="rounded-xl overflow-hidden bg-surface border border-white/10 shadow-2xl skew-y-[-2deg] hover:skew-y-0 transition-transform duration-700">
                            {/* Window Header */}
                            <div className="bg-white/5 px-4 py-3 flex items-center gap-2 border-b border-white/5">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <div className="ml-4 text-xs font-mono text-muted-text">solution.py</div>
                            </div>
                            {/* Editor Content */}
                            <div className="p-6 font-mono text-sm leading-relaxed text-slate-300">
                                <div className="flex"><span className="text-slate-600 select-none mr-4">1</span><span><span className="text-purple-400">def</span> <span className="text-yellow-300">binary_search</span>(arr, target):</span></div>
                                <div className="flex"><span className="text-slate-600 select-none mr-4">2</span><span className="pl-4">left, right = <span className="text-orange-400">0</span>, <span className="text-purple-400">len</span>(arr) - <span className="text-orange-400">1</span></span></div>
                                <div className="flex"><span className="text-slate-600 select-none mr-4">3</span><span></span></div>
                                <div className="flex"><span className="text-slate-600 select-none mr-4">4</span><span className="pl-4"><span className="text-purple-400">while</span> left &lt;= right:</span></div>
                                <div className="flex"><span className="text-slate-600 select-none mr-4">5</span><span className="pl-8">mid = (left + right) // <span className="text-orange-400">2</span></span></div>
                                <div className="flex"><span className="text-slate-600 select-none mr-4">6</span><span className="pl-8"><span className="text-purple-400">if</span> arr[mid] == target:</span></div>
                                <div className="flex"><span className="text-slate-600 select-none mr-4">7</span><span className="pl-12"><span className="text-purple-400">return</span> mid</span></div>
                                <div className="flex"><span className="text-slate-600 select-none mr-4">8</span><span className="pl-8"><span className="text-purple-400">elif</span> arr[mid] &lt; target:</span></div>
                                <div className="flex"><span className="text-slate-600 select-none mr-4">9</span><span className="pl-12">left = mid + <span className="text-orange-400">1</span></span></div>
                                <div className="flex"><span className="text-slate-600 select-none mr-4">10</span><span className="pl-8"><span className="text-purple-400">else</span>:</span></div>
                                <div className="flex"><span className="text-slate-600 select-none mr-4">11</span><span className="pl-12">right = mid - <span className="text-orange-400">1</span></span></div>
                            </div>
                        </div>

                        {/* Floating Success Toast */}
                        <div className="absolute -bottom-6 -right-6 bg-surface border border-emerald-500/30 p-4 rounded-xl shadow-xl flex items-center gap-4 animate-float">
                            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
                                <Code2 size={20} className="text-emerald-400" />
                            </div>
                            <div>
                                <div className="text-sm font-bold text-white">Tests Passed</div>
                                <div className="text-xs text-emerald-400">Runtime: 42ms (Top 5%)</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
