import { useState } from 'react';
import { ShieldCheck, History, CheckCircle2, AlertCircle, Settings, PenTool } from 'lucide-react';
import { cn } from '../../lib/utils';

const faults = [
    { id: 'F01', system: 'Freinage', description: 'Usure anormale disque 3 (Voiture 2)', severity: 'critical', status: 'En attente' },
    { id: 'F02', system: 'Pantographe', description: 'Capteur de pression instable', severity: 'warning', status: 'Inspecté' },
    { id: 'F03', system: 'Climatisation', description: 'Filtre obstrué (Voiture 7)', severity: 'low', status: 'Réparé' }
];

const maintenanceHistory = [
    { date: '18 Fév 2026', action: 'Revision bogie principal', tech: 'M. Alaoui', result: 'P' },
    { date: '12 Fév 2026', action: 'Nettoyage isolateurs panto', tech: 'S. Amrani', result: 'P' },
    { date: '05 Fév 2026', action: 'Checkup logiciel ETCS', tech: 'R. Idrissi', result: 'S' },
];

export function Technician() {
    const [selectedFault, setSelectedFault] = useState(faults[0]);

    return (
        <div className="animate-in fade-in zoom-in-95 duration-700">
            <div className="grid grid-cols-1 xl:grid-cols-[400px_1fr_350px] gap-8">
                <div className="space-y-8">
                    <h3 className="text-[10px] font-black text-slate-400 orbitron tracking-[3px] uppercase mb-6 px-4">Alertes Systèmes</h3>
                    <div className="space-y-3">
                        {faults.map(f => (
                            <div
                                key={f.id}
                                onClick={() => setSelectedFault(f)}
                                className={cn(
                                    "oncf-card p-6 cursor-pointer transition-all border-l-4 group",
                                    selectedFault.id === f.id ? "bg-slate-900 border-l-oncf-red shadow-2xl scale-[1.02]" : "hover:bg-slate-50 border-transparent shadow-none"
                                )}
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <div className={cn(
                                        "text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md",
                                        f.severity === 'critical' ? 'bg-red-500/10 text-oncf-red' : f.severity === 'warning' ? 'bg-orange-500/10 text-oncf-orange' : 'bg-blue-500/10 text-blue-500'
                                    )}>
                                        {f.severity}
                                    </div>
                                    <span className="text-[9px] font-black text-slate-500 font-orbitron">#{f.id}</span>
                                </div>
                                <div className={cn("text-sm font-black uppercase mb-1", selectedFault.id === f.id ? "text-white" : "text-slate-900")}>{f.system}</div>
                                <div className={cn("text-[10px] font-bold uppercase", selectedFault.id === f.id ? "text-slate-400" : "text-slate-400 truncate")}>{f.description}</div>
                            </div>
                        ))}
                    </div>

                    <div className="oncf-card p-8 bg-slate-50 border-none ring-1 ring-slate-100">
                        <div className="flex items-center gap-3 mb-6">
                            <History className="w-5 h-5 text-slate-400" />
                            <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Historique Récent</h4>
                        </div>
                        <div className="space-y-5">
                            {maintenanceHistory.map((h, i) => (
                                <div key={i} className="flex justify-between items-center text-[10px] font-bold transition-all hover:translate-x-1">
                                    <div>
                                        <div className="text-slate-900 uppercase">{h.action}</div>
                                        <div className="text-slate-400 uppercase text-[8px] mt-0.5">{h.date} — {h.tech}</div>
                                    </div>
                                    <div className={cn("w-2 h-2 rounded-full", h.result === 'P' ? 'bg-green-500' : 'bg-oncf-orange')} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="oncf-card p-10 bg-white ring-8 ring-slate-50 border-none flex flex-col h-full min-h-[700px]">
                    <div className="flex justify-between items-start mb-12">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center border border-slate-100 shadow-sm">
                                <ShieldCheck className="w-8 h-8 text-oncf-red" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-black orbitron text-slate-900 tracking-tighter uppercase mb-1">Protocole de Réparation</h2>
                                <div className="flex gap-4">
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest border-r border-slate-200 pr-4">SYSTÈME: {selectedFault.system}</span>
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">UNITÉ: TGV-M7-004</span>
                                </div>
                            </div>
                        </div>
                        <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-oncf-red transition-all">
                            <PenTool className="w-4 h-4" /> Certifier Réparation
                        </button>
                    </div>

                    <div className="flex-1 space-y-10">
                        {[1, 2, 3].map(step => (
                            <div key={step} className="flex gap-8 group">
                                <div className="flex flex-col items-center">
                                    <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-black orbitron text-xs group-hover:bg-oncf-red transition-colors shadow-lg shadow-slate-200">
                                        {step}
                                    </div>
                                    {step !== 3 && <div className="w-0.5 flex-1 bg-slate-100 my-2" />}
                                </div>
                                <div className="pt-2 flex-1">
                                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-[2px] mb-3">Phase de Diagnostic {step === 1 ? 'Initiale' : step === 2 ? 'Avancée' : 'Finale'}</h4>
                                    <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] group-hover:bg-white group-hover:ring-4 group-hover:ring-slate-50 transition-all">
                                        <p className="text-[11px] font-bold text-slate-500 leading-relaxed uppercase">
                                            {step === 1 ? "Isolation du segment défectueux via l'interface ETCS. Vérification visuelle des connectiques de puissance et mesure de la résistance d'isolement." :
                                                step === 2 ? "Remplacement des composants selon la documentation ALSTOM V4.2. Utilisation de l'outil de calibration numérique pour réinitialiser les capteurs." :
                                                    "Tests de charge dynamique en environnement simulé. Validation de la signature fréquentielle des nouveaux disques de frein."}
                                        </p>
                                        <div className="mt-6 flex gap-4">
                                            <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
                                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                                <span className="text-[9px] font-black text-slate-900 uppercase px-2">Validé</span>
                                            </div>
                                            <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
                                                <Settings className="w-4 h-4 text-slate-400" />
                                                <span className="text-[9px] font-black text-slate-900 uppercase px-2">Réglages OK</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-8">
                    <h3 className="text-[10px] font-black text-slate-400 orbitron tracking-[3px] uppercase px-4">Documentation Live</h3>
                    <div className="oncf-card p-10 bg-slate-900 text-white/90">
                        <h4 className="text-[10px] font-black text-oncf-orange orbitron uppercase mb-6 tracking-widest">Spécifications ALSTOM</h4>
                        <div className="space-y-6">
                            {[
                                { k: 'Modèle Pièce', v: 'AX-900-M7' },
                                { k: 'Tension Nom.', v: '25,000V AC' },
                                { k: 'Couple Max', v: '18,500 Nm' },
                                { k: 'Poids Unité', v: '1,240 KG' }
                            ].map((s, i) => (
                                <div key={i} className="flex justify-between border-b border-white/10 pb-3 last:border-0 last:pb-0">
                                    <span className="text-[9px] font-bold text-slate-500 uppercase">{s.k}</span>
                                    <span className="text-[10px] font-black uppercase text-white">{s.v}</span>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-10 py-4 bg-white/5 border border-white/10 rounded-2xl text-[9px] font-black text-white hover:bg-white hover:text-slate-900 transition-all uppercase tracking-[2px]">
                            Ouvrir Manuel (.PDF)
                        </button>
                    </div>

                    <div className="oncf-card p-10 border-none ring-1 ring-slate-100 flex flex-col items-center justify-center text-center">
                        <div className="w-12 h-12 bg-red-50 text-oncf-red rounded-full flex items-center justify-center mb-6">
                            <AlertCircle className="w-6 h-6" />
                        </div>
                        <h5 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-2">Centre de Sécurité</h5>
                        <p className="text-[10px] font-bold text-slate-400 leading-relaxed uppercase">
                            Port des EPI obligatoire pour toute intervention haute-tension.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
