import React, { useState } from 'react';
import { User, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase'; // 1. adımda oluşturduğumuz dosyayı çağırıyoruz

const AuthScreen = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleAuth = async (e) => {
        e.preventDefault();
        setLoading(true); setError(null);
        
        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({ email, password });
                if (error) throw error;
            } else {
                const { error } = await supabase.auth.signUp({ email, password });
                if (error) throw error;
                alert("Kayıt başarılı! Giriş yapabilirsin.");
                setIsLogin(true);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-900 p-6">
            <div className="bg-white p-8 rounded-3xl w-full max-w-sm shadow-2xl animate-fade-in">
                <div className="flex justify-center mb-6">
                    <div className="p-4 bg-emerald-100 rounded-full">
                        <User className="w-8 h-8 text-emerald-600" />
                    </div>
                </div>
                <h2 className="text-2xl font-bold text-center text-slate-800 mb-2">
                    {isLogin ? "Hoş Geldiniz" : "Hesap Oluştur"}
                </h2>
                <p className="text-center text-slate-500 mb-6 text-sm">
                    Verilerinizi güvenle saklamak için giriş yapın.
                </p>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4 flex items-center gap-2 animate-pulse">
                        <AlertCircle className="w-4 h-4" /> {error}
                    </div>
                )}

                <form onSubmit={handleAuth} className="space-y-4">
                    <div>
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Email Adresi</label>
                        <input 
                            type="email" required value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full p-4 rounded-xl border border-slate-200 mt-1 focus:ring-2 focus:ring-emerald-500 outline-none transition bg-slate-50 focus:bg-white"
                            placeholder="ornek@email.com"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Şifre</label>
                        <input 
                            type="password" required value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full p-4 rounded-xl border border-slate-200 mt-1 focus:ring-2 focus:ring-emerald-500 outline-none transition bg-slate-50 focus:bg-white"
                            placeholder="••••••"
                        />
                    </div>
                    <button 
                        type="submit" disabled={loading}
                        className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition disabled:opacity-50 shadow-lg shadow-emerald-200"
                    >
                        {loading ? "İşleniyor..." : (isLogin ? "Giriş Yap" : "Kayıt Ol")}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button 
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-sm text-emerald-600 font-bold hover:underline"
                    >
                        {isLogin ? "Hesabın yok mu? Kayıt Ol" : "Zaten hesabın var mı? Giriş Yap"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthScreen;