// Hesaplama Araçları: /hesaplamalar/ ve üç araç sayfasının metinleri ve alan tanımları.
// Hesap kodu static/hesaplama.js içindedir; build.js bu dosyadan sayfaları üretir.
// Alanların en küçük / en büyük değerleri yalnız yanlış girişi yakalamak içindir.

/** Üç aracın ortak metinleri. */
export const calcShared = {
  privacy: "Hesap tarayıcınızda yapılır; girdiğiniz değerler kaydedilmez ve sunucuya gönderilmez.",
  sizing: "Bu araç ön boyutlandırma içindir. Kesin seçim keşif ve proje hesabıyla yapılır.",
  quoteButton: "Bu sonuçla teklif iste",
  quoteNote: "E-posta uygulamanızda yalnız yukarıdaki teknik değerlerle bir taslak açılır; göndermeden önce düzenleyebilirsiniz.",
  calcButton: "Hesapla",
};

/** /hesaplamalar/ sayfası. */
export const calcHub = {
  path: "/hesaplamalar/",
  seoTitle: "Hesaplama Araçları: NVR Disk, PoE ve Kompanzasyon – MBO",
  description:
    "Kamera kayıt sistemi için disk, PoE switch için toplam yük ve bütçe, kompanzasyon için kVAr hesabı. Hesap tarayıcınızda yapılır, değerler kaydedilmez.",
  title: "Hesaplama Araçları",
  lead: "Proje başında hızlı bir ön boyutlandırma için hazırladığımız araçlar. Hesap tarayıcınızda yapılır; girdiğiniz değerler kaydedilmez ve hiçbir yere gönderilmez. Sonuçlar ön boyutlandırma içindir; kesin seçim keşif ve proje hesabıyla yapılır.",
  // Liste: araç adresi, ad, kısa açıklama (araç sayfaları calculators dizisindedir)
  items: [
    ["nvr-disk-hesabi", "NVR Disk ve Kayıt Süresi Hesabı", "kamera sayısı, bit hızı ve saklama süresinden disk kapasitesi ve disk sayısı"],
    ["poe-yuk-butce-hesabi", "PoE Yük ve Bütçe Hesaplayıcı", "kameraların toplam PoE yükü ve switch'in PoE bütçesiyle uygunluk"],
    ["kompanzasyon-kvar-hesabi", "Kompanzasyon Gücü Hesabı", "aktif güç ve güç faktöründen gereken kompanzasyon gücü (kVAr)"],
  ],
};

/**
 * Araç tanımları. Alan türleri: number (varsayılan), select, rows (PoE cihaz satırları).
 * min / max kapsayıcıdır; xmin "bundan büyük olmalı" demektir; optional boş bırakılabilir.
 */
