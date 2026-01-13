import React from 'react';

export default function NavItem({ icon: Icon, label, active, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`group relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl transition-all duration-300 ${active ? 'text-white' : 'text-muted-text hover:text-white'}`}
        >
            {/* Active/Hover Background Pill */}
            <span className={`absolute inset-0 rounded-xl transition-all duration-300 ${active ? 'bg-white/10 shadow-lg shadow-primary/10 border border-white/5' : 'bg-transparent group-hover:bg-white/5 border border-transparent group-hover:border-white/5'}`}></span>

            {/* Active Indicator Dot (Bottom) */}
            <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent transition-all duration-300 ${active ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}></span>

            <Icon size={18} className={`relative z-10 transition-transform duration-300 group-hover:scale-110 ${active ? 'text-accent' : 'group-hover:text-primary'}`} />
            <span className="relative z-10 text-sm font-medium tracking-wide">{label}</span>
        </button>
    );
}
