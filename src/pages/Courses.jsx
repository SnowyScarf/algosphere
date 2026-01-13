import React from 'react';
import { BookOpen, Brain, GitBranch, Database, Cpu, Search, Play, Clock, Star, TrendingUp, MessageSquare, Users } from 'lucide-react';

const COURSES = {
    "Generative AI": [
        {
            title: "LLM Fundamentals",
            description: "Understand the architecture behind GPT-4, Llama, and modern Transformers.",
            level: "Intermediate",
            duration: "12h",
            rating: 4.9,
            imageColor: "from-pink-500/20 to-rose-500/20",
            icon: Brain,
            iconColor: "text-pink-400"
        },
        {
            title: "Building RAG Applications",
            description: "Learn to build context-aware AI agents using Vector Databases and LangChain.",
            level: "Advanced",
            duration: "18h",
            rating: 4.8,
            imageColor: "from-purple-500/20 to-indigo-500/20",
            icon: Database,
            iconColor: "text-purple-400"
        },
        {
            title: "Prompt Engineering Mastery",
            description: "The art of communicating with AI to get precise, deterministic outputs.",
            level: "Beginner",
            duration: "6h",
            rating: 4.7,
            imageColor: "from-blue-500/20 to-cyan-500/20",
            icon: MessageSquare,
            iconColor: "text-blue-400"
        }
    ],
    "Data Structures & Algorithms (DSA)": [
        {
            title: "The Graph Theory Guide",
            description: "BFS, DFS, Dijkstra, and A* search. Master the nodes that connect the world.",
            level: "Intermediate",
            duration: "20h",
            rating: 4.9,
            imageColor: "from-emerald-500/20 to-teal-500/20",
            icon: GitBranch,
            iconColor: "text-emerald-400"
        },
        {
            title: "Dynamic Programming Patterns",
            description: "Break down complex problems into overlapping sub-problems. No more DP fear.",
            level: "Hard",
            duration: "25h",
            rating: 5.0,
            imageColor: "from-orange-500/20 to-amber-500/20",
            icon: Cpu,
            iconColor: "text-orange-400"
        },
        {
            title: "Sorting & Searching Deep Dive",
            description: "Beyond Quicksort. Understand Hybrid Sorts, TimSort, and Binary Search variants.",
            level: "Beginner",
            duration: "10h",
            rating: 4.6,
            imageColor: "from-cyan-500/20 to-blue-500/20",
            icon: Search,
            iconColor: "text-cyan-400"
        }
    ],
    "Recommendation AI": [
        {
            title: "Modern Recommender Systems",
            description: "Collaborative Filtering, Matrix Factorization, and Deep Learning for RecSys.",
            level: "Advanced",
            duration: "22h",
            rating: 4.9,
            imageColor: "from-indigo-500/20 to-violet-500/20",
            icon: Star,
            iconColor: "text-indigo-400"
        },
        {
            title: "Two-Tower Architecture",
            description: "Build scalable retrieval and ranking models for millions of items.",
            level: "Expert",
            duration: "15h",
            rating: 4.8,
            imageColor: "from-fuchsia-500/20 to-pink-500/20",
            icon: TrendingUp,
            iconColor: "text-fuchsia-400"
        },
        {
            title: "Personalization Engines",
            description: "Real-time user profiling and session-based recommendations.",
            level: "Intermediate",
            duration: "14h",
            rating: 4.7,
            imageColor: "from-lime-500/20 to-green-500/20",
            icon: Users,
            iconColor: "text-lime-400"
        }
    ]
};

export default function Courses() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-12 h-full overflow-y-auto text-primary-text bg-app-bg scroll-smooth">
            <header className="mb-16 text-center">
                <h2 className="text-4xl font-bold text-white mb-4">Structured Learning Paths</h2>
                <p className="text-muted-text text-lg max-w-2xl mx-auto">
                    Curated curriculums designed to take you from hello world to system architect.
                </p>
            </header>

            <div className="space-y-20">
                {Object.entries(COURSES).map(([category, courses]) => (
                    <section key={category}>
                        <div className="flex items-end gap-4 mb-8 border-b border-white/5 pb-4">
                            <h3 className="text-2xl font-bold text-white tracking-tight">{category}</h3>
                            <span className="text-muted-text text-sm font-medium pb-1">{courses.length} Courses</span>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {courses.map((course, i) => (
                                <div key={i} className="flex flex-col group bg-surface border border-white/5 rounded-3xl overflow-hidden hover:border-primary/30 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1">
                                    {/* Thumbnail Area */}
                                    <div className={`h-48 bg-gradient-to-br ${course.imageColor} relative flex items-center justify-center overflow-hidden`}>
                                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-40 mix-blend-overlay"></div>
                                        <course.icon size={64} className={`${course.iconColor} opacity-80 group-hover:scale-110 transition-transform duration-500 drop-shadow-lg`} />

                                        <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-white flex items-center gap-1 border border-white/10">
                                            <Clock size={12} className="text-slate-400" /> {course.duration}
                                        </div>
                                    </div>

                                    {/* Content Area */}
                                    <div className="p-6 flex-1 flex flex-col">
                                        <div className="flex justify-between items-start mb-3">
                                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border ${course.level === 'Beginner' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                                                course.level === 'Intermediate' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                                                    'bg-purple-500/10 border-purple-500/20 text-purple-400'
                                                }`}>
                                                {course.level}
                                            </span>
                                            <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                                                <Star size={12} fill="currentColor" /> {course.rating}
                                            </div>
                                        </div>

                                        <h4 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-primary transition-colors">
                                            {course.title}
                                        </h4>
                                        <p className="text-muted-text text-sm leading-relaxed mb-6 line-clamp-2">
                                            {course.description}
                                        </p>

                                        <div className="mt-auto">
                                            <button className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl text-sm font-bold text-white transition-all flex items-center justify-center gap-2 group-hover:border-primary/30 group-hover:bg-primary/10 group-hover:text-indigo-300">
                                                <Play size={16} fill="currentColor" /> Start Learning
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>

            <div className="mt-20 text-center">
                <p className="text-muted-text">More modules coming soon...</p>
            </div>
        </div>
    );
}