export const calculators = [
  {
    slug: "nvr-disk-hesabi",
    tool: "nvr",
    title: "NVR Disk ve Kayıt Süresi Hesabı",
    seoTitle: "NVR Disk Hesabı: Kamera Kayıt Süresi Hesaplayıcı – MBO",
    description:
      "Kamera sayısı, bit hızı ve kayıt süresinden günlük veri miktarını, toplam disk kapasitesini ve RAID düzenine göre disk sayısını tarayıcıda hesaplayın.",
    related: {
      label: "NVR mi VMS Sunucusu mu? Kamera Kayıt Sistemi Seçimi ve Disk Hesabı",
      href: "/dokuman-merkezi/nvr-vms-kayit-sistemi-disk-hesabi/",
    },
    subject: "[TEKLIF-WEB] Zayıf Akım Sistemleri — NVR disk hesabı",
    intro:
      "Kayıt cihazının disk kapasitesi kamera sayısından değil, toplam bit hızından ve saklama süresinden hesaplanır. Değerleri girin; günlük veri miktarı, toplam kapasite ve seçtiğiniz RAID düzenine göre disk sayısı hesaplanır.",
    fields: [
      { key: "kamera", label: "Kamera sayısı", unit: "adet", def: "16", min: 1, max: 5000 },
      { key: "bit", label: "Kamera başına bit hızı", unit: "Mbps", def: "4", min: 0.1, max: 100 },
      { key: "gun", label: "Kayıt süresi", unit: "gün", def: "30", min: 1, max: 3650 },
      { key: "oran", label: "Kayıt oranı (sürekli kayıtta 100)", unit: "yüzde", def: "100", min: 1, max: 100 },
      { key: "pay", label: "Pay", unit: "yüzde", def: "10", min: 0, max: 100 },
      { key: "disk", label: "Disk kapasitesi", unit: "TB", def: "8", min: 1, max: 100 },
      { key: "raid", label: "RAID düzeni", type: "select", options: ["RAID yok", "RAID 5", "RAID 6", "RAID 10"], def: "RAID 5" },
    ],
    outputs: [
      { key: "gunluk", label: "Günlük veri", unit: "TB/gün", dec: 2 },
      { key: "paysiz", label: "Paysız toplam", unit: "TB", dec: 2 },
      { key: "payli", label: "Paylı toplam", unit: "TB", dec: 2 },
      { key: "veri", label: "Veri diski sayısı", unit: "adet", dec: 0 },
      { key: "toplam", label: "Toplam disk sayısı (RAID dahil)", unit: "adet", dec: 0 },
    ],
    math: [
      "D_{gün} = N · B · 86400 · k / (8 · 10^{6})",
      "D_{toplam} = D_{gün} · G · (1 + p)",
      "n = ⌈D_{toplam} / C⌉",
    ],
    mathNote:
      "N: kamera sayısı; B: kamera başına bit hızı (Mbps); k: kayıt oranı; G: kayıt süresi (gün); p: pay; C: disk kapasitesi (TB); n: veri diski sayısı. RAID 5'te 1, RAID 6'da 2 disk eklenir; RAID 10'da disk sayısı iki katına çıkar.",
    notes: [
      "Bit hızı kamera modeline, çözünürlüğe, kare hızına, kodeğe ve sahneye göre değişir; gece ve yağmurda artabilir. Gerçek değer üreticinin bit hızı hesaplayıcısıyla ya da ölçümle doğrulanır.",
      "Disk üzerinde yazan kapasite ile işletim sisteminin gösterdiği kapasite farklıdır; pay bunun için de konur.",
    ],
  },
  {
    slug: "poe-yuk-butce-hesabi",
    tool: "poe",
    title: "PoE Yük ve Bütçe Hesaplayıcı",
    seoTitle: "PoE Yük ve Bütçe Hesaplayıcı: Switch Seçimi – MBO",
    description:
      "Kameraların toplam PoE yükünü hesaplayın, payla birlikte switch'in PoE bütçesiyle karşılaştırın; gereken port sayısı ve uygunluk sonucu tek ekranda.",
    related: {
      label: "PoE Switch Seçimi: Kamera Yükü, PoE Bütçesi ve Ağ Yapısı",
      href: "/dokuman-merkezi/poe-switch-guc-butcesi/",
    },
    subject: "[TEKLIF-WEB] Zayıf Akım Sistemleri — PoE yük ve bütçe hesabı",
    intro:
      "Kameraların switch tarafındaki güçlerinin toplamı toplam PoE yüküdür. PoE bütçesi ise switch'in bütün PoE portlarına aynı anda verebileceği toplam güçtür ve veri sayfasında yazar. Cihaz gruplarını girin; gerekli PoE bütçesi ve switch'inizle uygunluk hesaplanır.",
    fields: [
      {
        key: "cihaz",
        type: "rows",
        legend: "Cihaz grubu (en çok 4 satır): adet ve PoE türü",
        count: 4,
        types: [
          { label: "Type 1 (PoE) 15,4 W", w: 15.4 },
          { label: "Type 2 (PoE+) 30 W", w: 30 },
          { label: "Type 3 60 W", w: 60 },
          { label: "Type 4 90 W", w: 90 },
          { label: "Özel değer", w: null },
        ],
        defaults: [{ adet: "8", tur: 0 }],
        adetMax: 5000,
        ozelMin: 0.1,
        ozelMax: 100,
      },
      { key: "pay", label: "Büyüme payı", unit: "yüzde", def: "20", min: 0, max: 100 },
      { key: "butce", label: "Switch PoE bütçesi (isteğe bağlı)", unit: "W", def: "", min: 1, max: 100000, optional: true },
      { key: "port", label: "Switch PoE port sayısı (isteğe bağlı)", unit: "adet", def: "", min: 1, max: 1000, optional: true },
    ],
    outputs: [
      { key: "yuk", label: "Toplam PoE yükü", unit: "W", dec: 1 },
      { key: "gerekli", label: "Gerekli PoE bütçesi", unit: "W", dec: 1 },
      { key: "port", label: "Gereken PoE port sayısı", unit: "adet", dec: 0 },
      { key: "uygunluk", label: "Uygunluk", text: true },
    ],
    math: ["P_{gerekli} = (ΣP_{i}) · (1 + p)", "P_{gerekli} ≤ P_{PoE}"],
    mathNote: "P_{i}: her portun switch tarafındaki gücü; p: büyüme payı; P_{PoE}: switch'in PoE bütçesi.",
    notes: [
      "Port başına değerler IEEE 802.3af, 802.3at ve 802.3bt'de switch portu için tanımlanan en yüksek güçlerdir. Kameranın gerçek sınıfı ve gücü veri sayfasından alınır; ısıtıcı ve IR aydınlatıcı açıkken en yüksek güç esas alınır.",
      "PoE'de eşzamanlılık katsayısı 1 alınır: gece IR aydınlatıcılar ve ısıtıcılar aynı anda devreye girer.",
    ],
  },
  {
    slug: "kompanzasyon-kvar-hesabi",
    tool: "kvar",
    title: "Kompanzasyon Gücü Hesabı (kVAr)",
    seoTitle: "Kompanzasyon Hesabı: Gerekli kVAr Hesaplayıcı – MBO",
    description:
      "Aktif güç ile mevcut ve hedef güç faktöründen gereken kompanzasyon gücünü kVAr olarak hesaplayın. Kademe ve reaktör seçimi ise ölçümle yapılır.",
    related: {
      label: "Kompanzasyon Panosu: İşletmeler İçin Karar Rehberi",
      href: "/dokuman-merkezi/kompanzasyon-panosu-karar-rehberi/",
    },
    subject: "[TEKLIF-WEB] Pano Çözümleri — kompanzasyon hesabı",
    intro:
      "Gereken kompanzasyon gücü, aktif güç ile mevcut ve hedef güç faktörü arasındaki farktan hesaplanır. Değerleri girin; gereken kapasitif güç kVAr olarak hesaplanır.",
    fields: [
      { key: "p", label: "Aktif güç (P)", unit: "kW", def: "100", xmin: 0, max: 1000000 },
      { key: "cos1", label: "Mevcut güç faktörü (cos φ1)", unit: "—", def: "0,80", xmin: 0, max: 1 },
      { key: "cos2", label: "Hedef güç faktörü (cos φ2)", unit: "—", def: "0,95", xmin: 0, max: 1 },
    ],
    outputs: [
      { key: "tan1", label: "tan φ1", dec: 4 },
      { key: "tan2", label: "tan φ2", dec: 4 },
      { key: "qc", label: "Gereken kompanzasyon gücü", unit: "kVAr", dec: 2 },
    ],
    warnTarget: "Hedef güç faktörü mevcut değerden yüksek olmalıdır.",
    math: ["Q_{c} = P · (tan φ_{1} − tan φ_{2})", "tan φ = √(1 − cos^{2} φ) / cos φ"],
    mathNote: "",
    notes: [
      "Mevcut güç faktörü enerji analizörüyle ölçülür; yükü değişken tesislerde kademe sayısı ve kademe büyüklüğü ölçüme göre seçilir.",
      "Harmonik içeren tesislerde reaktörlü (filtreli) kompanzasyon gerekebilir; karar ölçümle verilir.",
      "Hedef güç faktörü için dağıtım şirketinin ve ilgili mevzuatın sınırları esas alınır.",
    ],
  },
];
