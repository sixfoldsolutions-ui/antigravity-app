import React from 'react';
import { useNavigate } from 'react-router-dom';

const Projects: React.FC = () => {
    const navigate = useNavigate();

    // Mock data for projects
    const projects = [
        { id: 1, name: 'Website Redesign', status: 'In Progress', dueDate: '2024-04-15' },
        { id: 2, name: 'Mobile App Launch', status: 'Planning', dueDate: '2024-05-01' },
        { id: 3, name: 'Marketing Campaign', status: 'Completed', dueDate: '2024-03-20' },
    ];

    return (
        <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-28 font-display text-slate-900 dark:text-white">
            {/* Top App Bar */}
            <div className="flex items-center p-4 pb-2 justify-between">
                <h2 className="text-2xl font-bold leading-tight tracking-[-0.015em] flex-1 truncate">
                    Projects
                </h2>
                <div className="flex w-12 items-center justify-end">
                    <button className="flex items-center justify-center rounded-lg h-10 w-10 text-slate-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                        <span className="material-symbols-outlined">search</span>
                    </button>
                </div>
            </div>

            {/* Projects List */}
            <div className="flex flex-col gap-3 px-4 pt-4">
                {projects.map((project) => (
                    <div key={project.id} className="flex items-center gap-4 p-4 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-slate-100 dark:border-white/5 cursor-pointer hover:bg-slate-50 dark:hover:bg-zinc-800/80 transition-colors">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined">folder</span>
                        </div>
                        <div className="flex-1">
                            <p className="font-medium truncate">{project.name}</p>
                            <p className="text-slate-500 dark:text-zinc-400 text-sm">Due: {new Date(project.dueDate).toLocaleDateString()}</p>
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${project.status === 'In Progress' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                                project.status === 'Completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                    'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                            }`}>
                            {project.status}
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
                    <button onClick={() => navigate('/projects')} className="flex flex-col items-center justify-center gap-1 text-primary w-full h-full">
                        <span className="material-symbols-outlined">folder</span>
                        <span className="text-xs font-bold">Projects</span>
                    </button>
                    <button onClick={() => navigate('/calendar')} className="flex flex-col items-center justify-center gap-1 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white w-full h-full transition-colors">
                        <span className="material-symbols-outlined">calendar_today</span>
                        <span className="text-xs">Calendar</span>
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

export default Projects;
