import React from 'react';
import { Search, Bell, User, ChevronDown, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

const Topbar = ({ toggleSidebar }) => {
    return (
        <header className="h-20 glass-panel border-b border-r-0 border-border/50 sticky top-0 z-30 px-6 flex items-center justify-between">
            <div className="flex items-center gap-6">
                <button
                    onClick={toggleSidebar}
                    className="p-2 hover:bg-surface-hover rounded-lg transition-colors text-text-muted hover:text-text"
                >
                    <Menu size={20} />
                </button>

                <div className="hidden md:flex relative group max-w-sm w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted group-focus-within:text-primary transition-colors">
                        <Search size={18} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search attendance, users, reports..."
                        className="input-field pl-10 h-10 text-sm focus:ring-1 focus:ring-primary/30"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                        <span className="text-[10px] px-1.5 py-0.5 rounded border border-border text-text-muted bg-surface uppercase tracking-tight font-mono">
                            /
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
                <button className="relative p-2 hover:bg-surface-hover rounded-full transition-all text-text-muted hover:text-text group">
                    <Bell size={20} className="group-hover:rotate-12 transition-transform" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background ring-2 ring-primary/20 ring-offset-1"></span>
                </button>

                <div className="w-[1px] h-6 bg-border mx-1"></div>

                <button className="flex items-center gap-3 p-1 pl-2 hover:bg-surface-hover rounded-full transition-all group">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-text leading-none mb-1">Tauqeer Khan</p>
                        <p className="text-[10px] text-text-muted leading-none">Senior Admin</p>
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-tr from-primary to-secondary rounded-full flex items-center justify-center text-white border-2 border-border group-hover:border-primary/50 transition-colors shadow-lg shadow-black/20">
                        <User size={20} />
                    </div>
                    <ChevronDown size={16} className="text-text-muted group-hover:text-text transition-colors mr-1" />
                </button>
            </div>
        </header>
    );
};

export default Topbar;
