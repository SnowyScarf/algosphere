
import React, { useState, useEffect } from 'react';
import {
    Code, MessageSquare, BookOpen, Briefcase, Zap, CheckCircle,
    AlertCircle, ChevronRight, Play, Terminal, Filter, ArrowUp,
    Layers, Brain, Trophy, Users,
    MessageCircle, MoreHorizontal, Share2, Heart, Send, Search
} from 'lucide-react';

// --- Mock Data ---

const PROBLEMS = [
    {
        id: 1,
        title: "Two Sum",
        difficulty: "Easy",
        topic: "Array",
        acceptance: "48%",
        l0: {
            desc: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
            starterCode: "class Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        # Write your L0 solution here\n        pass"
        },
        ladder: [
            {
                level: 1,
                title: "L1: Brute Force Approach",
                desc: "Let's simplify. Can you find ANY pair of numbers in the list that sum up to the target using a nested loop? Don't worry about optimization yet. Just return the indices.",
                starterCode: "# L1: Write a nested loop to find the pair\nfor i in range(len(nums)):\n    # Inner loop here..."
            },
            {
                level: 2,
                title: "L2: Hash Map Visualization",
                desc: "The brute force is O(n²). To make it O(n), we need to remember what we've seen. Create a dictionary (hash map) where you store value: index. As you iterate, check if target - current_value exists in the map.",
                starterCode: "# L2: Initialize a hash map\nseen = {}\nfor i, num in enumerate(nums):\n    # Check if target - num is in seen\n    pass"
            }
        ]
    },
    {
        id: 2,
        title: "Reverse Linked List",
        difficulty: "Medium",
        topic: "Linked List",
        acceptance: "72%",
        l0: {
            desc: "Given the head of a singly linked list, reverse the list, and return the reversed list.",
            starterCode: "class Solution:\n    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:\n        pass"
        },
        ladder: [
            {
                level: 1,
                title: "L1: Iterative Logic",
                desc: "Focus on just one node. How do you change the next pointer of the current node to point to the previous node instead of the next one?",
                starterCode: "# L1: curr.next = prev"
            }
        ]
    },
    {
        id: 3,
        title: "Climbing Stairs",
        difficulty: "Easy",
        topic: "DP",
        acceptance: "52%",
        l0: { desc: "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?", starterCode: "def climbStairs(n): pass" },
        ladder: []
    }
];

const FEED_POSTS = [
    {
        id: 1,
        author: "Sarah Jen",
        role: "Software Engineer @ Google",
        avatar: "SJ",
        content: "Just cracked the Google L4 interview! The 'Ladder Method' on AlgoSphere was a game changer. I used to get stuck on DP problems immediately, but breaking it down to L1 helped me visualize the sub-problems.",
        likes: 342,
        comments: 45,
        time: "2h"
    },
    {
        id: 2,
        author: "David Chen",
        role: "CS Student @ Stanford",
        avatar: "DC",
        content: "Is anyone else finding the Graph traversal ladder tricky? I'm stuck on L2 of Dijkstra's algorithm. Looking for a study buddy!",
        likes: 128,
        comments: 12,
        time: "5h"
    },
    {
        id: 3,
        author: "AlgoSphere Official",
        role: "Platform Update",
        avatar: "AS",
        content: "🚀 New Course Alert: System Design for Beginners is now live! We cover scaling, load balancing, and database sharding with interactive diagrams.",
        likes: 890,
        comments: 156,
        time: "1d"
    }
];

const PEOPLE = [
    { id: 1, name: "Alice M.", role: "Frontend Dev @ Amazon", mutual: 12, connected: false },
    { id: 2, name: "Bob Smith", role: "Data Scientist @ Netflix", mutual: 4, connected: false },
    { id: 3, name: "Charlie D.", role: "Tech Lead @ Stripe", mutual: 23, connected: true },
    { id: 4, name: "Diana P.", role: "Student @ MIT", mutual: 1, connected: false },
];

