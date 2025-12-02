import React from 'react';
import { useNavigate } from 'react-router-dom';

const Calendar: React.FC = () => {
    const navigate = useNavigate();

    // Mock data for calendar events
    const events = [
        { id: 1, title: 'Team Meeting', time: '10:00 AM', date: 'Today', type: 'meeting' },
        { id: 2, title: 'Client Call', time: '2:00 PM', date: 'Today', type: 'call' },
        { id: 3, title: 'Project Review', time: '11:00 AM', date: 'Tomorrow', type: 'review' },
    ];

    // Simple calendar grid generation (current month)
    const daysInMonth = 30; // Simplified
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return (
        <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-28 font-display text-slate-900 dark:text-white">
            {/* Top App Bar */}
            <div className="flex items-center p-4 pb-2 justify-between">
                <h2 className="text-2xl font-bold leading-tight tracking-[-0.015em] flex-1 truncate">
                    Calendar
                </h2>
                <div className="flex w-12 items-center justify-end">
                    <button className="flex items-center justify-center rounded-lg h-10 w-10 text-slate-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                        <span className="material-symbols-outlined">today</span>
                    </button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="px-4 pt-4">
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day) => (
                        <div key={day} className="text-xs font-medium text-slate-500 dark:text-zinc-500">{day}</div>
                    ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                    {days.map((day) => (
                        <div key={day} className={`aspect-square flex items-center justify-center rounded-lg text-sm ${day === 12 ? 'bg-primary text-background-dark font-bold' : // Mock "Today"
                                'bg-white dark:bg-zinc-900 border border-slate-100 dark:border-white/5'
                            }`}>
                            {day}
                        </div>
                    ))}
                </div>
            </div>

            {/* Upcoming Events */}
            <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-6">Upcoming Events</h3>
            <div className="flex flex-col gap-3 px-4">
                {events.map((event) => (
                    <div key={event.id} className="flex items-center gap-4 p-4 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-slate-100 dark:border-white/5">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${event.type === 'meeting' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' :
                                event.type === 'call' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                    'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
                            }`}>
                            <span className="material-symbols-outlined">
                                {event.type === 'meeting' ? 'groups' : event.type === 'call' ? 'call' : 'assignment'}
                            </span>
                        </div>
                        <div className="flex-1">
                            <p className="font-medium truncate">{event.title}</p>
                            <p className="text-slate-500 dark:text-zinc-400 text-sm">{event.date} • {event.time}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* FAB */}
            <button
                className="fixed bottom-24 right-4 flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-primary text-background-dark shadow-lg shadow-primary/30 hover:scale-105 transition-transform active:scale-95 z-20"
            >
                <span className="material-symbols-outlined text-4xl">add</span>
            </button>

            {/* Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 h-20 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-t border-slate-200 dark:border-zinc-800 z-10">
                <div className="flex h-full items-center justify-around max-w-lg mx-auto">
                    <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center justify-center gap-1 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white w-full h-full transition-colors">
                        <span className="material-symbols-outlined">home</span>
                        <span className="text-xs">Home</span>
                    </button>
                    <button onClick={() => navigate('/projects')} className="flex flex-col items-center justify-center gap-1 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white w-full h-full transition-colors">
                        <span className="material-symbols-outlined">folder</span>
                        <span className="text-xs">Projects</span>
                    </button>
                    <button onClick={() => navigate('/calendar')} className="flex flex-col items-center justify-center gap-1 text-primary w-full h-full">
                        <span className="material-symbols-outlined">calendar_today</span>
                        <span className="text-xs font-bold">Calendar</span>
                    </button>
                    <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center justify-center gap-1 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white w-full h-full transition-colors">
                        <span className="material-symbols-outlined">person</span>
                        <span className="text-xs">Profile</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Calendar;
