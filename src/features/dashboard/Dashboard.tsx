import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Zap, Shield, Warehouse, Clock, TrendingUp } from 'lucide-react';
import { cn } from '../../lib/utils';

const TRAIN_DATA = {
    fleet: {
        total: 142, active: 128, inMaintenance: 14,
        kilometersToday: 42500, energyConsumption: '1.2 GWh',
        availability: '98.2%', punctuality: '96.4%'
    },
    regions: [
        { name: 'District Nord', active: 45, status: 'Optimal', load: '72%', color: 'text-green-500' },
        { name: 'Axe Central', active: 62, status: 'Dense', load: '94%', color: 'text-orange-500' },
        { name: 'Zone Sud', active: 21, status: 'Optimal', load: '45%', color: 'text-green-500' },
    ],
    schedules: [
        { id: "HB1", train: "Al Boraq 101", from: "Tanger", to: "Casablanca", time: "08:00", status: "À quai", variant: 'green', delay: '0 min' },
        { id: "HB2", train: "Atlas 204", from: "Marrakech", to: "Casablanca", time: "08:15", status: "En route", variant: 'orange', delay: '+12 min' },
        { id: "HB3", train: "Al Boraq 103", from: "Casablanca", to: "Tanger", time: "09:00", status: "Prévu", variant: 'blue', delay: '0 min' }
    ]
};

const energyData = [
    { time: '00h', value: 400 }, { time: '04h', value: 300 },
    { time: '08h', value: 900 }, { time: '12h', value: 850 },
    { time: '16h', value: 950 }, { time: '20h', value: 600 },
    { time: '23h', value: 450 },
];

export function Dashboard() {
    return (
        <div className="space-y-10 animate-in fade-in duration-1000">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: 'Taux de Disponibilité', value: TRAIN_DATA.fleet.availability, icon: Shield, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Consommation Énergie', value: TRAIN_DATA.fleet.energyConsumption, icon: Zap, color: 'text-oncf-orange', bg: 'bg-orange-50' },
                    { label: 'Ponctualité Globale', value: TRAIN_DATA.fleet.punctuality, icon: Clock, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'Unités en Maintenance', value: TRAIN_DATA.fleet.inMaintenance, icon: Warehouse, color: 'text-oncf-red', bg: 'bg-red-50' },
                ].map((kpi, i) => (
                    <div key={i} className="oncf-card border-none ring-1 ring-slate-100 shadow-sm hover:shadow-xl transition-all group">
                        <div className="flex justify-between items-start mb-6">
                            <div className={cn("p-3 rounded-2xl group-hover:scale-110 transition-transform", kpi.bg, kpi.color)}>
                                <kpi.icon className="w-6 h-6" />
                            </div>
                            <TrendingUp className="w-4 h-4 text-slate-200" />
                        </div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{kpi.label}</div>
                        <div className="text-3xl font-black orbitron text-slate-900">{kpi.value}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                <div className="xl:col-span-2 space-y-10">
                    <div className="oncf-card p-10">
                        <div className="flex justify-between items-center mb-10">
                            <div>
                                <h3 className="text-sm font-black text-slate-900 orbitron uppercase tracking-[2px]">Consommation Énergétique Flotte</h3>
                                <p className="text-[11px] font-bold text-slate-400 uppercase mt-1">Puissance appelée en temps réel (MW)</p>
                            </div>
                            <div className="flex gap-4">
                                <span className="flex items-center gap-2 text-[10px] font-black text-slate-900 uppercase">
                                    <div className="w-2 h-2 rounded-full bg-oncf-red" /> Temps Réel
                                </span>
                            </div>
                        </div>
                        <div className="h-[400px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={energyData}>
                                    <defs>
                                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#c0392b" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#c0392b" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                                    <XAxis dataKey="time" stroke="#94a3b8" tick={{ fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                                    <YAxis stroke="#94a3b8" tick={{ fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                                        itemStyle={{ fontWeight: 900, textTransform: 'uppercase', fontSize: '11px' }}
                                    />
                                    <Area type="monotone" dataKey="value" stroke="#c0392b" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div className="oncf-card p-10">
                        <h3 className="text-sm font-black text-slate-900 orbitron uppercase tracking-[2px] mb-8">État des Districts Opérationnels</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {TRAIN_DATA.regions.map((reg, i) => (
                                <div key={i} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 group hover:bg-white hover:ring-8 hover:ring-slate-50 transition-all">
                                    <div className="flex justify-between items-center mb-6">
                                        <div className="text-xs font-black text-slate-900 uppercase">{reg.name}</div>
                                        <div className={cn("text-[10px] font-black uppercase tracking-widest", reg.color)}>{reg.status}</div>
                                    </div>
                                    <div className="flex items-end justify-between mb-4">
                                        <div className="text-2xl font-black orbitron">{reg.active} <span className="text-[10px] text-slate-400 font-sans tracking-normal uppercase">Trains</span></div>
                                        <div className="text-[10px] font-black text-slate-400 uppercase">Charge: {reg.load}</div>
                                    </div>
                                    <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                                        <div className={cn("h-full rounded-full transition-all duration-1000", reg.load === '94%' ? 'bg-orange-500 w-[94%]' : 'bg-green-500 w-[72%]')} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="space-y-10">
                    <div className="oncf-card p-10">
                        <h3 className="text-sm font-black text-slate-900 orbitron uppercase tracking-[2px] mb-8">Flux Temps-Réel (Horaires)</h3>
                        <div className="space-y-4">
                            {TRAIN_DATA.schedules.map((s) => (
                                <div key={s.id} className="p-6 bg-slate-50 border border-slate-100 rounded-[2rem] hover:shadow-lg transition-all">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <div className="text-sm font-black text-slate-900 uppercase mb-1">{s.train}</div>
                                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{s.from} → {s.to}</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-sm font-black orbitron text-slate-900">{s.time}</div>
                                            <div className={cn("text-[9px] font-black uppercase mt-1", s.delay === '0 min' ? 'text-green-500' : 'text-oncf-red')}>RETARD: {s.delay}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className={cn("w-2 h-2 rounded-full animate-pulse", s.variant === 'green' ? 'bg-green-500' : s.variant === 'orange' ? 'bg-oncf-orange' : 'bg-blue-500')} />
                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{s.status}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="oncf-card p-10 bg-slate-900 text-white relative h-64 overflow-hidden">
                        <Activity className="absolute -bottom-10 -right-10 w-48 h-48 opacity-10 text-white" />
                        <h4 className="text-[10px] font-black text-oncf-orange orbitron uppercase tracking-[3px] mb-4">Alerte Maintenance Prédictive</h4>
                        <p className="text-sm font-medium leading-relaxed uppercase text-slate-300">
                            3 unités de traction dans le district sud présentent une signature vibratoire inhabituelle (Moteur 4). Inspection recommandée sous 72h.
                        </p>
                        <button className="mt-8 bg-oncf-red text-white border-none py-3 px-8 rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all">
                            Voir le rapport
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
