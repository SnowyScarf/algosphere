import React, { useMemo } from 'react';
import { CheckCircle, Circle, ArrowRight, Lock, List } from 'lucide-react';
import problemsData from '../assets/leetcode_top_500_classic.json';

export default function ProblemList({ onSelect }) {
    // Process and group problems by difficulty
    const groupedProblems = useMemo(() => {
        const groups = {
            Easy: [],
            Medium: [],
            Hard: []
        };

        problemsData.forEach(p => {
            if (groups[p.difficulty]) {
                groups[p.difficulty].push({
                    ...p,
                    status: 'open', // Default status
                    acceptance: 'N/A' // No acceptance rate in this dataset
                });
            }
        });

        // Convert to array for rendering
        return [
            {
                id: 'easy',
                level: "Easy Problems",
                desc: "Start here to build your fundamentals.",
                difficulty: "Easy",
                problems: groups.Easy
            },
            {
                id: 'medium',
                level: "Medium Problems",
                desc: "Challenge yourself with more complex patterns.",
                difficulty: "Medium",
                problems: groups.Medium
            },
            {
                id: 'hard',
                level: "Hard Problems",
                desc: "Master the most difficult algorithms.",
                difficulty: "Hard",
                problems: groups.Hard
            }
        ];
    }, []);

    return (
        <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 mb-2">Practice Problems</h1>
                    <p className="text-slate-400">Total Problems: {problemsData.length}</p>
                </div>

                {groupedProblems.map((level) => (
                    <div key={level.id} className="bg-surface rounded-xl border border-white/5 overflow-hidden shadow-sm hover:border-white/10 transition-colors">
                        <div className="p-6 border-b border-white/5 bg-white/[0.02]">
                            <div className="flex items-center gap-3 mb-2">
                                <div className={`p-2 rounded-lg bg-${level.difficulty === 'Easy' ? 'green' : level.difficulty === 'Medium' ? 'amber' : 'red'}-500/10 text-${level.difficulty === 'Easy' ? 'green' : level.difficulty === 'Medium' ? 'amber' : 'red'}-400`}>
                                    <List size={20} />
                                </div>
                                <h2 className="text-xl font-bold text-white shadow-sm">{level.level}</h2>
                            </div>
                            <p className="text-slate-400 text-sm ml-11">{level.desc}</p>
                        </div>
                        {/* Show only first 50 problems per category to avoid rendering issues with huge lists, or implement virtualization later if needed. For now, let's show all but maybe collapsed? No, let's just show a subset. */}
                        <div className="divide-y divide-white/5">
                            {level.problems.slice(0, 20).map((problem) => (
                                <button
                                    key={problem.id}
                                    onClick={() => onSelect(problem)}
                                    className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors group text-left"
                                >
                                    <div className="flex items-center gap-4">
                                        <Circle size={18} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
                                        <span className="font-medium text-slate-200 group-hover:text-white">
                                            {problem.id}. {problem.title}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <span className={`text-xs px-2 py-1 rounded font-medium ${problem.difficulty === 'Easy' ? 'bg-green-500/10 text-green-400' :
                                                problem.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
                                                    'bg-red-500/10 text-red-400'
                                            }`}>
                                            {problem.difficulty}
                                        </span>
                                        <ArrowRight size={16} className="text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                                    </div>
                                </button>
                            ))}
                            {level.problems.length > 20 && (
                                <div className="p-4 text-center text-slate-500 text-xs italic">
                                    And {level.problems.length - 20} more...
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
