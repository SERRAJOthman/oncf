import { LayoutGrid, Gauge, Calculator, Search, Zap, BarChart3, Settings, Bell, UserCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavbarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'driver', label: 'Conduite', icon: Gauge },
    { id: 'technician', label: 'Technique', icon: Zap },
    { id: 'engineer', label: 'Ingénierie', icon: Calculator },
    { id: 'explorer', label: 'Train Explorer', icon: Search },
    { id: 'viewer', label: 'Vue 3D', icon: Zap },
    { id: 'deep-dive', label: 'Analytique', icon: BarChart3 },
    { id: 'servo', label: 'Systèmes', icon: Settings },
];

export function Navbar({ activeTab, onTabChange }: NavbarProps) {
    return (
        <nav className="h-20 bg-white border-b border-slate-100 px-10 flex items-center justify-between sticky top-0 z-50">
            <div className="flex items-center gap-12">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-oncf-red rounded-xl flex items-center justify-center shadow-lg shadow-red-200">
                        <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <span className="font-orbitron font-black text-lg tracking-tighter text-slate-900 leading-none block">ONCF</span>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-[2px]">Train Intelligence</span>
                    </div>
                </div>

                <div className="flex items-center gap-1">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => onTabChange(item.id)}
                            className={cn(
                                "px-5 py-2.5 rounded-xl flex items-center gap-3 transition-all group relative",
                                activeTab === item.id
                                    ? "bg-slate-900 text-white shadow-xl shadow-slate-200"
                                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                            )}
                        >
                            <item.icon className={cn(
                                "w-4 h-4 transition-transform group-hover:scale-110",
                                activeTab === item.id ? "text-oncf-red" : "text-slate-400 group-hover:text-slate-900"
                            )} />
                            <span className="text-[11px] font-black uppercase tracking-wider">{item.label}</span>
                            {activeTab === item.id && (
                                <div className="absolute -bottom-[26px] left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-oncf-red rounded-full" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="hidden xl:flex items-center bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl group focus-within:ring-2 focus-within:ring-slate-100 transition-all">
                    <Search className="w-4 h-4 text-slate-400 group-focus-within:text-slate-900" />
                    <input
                        type="text"
                        placeholder="Rechercher un train, un capteur..."
                        className="bg-transparent border-none outline-none text-[11px] font-bold text-slate-900 px-3 w-64 placeholder:text-slate-400"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <button className="p-2.5 text-slate-400 hover:text-oncf-red transition-colors relative">
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-oncf-red rounded-full border-2 border-white" />
                    </button>
                    <div className="h-8 w-px bg-slate-100 mx-2" />
                    <div className="flex items-center gap-3 pl-2">
                        <div className="text-right">
                            <div className="text-[11px] font-black text-slate-900 uppercase">Admin Port</div>
                            <div className="text-[9px] font-bold text-green-500 uppercase tracking-widest">Connecté</div>
                        </div>
                        <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center border border-slate-200 shadow-sm overflow-hidden">
                            <UserCircle className="w-6 h-6 text-slate-400" />
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
