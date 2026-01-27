import React from 'react';
import { NavLink } from 'react-router-dom';

export default function NavItem({ icon: Icon, label, to }) {
    return (
        <NavLink
            to={to}
            className={({ isActive }) => `group relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl transition-all duration-300 font-medium text-sm
                ${isActive
                    ? 'bg-black text-white shadow-md'
                    : 'text-neutral-500 hover:text-black hover:bg-neutral-100'
                }`
            }
        >
            {Icon && <Icon size={18} className="relative z-10 transition-transform duration-300 group-hover:scale-110" />}
            <span className="relative z-10 tracking-wide">{label}</span>
        </NavLink>
    );
}
