import { useState, useEffect } from 'react';
import { AlertTriangle, Bell, Zap, Gauge, Radio, Lightbulb, Lock, Terminal, Activity } from 'lucide-react';
import { cn } from '../../lib/utils';

export function Driver() {
    const [throttle, setThrottle] = useState(0);
    const [brake, setBrake] = useState(0);
    const [speed, setSpeed] = useState(0);
    const [pantoUp, setPantoUp] = useState(false);
    const [doorsLocked, setDoorsLocked] = useState(true);
    const [lightsOn, setLightsOn] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setSpeed(prev => {
                const target = throttle * 3.2 - brake * 2.5;
                const next = prev + (target - prev) * 0.05;
                return next < 0 ? 0 : next;
            });
        }, 100);
        return () => clearInterval(interval);
    }, [throttle, brake]);

    return (
        <div className="animate-in fade-in slide-in-from-bottom-5 duration-1000">
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_450px] gap-10">
                <div className="space-y-10">
                    <div className="oncf-card p-10 flex flex-col items-center justify-center relative overflow-hidden h-[500px] bg-white ring-1 ring-slate-100">
                        <div className="absolute top-10 left-10 flex items-center gap-4">
                            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg transform rotate-3">
                                <Gauge className="w-5 h-5 text-oncf-red" />
                            </div>
                            <h3 className="orbitron font-black text-[10px] tracking-[4px] text-slate-400 uppercase">Indicateur de Vitesse Digital</h3>
                        </div>

                        <div className="text-center relative">
                            <div className="text-[160px] font-black font-orbitron text-slate-900 leading-none tracking-tighter tabular-nums">{Math.round(speed)}</div>
                            <div className="text-sm font-black text-slate-400 uppercase tracking-[10px] mt-4">Kilomètres par Heure</div>
                        </div>

                        <div className="absolute bottom-10 inset-x-10">
                            <div className="flex justify-between items-end mb-4">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Limite de Ligne: 320 KM/H</span>
                                <span className="text-[10px] font-black text-oncf-red orbitron">{Math.round((speed / 320) * 100)}%</span>
                            </div>
                            <div className="h-4 bg-slate-50 border border-slate-100 rounded-full overflow-hidden shadow-inner p-0.5">
                                <div
                                    className={cn(
                                        "h-full rounded-full transition-all duration-300 relative",
                                        speed > 300 ? "bg-oncf-red shadow-[0_0_20px_rgba(192,57,43,0.3)]" : "bg-oncf-red"
                                    )}
                                    style={{ width: `${Math.min((speed / 320) * 100, 100)}%` }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="oncf-card p-10 bg-slate-900 text-white group">
                            <div className="flex justify-between items-center mb-10">
                                <div className="text-xs font-black orbitron uppercase tracking-[2px] text-oncf-orange">Traction Principale</div>
                                <Zap className="w-5 h-5 opacity-20 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <input
                                type="range"
                                min="0" max="100"
                                value={throttle}
                                onChange={(e) => setThrottle(parseInt(e.target.value))}
                                className="w-full h-3 bg-slate-800 rounded-full appearance-none outline-none cursor-pointer accent-oncf-red mb-8"
                            />
                            <div className="flex justify-between items-end">
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Puissance Modulée</div>
                                <div className="text-4xl font-black orbitron">{throttle}%</div>
                            </div>
                        </div>

                        <div className="oncf-card p-10 border-2 border-slate-100 group">
                            <div className="flex justify-between items-center mb-10">
                                <div className="text-xs font-black orbitron uppercase tracking-[2px] text-slate-400">Freinage de Service</div>
                                <Activity className="w-5 h-5 text-slate-200 group-hover:text-oncf-red transition-colors" />
                            </div>
                            <input
                                type="range"
                                min="0" max="100"
                                value={brake}
                                onChange={(e) => setBrake(parseInt(e.target.value))}
                                className="w-full h-3 bg-slate-100 rounded-full appearance-none outline-none cursor-pointer accent-slate-900 mb-8"
                            />
                            <div className="flex justify-between items-end">
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Pression Pneumatique</div>
                                <div className="text-4xl font-black orbitron text-slate-900">{brake}%</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-10">
                    <div className="oncf-card p-10">
                        <h3 className="text-[10px] font-black text-slate-400 orbitron tracking-[3px] uppercase mb-10 text-center">Systèmes Auxiliaires</h3>
                        <div className="grid grid-cols-2 gap-5">
                            {[
                                { id: 'panto', label: 'Pantographe', icon: Zap, status: pantoUp, toggle: () => setPantoUp(!pantoUp), activeColor: 'bg-oncf-red' },
                                { id: 'doors', label: 'Verrouillage', icon: Lock, status: doorsLocked, toggle: () => setDoorsLocked(!doorsLocked), activeColor: 'bg-oncf-orange' },
                                { id: 'lights', label: 'Éclairage', icon: Lightbulb, status: lightsOn, toggle: () => setLightsOn(!lightsOn), activeColor: 'bg-yellow-500' },
                                { id: 'radio', label: 'Radio GSMR', icon: Radio, status: true, toggle: () => { }, activeColor: 'bg-green-500' },
                            ].map((sys) => (
                                <button
                                    key={sys.id}
                                    onClick={sys.toggle}
                                    className={cn(
                                        "p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-4 group",
                                        sys.status ? cn("border-transparent ring-4 ring-slate-100 shadow-xl", sys.activeColor) : "border-slate-100 bg-white hover:bg-slate-50"
                                    )}
                                >
                                    <sys.icon className={cn("w-6 h-6", sys.status ? "text-white" : "text-slate-300 group-hover:text-slate-900")} />
                                    <span className={cn("text-[10px] font-black uppercase tracking-widest", sys.status ? "text-white" : "text-slate-400")}>{sys.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="oncf-card p-10">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="p-2 bg-slate-100 rounded-lg"><Terminal className="w-4 h-4 text-slate-900" /></div>
                            <h3 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Log Central Cockpit</h3>
                        </div>
                        <div className="space-y-4 font-mono text-[10px] font-bold uppercase overflow-hidden">
                            <div className="text-green-600 flex gap-3">
                                <span className="opacity-40">08:42:12</span>
                                <span>[INFO] SYSTÈME ETCS NIVEAU 2 ACTIF</span>
                            </div>
                            <div className="text-slate-400 flex gap-3">
                                <span className="opacity-40">08:42:15</span>
                                <span>[INFO] CONNEXION GSMR STABLE (RABAT-V)</span>
                            </div>
                            <div className="text-oncf-orange flex gap-3">
                                <span className="opacity-40">08:42:18</span>
                                <span>[WARN] TEMPÉRATURE CABINE: 24.2°C</span>
                            </div>
                            <div className="text-slate-400 flex gap-3">
                                <span className="opacity-40">08:42:21</span>
                                <span>[INFO] PANTOGRAPHE EN POSITION HAUTE</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-10 bg-oncf-red rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                        <AlertTriangle className="absolute -top-10 -right-10 w-48 h-48 opacity-10 group-hover:rotate-12 transition-transform" />
                        <div className="flex items-center gap-3 mb-4">
                            <Bell className="w-5 h-5 animate-bounce" />
                            <span className="text-[10px] font-black uppercase tracking-widest orbitron">Urgence</span>
                        </div>
                        <h4 className="text-lg font-black uppercase leading-tight mb-4">Freinage d'Urgence</h4>
                        <p className="text-[11px] font-medium leading-relaxed opacity-80 uppercase">Utiliser uniquement en cas d'obstruction immédiate de la voie.</p>
                        <button className="w-full mt-6 bg-white text-oncf-red border-none py-4 rounded-2xl font-black uppercase text-xs tracking-[4px] shadow-lg active:scale-95 transition-all">
                            ACTIVER
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

