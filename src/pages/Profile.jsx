import React from 'react';
import { Layers, Trophy, Zap, CheckCircle } from 'lucide-react';
import Badge from '../components/Badge';

export default function Profile() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8 h-full overflow-y-auto text-primary-text">
            <div className="flex items-center gap-6 mb-10">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-3xl font-bold text-white shadow-xl">
                    U
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-white">User</h1>
                    <p className="text-muted-text">Aspiring Developer • Level 1</p>
                    <div className="flex gap-2 mt-3">
                        <Badge color="bg-amber-500/20 text-amber-300">Streak: 0 Days</Badge>
                        <Badge color="bg-accent/20 text-accent">Top 100% Solver</Badge>
                        <Badge color="bg-emerald-500/20 text-emerald-300">0 Connections</Badge>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-surface border border-white/5 p-6 rounded-xl">
                    <h3 className="font-bold mb-4 flex items-center text-white"><Layers size={18} className="mr-2 text-primary" /> Ladder Stats</h3>
                    <div className="space-y-4">
                        <p className="text-muted-text text-sm text-center py-4">Solve problems to see stats.</p>
                    </div>
                </div>
                <div className="bg-surface border border-white/5 p-6 rounded-xl">
                    <h3 className="font-bold mb-4 flex items-center text-white"><Trophy size={18} className="mr-2 text-amber-400" /> Recent Achievements</h3>
                    <div className="space-y-3">
                        <p className="text-muted-text text-sm text-center py-4">No recent achievements yet.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
