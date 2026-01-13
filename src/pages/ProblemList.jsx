import React from 'react';
import { CheckCircle, Circle, ArrowRight, Play, Lock } from 'lucide-react';

const PROBLEMS = [
    {
        id: 1,
        level: "Level 1: Arrays & Hashing",
        desc: "The foundation of algorithmic interviews. Master hashmaps and array manipulation.",
        problems: [
            { id: 1, title: "Two Sum", difficulty: "Easy", acceptance: "52%", status: "solved" },
            { id: 2, title: "Valid Anagram", difficulty: "Easy", acceptance: "48%", status: "open" },
            { id: 3, title: "Group Anagrams", difficulty: "Medium", acceptance: "35%", status: "locked" },
            { id: 4, title: "Top K Frequent Elements", difficulty: "Medium", acceptance: "42%", status: "locked" }
        ]
    },
    {
        id: 2,
        level: "Level 2: Two Pointers",
        desc: "Optimize space and time by traversing arrays from both ends.",
        problems: [
            { id: 5, title: "Valid Palindrome", difficulty: "Easy", acceptance: "61%", status: "open" },
            { id: 6, title: "3Sum", difficulty: "Medium", acceptance: "33%", status: "locked" },
            { id: 7, title: "Container With Most Water", difficulty: "Medium", acceptance: "54%", status: "locked" }
        ]
    },
    {
        id: 3,
        level: "Level 3: Sliding Window",
        desc: "Efficiently handle subarray problems with dynamic windows.",
        problems: [
            { id: 8, title: "Best Time to Buy and Sell Stock", difficulty: "Easy", acceptance: "58%", status: "open" },
            { id: 9, title: "Longest Substring Without Repeating", difficulty: "Medium", acceptance: "34%", status: "locked" }
        ]
    }
];

export default function ProblemList({ onSelect }) {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8 h-full overflow-y-auto custom-scrollbar">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Algorithm Ladder</h1>
                <p className="text-muted-text">Master Data Structures & Algorithms step-by-step.</p>
            </div>

            <div className="space-y-6">
                {PROBLEMS.map((level) => (
                    <div key={level.id} className="bg-surface border border-white/5 rounded-xl overflow-hidden hover:border-white/10 transition-colors">
                        <div className="p-4 bg-white/5 flex justify-between items-center border-b border-white/5">
                            <div>
                                <h3 className="font-bold text-white text-lg">{level.level}</h3>
                                <p className="text-sm text-slate-400">{level.desc}</p>
                            </div>
                            <span className="text-xs font-bold px-2 py-1 bg-white/10 rounded text-slate-300">
                                {level.problems.filter(p => p.status === 'solved').length} / {level.problems.length}
                            </span>
                        </div>
                        <div className="divide-y divide-white/5">
                            {level.problems.map((problem) => (
                                <div
                                    key={problem.id}
                                    onClick={() => onSelect(problem)}
                                    className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors group cursor-pointer"
                                >
                                    <div className="flex items-center gap-4">
                                        {problem.status === 'solved' ? (
                                            <CheckCircle className="text-emerald-500" size={20} />
                                        ) : (
                                            <Circle className="text-slate-600 group-hover:text-slate-400" size={20} />
                                        )}
                                        <div>
                                            <h4 className={`font-medium ${problem.status === 'locked' ? 'text-slate-500' : 'text-slate-200 group-hover:text-white'}`}>
                                                {problem.title}
                                            </h4>
                                            <div className="flex items-center gap-2 text-xs text-slate-500">
                                                <span className={`px-1.5 py-0.5 rounded ${problem.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400' :
                                                    problem.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
                                                        'bg-rose-500/10 text-rose-400'
                                                    }`}>
                                                    {problem.difficulty}
                                                </span>
                                                <span>• {problem.acceptance}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        {problem.status === 'locked' ? (
                                            <Lock size={18} className="text-slate-700" />
                                        ) : (
                                            <button className="p-2 hover:bg-indigo-500/20 rounded-full text-slate-400 hover:text-indigo-400 transition-colors">
                                                <ArrowRight size={18} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
