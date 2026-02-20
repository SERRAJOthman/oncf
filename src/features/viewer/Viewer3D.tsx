import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, PerspectiveCamera, Environment } from '@react-three/drei';
import { Box, Layers, Play, Pause, Thermometer, Zap, Activity, Info, Camera } from 'lucide-react';
import { cn } from '../../lib/utils';

function TrainModel() {
    return (
        <mesh castShadow receiveShadow position={[0, -0.5, 0]}>
            <boxGeometry args={[4, 1, 1]} />
            <meshStandardMaterial color="#ffffff" metalness={0.9} roughness={0.1} />
            {/* Simulation de fenêtres */}
            <mesh position={[1, 0, 0.51]}>
                <boxGeometry args={[0.8, 0.4, 0.02]} />
                <meshStandardMaterial color="#000000" metalness={1} />
            </mesh>
            <mesh position={[-1, 0, 0.51]}>
                <boxGeometry args={[0.8, 0.4, 0.02]} />
                <meshStandardMaterial color="#000000" metalness={1} />
            </mesh>
        </mesh>
    );
}

export function Viewer3D() {
    const [autoRotate, setAutoRotate] = useState(true);
    const [showWireframe, setShowWireframe] = useState(false);
    const [thermalMode, setThermalMode] = useState(false);

    return (
        <div className="animate-in fade-in duration-1000">
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_400px] gap-10">
                <div className="oncf-card p-0 h-[700px] relative overflow-hidden bg-slate-50 border-none ring-8 ring-slate-100 flex flex-col group">
                    <div className="absolute top-10 left-10 z-10 flex items-center gap-6">
                        <div className="w-14 h-14 bg-white/80 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white shadow-xl">
                            <Box className="w-8 h-8 text-oncf-red" />
                        </div>
                        <div>
                            <h3 className="text-xl font-black orbitron text-slate-900 tracking-tighter uppercase mb-2">Simulation Engine V4</h3>
                            <div className="flex gap-3">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-3 py-1 bg-white rounded-full border border-slate-100">60 FPS</span>
                                <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest px-3 py-1 bg-blue-50 rounded-full border border-blue-100">WebGL 2.0</span>
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-10 left-10 z-10 flex gap-4">
                        <button
                            onClick={() => setAutoRotate(!autoRotate)}
                            className={cn(
                                "p-5 rounded-[2rem] border-2 transition-all group/btn shadow-xl",
                                autoRotate ? "bg-slate-900 border-transparent" : "bg-white border-slate-100 hover:bg-slate-50"
                            )}
                        >
                            {autoRotate ? <Pause className="w-6 h-6 text-white" /> : <Play className="w-6 h-6 text-oncf-red" />}
                        </button>
                        <div className="bg-white/80 backdrop-blur-xl border border-white p-3 rounded-[2.5rem] flex gap-3 shadow-xl">
                            {[
                                { id: 'standard', label: 'Standard', icon: Box, active: !showWireframe && !thermalMode, toggle: () => { setShowWireframe(false); setThermalMode(false); } },
                                { id: 'wire', label: 'Maillage', icon: Layers, active: showWireframe, toggle: () => { setShowWireframe(true); setThermalMode(false); } },
                                { id: 'thermal', label: 'Thermique', icon: Thermometer, active: thermalMode, toggle: () => { setThermalMode(true); setShowWireframe(false); } }
                            ].map((mode) => (
                                <button
                                    key={mode.id}
                                    onClick={mode.toggle}
                                    className={cn(
                                        "px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3",
                                        mode.active ? "bg-slate-900 text-white shadow-lg" : "text-slate-400 hover:bg-slate-50 hover:text-slate-900"
                                    )}
                                >
                                    <mode.icon className="w-4 h-4" /> {mode.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="absolute top-10 right-10 z-10 flex flex-col gap-4">
                        <button className="w-12 h-12 bg-white/8 backdrop-blur-xl border border-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-oncf-red transition-all shadow-xl group/cam">
                            <Camera className="w-6 h-6 group-hover/cam:scale-110 transition-transform" />
                        </button>
                        <button className="w-12 h-12 bg-white/8 backdrop-blur-xl border border-white rounded-2xl flex items-center justify-center text-slate-400 hover:text-oncf-red transition-all shadow-xl group/info">
                            <Info className="w-6 h-6 group-hover/info:rotate-12 transition-transform" />
                        </button>
                    </div>

                    <Suspense fallback={null}>
                        <Canvas shadows>
                            <PerspectiveCamera makeDefault position={[5, 5, 5]} fov={50} />
                            <OrbitControls
                                autoRotate={autoRotate}
                                autoRotateSpeed={0.5}
                                enableDamping
                                minDistance={3}
                                maxDistance={15}
                            />
                            <ambientLight intensity={0.5} />
                            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} castShadow />
                            <Stage environment="city" intensity={0.6}>
                                <TrainModel />
                            </Stage>
                            <Environment preset="city" />
                        </Canvas>
                    </Suspense>
                </div>

                <div className="space-y-10">
                    <div className="oncf-card p-10">
                        <h3 className="text-[11px] font-black text-slate-900 orbitron uppercase tracking-[2px] mb-8">Métadonnées Objet</h3>
                        <div className="space-y-6">
                            {[
                                { k: 'Polygones', v: '124,502' },
                                { k: 'Textures', v: '8K PBR' },
                                { k: 'Anatomie', v: 'Full Chassis' },
                                { k: 'Lumières', v: '3 Dynamiques' }
                            ].map((s, i) => (
                                <div key={i} className="flex justify-between border-b border-slate-50 pb-4 last:border-0 last:pb-0">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase">{s.k}</span>
                                    <span className="text-[11px] font-black uppercase text-slate-900">{s.v}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="oncf-card p-10 bg-slate-900 text-white relative h-[320px] overflow-hidden group">
                        <Activity className="absolute -bottom-12 -right-12 w-48 h-48 opacity-10 text-oncf-red group-hover:scale-125 transition-transform duration-1000" />
                        <h4 className="text-[10px] font-black text-oncf-orange orbitron uppercase tracking-[3px] mb-6">Télémétrie Overlay 3D</h4>
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                                    <span>Temp. Bogie AR</span>
                                    <span className="text-oncf-orange">42.4°C</span>
                                </div>
                                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-oncf-orange w-[42%]" />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                                    <span>Vibration Moteur</span>
                                    <span className="text-green-500">Normal</span>
                                </div>
                                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-500 w-[15%]" />
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                                    <span>Charge Pantographe</span>
                                    <span className="text-white">842A</span>
                                </div>
                                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-white w-[68%]" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100 flex items-center gap-6 group hover:bg-white transition-all cursor-pointer">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center border border-blue-200 shadow-sm group-hover:rotate-6 transition-transform">
                            <Zap className="w-6 h-6 text-blue-500" />
                        </div>
                        <div>
                            <div className="text-[10px] font-black text-blue-900 uppercase tracking-widest">Ray Tracing</div>
                            <div className="text-[9px] font-bold text-blue-500 uppercase mt-1">Désactivé pour performance</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
