import { useState } from 'react';
import { Search, ChevronRight, FileText, Database, Layers, Box, Cpu, HardDrive, Package, Info } from 'lucide-react';
import { cn } from '../../lib/utils';

const trainSystems = [
    {
        id: 'propulsion',
        name: 'Propulsion & Traction',
        icon: Cpu,
        details: 'Moteurs synchrone à aimants permanents (PMM)',
        components: [
            { name: 'Onduleur de Traction', status: 'Optimal', spec: '1200V / 800A' },
            { name: 'Moteur M1-M4', status: 'Optimal', spec: '2400 kW each' },
            { name: 'Redresseur principal', status: 'Stable', spec: '25kV Input' }
        ]
    },
    {
        id: 'bogies',
        name: 'Bogies & Suspension',
        icon: Box,
        details: 'Système de suspension pneumatique active',
        components: [
            { name: 'Amortisseur anti-lacet', status: '92% Life', spec: 'Hydraulique' },
            { name: 'Disques de frein', status: 'Alert', spec: 'Céramique-Carbone' },
            { name: 'Capteurs de température essieu', status: 'Stable', spec: 'PT100' }
        ]
    },
    {
        id: 'control',
        name: 'Contrôle-Commande',
        icon: HardDrive,
        details: 'Système ETCS Niveau 2 & GSM-R',
        components: [
            { name: 'Ordinateur de bord (CCU)', status: 'Master', spec: 'Dual Core Redundant' },
            { name: 'Antenne Eurobalise', status: 'Connecté', spec: '27 MHz' },
            { name: 'Interface IHM', status: 'Actif', spec: 'Touch 15"' }
        ]
    }
];