const MESSAGES = [
    { id: 1, name: "Charlie D.", lastMsg: "Hey! Saw your solution to Two Sum. Efficient approach!", time: "10m", unread: true },
    { id: 2, name: "Alice M.", lastMsg: "Thanks for the referral link.", time: "2d", unread: false },
];

const JOBS = [
    { id: 1, role: "Junior Data Scientist", company: "Spotify", location: "Remote", type: "Internship" },
    { id: 2, role: "Software Engineer I", company: "Netflix", location: "Los Gatos, CA", type: "Full-time" },
    { id: 3, role: "ML Intern", company: "Hugging Face", location: "Paris/Remote", type: "Internship" }
];

// --- Components ---
const NavItem = ({ icon: Icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`flex flex-col md:flex-row items-center md:space-x-2 px-3 py-2 rounded-lg transition-colors ${active ? 'text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
    >
        <Icon size={20} className={active ? "text-indigo-400" : ""} />
        <span className="text-xs md:text-sm mt-1 md:mt-0">{label}</span>
        {active && <div className="md:hidden h-1 w-1 bg-indigo-500 rounded-full mt-1"></div>}
    </button>
);

const Badge = ({ children, color = "bg-slate-700" }) => (
    <span className={`${color} text-xs px-2 py-0.5 rounded text-white font-medium`}>
        {children}
    </span>
);

// --- Sub-Views ---

function LandingPage({ onStart }) {
    return (
        <div className="overflow-y-auto h-full text-slate-200">
            {/* Hero */}
            <div className="relative pt-20 pb-32 overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] -z-10"></div>
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white">
                        Master Algorithms. <br/>
                        <span className="text-indigo-400">Build Your Network.</span>
                    </h1>
                    <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
                        The professional community for developers. Learn with our adaptive <strong>Ladder System</strong>, show off your skills, and get hired.
                    </p>
                    <div className="flex justify-center gap-4">
                        <button onClick={onStart} className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center transition-all shadow-lg shadow-indigo-600/25">
                            Start Solving <ChevronRight className="ml-2" />
                        </button>
                        <button className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-xl font-semibold text-lg border border-slate-700 transition-all">
                            Join Community
                        </button>
                    </div>
                </div>
            </div>

            {/* Feature Grid */}
            <div className="max-w-6xl mx-auto px-4 pb-24">
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-indigo-500/50 transition-colors">
                        <div className="w-12 h-12 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-400 mb-4"><Layers /></div>
                        <h3 className="text-xl font-bold mb-2 text-white">Learn via Ladder</h3>
                        <p className="text-slate-400">Failing L0? Drop down to L1 for a simplified version. Build confidence before tackling the main problem.</p>
                    </div>
                    <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-indigo-500/50 transition-colors">
                        <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400 mb-4"><Users /></div>
                        <h3 className="text-xl font-bold mb-2 text-white">Connect & Grow</h3>
                        <p className="text-slate-400">Network with peers and mentors. Share your achievements and get noticed by top companies.</p>
                    </div>
                    <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-indigo-500/50 transition-colors">
                        <div className="w-12 h-12 bg-amber-500/10 rounded-lg flex items-center justify-center text-amber-400 mb-4"><Briefcase /></div>
                        <h3 className="text-xl font-bold mb-2 text-white">Get Hired</h3>
                        <p className="text-slate-400">Direct connections to companies hiring junior DS & Algo engineers. Track your applications.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ProblemList({ onSelect }) {
    return (
        <div className="max-w-5xl mx-auto px-4 py-8 overflow-y-auto h-full text-slate-200">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-3xl font-bold mb-2 text-white">Problem Set</h2>
                    <p className="text-slate-400">Curated challenges with adaptive difficulty ladders.</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center px-3 py-2 bg-slate-800 rounded-lg text-sm hover:bg-slate-700 text-white"><Filter size={16} className="mr-2"/> Filters</button>
                </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-slate-800 text-sm font-medium text-slate-400 bg-slate-800/50">
                    <div className="col-span-1">Status</div>
                    <div className="col-span-6">Title</div>
                    <div className="col-span-2">Acceptance</div>
                    <div className="col-span-2">Difficulty</div>
                    <div className="col-span-1"></div>
                </div>
                {PROBLEMS.map((p, idx) => (
                    <div key={p.id} className="grid grid-cols-12 gap-4 p-4 border-b border-slate-800 hover:bg-slate-800/30 items-center transition-colors group">
                        <div className="col-span-1 flex justify-center">
                            {idx === 0 ? <CheckCircle size={18} className="text-emerald-500" /> : <div className="w-4 h-4 rounded-full border border-slate-600"></div>}
                        </div>
                        <div className="col-span-6 font-medium text-white group-hover:text-indigo-400 cursor-pointer" onClick={() => onSelect(p)}>
                            {p.title}
                            {p.ladder.length > 0 && <span className="ml-2 text-xs bg-indigo-900 text-indigo-300 px-1.5 py-0.5 rounded">Ladder Available</span>}
                        </div>
                        <div className="col-span-2 text-slate-400">{p.acceptance}</div>
                        <div className="col-span-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${p.difficulty === 'Easy' ? 'bg-emerald-900 text-emerald-300' : p.difficulty === 'Medium' ? 'bg-amber-900 text-amber-300' : 'bg-rose-900 text-rose-300'}`}>
                                {p.difficulty}
                            </span>
                        </div>
                        <div className="col-span-1 flex justify-end">
                            <button onClick={() => onSelect(p)} className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white">
                                <Play size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function IDE({ problem, onBack }) {
    const [ladderStep, setLadderStep] = useState(0);
    const [code, setCode] = useState(problem.l0.starterCode);
    const [output, setOutput] = useState(null);
    const [activeTab, setActiveTab] = useState('desc');
    const [aiChat, setAiChat] = useState([{ role: 'system', text: "Hi! I'm your AI Tutor. I see you're working on ${problem.title}. If you get stuck, I can help you break it down."}]);
    const [isAiTyping, setIsAiTyping] = useState(false);

    useEffect(() => {
        if (ladderStep === 0) setCode(problem.l0.starterCode);
        else setCode(problem.ladder[ladderStep - 1].starterCode);
    }, [ladderStep, problem]);

    const runCode = () => {
        setOutput({ type: 'info', text: 'Compiling...' });
        setTimeout(() => {
            if (ladderStep === 0) {
                setOutput({ type: 'error', text: 'Runtime Error: Time Limit Exceeded.\nYour brute force approach is too slow for large inputs.' });
            } else {
                setOutput({ type: 'success', text: 'Test Cases Passed! (L' + ladderStep + ' Context)' });
            }
        }, 1000);
    };

    const askAI = () => {
        setIsAiTyping(true);
        const userMsg = { role: 'user', text: "I'm stuck, can you give me a hint?" };
        setAiChat([...aiChat, userMsg]);
        setTimeout(() => {
            let response = "";
            if (ladderStep === 0) response = "It looks like your O(n^2) approach is timing out. Have you considered using a Ladder step (L1) to try a simpler version first, or L2 to see the Hash Map approach?";
            else if (ladderStep === 1) response = "Great, you're on L1. Focus on simply finding the pair without worrying about speed. Does your nested loop cover all combinations?";
            else response = "You are on L2 (Hash Map). Remember, the key is to store the value as a key and its index as the value. seen[num] = index.";
            setAiChat(prev => [...prev, { role: 'system', text: response }]);
            setIsAiTyping(false);
        }, 1500);
    };

    const currentContent = ladderStep === 0 ? problem.l0 : problem.ladder[ladderStep - 1];

    return (
        <div className="h-[calc(100vh-64px)] flex flex-col bg-slate-950 text-slate-200">
            {/* Toolbar */}
            <div className="h-12 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-4">
                <div className="flex items-center">
                    <button onClick={onBack} className="mr-4 text-slate-400 hover:text-white"><ChevronRight className="rotate-180" size={20}/></button>
                    <h1 className="font-semibold text-white">{problem.id}. {problem.title}</h1>
                    {ladderStep > 0 && <span className="ml-3 px-2 py-0.5 rounded text-xs bg-indigo-600 font-bold text-white">L{ladderStep} Mode</span>}
                </div>
                <div className="flex items-center space-x-2">
                    <button onClick={runCode} className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 rounded text-sm font-medium transition-colors flex items-center text-white"><Play size={14} className="mr-2"/> Run</button>
                    <button className="px-4 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded text-sm font-medium transition-colors">Submit</button>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* Left Panel */}
                <div className="w-1/3 border-r border-slate-800 flex flex-col bg-slate-900/50">
                    <div className="flex border-b border-slate-800">
                        <button onClick={() => setActiveTab('desc')} className={`flex-1 py-3 text-sm font-medium border-b-2 ${activeTab === 'desc' ? 'border-indigo-500 text-white' : 'border-transparent text-slate-500'}`}>Description</button>
                        <button onClick={() => setActiveTab('ladder')} className={`flex-1 py-3 text-sm font-medium border-b-2 ${activeTab === 'ladder' ? 'border-indigo-500 text-white' : 'border-transparent text-slate-500'}`}>Ladder ({problem.ladder.length})</button>
                    </div>
                    <div className="flex-1 overflow-y-auto p-6">
                        {activeTab === 'desc' && (
                            <>
                                <h2 className="text-xl font-bold mb-4 text-white">{ladderStep === 0 ? problem.title : currentContent.title}</h2>
                                <div className="flex gap-2 mb-4">
                                    <Badge>{problem.difficulty}</Badge>
                                    <Badge color="bg-indigo-900 text-indigo-200">Topic: {problem.topic}</Badge>
                                </div>
                                <p className="text-slate-300 leading-relaxed mb-6">{currentContent.desc}</p>
                                {ladderStep === 0 && output?.type === 'error' && (
                                    <div className="mt-8 p-4 bg-indigo-900/20 border border-indigo-500/50 rounded-xl">
                                        <h4 className="font-semibold text-indigo-400 mb-2 flex items-center"><Layers size={16} className="mr-2"/> Stuck? Try the Ladder.</h4>
                                        <p className="text-sm text-slate-400 mb-3">Break this problem down into simpler versions to build your understanding.</p>
                                        <div className="flex flex-col gap-2">
                                            {problem.ladder.map((l) => (
                                                <button key={l.level} onClick={() => { setLadderStep(l.level); setOutput(null); }} className="text-left px-3 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm transition-colors flex justify-between items-center group text-white">
                                                    <span>L{l.level}: {l.title}</span><ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity"/>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {ladderStep > 0 && (
                                    <button onClick={() => setLadderStep(0)} className="mt-4 text-sm text-indigo-400 hover:underline flex items-center">
                                        <ArrowUp size={14} className="mr-1"/> Return to Main Problem (L0)
                                    </button>
                                )}
                            </>
                        )}
                        {activeTab === 'ladder' && (
                            <div className="space-y-4">
                                <div className={`p-4 rounded-xl border ${ladderStep === 0 ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-800 bg-slate-800/50'}`}>
                                    <div className="flex justify-between items-center mb-2"><span className="font-bold text-white">L0: Main Problem</span>{ladderStep === 0 && <span className="text-xs bg-indigo-600 px-2 py-0.5 rounded text-white">Active</span>}</div>
                                    <p className="text-xs text-slate-400">The full complexity problem.</p>
                                    {ladderStep !== 0 && <button onClick={() => setLadderStep(0)} className="mt-2 text-xs text-indigo-400">Switch to L0</button>}
                                </div>
                                {problem.ladder.map(l => (
                                    <div key={l.level} className={`p-4 rounded-xl border ${ladderStep === l.level ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-800 bg-slate-800/50'}`}>
                                        <div className="flex justify-between items-center mb-2"><span className="font-bold text-white">L{l.level}: {l.title}</span>{ladderStep === l.level && <span className="text-xs bg-indigo-600 px-2 py-0.5 rounded text-white">Active</span>}</div>
                                        <p className="text-xs text-slate-400">{l.desc.substring(0, 60)}...</p>
                                        {ladderStep !== l.level && <button onClick={() => setLadderStep(l.level)} className="mt-2 text-xs text-indigo-400">Switch to L{l.level}</button>}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                {/* Editor */}
                <div className="flex-1 flex flex-col min-w-0">
                    <textarea className="flex-1 bg-[#0d1117] text-slate-300 font-mono text-sm p-4 resize-none focus:outline-none" value={code} onChange={(e) => setCode(e.target.value)} spellCheck="false"></textarea>
                    {output && (
                        <div className={`h-32 border-t border-slate-800 p-4 overflow-y-auto font-mono text-sm ${output.type === 'error' ? 'bg-red-900/10 text-red-200' : 'bg-slate-900 text-slate-300'}`}>
                            <div className="flex items-center mb-1 font-bold">{output.type === 'error' ? <AlertCircle size={14} className="mr-2"/> : <Terminal size={14} className="mr-2"/>}{output.type === 'error' ? 'Error' : 'Console'}</div>
                            <pre className="whitespace-pre-wrap">{output.text}</pre>
                        </div>
                    )}
                </div>
                {/* AI Tutor */}
                <div className="w-80 border-l border-slate-800 flex flex-col bg-slate-900">
                    <div className="p-3 border-b border-slate-800 font-medium flex items-center justify-between text-slate-200"><span className="flex items-center"><Brain size={16} className="mr-2 text-purple-400"/> AI Tutor</span><span className="text-xs bg-slate-800 px-2 py-0.5 rounded text-slate-400">DeepSeek v2</span></div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {aiChat.map((msg, i) => (
                            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-200 rounded-bl-none'}`}>{msg.text}</div>
                            </div>
                        ))}
                        {isAiTyping && <div className="flex justify-start"><div className="bg-slate-800 rounded-2xl rounded-bl-none px-3 py-2"><div className="flex space-x-1"><div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></div><div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-100"></div><div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-200"></div></div></div></div>}
                    </div>
                    <div className="p-3 border-t border-slate-800">
                        <button onClick={askAI} className="w-full py-2 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-600/50 rounded-lg text-sm transition-colors">Ask for a hint (L{ladderStep})</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Feed() {
    return (
        <div className="max-w-2xl mx-auto px-4 py-8 h-full overflow-y-auto text-slate-200">
            {/* Create Post */}
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl mb-6">
                <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white shrink-0">JD</div>
                    <div className="flex-1">
                        <input type="text" placeholder="Start a post..." className="w-full bg-slate-800 border-none rounded-full px-4 py-2.5 text-sm text-white focus:ring-1 focus:ring-indigo-500 outline-none placeholder-slate-400" />
                        <div className="flex gap-4 mt-3 ml-2">
                            <button className="flex items-center text-slate-400 text-sm hover:text-white"><Code size={16} className="mr-2 text-blue-400"/> Code Snippet</button>
                            <button className="flex items-center text-slate-400 text-sm hover:text-white"><Zap size={16} className="mr-2 text-amber-400"/> Achievement</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Feed Divider */}
            <div className="flex items-center justify-between mb-4">
                <div className="h-[1px] bg-slate-800 flex-1"></div>
                <span className="px-3 text-xs text-slate-500 uppercase font-medium">Your Feed</span>
                <div className="h-[1px] bg-slate-800 flex-1"></div>
            </div>

            {/* Posts */}
            <div className="space-y-4">
                {FEED_POSTS.map(post => (
                    <div key={post.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl hover:border-slate-700 transition-colors">
                        <div className="flex items-start gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-xs">{post.avatar}</div>
                            <div>
                                <h3 className="text-sm font-bold text-white">{post.author}</h3>
                                <p className="text-xs text-slate-400">{post.role}</p>
                                <p className="text-xs text-slate-500">{post.time} • <span className="text-slate-400">Public</span></p>
                            </div>
                            <button className="ml-auto text-slate-500 hover:text-white"><MoreHorizontal size={16}/></button>
                        </div>

                        <p className="text-sm text-slate-200 mb-4 whitespace-pre-line leading-relaxed">{post.content}</p>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-slate-400 text-sm">
                            <button className="flex items-center space-x-2 hover:text-indigo-400 transition-colors"><Heart size={18}/> <span>{post.likes}</span></button>
                            <button className="flex items-center space-x-2 hover:text-white transition-colors"><MessageCircle size={18}/> <span>{post.comments}</span></button>
                            <button className="flex items-center space-x-2 hover:text-white transition-colors"><Share2 size={18}/> <span>Share</span></button>
                            <button className="flex items-center space-x-2 hover:text-white transition-colors"><Send size={18}/> <span>Send</span></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function Network() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8 h-full overflow-y-auto text-slate-200">
            <div className="bg-gradient-to-r from-emerald-900/30 to-teal-900/30 rounded-2xl p-6 mb-8 border border-emerald-500/20 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold mb-1 text-white">Your Network</h2>
                    <p className="text-emerald-200/70 text-sm">Connect with peers solving similar Ladders.</p>
                </div>
                <div className="bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-700">
                    <span className="text-2xl font-bold text-white block text-center">548</span>
                    <span className="text-xs text-slate-400 uppercase">Connections</span>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                {PEOPLE.map(person => (
                    <div key={person.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center text-lg font-bold text-slate-400">
                            {person.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-white">{person.name}</h3>
                            <p className="text-xs text-slate-400 mb-1">{person.role}</p>
                            <p className="text-xs text-slate-500">{person.mutual} mutual connections</p>
                        </div>
                        <button className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${person.connected ? 'border border-slate-600 text-slate-300 hover:bg-slate-800' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
                            {person.connected ? 'Message' : 'Connect'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

function Messages() {
    const [selectedId, setSelectedId] = useState(1);
    const activeMsg = MESSAGES.find(m => m.id === selectedId);

    return (
        <div className="max-w-6xl mx-auto h-[calc(100vh-80px)] py-4 px-4 flex gap-4 text-slate-200">
            {/* Sidebar */}
            <div className="w-1/3 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
                <div className="p-4 border-b border-slate-800">
                    <h2 className="font-bold text-white mb-3">Messages</h2>
                    <div className="relative">
                        <Search size={14} className="absolute left-3 top-2.5 text-slate-500"/>
                        <input type="text" placeholder="Search messages" className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs text-white focus:border-indigo-500 outline-none"/>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {MESSAGES.map(msg => (
                        <div
                            key={msg.id}
                            onClick={() => setSelectedId(msg.id)}
                            className={`p-4 border-b border-slate-800 cursor-pointer hover:bg-slate-800/50 transition-colors ${selectedId === msg.id ? 'bg-slate-800/80 border-l-4 border-l-indigo-500' : 'border-l-4 border-l-transparent'}`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <h3 className={`text-sm ${msg.unread ? 'font-bold text-white' : 'font-medium text-slate-300'}`}>{msg.name}</h3>
                                <span className="text-xs text-slate-500">{msg.time}</span>
                            </div>
                            <p className={`text-xs truncate ${msg.unread ? 'text-slate-200 font-medium' : 'text-slate-500'}`}>{msg.lastMsg}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Window */}
            <div className="flex-1 bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-hidden">
                <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white text-xs">{activeMsg.name.charAt(0)}</div>
                        <span className="font-bold text-white">{activeMsg.name}</span>
                    </div>
                    <MoreHorizontal size={20} className="text-slate-400 cursor-pointer"/>
                </div>

                <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-950/50">
                    {/* Mock conversation history */}
                    <div className="flex justify-start">
                        <div className="bg-slate-800 text-slate-200 px-4 py-2 rounded-2xl rounded-tl-none max-w-[70%] text-sm">
                            Hey John! How's the Two Sum optimization going?
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <div className="bg-indigo-600 text-white px-4 py-2 rounded-2xl rounded-tr-none max-w-[70%] text-sm">
                            Just figured it out using the hash map approach! The L2 hint really helped.
                        </div>
                    </div>
                    <div className="flex justify-start">
                        <div className="bg-slate-800 text-slate-200 px-4 py-2 rounded-2xl rounded-tl-none max-w-[70%] text-sm">
                            {activeMsg.lastMsg}
                        </div>
                    </div>
                </div>

                <div className="p-4 border-t border-slate-800 bg-slate-900">
                    <div className="flex gap-2">
                        <input type="text" placeholder="Write a message..." className="flex-1 bg-slate-950 border border-slate-800 rounded-full px-4 py-2 text-sm text-white focus:ring-1 focus:ring-indigo-500 outline-none"/>
                        <button className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-full transition-colors"><Send size={18}/></button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Courses() {
    return (
        <div className="max-w-6xl mx-auto px-4 py-8 h-full overflow-y-auto text-slate-200">
            <h2 className="text-3xl font-bold mb-8 text-white">Structured Learning Paths</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {['DSA Beginner to Mastery', 'System Design 101', 'SQL Crash Course'].map((course, i) => (
                    <div key={i} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden group hover:border-indigo-500/50 transition-all">
                        <div className="h-40 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                            <BookOpen size={48} className="text-slate-700 group-hover:text-indigo-500 transition-colors"/>
                        </div>
                        <div className="p-5">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-lg font-bold text-white">{course}</h3>
                                {i === 1 && <span className="bg-amber-900 text-amber-200 text-xs px-2 py-1 rounded">Premium</span>}
                            </div>
                            <p className="text-slate-400 text-sm mb-4">Master the fundamentals with video lessons, quizzes, and ladder-integrated practice problems.</p>
                            <div className="w-full bg-slate-800 h-1.5 rounded-full mb-4">
                                <div className="bg-indigo-500 h-1.5 rounded-full" style={{width: i === 0 ? '45%' : '0%'}}></div>
                            </div>
                            <button className="w-full py-2 bg-slate-800 hover:bg-indigo-600 hover:text-white rounded-lg text-sm font-medium transition-colors text-white">
                                {i === 0 ? 'Continue Learning' : 'Start Course'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function JobBoard() {
    return (
        <div className="max-w-5xl mx-auto px-4 py-8 h-full overflow-y-auto text-slate-200">
            <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 rounded-2xl p-8 mb-8 border border-indigo-500/20">
                <h2 className="text-2xl font-bold mb-2 text-white">Internships & Junior Roles</h2>
                <p className="text-indigo-200">Opportunities curated for AlgoSphere learners.</p>
            </div>

            <div className="space-y-4">
                {JOBS.map(job => (
                    <div key={job.id} className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex justify-between items-center hover:bg-slate-800/50 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-slate-900 font-bold text-xl">
                                {job.company[0]}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">{job.role}</h3>
                                <div className="text-slate-400 text-sm flex gap-3">
                                    <span>{job.company}</span>
                                    <span>•</span>
                                    <span>{job.location}</span>
                                    <span>•</span>
                                    <span className="text-indigo-400">{job.type}</span>
                                </div>
                            </div>
                        </div>
                        <button className="px-6 py-2 border border-slate-600 text-white rounded-lg hover:bg-white hover:text-slate-900 transition-colors font-medium">Apply</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

function Profile() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8 h-full overflow-y-auto text-slate-200">
            <div className="flex items-center gap-6 mb-10">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-3xl font-bold text-white shadow-xl">
                    JD
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-white">John Doe</h1>
                    <p className="text-slate-400">Aspiring Data Scientist • Level 12</p>
                    <div className="flex gap-2 mt-3">
                        <Badge color="bg-amber-500/20 text-amber-300">Streak: 14 Days</Badge>
                        <Badge color="bg-indigo-500/20 text-indigo-300">Top 5% Solver</Badge>
                        <Badge color="bg-emerald-500/20 text-emerald-300">500+ Connections</Badge>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                    <h3 className="font-bold mb-4 flex items-center text-white"><Layers size={18} className="mr-2 text-indigo-400"/> Ladder Stats</h3>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-slate-400">L0 Solved (First Try)</span>
                                <span className="text-white">42</span>
                            </div>
                            <div className="w-full bg-slate-800 h-2 rounded-full"><div className="bg-emerald-500 h-2 rounded-full" style={{width: '60%'}}></div></div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-slate-400">Solved via L1/L2</span>
                                <span className="text-white">18</span>
                            </div>
                            <div className="w-full bg-slate-800 h-2 rounded-full"><div className="bg-indigo-500 h-2 rounded-full" style={{width: '30%'}}></div></div>
                        </div>
                    </div>
                </div>
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
                    <h3 className="font-bold mb-4 flex items-center text-white"><Trophy size={18} className="mr-2 text-amber-400"/> Recent Achievements</h3>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-800 rounded-lg text-amber-400"><Zap size={16}/></div>
                            <div className="text-sm">
                                <div className="text-white font-medium">Week Warrior</div>
                                <div className="text-slate-500">Solved problems 7 days in a row</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-800 rounded-lg text-emerald-400"><CheckCircle size={16}/></div>
                            <div className="text-sm">
                                <div className="text-white font-medium">Graph Master</div>
                                <div className="text-slate-500">Completed 10 Graph problems</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// --- Main Application ---

export default function App() {
    const [view, setView] = useState('landing');
    const [activeProblem, setActiveProblem] = useState(null);
    const [userPoints] = useState(1250);

    const renderView = () => {
        switch(view) {
            case 'landing': return <LandingPage onStart={() => setView('problems')} />;
            case 'problems': return <ProblemList onSelect={(p) => { setActiveProblem(p); setView('ide'); }} />;
            case 'ide': return <IDE problem={activeProblem} onBack={() => setView('problems')} />;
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
        <div className="min-h-screen flex flex-col bg-slate-950 font-sans text-slate-200">
            {/* Navigation */}
            <nav className="border-b border-slate-800 bg-slate-900/95 sticky top-0 z-50 backdrop-blur">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setView('landing')}>
                        <div className="bg-indigo-600 p-1.5 rounded-lg">
                            <Layers size={24} className="text-white" />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                            AlgoSphere
                        </span>
                    </div>

                    <div className="hidden md:flex items-center space-x-1">
                        <NavItem icon={Code} label="Problems" active={view === 'problems' || view === 'ide'} onClick={() => setView('problems')} />
                        <NavItem icon={MessageSquare} label="Feed" active={view === 'feed'} onClick={() => setView('feed')} />
                        <NavItem icon={Users} label="Network" active={view === 'network'} onClick={() => setView('network')} />
                        <NavItem icon={MessageCircle} label="Chat" active={view === 'messages'} onClick={() => setView('messages')} />
                        <NavItem icon={Briefcase} label="Jobs" active={view === 'jobs'} onClick={() => setView('jobs')} />
                        <NavItem icon={BookOpen} label="Courses" active={view === 'courses'} onClick={() => setView('courses')} />
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="hidden md:flex items-center space-x-1 text-amber-400">
                            <Zap size={16} fill="currentColor" />
                            <span className="font-mono font-bold">{userPoints} XP</span>
                        </div>
                        <button onClick={() => setView('profile')} className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-500/20">
                            JD
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 overflow-hidden h-[calc(100vh-64px)]">
                {renderView()}
            </main>
        </div>
    );
}