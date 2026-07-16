import React from 'react';
import { LogOut, Flame, Utensils, Dumbbell, Plus, Trash2, Camera, Pencil } from 'lucide-react';
import { GOALS } from '../constants'; // Hedefleri buradan çekiyoruz

const Dashboard = ({ profile, meals, activities, onLogout, onDeleteMeal, onDeleteActivity, onScan, setShowActivityModal, setShowTextModal }) => {
    if (!profile) return <div className="h-screen flex items-center justify-center text-emerald-600 font-bold animate-pulse">Veriler Yükleniyor...</div>;

    // HESAPLAMALAR
    let bmr = (10 * profile.weight) + (6.25 * profile.height) - (5 * profile.age) + (profile.gender === 'male' ? 5 : -161);
    const tdee = bmr * (profile.activity_level || 1.2); 
    const goalFactor = GOALS.find(g => g.id === profile.goal)?.factor || 0;
    
    const consumed = meals.reduce((acc, m) => acc + m.calories, 0);
    const burned = activities.reduce((acc, a) => acc + a.calories, 0);
    
    const dailyTarget = Math.round(tdee + goalFactor + burned); 
    const remaining = dailyTarget - consumed;
    const totalBurnedDisplay = Math.round(tdee + burned);

    return (
        <div className="bg-slate-50 min-h-screen pb-32 relative">
             {/* Üst Kısım */}
             <div className="bg-slate-900 text-white p-6 pb-12 rounded-b-[2.5rem] shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-10 -mt-10 animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-10 -mb-10 animate-pulse"></div>

                <div className="relative z-10 flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-xl font-bold opacity-90">Günlük Hedef</h2>
                        <div className="text-4xl font-bold tracking-tight">{dailyTarget} <span className="text-lg font-normal opacity-60">kcal</span></div>
                    </div>
                    <button onClick={onLogout} className="p-2 bg-white/10 rounded-full hover:bg-red-500/20 hover:text-red-200 transition backdrop-blur-sm">
                        <LogOut className="w-5 h-5 text-white" />
                    </button>
                </div>
                
                {/* İlerleme Çubuğu Kartı */}
                <div className="relative z-10 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-emerald-300 font-medium">Alınan: {consumed}</span>
                        <span className="text-sm text-orange-300 font-medium">Kalan: {remaining}</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                        <div className={`h-full transition-all duration-1000 ${remaining < 0 ? 'bg-red-500' : 'bg-gradient-to-r from-emerald-500 to-teal-400'}`} style={{width: `${Math.min(100, Math.max(0, (consumed/dailyTarget)*100))}%`}}></div>
                    </div>
                    <div className="mt-3 flex justify-between text-xs opacity-60">
                         <span>Bazal: {Math.round(bmr)}</span>
                         <span>+ Yaşam: {Math.round(tdee - bmr)}</span>
                         <span>+ Spor: {Math.round(burned)}</span>
                    </div>
                </div>
            </div>

            <div className="px-6 -mt-6 relative z-20 space-y-6">
                {/* Özet Kartları */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-3"><div className="bg-orange-100 p-2 rounded-lg"><Flame className="w-5 h-5 text-orange-600" /></div><span className="text-sm font-bold text-slate-600">Toplam Yakılan</span></div>
                        <div className="text-2xl font-bold text-slate-800">{Math.round(totalBurnedDisplay)}</div>
                        <div className="text-xs text-slate-400 mt-1">BMR + Aktivite</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                        <div className="flex items-center gap-2 mb-3"><div className="bg-blue-100 p-2 rounded-lg"><Utensils className="w-5 h-5 text-blue-600" /></div><span className="text-sm font-bold text-slate-600">Alınan Kalori</span></div>
                        <div className="text-2xl font-bold text-slate-800">{consumed}</div>
                        <div className="text-xs text-slate-400 mt-1">{meals.length} öğün</div>
                    </div>
                </div>

                {/* Aktiviteler Listesi */}
                <div>
                    <div className="flex justify-between items-end mb-3"><h3 className="font-bold text-lg text-slate-800">Aktiviteler</h3><button onClick={() => setShowActivityModal(true)} className="text-sm text-orange-600 font-bold hover:underline flex items-center gap-1"><Plus className="w-4 h-4" /> Ekle</button></div>
                    {activities.length === 0 ? (
                        <div className="bg-white border-dashed border-2 border-slate-200 rounded-2xl p-6 text-center">
                             <p className="text-slate-400 text-sm">Bugün ekstra bir spor girmedin.</p>
                             <p className="text-xs text-slate-300 mt-1">Masa başı çalışıyorsan sporu eklemeyi unutma!</p>
                        </div>
                    ) : (
                        <div className="space-y-2">{activities.map(a => <div key={a.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center"><div className="flex items-center gap-3"><div className="bg-orange-50 p-2 rounded-full"><Dumbbell className="w-5 h-5 text-orange-500" /></div><div><div className="font-bold text-slate-700">{a.name}</div><div className="text-xs text-slate-400">Ekstra Yakım</div></div></div><div className="flex items-center gap-3"><span className="font-bold text-orange-500">-{a.calories}</span><button onClick={()=>onDeleteActivity(a.id)}><Trash2 className="w-4 h-4 text-slate-300 hover:text-red-500 transition" /></button></div></div>)}</div>
                    )}
                </div>

                {/* Yemekler Listesi */}
                <div>
                    <h3 className="font-bold text-lg text-slate-800 mb-3">Yemekler</h3>
                    {meals.length === 0 ? (
                        <div className="text-center py-6 opacity-50"><div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4"><Utensils className="w-8 h-8 text-slate-400" /></div><p>Henüz bir yemek eklenmedi.</p><p className="text-sm">Aşağıdaki kamera butonuna bas!</p></div>
                    ) : (
                        <div className="space-y-2">{meals.map(m => <div key={m.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between animate-fade-in-up"><div className="flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-2xl">🥗</div><div><h4 className="font-bold text-slate-800">{m.name}</h4><p className="text-xs text-slate-500">AI Analizi</p></div></div><div className="flex items-center gap-3"><span className="font-bold text-emerald-600">+{m.calories} kcal</span><button onClick={()=>onDeleteMeal(m.id)} className="text-slate-300 hover:text-red-500 transition"><Trash2 className="w-5 h-5" /></button></div></div>)}</div>
                    )}
                </div>
            </div>

            {/* Butonlar */}
            <div className="fixed bottom-6 left-0 w-full flex justify-center gap-3 z-30 px-4 pointer-events-none">
                <button onClick={() => setShowTextModal(true)} className="pointer-events-auto bg-white hover:bg-slate-100 text-slate-800 rounded-full p-4 shadow-xl shadow-slate-300/50 border border-slate-200 cursor-pointer flex items-center gap-2 px-5 transition-all active:scale-95"><Pencil className="w-5 h-5 text-slate-600" /><span className="font-bold text-sm">Yazarak</span></button>
                <label className="pointer-events-auto bg-slate-900 hover:bg-slate-800 text-white rounded-full p-4 shadow-xl shadow-slate-500/40 cursor-pointer transform hover:scale-105 transition-all active:scale-95 flex items-center gap-3 px-6"><Camera className="w-5 h-5" /><span className="font-bold text-sm">Fotoğraf Çek</span><input type="file" accept="image/*" className="hidden" onChange={onScan} /></label>
            </div>
        </div>
    );
};

export default Dashboard;