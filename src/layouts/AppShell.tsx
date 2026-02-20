import { type ReactNode } from 'react';
import { Navbar } from './Navbar';

interface AppShellProps {
    children: ReactNode;
    activeTab: string;
    onTabChange: (tab: string) => void;
}

export function AppShell({ children, activeTab, onTabChange }: AppShellProps) {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            <Navbar activeTab={activeTab} onTabChange={onTabChange} />

            <main className="flex-1 flex flex-col p-10">
                <div className="max-w-[1700px] mx-auto w-full">
                    <div className="mb-10 flex justify-between items-end">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-1 bg-oncf-red rounded-full" />
                                <h1 className="text-xs font-black text-slate-400 orbitron uppercase tracking-[4px]">Mission Control</h1>
                            </div>
                            <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase font-orbitron">
                                {activeTab.replace('-', ' ')}
                            </h2>
                        </div>
                        <div className="flex gap-4">
                            <div className="oncf-card py-2 px-6 flex items-center gap-4 bg-white shadow-sm border-slate-100">
                                <div className="text-right">
                                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Vitesse Réseau</div>
                                    <div className="text-sm font-black orbitron text-slate-900">22.4 TBPS</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
                        {children}
                    </div>
                </div>
            </main>

            <footer className="px-10 py-6 border-t border-slate-100 bg-white flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <div>© 2026 ONCF Train Intelligence Platform</div>
                <div className="flex gap-8">
                    <span className="hover:text-oncf-red cursor-pointer transition-colors">Documentation</span>
                    <span className="hover:text-oncf-red cursor-pointer transition-colors">Support Technique</span>
                    <span className="hover:text-oncf-red cursor-pointer transition-colors">Statut Serveur</span>
                </div>
            </footer>
        </div>
    );
}
