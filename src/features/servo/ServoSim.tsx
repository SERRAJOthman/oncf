import { useState, useEffect } from 'react';
import { Settings, Zap, Play, Pause, RefreshCw, BarChart2, Cpu, ShieldAlert, Waves } from 'lucide-react';
import { AreaChart, Area, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const generateSignal = (freq: number) => {
    return Array.from({ length: 50 }, (_, i) => ({
        time: i,
        val: Math.sin(i * freq) * 50 + 50 + (Math.random() - 0.5) * 10
    }));
};

export function ServoSim() {
    const [angle, setAngle] = useState(45);
    const [frequency, setFrequency] = useState(0.2);
    const [isPlaying, setIsPlaying] = useState(true);
    const [data, setData] = useState(generateSignal(0.2));

    useEffect(() => {
        if (!isPlaying) return;
        const interval = setInterval(() => {
            setData(generateSignal(frequency));
        }, 500);
        return () => clearInterval(interval);
    }, [isPlaying, frequency]);

    return (
        <div className="animate-in fade-in zoom-in-95 duration-700">
            <div className="grid grid-cols-1 xl:grid-cols-[450px_1fr] gap-10">
                <div className="space-y-10">
                    <div className="oncf-card p-10 bg-white ring-8 ring-slate-50 border-none">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg">
                                <Settings className="w-6 h-6 text-oncf-orange" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black orbitron text-slate-900 tracking-tighter uppercase mb-1">Système de Géo-Positionnement</h3>
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Servo-moteur de haute précision (±0.01°)</div>
                            </div>
                        </div>

                        <div className="relative h-64 flex items-center justify-center mb-10">
                            <div className="absolute inset-0 border-[16px] border-slate-50 rounded-full" />
                            <div
                                className="w-1 h-32 bg-oncf-red rounded-full transition-transform duration-500 origin-bottom shadow-[0_0_20px_rgba(192,57,43,0.3)]"
                                style={{ transform: `rotate(${angle - 90}deg)` }}
                            />
                            <div className="w-8 h-8 bg-slate-900 rounded-full z-10 border-4 border-white shadow-lg" />

                            {[0, 45, 90, 135, 180].map((deg) => (
                                <div
                                    key={deg}
                                    className="absolute text-[9px] font-black text-slate-300 orbitron"
                                    style={{
                                        transform: `rotate(${deg - 90}deg) translateY(-140px)`
                                    }}
                                >
                                    {deg}°
                                </div>
                            ))}
                        </div>

                        <div className="space-y-8">
                            <div>
                                <div className="flex justify-between text-[10px] font-black uppercase mb-4 tracking-widest">
                                    <span>Angle de Commande</span>
                                    <span className="text-oncf-red">{angle}°</span>
                                </div>
                                <input
                                    type="range" min="0" max="180" value={angle}
                                    onChange={(e) => setAngle(parseInt(e.target.value))}
                                    className="w-full h-3 bg-slate-100 rounded-full appearance-none outline-none cursor-pointer accent-oncf-red"
                                />
                            </div>
                            <div>
                                <div className="flex justify-between text-[10px] font-black uppercase mb-4 tracking-widest">
                                    <span>Fréquence d'Échantillonnage</span>
                                    <span className="text-slate-900">{Math.round(frequency * 1000)} Hz</span>
                                </div>
                                <input
                                    type="range" min="0.05" max="0.5" step="0.01" value={frequency}
                                    onChange={(e) => setFrequency(parseFloat(e.target.value))}
                                    className="w-full h-3 bg-slate-100 rounded-full appearance-none outline-none cursor-pointer accent-slate-900"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="oncf-card p-10 bg-slate-900 text-white overflow-hidden relative group">
                        <ShieldAlert className="absolute -right-10 -bottom-10 w-48 h-48 opacity-10 group-hover:rotate-12 transition-transform" />
                        <h4 className="text-[10px] font-black text-oncf-orange orbitron uppercase tracking-[2px] mb-4">Statut d'Asservissement</h4>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-[11px] font-bold uppercase text-green-500">Boucle Fermée Active</span>
                        </div>
                        <p className="text-[10px] font-medium leading-relaxed text-slate-400 uppercase">
                            Déviation statique: 0.002° | Temps de réponse: 4ms | Couple de maintien: 24Nm.
                        </p>
                    </div>
                </div>

                <div className="space-y-10">
                    <div className="oncf-card p-10 bg-white ring-8 ring-slate-50 border-none">
                        <div className="flex justify-between items-center mb-10">
                            <div className="flex items-center gap-4">
                                <Waves className="w-5 h-5 text-oncf-red" />
                                <h3 className="text-[11px] font-black text-slate-900 orbitron uppercase tracking-[2px]">Analyse Frequentielle Live</h3>
                            </div>
                            <button
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all shadow-sm"
                            >
                                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-oncf-red" />}
                            </button>
                        </div>

                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorWave" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#c0392b" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#c0392b" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                    <Tooltip content={() => null} />
                                    <Area type="monotone" dataKey="val" stroke="#c0392b" strokeWidth={3} fillOpacity={1} fill="url(#colorWave)" isAnimationActive={false} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-center">
                                <div className="text-[9px] font-black text-slate-400 uppercase mb-1">Amplitude RMS</div>
                                <div className="text-sm font-black orbitron">42.4 V</div>
                            </div>
                            <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-center">
                                <div className="text-[9px] font-black text-slate-400 uppercase mb-1">Phase Drift</div>
                                <div className="text-sm font-black orbitron">-0.12°</div>
                            </div>
                        </div>
                    </div>

                    <div className="oncf-card p-10">
                        <h3 className="text-[11px] font-black text-slate-900 orbitron uppercase tracking-[2px] mb-8">Composants Contrôle</h3>
                        <div className="space-y-6">
                            {[
                                { name: 'DSP-900 Controller', status: 'Optimal', icon: Cpu },
                                { name: 'Power Module X1', status: 'Stable', icon: Zap },
                                { name: 'Opto-Couplers', status: 'Normal', icon: BarChart2 }
                            ].map((c, i) => (
                                <div key={i} className="flex items-center justify-between group">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2.5 bg-slate-50 rounded-xl group-hover:bg-oncf-red/5 transition-colors">
                                            <c.icon className="w-4 h-4 text-slate-400 group-hover:text-oncf-red" />
                                        </div>
                                        <span className="text-[10px] font-black text-slate-900 uppercase">{c.name}</span>
                                    </div>
                                    <span className="text-[9px] font-black text-green-500 uppercase">{c.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="oncf-card p-6 w-full flex items-center justify-center gap-3 bg-slate-900 text-white rounded-2xl hover:bg-oncf-red transition-all shadow-xl group">
                        <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" />
                        <span className="text-[10px] font-black uppercase tracking-[3px]">Réinitialiser Systèmes</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
