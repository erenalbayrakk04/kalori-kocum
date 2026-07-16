import React from 'react';
import { Smartphone, AlertCircle, Plus } from 'lucide-react';

const AnalysisScreen = ({ isAnalyzing, scannedImage, analysisResult, error, onCancel, onAdd }) => (
  <div className="fixed inset-0 bg-black bg-opacity-95 z-50 flex flex-col items-center justify-center p-6 text-white">
    {isAnalyzing ? (
      <div className="text-center">
        <div className="relative w-24 h-24 mx-auto mb-6"><div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div><Smartphone className="absolute inset-0 m-auto w-10 h-10 text-emerald-500 animate-pulse" /></div>
        <h2 className="text-2xl font-bold mb-2">Yapay Zeka İnceliyor...</h2>
        <p className="text-slate-400">Yemek tanımlanıyor ve kalorisi hesaplanıyor.</p>
      </div>
    ) : error ? (
      <div className="text-center max-w-xs">
         <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4"><AlertCircle className="w-10 h-10 text-red-500" /></div>
         <h3 className="text-xl font-bold mb-2">Analiz Yapılamadı</h3>
         <p className="text-slate-400 mb-6">{error}</p>
         <button onClick={onCancel} className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold">Geri Dön</button>
      </div>
    ) : (
      <div className="bg-slate-900 p-6 rounded-3xl w-full max-w-sm border border-slate-800">
        {scannedImage && <div className="w-full h-48 bg-slate-800 rounded-2xl mb-6 overflow-hidden relative"><img src={scannedImage} className="w-full h-full object-cover opacity-80" alt="Scanned" /><div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black to-transparent p-4"><span className="text-emerald-400 text-xs font-bold uppercase tracking-wider">AI SONUCU</span></div></div>}
        <h2 className="text-3xl font-bold mb-1">{analysisResult?.name}</h2>
        <div className="flex items-baseline gap-2 mb-6"><span className="text-4xl font-bold text-emerald-500">{analysisResult?.calories}</span><span className="text-slate-400">kcal</span></div>
        <div className="grid grid-cols-3 gap-2 mb-8 text-center">
          <div className="bg-slate-800 p-3 rounded-xl"><div className="text-xs text-slate-400 mb-1">Protein</div><div className="font-bold">{analysisResult?.protein || '?'}g</div></div>
          <div className="bg-slate-800 p-3 rounded-xl"><div className="text-xs text-slate-400 mb-1">Karb</div><div className="font-bold">{analysisResult?.carbs || '?'}g</div></div>
          <div className="bg-slate-800 p-3 rounded-xl"><div className="text-xs text-slate-400 mb-1">Yağ</div><div className="font-bold">{analysisResult?.fat || '?'}g</div></div>
        </div>
        <div className="flex gap-3">
            <button onClick={onCancel} className="flex-1 py-3 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 transition">İptal</button>
            <button onClick={onAdd} className="flex-2 px-8 py-3 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-500 transition flex items-center justify-center gap-2"><Plus className="w-5 h-5" /> Ekle</button>
        </div>
      </div>
    )}
  </div>
);

export default AnalysisScreen;