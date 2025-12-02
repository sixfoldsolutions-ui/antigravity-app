import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { getDashboardData } from '../api';

const Dashboard: React.FC = () => {
    const navigate = useNavigate();
    const { userId } = useUser();
    const [data, setData] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const dashboardData = await getDashboardData(userId);
                setData(dashboardData);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            }
        };
        if (userId) fetchData();
    }, [userId]);

    return (
        <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-28 font-display text-slate-900 dark:text-white">
            {/* Top App Bar */}
            <div className="flex items-center p-4 pb-2 justify-between">
                <div className="flex size-12 shrink-0 items-center">
                    <div
                        className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/20"
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCmCSHx_zavOyWHS0Xt9n7oxGgwCT8s603turwnpmuQ03EVJHGmBPBvJS-wr3muOx-aY4TXXGHa3e-bAUYXDFXInZBIRW5DtZKBhYdyxavrKJb_8WdIlGZxoEj65UdDtNPsCHYl99WsthrVVG3ICrGK0sdlCcDznX7E8vCBZ4N9ZuHqVm5wd-mVQIxP4YLjauoWRI2nhbhO2Un8-4xH7cylBHe-0tI1vX9WYvYtDevGokTFypNPhDztH4hMGwjStlgVZjJei9FVNt5x")' }}
                    ></div>
                </div>
                <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 px-3 truncate">
                    Good Morning, {data?.userName || 'User'}
                </h2>
                <div className="flex w-12 items-center justify-end">
                    <button className="flex items-center justify-center rounded-lg h-10 w-10 text-slate-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
                        <span className="material-symbols-outlined">notifications</span>
                    </button>
                </div>
            </div>

            {/* Date */}
            <p className="text-slate-600 dark:text-zinc-400 text-base font-normal leading-normal px-4">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'short' })}
            </p>

            {/* Progress Section */}
            <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-6">Your Progress</h3>
            <div className="mx-4 p-4 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-slate-100 dark:border-white/5">
                <div className="flex flex-col gap-3">
                    <div className="flex gap-6 justify-between items-center">
                        <p className="font-medium">Active Goal</p>
                        <p className="text-sm">{data?.activeGoal ? 'Active' : 'No Goal'}</p>
                    </div>
                    {data?.activeGoal && (
                        <p className="text-slate-500 dark:text-zinc-400 text-sm truncate">{data.activeGoal.description}</p>
                    )}
                    <div className="rounded-full bg-slate-100 dark:bg-background-dark h-2 w-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" style={{ width: data?.activeGoal ? '25%' : '0%' }}></div>
                    </div>
                </div>
            </div>

            {/* Recent Memories Section (Replacing Upcoming Tasks for now as we don't have tasks yet) */}
            <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-6">Recent Call Insights</h3>
            <div className="flex flex-col gap-3 px-4">
                {data?.recentMemories && data.recentMemories.length > 0 ? (
                    data.recentMemories.map((memory: any) => (
                        <div key={memory.id} className="flex items-center gap-4 p-4 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-slate-100 dark:border-white/5 cursor-pointer hover:bg-slate-50 dark:hover:bg-zinc-800/80 transition-colors group">
                            <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center group-hover:bg-primary/20">
                                <span className="material-symbols-outlined text-xs">mic</span>
                            </div>
                            <div className="flex-1">
                                <p className="font-medium truncate">{memory.last_call_summary || 'Call Summary'}</p>
                                <p className="text-slate-500 dark:text-zinc-400 text-sm">{new Date(memory.created_at).toLocaleDateString()}</p>
                            </div>
                            <div className="bg-primary/10 px-2 py-0.5 rounded-full">
                                <p className="text-xs font-medium text-primary">{memory.sentiment || 'Neutral'}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-slate-500 dark:text-zinc-400 text-sm px-2">No calls yet. Tap + to start!</p>
                )}
            </div>

            {/* Recent Achievements */}
            <h3 className="text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-6">Recent Achievements</h3>
            <div className="pl-4">
                <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
                    <div className="flex-shrink-0 w-40 flex flex-col items-center justify-center gap-2 p-4 bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-slate-100 dark:border-white/5">
                        <span className="material-symbols-outlined text-primary text-4xl">local_fire_department</span>
                        <p className="font-medium text-sm">Streak</p>
                        <p className="text-slate-500 dark:text-zinc-400 text-xs text-center">Start a streak today!</p>
                    </div>
                    <div className="w-4"></div>
                </div>
            </div>

            {/* FAB */}
            <button
                onClick={() => navigate('/call')}
                className="fixed bottom-24 right-4 flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-primary text-background-dark shadow-lg shadow-primary/30 hover:scale-105 transition-transform active:scale-95 z-20"
            >
                <span className="material-symbols-outlined text-4xl">add</span>
            </button>

            {/* Bottom Nav */}
            <div className="fixed bottom-0 left-0 right-0 h-20 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border-t border-slate-200 dark:border-zinc-800 z-10">
                <div className="flex h-full items-center justify-around max-w-lg mx-auto">
                    <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center justify-center gap-1 text-primary w-full h-full">
                        <span className="material-symbols-outlined">home</span>
                        <span className="text-xs font-bold">Home</span>
                    </button>
                    <button onClick={() => navigate('/projects')} className="flex flex-col items-center justify-center gap-1 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white w-full h-full transition-colors">
                        <span className="material-symbols-outlined">folder</span>
                        <span className="text-xs">Projects</span>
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

export default Dashboard;
