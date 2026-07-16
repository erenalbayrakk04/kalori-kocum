# 🥗 Kalori Koçum - Yapay Zeka Destekli Kalori ve Aktivite Takipçisi

Kalori Koçum, günlük kalori alımınızı ve aktivitelerinizi yapay zeka desteğiyle kolayca takip etmenizi sağlayan, mobil öncelikli (mobile-first) bir React web uygulamasıdır. Google'ın güçlü **Gemini 2.5 Flash** modelini ve **Supabase** veritabanını kullanarak besinlerinizi ve egzersizlerinizi akıllıca analiz eder.

---

## 📸 Ekran Görüntüleri

Projenin arayüzüne ait görseller aşağıda listelenmiştir:

| Giriş ve Kayıt Ekranı | Vücut Analizi (Onboarding) |
|:---:|:---:|
| <img src="ss/auth.jpeg" width="300" alt="Giriş Ekranı"/> | <img src="ss/onboarding.jpeg" width="300" alt="Vücut Analizi"/> |

| Kullanıcı Paneli (Dashboard) | Yapay Zeka Yemek Analizi |
|:---:|:---:|
| <img src="ss/dashboard.jpeg" width="300" alt="Kullanıcı Paneli"/> | <img src="ss/analysis.jpeg" width="300" alt="AI Analiz Ekranı"/> |

---

## ✨ Özellikler

*   **🔒 Güvenli Giriş Sistemi:** Supabase Auth entegrasyonu ile e-posta ve şifrenizle güvenle giriş yapın ve kayıt olun.
*   **📐 Kişiselleştirilmiş BMR & TDEE Hesaplama:** Boy, kilo, yaş, cinsiyet ve aktivite düzeyinize göre Günlük Bazal Metabolizma Hızınızı (BMR) ve Günlük Toplam Enerji Tüketiminizi (TDEE) otomatik hesaplar.
*   **🎯 Hedefe Göre Kalori Limiti:** Kilo verme, kiloyu koruma veya kilo alma hedefinize göre günlük kalori bütçenizi dinamik olarak belirler.
*   **📷 Fotoğraflı Yemek Analizi (AI):** Yediğiniz yemeğin fotoğrafını çekin; Gemini AI yemeği tanısın, kalorisini hesaplasın ve Protein, Karbonhidrat ve Yağ değerlerini otomatik olarak çıkarsın!
*   **✍️ Yazarak Yemek ve Spor Ekleme (AI):** *"30 dakika hızlı yürüyüş"* veya *"1 porsiyon adana kebap ve şalgam"* yazın, yapay zeka kalori değerini otomatik hesaplayıp listenize eklesin.
*   **📱 Mobil Uyumlu Arayüz:** Tailwind CSS ile tasarlanmış modern, dinamik ve cam efekti (glassmorphism) barındıran mobil öncelikli tasarım.
*   **🤖 Android Desteği:** Capacitor entegrasyonu sayesinde projeyi kolayca yerel bir Android uygulamasına dönüştürebilirsiniz.

---

## 🛠️ Teknolojiler

*   **Frontend:** React (v19), Vite
*   **Tasarım & Stil:** Tailwind CSS, Lucide React (İkonlar)
*   **Backend & DB:** Supabase (Auth, PostgreSQL DB, RLS Güvenlik)
*   **Yapay Zeka:** Google Gemini 2.5 Flash API
*   **Mobil Entegrasyon:** @capacitor/core & @capacitor/android

---

## 🚀 Kurulum ve Başlangıç

### 1. Projeyi Klonlayın
```bash
git clone <repository-url>
cd kalori-kocum
```

### 2. Bağımlılıkları Yükleyin
```bash
npm install
```

### 3. Çevre Değişkenlerini Ayarlayın
Projenin kök dizininde yer alan `.env.example` dosyasını kopyalayarak **`.env`** adında yeni bir dosya oluşturun:
```bash
cp .env.example .env
```
Ardından `.env` dosyasını açıp kendi anahtarlarınızı girin:
```env
VITE_SUPABASE_URL=https://<PROJE_ID>.supabase.co
VITE_SUPABASE_ANON_KEY=<SUPABASE_ANON_KEY>
VITE_GEMINI_API_KEY=<GEMINI_API_KEY>
```
*Not: `.env` dosyası `.gitignore` listesinde yer aldığından GitHub'a yüklenmez ve API anahtarlarınız güvende kalır.*

### 4. Supabase Veritabanını Kurun
1. [Supabase Dashboard](https://supabase.com) üzerinden yeni bir proje oluşturun.
2. Sol menüdeki **SQL Editor** sekmesine gidin.
3. Projede yer alan **`supabase_schema.sql`** dosyasının içeriğini buraya yapıştırıp **Run** butonuna tıklayın.
4. Bu işlem tabloları (`profiles`, `meals`, `activities`) ve kullanıcı güvenliği için RLS kurallarını oluşturacaktır.

### 5. Uygulamayı Çalıştırın
```bash
npm run dev
```
Uygulama tarayıcınızda `http://localhost:5173` adresinde çalışmaya başlayacaktır.

---

## 📱 Android Mobil Derleme (Opsiyonel)

Uygulamayı Android cihazınızda çalıştırmak için:

1. Projeyi derleyin:
   ```bash
   npm run build
   ```
2. Değişiklikleri Capacitor ile senkronize edin:
   ```bash
   npx cap sync
   ```
3. Projeyi Android Studio'da açın:
   ```bash
   npx cap open android
   ```
4. Cihazınızı bağlayıp uygulamayı derleyip yükleyebilirsiniz.
