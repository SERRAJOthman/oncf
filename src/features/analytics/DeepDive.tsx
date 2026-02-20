import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, Activity, Zap, BarChart3 } from 'lucide-react';
import { cn } from '../../lib/utils';

const fleetData = [
    { name: 'Al Boraq', value: 12, color: '#c0392b' },
    { name: 'Atlas', value: 45, color: '#2c3e50' },
    { name: 'Regional', value: 68, color: '#27ae60' },
    { name: 'Fret', value: 17, color: '#f39c12' },
];

const trafficData = [
    { day: 'Lundi', pass: 12400, delay: 5.2 },
    { day: 'Mardi', pass: 11800, delay: 4.8 },
    { day: 'Mercredi', pass: 14200, delay: 6.1 },
    { day: 'Jeudi', pass: 13500, delay: 5.5 },
    { day: 'Vendredi', pass: 19800, delay: 8.4 },
    { day: 'Samedi', pass: 22400, delay: 9.1 },
    { day: 'Dimanche', pass: 18100, delay: 7.2 },
];

export function DeepDive() {
    return (
        <div className="animate-in fade-in duration-1000">
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_400px] gap-10">
                <div className="space-y-10">
                    <div className="oncf-card p-10 bg-white ring-8 ring-slate-50 border-none">
                        <div className="flex justify-between items-center mb-12">
                            <div>
                                <h2 className="text-2xl font-black orbitron text-slate-900 tracking-tighter uppercase mb-1">Analyse de l'Occupance Réseau</h2>
                                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Variation hebdo des flux passagers (Unités log)</div>
                            </div>
                            <div className="flex gap-3">
                                <div className="px-4 py-2 bg-slate-50 rounded-lg text-[9px] font-black text-slate-900 uppercase border border-slate-100">Live: 142,402 Pers.</div>
                            </div>
                        </div>

                        <div className="h-[400px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={trafficData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                    <XAxis dataKey="day" stroke="#94a3b8" tick={{ fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                                    <YAxis stroke="#94a3b8" tick={{ fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                                        itemStyle={{ fontWeight: 900, textTransform: 'uppercase', fontSize: '11px' }}
                                    />
                                    <Bar dataKey="pass" fill="#c0392b" radius={[8, 8, 0, 0]} barSize={40} />
                                    <Bar dataKey="delay" fill="#f1f5f9" radius={[8, 8, 0, 0]} barSize={40} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="oncf-card p-10">
                            <h3 className="text-[11px] font-black text-slate-900 orbitron uppercase tracking-[2px] mb-8">Répartition Flotte</h3>
                            <div className="h-[250px] relative">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={fleetData}
                                            innerRadius={60}
                                            outerRadius={100}
                                            paddingAngle={8}
                                            dataKey="value"
                                        >
                                            {fleetData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                    <span className="text-2xl font-black orbitron">142</span>
                                    <span className="text-[9px] font-black text-slate-400 uppercase">Unités</span>
                                </div>
                            </div>
                        </div>

                        <div className="oncf-card p-10 bg-slate-900 text-white">
                            <h3 className="text-[11px] font-black text-oncf-orange orbitron uppercase tracking-[2px] mb-8">Efficience Kilométrique</h3>
                            <div className="space-y-6">
                                {[
                                    { label: 'Tanger-Casa', value: '98.5%', color: 'bg-oncf-red' },
                                    { label: 'Marrakech-Casa', value: '92.1%', color: 'bg-green-500' },
                                    { label: 'Fès-Oujda', value: '88.4%', color: 'bg-blue-500' }
                                ].map((l, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                                            <span>{l.label}</span>
                                            <span>{l.value}</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                            <div className={cn("h-full rounded-full transition-all duration-1000", l.color)} style={{ width: l.value }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-10">
                    <div className="oncf-card p-10">
                        <h3 className="text-[11px] font-black text-slate-900 orbitron uppercase tracking-[2px] mb-8">KPI Deep Dive</h3>
                        <div className="space-y-8">
                            {[
                                { label: 'CO2 Économisé', value: '4.2k T', icon: Zap, color: 'text-green-500' },
                                { label: 'Passagers/km', value: '2.8M', icon: Users, color: 'text-blue-500' },
                                { label: 'Frais Op. / Train', value: '1.2k', icon: BarChart3, color: 'text-oncf-orange' }
                            ].map((k, i) => (
                                <div key={i} className="flex items-center gap-6 group">
                                    <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center bg-slate-50 border border-slate-100 group-hover:scale-110 transition-transform", k.color)}>
                                        <k.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{k.label}</div>
                                        <div className="text-xl font-black orbitron text-slate-900">{k.value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="oncf-card p-10 bg-slate-50 border-none ring-1 ring-slate-100 flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mb-6 shadow-sm border border-slate-100">
                            <Activity className="w-8 h-8 text-oncf-red" />
                        </div>
                        <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-widest mb-3">Intelligence Flotte</h4>
                        <p className="text-[11px] font-bold text-slate-400 leading-relaxed uppercase">
                            Notre modèle prédictif suggère une augmentation de 12% des flux sur l'Axe Central pour le trimestre prochain.
                        </p>
                        <button className="mt-8 px-8 py-3 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-oncf-red transition-all">Simulation Flux</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

