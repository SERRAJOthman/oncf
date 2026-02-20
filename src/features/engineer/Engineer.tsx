import { useState } from 'react';
import { Zap, Cog, BarChart, Layers, Download, Share2, Info } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function Engineer() {
    const [power, setPower] = useState(9600);
    const [mass, setMass] = useState(420);
    const [cx, setCx] = useState(0.24);
    const [chartData, setChartData] = useState<any[]>([]);

    const generateCurve = () => {
        const speeds = [0, 50, 100, 150, 200, 250, 300, 320, 350];
        const data = speeds.map(v => {
            const tractionForce = v === 0 ? 300 : Math.min(300, (power / (v / 3.6)) / 10);
            const aeroResistance = 0.5 * 1.225 * cx * 10 * Math.pow((v / 3.6), 2) / 1000;
            return {
                speed: v,
                force: tractionForce,
                resistance: aeroResistance,
                net: tractionForce - aeroResistance
            };
        });
        setChartData(data);
    };

    if (chartData.length === 0) {
        generateCurve();
    }

    return (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-10">
                <div className="space-y-10">
                    <div className="oncf-card p-10 bg-white ring-8 ring-slate-50 border-none">
                        <div className="flex justify-between items-start mb-12">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-red-50 text-oncf-red rounded-3xl flex items-center justify-center border border-red-100 shadow-sm">
                                    <Zap className="w-8 h-8" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black orbitron text-slate-900 tracking-tighter uppercase mb-1">Simulateur de Performance Aéro-Traction</h3>
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Modèle Mathématique ALSTOM TGV-M7 Rev 2026</div>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button onClick={generateCurve} className="px-6 py-3 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-oncf-red transition-all shadow-lg active:scale-95">Calculer Modèle</button>
                                <button className="p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"><Download className="w-5 h-5 text-slate-400" /></button>
                            </div>
                        </div>

                        <div className="h-[450px] mb-10 p-4 rounded-[2.5rem] bg-slate-50/50 border border-slate-100">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                                    <XAxis dataKey="speed" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                                    <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                                        itemStyle={{ fontWeight: 900, fontSize: '11px', textTransform: 'uppercase' }}
                                    />
                                    <Legend wrapperStyle={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', paddingBottom: '20px' }} />
                                    <Line type="monotone" name="Effort de Traction" dataKey="force" stroke="#c0392b" strokeWidth={5} dot={false} activeDot={{ r: 8, strokeWidth: 0 }} />
                                    <Line type="monotone" name="Résistance Aéro" dataKey="resistance" stroke="#3b82f6" strokeWidth={3} strokeDasharray="10 5" dot={false} />
                                    <Line type="monotone" name="Effort Net" dataKey="net" stroke="#22c55e" strokeWidth={3} dot={false} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { label: 'Puissance Nominale', value: power, set: setPower, unit: 'kW', icon: Zap },
                                { label: 'Masse Totale', value: mass, set: setMass, unit: 'T', icon: Layers },
                                { label: 'Coef. Traînée (Cx)', value: cx, set: setCx, unit: '', icon: Cog, step: 0.01 }
                            ].map((input, i) => (
                                <div key={i} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                                    <div className="flex items-center gap-2 mb-4">
                                        <input.icon className="w-3.5 h-3.5 text-slate-400" />
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{input.label}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <input
                                            type="number"
                                            value={input.value}
                                            step={input.step || 1}
                                            onChange={(e) => input.set(parseFloat(e.target.value))}
                                            className="flex-1 bg-white border border-slate-200 p-3 rounded-2xl font-orbitron font-black text-center text-sm outline-none focus:ring-4 focus:ring-slate-100 transition-all"
                                        />
                                        <span className="text-[10px] font-black text-slate-900">{input.unit}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="oncf-card p-10 bg-slate-900 text-white overflow-hidden relative group">
                            <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition-transform">
                                <BarChart className="w-64 h-64" />
                            </div>
                            <h4 className="text-[11px] font-black text-oncf-orange orbitron uppercase tracking-[2px] mb-4">Analyse de Rentabilité Énergétique</h4>
                            <p className="text-xs font-bold text-slate-400 leading-relaxed uppercase mb-8">
                                Analyse comparative des coûts d'exploitation selon le profil de mission (TGV, Atlas, Fret).
                            </p>
                            <button className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-white group-hover:text-oncf-orange transition-colors">
                                Lancer Simulation <Share2 className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="oncf-card p-10 ring-1 ring-slate-100 border-none bg-white">
                            <h4 className="text-[11px] font-black text-slate-900 orbitron uppercase tracking-[2px] mb-4">Benchmarks Constructeurs</h4>
                            <div className="space-y-4">
                                {[
                                    { name: 'Velaro D (Siemens)', perf: '92%' },
                                    { name: 'TGV M7 (Alstom)', perf: '96%' },
                                    { name: 'Frecciarossa 1000', perf: '94%' }
                                ].map((b, i) => (
                                    <div key={i} className="flex flex-col gap-1.5">
                                        <div className="flex justify-between text-[10px] font-black uppercase tracking-tighter">
                                            <span className="text-slate-400">{b.name}</span>
                                            <span className="text-slate-900">{b.perf}</span>
                                        </div>
                                        <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-slate-900 rounded-full" style={{ width: b.perf }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-10">
                    <h3 className="text-[10px] font-black text-slate-400 orbitron tracking-[3px] uppercase px-4 mb-2 text-center">Historique des Modèles</h3>
                    <div className="space-y-4">
                        {[
                            { title: 'Traction OJH-X1', desc: 'Profil de mission Tanger-Casa', date: 'Hier, 18:30' },
                            { title: 'Aéro-HighSpeed+', desc: 'Optimisation Cx Pantographe', date: '21 Fév 2026' },
                            { title: 'BrakingCurve-V4', desc: 'Séquence arrêt Cas-Mar', date: '20 Fév 2026' }
                        ].map((h, i) => (
                            <div key={i} className="oncf-card p-6 bg-slate-50 border-none ring-1 ring-slate-100 hover:bg-white hover:shadow-xl transition-all cursor-pointer">
                                <div className="text-[10px] font-black text-slate-900 uppercase mb-1">{h.title}</div>
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-4">{h.desc}</div>
                                <div className="flex justify-between items-center text-[9px] font-black text-slate-500 uppercase">
                                    <span>{h.date}</span>
                                    <div className="p-1.5 bg-white rounded-lg border border-slate-200"><Download className="w-3 h-3" /></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-10 bg-orange-50 rounded-[2.5rem] border border-orange-100 flex flex-col items-center text-center">
                        <div className="w-14 h-14 bg-white rounded-3xl flex items-center justify-center border border-orange-200 shadow-sm mb-6">
                            <Info className="w-6 h-6 text-oncf-orange" />
                        </div>
                        <h5 className="text-[11px] font-black text-orange-900 uppercase tracking-widest mb-3">Centre de Support IA</h5>
                        <p className="text-[10px] font-bold text-orange-800 leading-relaxed uppercase">
                            L'outil de génération de courbes utilise des réseaux neuronaux pour prédire l'adhérence selon l'humidité prévue (District Nord).
                        </p>
                        <button className="mt-8 px-8 py-3 bg-white text-oncf-orange border border-orange-200 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-oncf-orange hover:text-white transition-all">Contacter IA</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
