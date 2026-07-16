export const ACTIVITY_LEVELS = [
  { value: 1.2, label: "Masa Başı / Hareketsiz", desc: "Çoğunlukla oturarak, planlı spor yok" },
  { value: 1.375, label: "Az Hareketli", desc: "Haftada 1-3 gün hafif spor" },
  { value: 1.55, label: "Orta Hareketli", desc: "Haftada 3-5 gün orta seviye spor" },
  { value: 1.725, label: "Çok Hareketli", desc: "Haftada 6-7 gün ağır spor" },
];

export const GOALS = [
  { id: 'lose', label: 'Kilo Ver', factor: -500, desc: 'Günde -500 kcal' },
  { id: 'maintain', label: 'Koru', factor: 0, desc: 'Denge' },
  { id: 'gain', label: 'Kilo Al', factor: 500, desc: 'Günde +500 kcal' },
];