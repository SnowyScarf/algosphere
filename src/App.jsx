import React, { useState, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation, Outlet, Navigate } from 'react-router-dom';
import { Layers, Zap } from 'lucide-react';

import NavItem from './components/NavItem';
import { AuthProvider, useAuth } from './context/AuthContext';

// Lazy Load Pages
const LandingPage = React.lazy(() => import('./pages/LandingPage'));
const ProblemList = React.lazy(() => import('./pages/ProblemList'));
const IDE = React.lazy(() => import('./pages/IDE'));
const Feed = React.lazy(() => import('./pages/Feed'));
const Network = React.lazy(() => import('./pages/Network'));
const Messages = React.lazy(() => import('./pages/Messages'));
const Courses = React.lazy(() => import('./pages/Courses'));
const JobBoard = React.lazy(() => import('./pages/JobBoard'));
const Profile = React.lazy(() => import('./pages/Profile'));
const Login = React.lazy(() => import('./pages/Login'));
const Signup = React.lazy(() => import('./pages/Signup'));
const Plan = React.lazy(() => import('./pages/Plan'));
import problemsData from './assets/leetcode_top_500_classic.json';

function Navigation() {
    const { user, userPoints, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [showProfileMenu, setShowProfileMenu] = useState(false);

    const getInitials = (name) => {
        return name
            ? name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
            : 'AU';
    };



    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-black/5 bg-surface/95 backdrop-blur-xl transition-all duration-300">
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/0 to-black/5 pointer-events-none"></div>

            <div className="relative max-w-7xl mx-auto px-4 h-[68px] flex items-center justify-between">
                <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => navigate('/')}>
                    <div className="bg-black p-2 rounded-xl shadow-lg border border-neutral-800 group-hover:scale-105 transition-transform duration-300">
                        <Layers size={20} className="text-white" />
                    </div>
                    <span className="text-lg font-bold text-primary-text tracking-tight">
                        AlgoSphere
                    </span>
                </div>

                {user ? (
                    <div className="hidden md:flex items-center gap-6">
                        <div className="flex items-center gap-6">
                            <NavItem label="Network" to="/network" />
                            <NavItem label="Jobs" to="/jobs" />
                            <NavItem label="Feed" to="/feed" />
                        </div>

                        <div className="flex items-center gap-4">
                            <NavItem label="Plan" to="/plan" />
                            <NavItem label="Courses" to="/courses" />
                            <NavItem label="Problems" to="/problems" />
                        </div>
                    </div>
                ) : (
                    <div className="hidden md:flex items-center space-x-1"></div>
                )}

                <div className="flex items-center space-x-5">
                    {user ? (
                        <>
                            <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-black shadow-sm" title="Level 3 · Top 5%">
                                <Zap size={14} fill="currentColor" />
                                <span className="font-mono font-bold text-xs">{userPoints} XP</span>
                            </div>

                            <div className="relative">
                                <button
                                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                                    className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white font-bold shadow-lg hover:ring-2 hover:ring-neutral-200 transition-all"
                                >
                                    {getInitials(user.name)}
                                </button>

                                {/* Profile Dropdown */}
                                {showProfileMenu && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setShowProfileMenu(false)}></div>
                                        <div className="absolute right-0 top-12 w-48 bg-surface border border-black/5 rounded-xl shadow-2xl py-2 z-50 animate-fade-in-up origin-top-right">
                                            <div className="px-4 py-2 border-b border-black/5 mb-1">
                                                <p className="text-sm font-bold text-primary-text truncate">{user.name}</p>
                                                <p className="text-xs text-muted-text truncate">{user.handle || user.email}</p>
                                            </div>
                                            <div onClick={() => { navigate('/profile'); setShowProfileMenu(false); }} className="w-full text-left px-4 py-2 text-sm text-muted-text hover:bg-black/5 hover:text-primary-text transition-colors cursor-pointer">Profile</div>
                                            <div className="w-full text-left px-4 py-2 text-sm text-muted-text hover:bg-black/5 hover:text-primary-text transition-colors cursor-pointer">Settings</div>
                                            <div className="h-px bg-black/5 my-1"></div>
                                            <button onClick={() => { logout(); navigate('/'); }} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-500/10 transition-colors">Sign Out</button>
                                        </div>
                                    </>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-3">
                            <button onClick={() => navigate('/login')} className="px-5 py-2.5 rounded-xl text-sm font-medium text-muted-text hover:text-primary-text hover:bg-black/5 transition-all">
                                Sign in
                            </button>
                            <button onClick={() => navigate('/signup')} className="px-5 py-2.5 rounded-xl text-sm font-bold bg-primary hover:bg-secondary text-white transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5">
                                Get Started
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}

function Layout() {
    return (
        <div className="min-h-screen flex flex-col bg-app-bg font-sans text-primary-text">
            <Navigation />
            <div className="h-20"></div> {/* Spacer */}
            <main className="flex-1 overflow-hidden h-[calc(100vh-64px)]">
                <Suspense fallback={<div className="flex items-center justify-center h-full">Loading...</div>}>
                    <Outlet />
                </Suspense>
            </main>
        </div>
    );
}

function ProblemWrapper() {
    const { addPoints } = useAuth();
    const navigate = useNavigate();
    return <ProblemList onSelect={(p) => navigate(`/ide/${p.id}`)} />
}

function IDEWrapper() {

    const { addPoints } = useAuth();
    const navigate = useNavigate();
    return <IDE
        problem={null}
        onBack={() => navigate('/problems')}
        onSolved={() => addPoints(50)}
        onNext={() => navigate('/problems')}
    />;
}


export default function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route element={<Layout />}>
                        <Route path="/" element={<HomeHandler />} />
                        <Route path="/login" element={<LoginWrapper />} />
                        <Route path="/signup" element={<SignupWrapper />} />
                        <Route path="/problems" element={<ProblemWrapper />} />
                        <Route path="/ide" element={<IDEWrapper />} />
                        <Route path="/ide/:id" element={<IDEWrapper />} />
                        <Route path="/feed" element={<FeedWrapper />} />
                        <Route path="/network" element={<Network />} />
                        <Route path="/messages" element={<Messages />} />
                        <Route path="/courses" element={<Courses />} />
                        <Route path="/jobs" element={<JobBoard />} />
                        <Route path="/plan" element={<Plan />} />
                        <Route path="/profile" element={<Profile />} />
                    </Route>
                </Routes>
            </Router>
        </AuthProvider>
    );
}

// Helper components to bridge the gap between old props and new Router/Context
function HomeHandler() {
    const { user } = useAuth();
    const navigate = useNavigate();

    return <LandingPage
        onStart={() => user ? navigate('/problems') : navigate('/signup')}
        onExplore={() => user ? navigate('/feed') : navigate('/signup')}
    />;
}

function LoginWrapper() {
    const { login } = useAuth();
    const navigate = useNavigate();
    return <Login onLogin={(u) => { login(u); navigate('/feed'); }} onSignup={() => navigate('/signup')} />;
}

function SignupWrapper() {
    const { login } = useAuth();
    const navigate = useNavigate();
    return <Signup onLogin={() => navigate('/login')} onSignupSuccess={(u) => { login(u); navigate('/feed'); }} />;
}

function FeedWrapper() {
    const { user } = useAuth();
    const navigate = useNavigate();
    // Feed expected 'user' and 'setView'.
    return <Feed user={user} setView={(view) => navigate('/' + view)} />;
}