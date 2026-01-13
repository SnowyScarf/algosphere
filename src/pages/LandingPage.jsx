import React from 'react';
import { ChevronRight, Layers, Users, Briefcase, Code, Terminal, Globe, ArrowUpRight, CheckCircle2, Zap, MessageSquare } from 'lucide-react';

export default function LandingPage({ onStart, onExplore }) {
    return (
        <div className="overflow-y-auto h-full text-primary-text scroll-smooth bg-app-bg">
            {/* Organic Background Blobs */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-indigo-900/20 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-blob"></div>
                <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-purple-900/20 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] bg-emerald-900/10 rounded-full blur-[120px] mix-blend-screen opacity-30 animate-blob animation-delay-4000"></div>
            </div>

            {/* Hero Section */}
            <section className="relative pt-24 pb-32 px-4">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface/50 border border-white/10 text-indigo-300 text-xs font-medium mb-6 backdrop-blur">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                            </span>
                            v2.0 is live: Adaptive Learning Paths
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 tracking-tight text-white">
                            Master Code. <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">
                                Grow Together.
                            </span>
                        </h1>
                        <p className="text-xl text-muted-text mb-10 max-w-xl leading-relaxed">
                            The first platform that blends rigorous <strong>technical training</strong> with a professional <strong>developer network</strong>. Solve problems, share insights, and get hired.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button onClick={onStart} className="px-8 py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-secondary transition-all flex items-center justify-center shadow-lg shadow-primary/25 group">
                                Start Coding <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button onClick={onExplore} className="px-8 py-4 bg-surface/50 text-white border border-white/10 rounded-2xl font-bold text-lg hover:bg-surface hover:border-primary/50 transition-all flex items-center justify-center backdrop-blur-sm">
                                Explore Community
                            </button>
                        </div>

                        <div className="mt-12 flex items-center gap-4 text-sm text-slate-500">
                            <div className="flex -space-x-3">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-app-bg bg-surface flex items-center justify-center text-xs font-bold text-white">
                                        {{ 1: 'JD', 2: 'AS', 3: 'MK', 4: 'RL' }[i]}
                                    </div>
                                ))}
                            </div>
                            <p className="text-muted-text">Joined by 10,000+ developers from Google, Meta, and Netflix.</p>
                        </div>
                    </div>

                    {/* Hero Graphic: IDE + Feed Hybrid */}
                    <div className="relative hidden lg:block perspective">
                        {/* Abstract Visual Connection */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-purple-500/10 rounded-3xl -rotate-6 scale-95 blur-2xl"></div>

                        <div className="relative bg-app-bg border border-white/10 rounded-2xl p-6 shadow-2xl skew-y-1 hover:skew-y-0 transition-all duration-700">
                            {/* Fake IDE Header */}
                            <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-4">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                                </div>
                                <div className="font-mono text-xs text-muted-text">solution.py</div>
                            </div>

                            {/* Code Snippet */}
                            <div className="font-mono text-sm text-slate-300 mb-6 space-y-1">
                                <p><span className="text-purple-400">def</span> <span className="text-yellow-300">solve_ladder</span>(problem):</p>
                                <p className="pl-4"><span className="text-slate-500"># Step 1: Analyze</span></p>
                                <p className="pl-4">complexity = problem.difficulty</p>
                                <p className="pl-4"><span className="text-purple-400">if</span> complexity &gt; <span className="text-orange-400">"Hard"</span>:</p>
                                <p className="pl-8"><span className="text-purple-400">return</span> <span className="text-green-400">"Ask Community"</span></p>
                            </div>

                            {/* Connected Card Overlay */}
                            <div className="absolute -bottom-10 -right-10 bg-surface p-5 rounded-xl border border-white/10 shadow-xl w-72 animate-float">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold text-white text-xs">SJ</div>
                                    <div>
                                        <p className="text-sm font-bold text-white">Sarah Jen</p>
                                        <p className="text-xs text-muted-text">Just solved this!</p>
                                    </div>
                                </div>
                                <div className="p-3 bg-app-bg rounded-lg text-xs text-slate-300 border border-white/5">
                                    "The hash map intuition for L2 was tricky, but I finally got it. Here's my approach..."
                                </div>
                                <div className="mt-3 flex gap-2">
                                    <button className="flex-1 py-1.5 bg-primary/20 text-indigo-300 text-xs rounded hover:bg-primary/30 transition-colors">View Solution</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* REDESIGNED VALUE PROPS - "Why AlgoSphere?" */}
            <section className="py-24 relative overflow-hidden">
                {/* Section Specific Background */}
                <div className="absolute inset-0 bg-surface/50 skew-y-3 transform origin-bottom-left -z-10 border-y border-white/5 backdrop-blur-3xl"></div>

                <div className="max-w-7xl mx-auto px-4 relative">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-white mb-4">The AlgoSphere Ecosystem</h2>
                        <p className="text-muted-text max-w-2xl mx-auto text-lg">We've reimagined the coding interview prep experience. It's not just about solving problems; it's about evolving your mindset.</p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Card 1: Adaptive Ladders */}
                        <div className="flex flex-col p-8 rounded-3xl bg-surface border border-white/5 hover:border-primary/30 transition-all duration-300 group">
                            <div className="mb-8">
                                <h3 className="text-3xl font-bold text-white mb-4">Adaptive Ladders</h3>
                                <p className="text-muted-text leading-relaxed text-lg">
                                    Stuck on 'Hard'? Our L1/L2 breakdown system simplifies complex problems into manageable micro-concepts.
                                </p>
                            </div>

                            <div className="mt-auto grid grid-cols-2 gap-3">
                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-slate-300">
                                    <Layers size={16} className="text-indigo-400" /> Dynamic Diff
                                </div>
                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-slate-300">
                                    <CheckCircle2 size={16} className="text-indigo-400" /> Sub-problems
                                </div>
                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-slate-300">
                                    <ArrowUpRight size={16} className="text-indigo-400" /> Step-by-step
                                </div>
                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-slate-300">
                                    <Zap size={16} className="text-indigo-400" /> Instant Feedback
                                </div>
                            </div>
                        </div>

                        {/* Card 2: Collaborative Core */}
                        <div className="flex flex-col p-8 rounded-3xl bg-surface border border-white/5 hover:border-accent/30 transition-all duration-300 group">
                            <div className="mb-8">
                                <h3 className="text-3xl font-bold text-white mb-4">Collaborative Core</h3>
                                <p className="text-muted-text leading-relaxed text-lg">
                                    Coding is better together. See real-time activity, debug with peers, and share your "Aha!" moments.
                                </p>
                            </div>

                            <div className="mt-auto grid grid-cols-2 gap-3">
                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-slate-300">
                                    <Users size={16} className="text-accent" /> Live Feed
                                </div>
                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-slate-300">
                                    <MessageSquare size={16} className="text-accent" /> Peer Debug
                                </div>
                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-slate-300">
                                    <Code size={16} className="text-accent" /> Code Reviews
                                </div>
                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-slate-300">
                                    <Globe size={16} className="text-accent" /> Community
                                </div>
                            </div>
                        </div>

                        {/* Card 3: Career Launchpad */}
                        <div className="flex flex-col p-8 rounded-3xl bg-surface border border-white/5 hover:border-emerald-500/30 transition-all duration-300 group">
                            <div className="mb-8">
                                <h3 className="text-3xl font-bold text-white mb-4">Career Launchpad</h3>
                                <p className="text-muted-text leading-relaxed text-lg">
                                    Your profile is more than just stats. It's a living resume showcasing your problem-solving velocity.
                                </p>
                            </div>

                            <div className="mt-auto grid grid-cols-2 gap-3">
                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-slate-300">
                                    <Briefcase size={16} className="text-emerald-400" /> Skill Badges
                                </div>
                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-slate-300">
                                    <Users size={16} className="text-emerald-400" /> Recruiters
                                </div>
                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-slate-300">
                                    <CheckCircle2 size={16} className="text-emerald-400" /> Verified Stats
                                </div>
                                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-white/5 border border-white/5 text-sm font-medium text-slate-300">
                                    <ArrowUpRight size={16} className="text-emerald-400" /> Resume Export
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* "Start Building" Footer Banner */}
            <section className="py-20 bg-gradient-to-r from-secondary to-primary text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                <div className="max-w-4xl mx-auto px-4 relative z-10">
                    <p className="text-indigo-100 font-medium mb-6 text-sm md:text-base tracking-wide uppercase">
                        No credit card required to start coding.
                    </p>
                    <button onClick={onStart} className="group relative inline-flex items-center justify-center px-12 py-6 bg-app-bg text-white text-2xl md:text-3xl font-bold rounded-full hover:scale-105 transition-transform duration-300 shadow-2xl hover:shadow-slate-900/50">
                        <span>Start building for free</span>
                        <ArrowUpRight className="ml-4 w-8 h-8 text-slate-400 group-hover:text-white transition-colors" />
                    </button>
                </div>
            </section>
        </div>
    );
}
