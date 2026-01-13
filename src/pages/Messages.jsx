import React, { useState } from 'react';
import { Search, Send, MoreVertical, Phone, Video, Smile, Paperclip, MessageSquare } from 'lucide-react';

const MESSAGES = [];

export default function Messages() {
    const [selectedId, setSelectedId] = useState(null);
    const activeMsg = MESSAGES.find(m => m.id === selectedId);

    return (
        <div className="h-full flex text-primary-text overflow-hidden">
            {/* Sidebar List */}
            <div className={`${selectedId ? 'hidden md:flex' : 'flex'} w-full md:w-80 flex-col border-r border-white/5 bg-surface`}>
                <div className="p-4 border-b border-white/5">
                    <h2 className="text-xl font-bold text-white mb-4">Messages</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-2.5 text-muted-text" size={18} />
                        <input
                            type="text"
                            placeholder="Search messages..."
                            className="w-full bg-app-bg border border-white/5 rounded-lg py-2 pl-9 pr-4 text-sm focus:border-primary outline-none text-white"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {MESSAGES.length > 0 ? (
                        MESSAGES.map(msg => (
                            <div
                                key={msg.id}
                                onClick={() => setSelectedId(msg.id)}
                                className={`p-4 hover:bg-white/5 cursor-pointer transition-colors border-b border-white/5 ${selectedId === msg.id ? 'bg-white/5' : ''}`}
                            >
                                <div className="flex gap-3">
                                    <div className="relative">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white">
                                            {msg.avatar}
                                        </div>
                                        {msg.unread > 0 && (
                                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-surface">
                                                {msg.unread}
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start mb-1">
                                            <h3 className="font-bold text-white truncate">{msg.name}</h3>
                                            <span className="text-xs text-muted-text">{msg.time}</span>
                                        </div>
                                        <p className={`text-sm truncate ${msg.unread > 0 ? 'text-white font-medium' : 'text-muted-text'}`}>
                                            {msg.lastMessage}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="p-8 text-center text-muted-text">
                            <p>No messages found.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Chat Area */}
            <div className={`${selectedId ? 'flex' : 'hidden md:flex'} flex-1 flex-col bg-app-bg`}>
                {activeMsg ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 border-b border-white/5 flex justify-between items-center bg-surface">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setSelectedId(null)}
                                    className="md:hidden text-muted-text hover:text-white"
                                >
                                    ←
                                </button>
                                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white">
                                    {activeMsg.avatar}
                                </div>
                                <div>
                                    <h3 className="font-bold text-white">{activeMsg.name}</h3>
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                                        <span className="text-xs text-muted-text">Online</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-4 text-muted-text">
                                <Phone size={20} className="hover:text-white cursor-pointer" />
                                <Video size={20} className="hover:text-white cursor-pointer" />
                                <MoreVertical size={20} className="hover:text-white cursor-pointer" />
                            </div>
                        </div>

                        {/* Messages List - Placeholder content */}
                        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-app-bg">
                            <div className="flex justify-center my-4">
                                <span className="text-xs text-muted-text bg-surface px-2 py-1 rounded-full">Today</span>
                            </div>
                            {/* In a real app, map through activeMsg.history */}
                            <div className="flex justify-end">
                                <div className="bg-primary text-white px-4 py-2 rounded-2xl rounded-tr-sm max-w-[80%]">
                                    <p>Hey! How's the project going?</p>
                                    <span className="text-[10px] text-white/70 block text-right mt-1">10:42 AM</span>
                                </div>
                            </div>
                            <div className="flex justify-start">
                                <div className="bg-surface border border-white/10 text-primary-text px-4 py-2 rounded-2xl rounded-tl-sm max-w-[80%]">
                                    <p>Making good progress! Just updating the color palette now.</p>
                                    <span className="text-[10px] text-muted-text block text-right mt-1">10:45 AM</span>
                                </div>
                            </div>
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-surface border-t border-white/5">
                            <div className="flex gap-3 items-center">
                                <button className="text-muted-text hover:text-white p-2 hover:bg-white/5 rounded-full transition-colors">
                                    <Paperclip size={20} />
                                </button>
                                <div className="flex-1 relative">
                                    <input
                                        type="text"
                                        placeholder="Type a message..."
                                        className="w-full bg-app-bg border border-white/5 rounded-full py-3 pl-4 pr-10 text-white focus:border-primary outline-none"
                                    />
                                    <button className="absolute right-3 top-3 text-muted-text hover:text-white">
                                        <Smile size={20} />
                                    </button>
                                </div>
                                <button className="p-3 bg-primary hover:bg-secondary text-white rounded-full transition-colors shadow-lg shadow-primary/20">
                                    <Send size={20} />
                                </button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-muted-text bg-app-bg">
                        <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center mb-4">
                            <MessageSquare size={32} className="text-white/20" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Select a message</h3>
                        <p>Choose from your existing conversations or start a new one.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
