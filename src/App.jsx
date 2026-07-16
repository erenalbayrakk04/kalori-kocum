import React, { useState, useEffect } from 'react';

// Bileşenlerimizi Import Ediyoruz
import AuthScreen from './components/AuthScreen';
import OnboardingScreen from './components/OnboardingScreen';
import Dashboard from './components/Dashboard';
import AnalysisScreen from './components/AnalysisScreen';
import { ActivityModal, FoodTextModal } from './components/Modals';

// Ayarlar
import { supabase, GEMINI_API_KEY } from './lib/supabase';

export default function KaloriAI() {
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [meals, setMeals] = useState([]);
    const [activities, setActivities] = useState([]);
    const [view, setView] = useState('loading'); 
    
    const [showActivityModal, setShowActivityModal] = useState(false);
    const [showTextModal, setShowTextModal] = useState(false);
    const [analysisState, setAnalysisState] = useState({ analyzing: false, result: null, image: null, error: null });

    // 1. OTURUM KONTROLÜ
    useEffect(() => {
        if (!supabase) { setView('auth'); return; }
        
        supabase.auth.getSession().then(({ data: { session } }) => {
            setUser(session?.user ?? null);
            if (!session?.user) setView('auth');
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            if (!session?.user) {
                setView('auth');
                setProfile(null);
                setMeals([]);
                setActivities([]);
            }
        });
        return () => subscription.unsubscribe();
    }, []);

    // 2. VERİLERİ ÇEK
    useEffect(() => {
        if (!user) return;
        const loadData = async () => {
            // Profil
            const { data: prof } = await supabase.from('profiles').select('*').eq('id', user.id).single();
            if (prof) { 
                setProfile(prof); 
                setView('dashboard'); 
            } else { 
                setView('onboarding'); 
            }

            // Yemekler
            const { data: m } = await supabase.from('meals').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
            if (m) setMeals(m);

            // Aktiviteler
            const { data: a } = await supabase.from('activities').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
            if (a) setActivities(a);
        };
        loadData();
    }, [user]);

    // --- İŞLEMLER ---

    const saveProfile = async (formData) => {
        if (!user) return;
        const updates = { 
            id: user.id, 
            weight: formData.weight,
            height: formData.height,
            age: formData.age,
            gender: formData.gender,
            activity_level: formData.activityLevel, 
            goal: formData.goal,
            updated_at: new Date()
        };

        const { error } = await supabase.from('profiles').upsert(updates);
        
        if (!error) { 
            setProfile(updates); 
            setView('dashboard'); 
        } else {
            alert("Profil kaydedilemedi: " + error.message);
        }
    };

    const handleLogout = async () => await supabase.auth.signOut();

    const deleteMeal = async (id) => {
        const prevMeals = [...meals];
        setMeals(meals.filter(m => m.id !== id));
        const { error } = await supabase.from('meals').delete().eq('id', id);
        if (error) { setMeals(prevMeals); alert("Silinemedi"); }
    };

    const deleteActivity = async (id) => {
        const prevActivities = [...activities];
        setActivities(activities.filter(a => a.id !== id));
        const { error } = await supabase.from('activities').delete().eq('id', id);
        if (error) { setActivities(prevActivities); alert("Silinemedi"); }
    };

    // --- AI Entegrasyonu ---

    const runGemini = async (prompt, imageBase64 = null) => {
        try {
            const parts = [{ text: prompt }];
            if (imageBase64) {
                const base64Data = imageBase64.split(',')[1];
                const mimeType = imageBase64.split(';')[0].split(':')[1];
                parts.push({ inlineData: { mimeType, data: base64Data } });
            }
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ parts }], generationConfig: { responseMimeType: "application/json" } })
            });
            const data = await response.json();
            return JSON.parse(data.candidates[0].content.parts[0].text);
        } catch (e) { console.error(e); throw new Error("Bağlantı hatası."); }
    };

    const handleScan = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onloadend = () => {
            setAnalysisState({ analyzing: true, image: reader.result, result: null, error: null });
            setView('analysis');
            runGemini("Bu yemeği analiz et. JSON döndür: {name, calories, protein, carbs, fat}. Sadece JSON.", reader.result)
                .then(res => setAnalysisState(prev => ({ ...prev, analyzing: false, result: res })))
                .catch(err => setAnalysisState(prev => ({ ...prev, analyzing: false, error: "Yemek tanınamadı." })));
        };
        reader.readAsDataURL(file);
    };

    const handleTextAdd = async (text, type) => {
        if (!text) return;
        const prompt = type === 'meal' 
            ? `Yemeği analiz et: "${text}". JSON: {name, calories}.`
            : `Aktiviteyi analiz et (75kg insan): "${text}". JSON: {name, calories}.`;
        
        try {
            const res = await runGemini(prompt);
            if (type === 'meal') {
                const { data, error } = await supabase.from('meals').insert([{ user_id: user.id, ...res }]).select();
                if (!error && data) setMeals([data[0], ...meals]);
            } else {
                const { data, error } = await supabase.from('activities').insert([{ user_id: user.id, ...res }]).select();
                if (!error && data) setActivities([data[0], ...activities]);
            }
            return true;
        } catch (e) { alert("Hata: " + e.message); return false; }
    };

    // App.jsx dosyasındaki confirmAnalysisAdd fonksiyonunun yerine bunu yapıştır:

    const confirmAnalysisAdd = async () => {
        // 1. Güvenlik Kontrolleri
        if (!analysisState.result) return;
        if (!user) {
            alert("Lütfen önce giriş yapın.");
            return;
        }

        console.log("Ham AI Verisi:", analysisState.result); // Konsolda ne geldiğini görelim

        // 2. VERİYİ TEMİZLEME (Sorunu çözen kısım burası)
        // Gelen veriyi veritabanının kesinlikle kabul edeceği formata çeviriyoruz.
        const cleanMealData = {
            user_id: user.id,
            name: analysisState.result.name || "Bilinmeyen Yemek", // İsim yoksa varsayılan
            calories: parseInt(analysisState.result.calories) || 0, // Kesinlikle sayıya çevir
            // Eğer veritabanında protein/carbs sütunları yoksa aşağıdaki 3 satırı silebilirsin,
            // ama varsa bu şekil kalması güvenlidir (sayıya çevirir).
            
        };

        try {
            console.log("Veritabanına Gönderilen:", cleanMealData);

            // 3. Veritabanına Yazma
            const { data, error } = await supabase
                .from('meals')
                .insert([cleanMealData])
                .select();

            // 4. Hata Yönetimi
            if (error) {
                console.error("Veritabanı Hatası:", error);
                // Eğer hata "column does not exist" diyorsa, veritabanında protein sütunu yoktur.
                // O durumda kullanıcıya basit bir uyarı verelim.
                alert("Kayıt başarısız! Veritabanı hatası: " + error.message);
                return;
            }

            // 5. Başarılıysa Listeyi Güncelle
            if (data) {
                setMeals([data[0], ...meals]); // Listeye ekle
                setView('dashboard'); // Ana ekrana dön
            }

        } catch (e) {
            console.error("Beklenmedik Hata:", e);
            alert("Bir hata oluştu: " + e.message);
        }
    };

    // --- RENDER (NE KADAR TEMİZ OLDUĞUNA BAK!) ---
    if (view === 'loading') return <div className="h-screen flex items-center justify-center text-emerald-600 font-bold animate-pulse">Yükleniyor...</div>;
    if (view === 'auth') return <AuthScreen />;
    if (view === 'onboarding') return <OnboardingScreen saveProfile={saveProfile} />;
    
    if (view === 'analysis') return (
        <AnalysisScreen 
            isAnalyzing={analysisState.analyzing} 
            scannedImage={analysisState.image} 
            analysisResult={analysisState.result} 
            error={analysisState.error} 
            onCancel={() => setView('dashboard')} 
            onAdd={confirmAnalysisAdd} 
        />
    );

    return (
        <>
            <Dashboard 
                profile={profile} meals={meals} activities={activities}
                onLogout={handleLogout} onDeleteMeal={deleteMeal} onDeleteActivity={deleteActivity} onScan={handleScan}
                setShowActivityModal={setShowActivityModal} setShowTextModal={setShowTextModal}
            />
            {showActivityModal && <ActivityModal onClose={() => setShowActivityModal(false)} onAddActivity={(act) => handleTextAdd(act.name, 'activity')} />}
            {showTextModal && <FoodTextModal onClose={() => setShowTextModal(false)} onAddMeal={(meal) => handleTextAdd(meal.name, 'meal')} />}
        </>
    );
}