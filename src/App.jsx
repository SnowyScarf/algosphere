import React, { useState } from 'react';
import {
    Code, MessageSquare, BookOpen, Briefcase, Zap, Layers, Users, MessageCircle, LogIn
} from 'lucide-react';

import NavItem from './components/NavItem';
import LandingPage from './pages/LandingPage';
import ProblemList from './pages/ProblemList';
import IDE from './pages/IDE';
import Feed from './pages/Feed';
import Network from './pages/Network';
import Messages from './pages/Messages';
import Courses from './pages/Courses';
import JobBoard from './pages/JobBoard';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Signup from './pages/Signup';
import problemsData from './assets/leetcode_top_500_classic.json';

export default function App() {
    const [view, setView] = useState('landing');
    const [activeProblem, setActiveProblem] = useState(null);
    const [userPoints, setUserPoints] = useState(0);
    const [user, setUser] = useState(null); // Replaces isLoggedIn
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    const handleLogin = (loggedInUser) => {
        if (loggedInUser) {
            setUser({
                name: loggedInUser.name || 'User',
                email: loggedInUser.email,
                handle: '@' + (loggedInUser.name ? loggedInUser.name.toLowerCase().replace(/\s+/g, '') : 'user')
            });
        } else {
            // Mock login with a default user for now if they bypass signup
            setUser({
                name: 'Demo User',
                email: 'demo@algosphere.dev',
                handle: '@demouser'
            });
        }
        setView('feed');
    };

    const handleSignupSuccess = (userData) => {
        // Set user from signup data
        setUser({
            name: userData.name,
            email: userData.email,
            handle: '@' + userData.name.toLowerCase().replace(/\s+/g, '')
        });
        setView('feed');
    };

    const handleLogout = () => {
        setUser(null);
        setView('landing');
    };

    const handleProblemSolved = (points = 50) => {
        setUserPoints(prev => prev + points);
    };

    const getInitials = (name) => {
        return name
            ? name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
            : 'AU';
    };

    const renderView = () => {
        switch (view) {
            case 'landing': return <LandingPage
                onStart={() => user ? setView('problems') : setView('signup')}
                onExplore={() => user ? setView('feed') : setView('signup')}
            />;
            case 'login': return <Login onLogin={handleLogin} onSignup={() => setView('signup')} />;
            case 'signup': return <Signup onLogin={() => setView('login')} onSignupSuccess={handleSignupSuccess} />;
            case 'problems': return <ProblemList onSelect={(p) => { setActiveProblem(p); setView('ide'); }} />;
            case 'ide': return <IDE
                problem={activeProblem}
                onBack={() => setView('problems')}
                onSolved={() => handleProblemSolved(50)}
                onNext={() => {
                    // Find current index
                    const currentIndex = problemsData.findIndex(p => p.id === activeProblem.id);
                    // Navigate to next if exists
                    if (currentIndex < problemsData.length - 1) {
                        setActiveProblem(problemsData[currentIndex + 1]);
                    } else {
                        setView('problems'); // Back to list if done
                    }
                }}
            />;
            case 'feed': return <Feed />;
            case 'network': return <Network />;
            case 'messages': return <Messages />;
            case 'courses': return <Courses />;
            case 'jobs': return <JobBoard />;
            case 'profile': return <Profile />;
            default: return <LandingPage />;
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-app-bg font-sans text-primary-text">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0F172A]/80 backdrop-blur-xl transition-all duration-300">
                {/* Subtle Gradient & Noise Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/0 to-slate-950/20 pointer-events-none"></div>

                <div className="relative max-w-7xl mx-auto px-4 h-[68px] flex items-center justify-between">
                    <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setView('landing')}>
                        <div className="bg-gradient-to-tr from-primary to-secondary p-2 rounded-xl shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
                            <Layers size={20} className="text-white" />
                        </div>
                        <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 tracking-tight">
                            AlgoSphere
                        </span>
                    </div>

                    {user ? (
                        <div className="hidden md:flex items-center gap-1">
                            <div className="flex items-center gap-1 pr-4 border-r border-white/5">
                                <NavItem icon={Code} label="Problems" active={view === 'problems' || view === 'ide'} onClick={() => setView('problems')} />
                                <NavItem icon={MessageSquare} label="Feed" active={view === 'feed'} onClick={() => setView('feed')} />
                                <NavItem icon={Users} label="Network" active={view === 'network'} onClick={() => setView('network')} />
                                <NavItem icon={MessageCircle} label="Chat" active={view === 'messages'} onClick={() => setView('messages')} />
                            </div>
                            <div className="flex items-center gap-2 pl-2">
                                <NavItem icon={Briefcase} label="Jobs" variant="cta" active={view === 'jobs'} onClick={() => setView('jobs')} />
                                <NavItem icon={BookOpen} label="Courses" variant="cta" active={view === 'courses'} onClick={() => setView('courses')} />
                            </div>
                        </div>
                    ) : (
                        <div className="hidden md:flex items-center space-x-1"></div>
                    )}

                    <div className="flex items-center space-x-5">
                        {user ? (
                            <>
                                <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 shadow-[0_0_12px_rgba(250,204,21,0.2)] hover:shadow-[0_0_15px_rgba(250,204,21,0.4)] transition-shadow cursor-default" title="Level 3 · Top 5%">
                                    <Zap size={14} fill="currentColor" />
                                    <span className="font-mono font-bold text-xs">{userPoints} XP</span>
                                </div>

                                <div className="relative">
                                    <button
                                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                                        className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20 hover:ring-2 hover:ring-accent transition-all"
                                    >
                                        {getInitials(user.name)}
                                    </button>

                                    {/* Profile Dropdown */}
                                    {showProfileMenu && (
                                        <>
                                            <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)}></div>
                                            <div className="absolute right-0 top-12 w-48 bg-slate-900 border border-slate-700/50 rounded-xl shadow-2xl py-2 z-50 animate-fade-in-up origin-top-right">
                                                <div className="px-4 py-2 border-b border-white/5 mb-1">
                                                    <p className="text-sm font-bold text-white truncate">{user.name}</p>
                                                    <p className="text-xs text-muted-text truncate">{user.handle || user.email}</p>
                                                </div>
                                                <button onClick={() => { setView('profile'); setShowProfileMenu(false); }} className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors">Profile</button>
                                                <button className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white transition-colors">Settings</button>
                                                <div className="h-px bg-white/5 my-1"></div>
                                                <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors">Sign Out</button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center gap-3">
                                <button onClick={() => setView('login')} className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all">
                                    Sign in
                                </button>
                                <button onClick={() => setView('signup')} className="px-5 py-2.5 rounded-xl text-sm font-bold bg-primary hover:bg-secondary text-white transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5">
                                    Get Started
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {/* Main Content Spacer for Fixed Nav */}
            <div className="h-20"></div>

            {/* Main Content */}
            <main className="flex-1 overflow-hidden h-[calc(100vh-64px)]">
                {renderView()}
            </main>
        </div>
    );
}