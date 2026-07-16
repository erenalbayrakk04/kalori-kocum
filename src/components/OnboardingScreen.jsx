import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ACTIVITY_LEVELS, GOALS } from '../constants'; // 2. adımda oluşturduğumuz sabitleri çekiyoruz

const OnboardingScreen = ({ saveProfile }) => {
    const [form, setForm] = useState({ weight: '', height: '', age: '', gender: 'male', activityLevel: 1.2, goal: 'maintain' });

    const calculateInstantBMR = () => {
        const w = parseFloat(form.weight);
        const h = parseFloat(form.height);
        const a = parseFloat(form.age);
        if (!w || !h || !a) return 0;
        let bmr = (10 * w) + (6.25 * h) - (5 * a);
        bmr += form.gender === 'male' ? 5 : -161;
        return Math.round(bmr);
    };

    const instantBMR = calculateInstantBMR();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-emerald-50 to-teal-100 text-slate-800">
            <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md relative overflow-hidden">
                <h1 className="text-2xl font-bold text-center mb-1 text-slate-800">Vücut Analizi</h1>
                <p className="text-center text-slate-500 mb-6 text-sm">Sıfır hareket değerini ve hedefini belirleyelim.</p>

                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Kilo (kg)</label>
                            <input type="number" value={form.weight} onChange={e=>setForm({...form, weight: e.target.value})} className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition" placeholder="75" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Boy (cm)</label>
                            <input type="number" value={form.height} onChange={e=>setForm({...form, height: e.target.value})} className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition" placeholder="180" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Yaş</label>
                            <input type="number" value={form.age} onChange={e=>setForm({...form, age: e.target.value})} className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition" placeholder="25" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Cinsiyet</label>
                            <select value={form.gender} onChange={e=>setForm({...form, gender: e.target.value})} className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition">
                                <option value="male">Erkek</option>
                                <option value="female">Kadın</option>
                            </select>
                        </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-blue-600 uppercase">Sıfır Hareket (BMR)</p>
                            <p className="text-xs text-blue-400">Hareketsiz yakılan miktar.</p>
                        </div>
                        <div className="text-2xl font-bold text-blue-700">
                            {instantBMR > 0 ? instantBMR : '--'} <span className="text-xs font-normal">kcal</span>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Hedefin Ne?</label>
                        <div className="grid grid-cols-3 gap-2">
                            {GOALS.map((goal) => (
                                <button
                                    key={goal.id}
                                    onClick={() => setForm({...form, goal: goal.id})}
                                    className={`p-3 rounded-xl border text-center transition ${form.goal === goal.id ? 'bg-emerald-600 text-white border-emerald-600 shadow-md' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                                >
                                    <div className="font-bold text-sm">{goal.label}</div>
                                    <div className={`text-[10px] mt-1 ${form.goal === goal.id ? 'text-emerald-100' : 'text-slate-400'}`}>{goal.desc}</div>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Aktivite Seviyesi</label>
                        <select value={form.activityLevel} onChange={e=>setForm({...form, activityLevel: parseFloat(e.target.value)})} className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500 outline-none transition">
                            {ACTIVITY_LEVELS.map(lvl => (<option key={lvl.value} value={lvl.value}>{lvl.label}</option>))}
                        </select>
                        <p className="text-xs text-slate-400 mt-1 ml-1">{ACTIVITY_LEVELS.find(a => a.value === form.activityLevel)?.desc}</p>
                    </div>

                    <button onClick={() => saveProfile(form)} disabled={!instantBMR} className="w-full mt-4 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition shadow-lg">
                        Kaydet ve Başla <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OnboardingScreen;