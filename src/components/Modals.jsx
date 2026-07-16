import React, { useState } from 'react';
import { GEMINI_API_KEY } from '../lib/supabase'; // API Key'i buradan alıyoruz

// --- AKTİVİTE MODALI ---
export const ActivityModal = ({ onClose, onAddActivity }) => {
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);

    const handleAIAnalysis = async () => {
        if (!text) return;
        setLoading(true);
        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ parts: [{ text: `Aktiviteyi analiz et. 75kg insan için. JSON: { "name": "Aktivite", "calories": 150 }. Metin: "${text}"` }] }], generationConfig: { responseMimeType: "application/json" } })
            });
            const data = await response.json();
            const result = JSON.parse(data.candidates[0].content.parts[0].text);
            onAddActivity({...result, id: Date.now()});
            onClose();
        } catch (e) { alert("Hesaplanamadı."); } finally { setLoading(false); }
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
            <div className="bg-white w-full max-w-md p-6 rounded-t-3xl sm:rounded-3xl animate-fade-in-up">
                <h3 className="text-xl font-bold text-slate-800 mb-4">Aktivite Ekle</h3>
                <textarea value={text} onChange={(e)=>setText(e.target.value)} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl h-32 mb-4 resize-none" placeholder="Örn: 30 dk yürüyüş"></textarea>
                <button onClick={handleAIAnalysis} disabled={loading} className="w-full py-4 bg-orange-600 text-white font-bold rounded-xl">{loading ? '...' : 'Ekle'}</button>
                <button onClick={onClose} className="w-full mt-2 text-slate-500">Kapat</button>
            </div>
        </div>
    );
};

// --- YEMEK YAZMA MODALI ---
export const FoodTextModal = ({ onClose, onAddMeal }) => {
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(false);

    const handleAIAnalysis = async () => {
        if (!text) return;
        setLoading(true);
        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ parts: [{ text: `Yemeği analiz et. JSON: { "name": "Yemek", "calories": 300 }. Metin: "${text}"` }] }], generationConfig: { responseMimeType: "application/json" } })
            });
            const data = await response.json();
            const result = JSON.parse(data.candidates[0].content.parts[0].text);
            onAddMeal({...result, id: Date.now()});
            onClose();
        } catch (e) { alert("Analiz edilemedi."); } finally { setLoading(false); }
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center">
            <div className="bg-white w-full max-w-md p-6 rounded-t-3xl sm:rounded-3xl animate-fade-in-up">
                <h3 className="text-xl font-bold text-slate-800 mb-4">Ne Yedin?</h3>
                <textarea value={text} onChange={(e)=>setText(e.target.value)} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl h-32 mb-4 resize-none" placeholder="Örn: 1 döner"></textarea>
                <button onClick={handleAIAnalysis} disabled={loading} className="w-full py-4 bg-emerald-600 text-white font-bold rounded-xl">{loading ? '...' : 'Analiz Et'}</button>
                <button onClick={onClose} className="w-full mt-2 text-slate-500">Kapat</button>
            </div>
        </div>
    );
};