export function Explorer() {
    const [selectedSystem, setSelectedSystem] = useState(trainSystems[0]);
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <div className="animate-in fade-in slide-in-from-bottom-5 duration-1000">
            <div className="grid grid-cols-1 xl:grid-cols-[450px_1fr] gap-10">
                <div className="space-y-8">
                    <div className="oncf-card p-4 flex items-center gap-4 bg-white border border-slate-100 shadow-sm focus-within:ring-4 focus-within:ring-slate-50 transition-all">
                        <Search className="w-5 h-5 text-slate-400 ml-2" />
                        <input
                            type="text"
                            placeholder="Rechercher un composant..."
                            className="bg-transparent border-none outline-none text-xs font-black uppercase tracking-widest text-slate-900 w-full placeholder:text-slate-300"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-[10px] font-black text-slate-400 orbitron tracking-[3px] uppercase px-4 mb-2">Arborescence Systèmes</h3>
                        {trainSystems.map((sys) => (
                            <div
                                key={sys.id}
                                onClick={() => setSelectedSystem(sys)}
                                className={cn(
                                    "oncf-card p-8 cursor-pointer transition-all group flex items-center justify-between",
                                    selectedSystem.id === sys.id ? "bg-slate-900 text-white shadow-2xl scale-[1.02]" : "hover:bg-slate-50 border-slate-100"
                                )}
                            >
                                <div className="flex items-center gap-6">
                                    <div className={cn(
                                        "w-12 h-12 rounded-2xl flex items-center justify-center transition-colors",
                                        selectedSystem.id === sys.id ? "bg-white/10" : "bg-slate-50 text-slate-400 group-hover:bg-white border border-slate-100 shadow-sm"
                                    )}>
                                        <sys.icon className={cn("w-6 h-6", selectedSystem.id === sys.id ? "text-oncf-red" : "group-hover:text-oncf-red")} />
                                    </div>
                                    <div>
                                        <div className="text-sm font-black orbitron uppercase tracking-tighter mb-1">{sys.name}</div>
                                        <div className={cn("text-[9px] font-bold uppercase", selectedSystem.id === sys.id ? "text-slate-400" : "text-slate-400")}>
                                            {sys.components.length} Sous-systèmes actifs
                                        </div>
                                    </div>
                                </div>
                                <ChevronRight className={cn("w-4 h-4 transition-transform", selectedSystem.id === sys.id ? "text-white" : "text-slate-200 group-hover:translate-x-1")} />
                            </div>
                        ))}
                    </div>

                    <div className="oncf-card p-10 bg-oncf-red text-white/90 relative overflow-hidden group">
                        <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:rotate-12 transition-transform">
                            <Package className="w-48 h-48" />
                        </div>
                        <h4 className="text-[10px] font-black orbitron uppercase tracking-[3px] mb-4">Export de Données</h4>
                        <p className="text-[11px] font-bold leading-relaxed uppercase mb-8">
                            Générer un rapport technique complet au format XML pour intégration SAP/GMAO.
                        </p>
                        <button className="bg-white text-oncf-red border-none py-3 px-8 rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-lg">
                            Télécharger
                        </button>
                    </div>
                </div>

                <div className="space-y-10">
                    <div className="oncf-card p-12 bg-white ring-8 ring-slate-50 border-none relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-5">
                            <Layers className="w-64 h-64" />
                        </div>

                        <div className="flex justify-between items-start mb-16 relative">
                            <div className="flex items-center gap-6">
                                <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center border border-slate-100 shadow-sm">
                                    <selectedSystem.icon className="w-8 h-8 text-oncf-red" />
                                </div>
                                <div>
                                    <h2 className="text-3xl font-black orbitron text-slate-900 tracking-tighter uppercase mb-2">{selectedSystem.name}</h2>
                                    <div className="flex gap-4">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full border border-slate-100">REV: 2026.04</span>
                                        <span className="text-[10px] font-black text-green-600 uppercase tracking-widest bg-green-50 px-3 py-1 rounded-full border border-green-100">Status: Certifié</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <button className="flex items-center gap-2 px-6 py-3 border border-slate-200 rounded-xl text-[10px] font-black text-slate-900 hover:bg-slate-50 transition-all uppercase tracking-widest">
                                    <FileText className="w-4 h-4" /> Manuel Technique
                                </button>
                                <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl text-[10px] font-black hover:bg-oncf-red transition-all uppercase tracking-widest shadow-xl shadow-slate-200">
                                    <Database className="w-4 h-4" /> Live Telemetry
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {selectedSystem.components.map((comp, i) => (
                                <div key={i} className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:ring-8 hover:ring-slate-50 transition-all group">
                                    <div className="flex justify-between items-center mb-6">
                                        <div className="text-[11px] font-black text-slate-900 orbitron uppercase tracking-widest">{comp.name}</div>
                                        <div className={cn(
                                            "w-2 h-2 rounded-full",
                                            comp.status === 'Alert' ? 'bg-red-500 animate-ping' : 'bg-green-500'
                                        )} />
                                    </div>
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-8">{comp.spec}</div>
                                    <div className="flex justify-between items-end">
                                        <div className="text-[9px] font-black text-slate-900 uppercase">{comp.status}</div>
                                        <Info className="w-4 h-4 text-slate-200 group-hover:text-oncf-red cursor-pointer transition-colors" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-16 p-10 bg-slate-900 rounded-[3rem] text-white/50 border border-slate-800 shadow-2xl overflow-hidden relative group">
                            <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <h4 className="text-[10px] font-black text-oncf-orange orbitron uppercase tracking-[3px] mb-6">Log de Diagnostic Interne</h4>
                            <div className="space-y-4 font-mono text-[9px] font-bold uppercase">
                                <div className="flex gap-4 overflow-hidden whitespace-nowrap">
                                    <span className="text-slate-600 shrink-0">15:30:22.1</span>
                                    <span className="text-green-500">[HEARTBEAT] {selectedSystem.id.toUpperCase()}_CTRL_A1 RESPONSE: OK (2ms)</span>
                                </div>
                                <div className="flex gap-4 overflow-hidden whitespace-nowrap">
                                    <span className="text-slate-600 shrink-0">15:30:22.4</span>
                                    <span className="text-slate-400">[BUS] CAN_NETWORK_STATUS: TRAFFIC_NORMAL (35%)</span>
                                </div>
                                <div className="flex gap-4 overflow-hidden whitespace-nowrap">
                                    <span className="text-slate-600 shrink-0">15:30:22.8</span>
                                    <span className="text-slate-300">[THERMAL] SENSOR_342_VAL: 42.4C (LIMIT: 85C)</span>
                                </div>
                                <div className="flex gap-4 overflow-hidden whitespace-nowrap">
                                    <span className="text-slate-600 shrink-0">15:30:23.2</span>
                                    <span className="text-oncf-orange">[WARN] MINOR_DRIFT_DETECTED (COMPONENT: DISK_3)</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
