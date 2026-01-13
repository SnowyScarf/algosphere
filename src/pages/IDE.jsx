import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Save, Settings, ChevronRight, Terminal, Upload, AlertCircle, Bot, Code2, Cpu } from 'lucide-react';

export default function IDE({ problem }) {
    const [ladderStep, setLadderStep] = useState(1);
    const [code, setCode] = useState(`// Welcome to AlgoSphere IDE\n// Language: Python 3\n\ndef solution(nums):\n    # Write your O(n) or O(log n) solution here\n    pass\n`);
    const [output, setOutput] = useState("");
    const [activeTab, setActiveTab] = useState('console');
    const [aiChat, setAiChat] = useState([]);

    const runCode = () => {
        setOutput("Running tests...\nTest Case 1: [2, 7, 11, 15], target=9\n> Passed (0.04ms)\nTest Case 2: [3, 2, 4], target=6\n> Passed (0.02ms)\n\nAll tests passed! Update ladder status...");
        setLadderStep(prev => prev < 5 ? prev + 1 : 5);
    };

    const getAiHint = () => {
        const hint = "Try using a Hash Map to store the complements. This will reduce lookup time to O(1).";
        setAiChat([...aiChat, { role: 'ai', text: hint }]);
    };

    return (
        <div className="h-full flex flex-col lg:flex-row bg-app-bg text-primary-text overflow-hidden">
            {/* Left Panel: Problem Context */}
            <div className="w-full lg:w-1/3 flex flex-col border-r border-white/5 bg-surface">
                <div className="p-4 border-b border-white/5">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-amber-500/20 text-amber-400">Medium</span>
                        <span className="px-2 py-0.5 rounded text-xs font-bold bg-indigo-500/20 text-indigo-400">Arrays</span>
                    </div>
                    <h1 className="text-xl font-bold text-white mb-2">Two Sum - Optimization II</h1>
                    <p className="text-sm text-muted-text">
                        Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
                    </p>
                </div>

                {/* Ladder Progress - Mini Visualization */}
                <div className="p-4 border-b border-white/5 bg-app-bg/50">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-white uppercase flex items-center gap-1">
                            <Cpu size={14} className="text-emerald-400" /> Mental Model Ladder
                        </span>
                        <span className="text-xs text-muted-text">{Math.round((ladderStep / 5) * 100)}% Match</span>
                    </div>
                    <div className="flex gap-1 h-1.5">
                        {[1, 2, 3, 4, 5].map(step => (
                            <div key={step} className={`flex-1 rounded-full ${step <= ladderStep ? 'bg-emerald-500' : 'bg-white/10'}`}></div>
                        ))}
                    </div>
                    <div className="mt-2 text-xs text-slate-400 italic">
                        {ladderStep === 1 && "Start: Brute Force Approach (O(n²))"}
                        {ladderStep === 2 && "Hint: Can we trade space for time?"}
                        {ladderStep === 3 && "Optimization: Introducing Hash Map"}
                        {ladderStep === 4 && "Refinement: Single Pass Implementation"}
                        {ladderStep === 5 && "Mastery: Optimal Solution O(n)"}
                    </div>
                </div>

                {/* AI Assistant Chat */}
                <div className="flex-1 flex flex-col overflow-hidden">
                    <div className="p-3 bg-white/5 border-b border-white/5 flex items-center justify-between">
                        <span className="text-sm font-bold text-white flex items-center gap-2">
                            <Bot size={16} className="text-indigo-400" /> AI Coach
                        </span>
                        <span className="text-xs text-muted-text">Online</span>
                    </div>
                    <div className="flex-1 p-4 overflow-y-auto space-y-3">
                        {aiChat.length === 0 && (
                            <div className="text-center text-xs text-muted-text mt-10">
                                Stuck? Ask for a hint without revealing the full solution.
                            </div>
                        )}
                        {aiChat.map((msg, idx) => (
                            <div key={idx} className={`p-3 rounded-lg text-sm ${msg.role === 'ai' ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-100 mr-8' : 'bg-slate-700 ml-8'}`}>
                                {msg.text}
                            </div>
                        ))}
                    </div>
                    <div className="p-3 border-t border-white/5">
                        <button
                            onClick={getAiHint}
                            className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-medium text-slate-300 transition-colors flex items-center justify-center gap-2"
                        >
                            <AlertCircle size={14} /> Get nudge (doesn't affect score)
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Panel: Code Editor */}
            <div className="flex-1 flex flex-col bg-[#0B0F19]">
                {/* Editor Toolbar */}
                <div className="h-12 border-b border-white/5 flex items-center justify-between px-4 bg-surface">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-sm text-slate-400 hover:text-white cursor-pointer transition-colors">
                            <Code2 size={16} /> <span className="font-mono">solution.py</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={runCode} className="flex items-center gap-2 px-3 py-1.5 bg-primary hover:bg-secondary text-white rounded-md text-xs font-bold transition-all shadow-lg shadow-primary/20">
                            <Play size={14} fill="currentColor" /> Run
                        </button>
                        <button className="p-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                            <Settings size={16} />
                        </button>
                    </div>
                </div>

                {/* Editor Area */}
                <div className="flex-1 relative">
                    <textarea
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        className="w-full h-full bg-[#0B0F19] text-slate-300 font-mono text-sm p-4 outline-none resize-none leading-relaxed"
                        spellCheck="false"
                    />
                </div>

                {/* Console/Output Panel */}
                <div className="h-1/3 border-t border-white/5 flex flex-col bg-surface">
                    <div className="flex border-b border-white/5">
                        <button
                            onClick={() => setActiveTab('console')}
                            className={`px-4 py-2 text-xs font-medium border-b-2 transition-colors ${activeTab === 'console' ? 'border-primary text-white' : 'border-transparent text-muted-text hover:text-slate-300'}`}
                        >
                            Console
                        </button>
                        <button
                            onClick={() => setActiveTab('tests')}
                            className={`px-4 py-2 text-xs font-medium border-b-2 transition-colors ${activeTab === 'tests' ? 'border-primary text-white' : 'border-transparent text-muted-text hover:text-slate-300'}`}
                        >
                            Test Cases
                        </button>
                    </div>
                    <div className="flex-1 p-4 font-mono text-sm overflow-y-auto text-slate-400">
                        {output ? (
                            <pre className="whitespace-pre-wrap">{output}</pre>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center opacity-50">
                                <Terminal size={24} className="mb-2" />
                                <span>Run code to see output</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
