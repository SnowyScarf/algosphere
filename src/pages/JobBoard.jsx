import React from 'react';
import { Briefcase, MapPin, DollarSign, Clock, Building, Search, Filter } from 'lucide-react';
import Badge from '../components/Badge';

// Empty generic placeholders or just empty array
const JOBS = [];

export default function JobBoard() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8 h-full overflow-y-auto text-primary-text">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 text-muted-text" size={20} />
                    <input
                        type="text"
                        placeholder="Search for roles, companies, or skills..."
                        className="w-full bg-surface border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:ring-1 focus:ring-primary focus:border-primary outline-none placeholder-muted-text"
                    />
                </div>
                <button className="flex items-center justify-center gap-2 px-6 py-3 bg-surface border border-white/10 rounded-xl text-muted-text hover:text-white transition-colors">
                    <Filter size={20} />
                    <span>Filters</span>
                </button>
            </div>

            <div className="space-y-4">
                {JOBS.length > 0 ? (
                    JOBS.map(job => (
                        <div key={job.id} className="bg-surface border border-white/5 p-6 rounded-xl hover:border-primary/50 transition-all cursor-pointer group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-xl font-bold text-white border border-white/10 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                                        {job.logo}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-white group-hover:text-primary transition-colors">{job.role}</h3>
                                        <div className="flex items-center gap-2 text-muted-text text-sm">
                                            <Building size={14} />
                                            <span>{job.company}</span>
                                        </div>
                                    </div>
                                </div>
                                <Badge color={job.type === 'Full-time' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}>
                                    {job.type}
                                </Badge>
                            </div>

                            <div className="flex flex-wrap gap-4 text-sm text-muted-text mb-4">
                                <div className="flex items-center gap-1.5"><MapPin size={16} /> {job.location}</div>
                                <div className="flex items-center gap-1.5"><DollarSign size={16} /> {job.salary}</div>
                                <div className="flex items-center gap-1.5"><Clock size={16} /> {job.posted}</div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {job.tags?.map(tag => (
                                    <span key={tag} className="px-2 py-1 bg-white/5 rounded text-xs text-slate-300">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-surface border border-white/5 rounded-xl">
                        <Briefcase size={48} className="mx-auto text-muted-text mb-4" />
                        <h3 className="text-xl font-bold text-white mb-2">No Jobs Found</h3>
                        <p className="text-muted-text">Check back later for new opportunities.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
