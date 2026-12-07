// Sistem Çözümleri — zengin içerik (paket başına).
// flow      : "Sistem nasıl çalışır?" şeması (adım adım)
// trends    : güncel gelişmeler ve yapay zekâ — sektördeki eğilim; "projeye göre eklenebilir"
// scenarios : örnek uygulama SENARYOLARI — tamamlanmış proje iddiası değildir
// faq       : sık sorulan sorular
//
// Kural: sayı, doğruluk oranı, koruma sınıfı, standart/mevzuat atfı, sertifika ve
// bayilik iddiası yok. Teknik değer yalnızca üretici kataloğundan, kaynakla eklenir.

export const detailNotes = {
  trendsNote:
    "Aşağıdakiler sektördeki genel gelişmelerdir. Hangilerinin projenize uygun olduğu keşifte, ihtiyaç ve bütçeye göre birlikte belirlenir.",
  scenariosNote:
    "Aşağıdakiler örnek kullanım senaryolarıdır; tamamlanmış proje referansı değildir.",
};

export const systemDetails = {
  "akilli-otopark": {
    flow: [
      { t: "Giriş", s: "Kamera plakayı okur; kayıtlı araç geçer, misafir girişi kaydedilir" },
      { t: "Doluluk algılama", s: "Park yeri ya da kat bazında doluluk bilgisi toplanır" },
      { t: "Yönlendirme", s: "Giriş ve kat tabelaları sürücüyü boş yere yönlendirir" },
      { t: "Ödeme", s: "Otomatik ödeme noktasında ya da işletmenin seçtiği altyapıyla alınır" },
      { t: "Yönetim", s: "Giriş-çıkış kayıtları, doluluk geçmişi, abonelik ve tarife yönetilir" },
    ],
    scenarios: [
      { term: "AVM veya plaza", text: "Girişte plaka okunur, kat tabelaları boş yeri gösterir, ödeme çıkışta alınır; yönetim doluluk geçmişini ve kayıtları izler." },
      { term: "Rezidans / site", text: "Sakinlerin abonelikleri ve misafir araçları ayrı tanımlanır; giriş-çıkış kayıtları yönetim yazılımında tutulur." },
      { term: "Hastane veya ofis binası", text: "Çalışan, ziyaretçi ve servis araçları ayrı kullanıcı grupları olarak tanımlanır; doluluk bilgisi girişte ve katlarda gösterilir." },
    ],
    faq: [
      { q: "Mevcut bariyerlerle çalışır mı?", a: "Keşifte mevcut bariyer ve kumanda yapısı incelenir; uyum seçilen sisteme göre belirlenir, gerekirse bariyer de pakete alınır." },
      { q: "Abone ve misafir girişleri ayrılabilir mi?", a: "Bu ayrım çoğu sistemde yönetim yazılımında yapılır; seçilen üründe keşif sırasında teyit edilir." },
      { q: "Kurulum ne kadar sürer?", a: "Süre otoparkın büyüklüğüne ve tedarik süresine bağlıdır; keşiften sonra iş programıyla birlikte bildirilir." },
      { q: "Sistemi siz mi üretiyorsunuz?", a: "Hayır. Sistemin üreticisi değiliz; uygun ürünü seçip temin ediyor, ihtiyaca göre kurup devreye alıyoruz." },
      { q: "Hangi markalarla çalışıyorsunuz?", a: "Sistemin üreticisi değiliz. Kamera, bariyer, sensör ve yazılımı şartnameye ve keşif sonucuna göre seçip temin ediyoruz; seçenekler teklifte birlikte değerlendirilir." },
      { q: "Teklif için hangi bilgiler gerekir?", a: "Otoparkın türü ve yeri, giriş ve çıkış sayısı, yaklaşık park yeri sayısı, istenen modüller (plaka tanıma, doluluk ve yönlendirme, ödeme) ve mevcut bariyer, kamera ve kablo altyapısı. İlk adım keşiftir." },
    ],
  },

  "pano-cozumleri": {
    flow: [
      { t: "Keşif", s: "Yükler, motorlar ve kontrol ihtiyaçları çıkarılır. Teslim: keşif notu, yük ve nokta listesi taslağı." },
      { t: "Tasarım ve onay", s: "Tek hat şeması, pano yerleşimi ve ürün seçimi. Teslim: onaylı çizim seti, malzeme listesi." },
      { t: "İmalat ve FAT", s: "Anlaşmalı imalatçı atölyesinde üretim; sevkiyattan önce fabrika kabul testi. Teslim: FAT tutanağı." },
      { t: "Kurulum", s: "Sahada montaj, kablo bağlantıları ve etiketleme. Teslim: montaj kontrol kayıtları." },
      { t: "Devreye alma", s: "Fonksiyon, koruma ve haberleşme testleri; BMS bağlantısı nokta nokta doğrulanır. Teslim: test raporları, as-built çizimler." },
      { t: "Periyodik bakım", s: "İsteğe bağlı bakım sözleşmesiyle düzenli kontrol. Teslim: bakım raporları." },
    ],
    trends: [
      { term: "Akıllı pano ve izleme", text: "Panolara eklenen enerji analizörleri ve haberleşme modülleriyle tüketim, yük ve alarm bilgisi uzaktan izlenebilir." },
      { term: "Veriye dayalı bakım", text: "Sıcaklık ve akım gibi verilerin izlenmesi, arıza oluşmadan müdahale edilmesine yardımcı olur. Yapay zekâ destekli analiz yazılımları bu veriden anormallik yakalamayı hedefler." },
      { term: "BMS ve SCADA ile entegrasyon", text: "DDC ve MCC panoları, açık haberleşme protokolleriyle bina ve proses otomasyonuna bağlanabilir." },
      { term: "Kompanzasyonda dinamik çözümler", text: "Yük profili değişen tesislerde otomatik kademe ve izleme özellikli kompanzasyon, işletmeye esneklik sağlar." },
      { term: "Dokümantasyon ve izlenebilirlik", text: "As-built şema, etiketleme ve test raporlarının teslimi; ileride bakım ve genişletmeyi kolaylaştırır." },
    ],
    scenarios: [
      { term: "Arıtma tesisi", text: "Pompa, blower ve karıştırıcılar için MCC panosu ve kompanzasyon; seviye ve debi bilgisiyle çalışan proses otomasyonu." },
      { term: "AVM / otel", text: "Klima santralleri ve havalandırmayı yöneten DDC (SBS) panoları; ana girişte kompanzasyon ve enerji izleme." },
      { term: "Sanayi tesisi", text: "Üretim hatlarının motor kontrolü, reaktif güç yönetimi ve tüketim izlemesi için tek elden pano seti." },
    ],
    faq: [
      { q: "MCC, DDC (SBS) ve kompanzasyon panosu arasındaki fark nedir?",
        a: "MCC panosu motorları besler, korur ve kumanda eder. DDC (SBS) panosu mekanik sistemleri sensör verisine göre otomatik yönetir. Kompanzasyon panosu reaktif gücü dengeleyerek enerji kalitesini ve faturayı kontrol altında tutmaya yardımcı olur. Çoğu tesiste üçü birlikte çalışır." },
      { q: "DDC panosu ile SBS panosu aynı şey mi?",
        a: "Evet. Türkiye'de DDC panosu için SBS panosu adı da kullanılır; ikisi de mekanik sistemleri sensör verisine göre yöneten bina otomasyon panosunu anlatır." },
      { q: "Panoları siz mi üretiyorsunuz?",
        a: "Hayır. Panolar onaylanan tasarıma göre anlaşmalı imalatçı atölyesinde üretilir; sevkiyattan önce atölyede fabrika kabul testi (FAT) yapılır ve tutanakla kayda alınır. Bizim işimiz tasarım, ürün seçimi, kurulum ve devreye alma: sistemi ihtiyaca göre kurmak." },
      { q: "Mevcut panoya ekleme veya revizyon yapılabilir mi?",
        a: "Çoğu durumda yapılabilir. Panonun kapasitesi, bölmeleme yapısı ve genel durumu keşifte incelenir; uygunsa revizyon, değilse yeni pano önerilir." },
      { q: "Teklif için hangi bilgiler gerekiyor?",
        a: "Varsa tek hat şeması veya yük listesi, motor güçleri, kontrol senaryosu, pano yeri ve şartname. Bunlar elinizde yoksa keşifte birlikte çıkarırız." },
      { q: "Hangi marka ürünlerle çalışıyorsunuz?",
        a: "Üretici ya da bayi değiliz. Şartnameye ve ihtiyaca göre Siemens, ABB, Schneider Electric gibi üreticilerin ürünlerini temin edip uyguluyoruz; seçimde tedarik süresini ve servis erişimini de birlikte değerlendiriyoruz." },
      { q: "Termal kamerayla pano kontrolü yapıyor musunuz?",
        a: "Evet. Panolar yük altındayken termal kamerayla taranır; ısınan bağlantı ve elemanlar arıza ya da yangına dönüşmeden tespit edilir, bulgular fotoğraflı raporla önceliklendirilir. Bu kontrol periyodik bakım sözleşmesinin de parçasıdır." },
      { q: "Pano odası için gazlı söndürme sistemi kuruyor musunuz?",
        a: "Evet. Su kullanılamayan pano ve sunucu odaları için gazlı söndürme sistemini ihtiyaca göre seçiyor, projelendirme ve kurulum sürecini yönetiyoruz. Projelendirme ve uygulamada ilgili standartlar ve üretici gereklilikleri esas alınır." },
    ],
  },

  "otomasyon-ve-kontrol": {
    flow: [
      { t: "İhtiyaç", s: "Uygulama ve giriş/çıkış noktaları belirlenir" },
      { t: "Seçim", s: "PLC ve ürünler mühendislik destekli seçilir" },
      { t: "Tedarik", s: "Ürünler sahaya zamanında ulaştırılır" },
      { t: "Uygulama", s: "Kurulum ve yazılım desteği" },
      { t: "Devreye alma", s: "Test ve teslim" },
    ],
    trends: [
      { term: "Açık haberleşme ve IoT", text: "Modern PLC ve ürünler, ortak protokollerle üst sistemlere ve bulut izleme platformlarına bağlanabilir." },
      { term: "Uzaktan izleme ve bakım", text: "Saha cihazlarının uzaktan izlenmesi, arıza anında yerinde müdahale ihtiyacını azaltabilir." },
      { term: "Veri analizi ve yapay zekâ", text: "Toplanan proses verisi; enerji tüketimi ve bakım ihtiyacı gibi konularda analiz yapan yazılımlarla birlikte kullanılabilir." },
      { term: "Siber güvenlik", text: "Otomasyon ağlarının güvenliği, ürün seçimi kadar önemli bir başlık hâline geldi; ağ yapısı keşifte birlikte değerlendirilir." },
      { term: "Retrofit", text: "Eski bir sistemi tamamen değiştirmeden, güncel ürünlerle yenilemek çoğu tesis için daha az duruş anlamına gelir." },
    ],
    scenarios: [
      { term: "Pompa istasyonu", text: "Seviye ve debiye göre pompaları sıralı çalıştıran PLC otomasyonu." },
      { term: "Üretim hattı yenileme", text: "Eskimiş kontrol sisteminin güncel PLC ve sürücülerle, yedek parça sürekliliği düşünülerek yenilenmesi." },
      { term: "Bina teknik odası", text: "Havalandırma, pompa ve ısıtma ekipmanları için bölgesel kontrolörler ve izleme." },
    ],
    faq: [
      { q: "Üretimi durmuş bir ürün için ne yapılabilir?", a: "Önce aynı ürünün tedarik imkânı araştırılır. Bulunamazsa muadil ya da yeni nesil ürüne geçiş, sistem uyumu ve devreye alma ihtiyacıyla birlikte değerlendirilir." },
      { q: "Muadil ürün kullanmak risk midir?", a: "Uyum kontrolü yapılmadan risklidir. Haberleşme, montaj ölçüleri ve yazılım uyumu kontrol edildiğinde muadil ürün güvenle kullanılabilir." },
      { q: "Acil yedek parça ihtiyacında nasıl ilerliyorsunuz?", a: "Ürün bilgisi ve etiket fotoğrafıyla tedarik seçenekleri ve teslim süreleri hızla çıkarılır; gerekirse montaj ve devreye alma da planlanır." },
      { q: "Yalnız malzeme satın alabilir miyiz?", a: "Evet. İsterseniz montaj ve devreye almayı da üstleniriz." },
      { q: "Hangi markalarda temin ve uygulama yapıyorsunuz?", a: "Siemens, Schneider, ABB, Omron ve Mitsubishi gibi markaların ürünlerinde temin ve uygulama yapıyoruz." },
    ],
  },

  "enerji-surekliligi": {
    faq: [
      { q: "Jeneratör mü, güneş + akü mü?", a: "İkisi çoğu zaman birbirinin alternatifi değil, tamamlayıcısıdır. Karar; kritik yük listesine, kesinti profiline ve gün içi tüketime göre verilir." },
      { q: "ATS panosu ne işe yarar?", a: "Şebeke kesildiğinde yükü otomatik olarak yedek kaynağa, şebeke geri geldiğinde güvenle şebekeye aktarır." },
      { q: "Mevcut binama EV şarj istasyonu eklenebilir mi?", a: "Çoğu durumda evet. Önce bağlantı gücü, ana pano ve sayaç düzeni kontrol edilir; gerekirse yük yönetimi planlanır." },
      { q: "Sitemizde şarj istasyonu için ne gerekir?", a: "Site yönetiminin kararı, altyapı uygunluğu, sayaç ve faturalama düzeni ve kullanım kuralları birlikte planlanır." },
      { q: "Bakım neden önemli?", a: "Yedek güç sistemleri çoğu zaman beklemede durur. Periyodik test çalıştırmaları ve akü kontrolleri, sistemin kritik anda çalışmasını sağlar." },
    ],
  },

  "elektrikli-arac-sarj": {
    flow: [
      { t: "Keşif", s: "Mevcut pano ve abonelik gücü kontrol edilir" },
      { t: "Proje", s: "Şarj ünitesi, kablo güzergâhı ve koruma belirlenir" },
      { t: "Kurulum", s: "Montaj ve kablolama yapılır" },
      { t: "Yük yönetimi", s: "Birden çok şarj noktası yükü dengeli paylaşır" },
      { t: "Test ve teslim", s: "Fonksiyon testleri ve teknik rapor" },
    ],
    trends: [
      { term: "Akıllı yük yönetimi", text: "Birden fazla şarj noktasının binanın toplam yükünü aşmadan çalışması için yük yönetimi giderek standart bir ihtiyaç hâline geliyor." },
      { term: "Yapay zekâ destekli enerji yönetimi", text: "Tüketim ve araç kullanım düzenine göre şarjı planlayan yazılımlar, maliyet ve yük dengesi için kullanılabilir." },
      { term: "Güneş enerjisi ile birlikte kullanım", text: "Şarj noktaları güneş enerjisi sistemiyle birlikte planlanabilir." },
      { term: "Uzaktan izleme ve faturalama", text: "Şarj oturumlarının uzaktan izlenmesi ve kullanıcıya göre kayıt tutulması, site ve iş yerlerinde işletmeyi kolaylaştırır." },
      { term: "AC ve DC seçimi", text: "Konut, site ve iş yerlerinde AC; yüksek devirli kullanımda DC çözümler öne çıkar. Seçim, kullanım amacına göre keşifte belirlenir." },
    ],
    scenarios: [
      { term: "Site otoparkı", text: "Sakinlere ayrılan yerlere şarj noktaları; bina yükünü aşmayan yük yönetimiyle." },
      { term: "Ofis ve iş yeri", text: "Çalışan ve ziyaretçi araçları için paylaşımlı şarj noktaları ve izleme." },
      { term: "Otel / AVM", text: "Müşteri otoparkında hızlı kullanım için planlanmış şarj alanı." },
    ],
    faq: [
      { q: "Binanın elektriği yeterli olur mu?", a: "Bunu keşifte pano kapasitesine ve abonelik gücüne bakarak belirliyoruz. Yetersizse pano güçlendirme veya yük yönetimi öneriyoruz." },
      { q: "Hangi şarj ünitesi uygun?", a: "Kullanım amacına (konut, iş yeri, ticari) göre belirlenir; marka ve model projede birlikte seçilir." },
      { q: "Daha fazla bilgi?", a: "Ev şarj ünitesi kurulumu rehberimizde süreci adım adım anlattık; sayfanın üstündeki ilgili içerik bağlantısına bakabilirsiniz." },
    ],
  },

  "gunes-enerjisi": {
    flow: [
      { t: "Keşif", s: "Çatı/arazi ve tüketim bilgisi değerlendirilir" },
      { t: "Tasarım", s: "Sistem ve elektrik bağlantısı projelendirilir" },
      { t: "Kurulum", s: "Panel, evirici ve pano montajı" },
      { t: "İzleme", s: "Üretim ve tüketim uzaktan izlenir" },
      { t: "Bakım", s: "Periyodik kontrol ve temizlik" },
    ],
    trends: [
      { term: "Depolama ile birlikte", text: "Akü depolama, üretilen enerjinin gün içinde esnek kullanımını amaçlar; ihtiyaç ve bütçeye göre değerlendirilir." },
      { term: "Yapay zekâ destekli üretim tahmini", text: "Hava durumu ve geçmiş veriye dayanan tahmin yazılımları, enerji planlamasına destek olabilir." },
      { term: "Akıllı izleme ve arıza bildirimi", text: "Panel ve eviricilerin uzaktan izlenmesi, düşük performansın erken fark edilmesine yardımcı olur." },
      { term: "Şarj ve bina otomasyonuyla entegrasyon", text: "Üretilen enerjinin elektrikli araç şarjı ve bina yükleriyle birlikte yönetilmesi giderek yaygınlaşıyor." },
      { term: "Mevzuat ve başvuru süreçleri", text: "Güneş enerjisi kurulumunun yasal başvuru süreçleri değişebildiği için güncel mevzuata göre ilerlenmesi gerekir; bunu projede birlikte takip ederiz." },
    ],
    scenarios: [
      { term: "Sanayi çatısı", text: "Gündüz yüksek tüketimli tesisin çatısına kurulan sistem, tüketimin bir kısmını karşılar." },
      { term: "Otel veya AVM", text: "Geniş çatı alanında üretim; bina otomasyonuyla tüketim izleme." },
      { term: "Site ortak alanları", text: "Aydınlatma, pompa ve şarj noktaları için ortak alan enerjisi desteği." },
    ],
    faq: [
      { q: "Tesisime uygun mu?", a: "Bunu keşifte çatı/arazi yapısına, gölgelenmeye ve tüketim profiline bakarak değerlendiriyoruz." },
      { q: "Geri dönüş süresi nedir?", a: "Bu; tüketim, kurulum ve yatırım koşullarına göre değiştiğinden sayı vermiyoruz. Projeye özel hesap keşif sonrası paylaşılır." },
      { q: "Daha fazla bilgi?", a: "Güneş enerjisi, akü ve jeneratör rehberimiz sayfanın ilgili içerik bölümünde." },
    ],
  },

  "peyzaj-otomasyonu": {
    flow: [
      { t: "Keşif", s: "Bahçe, mevcut sulama hatları, su kaynağı, elektrik noktaları ve aydınlatma ihtiyacı yerinde incelenir. Teslim: keşif notu ve ihtiyaç listesi." },
      { t: "Tasarım", s: "Sulama bölgeleri, sensör ve armatür yerleri, kontrol panosu ve kablolama planlanır. Teslim: bölge planı ve malzeme listesi." },
      { t: "Ürün seçimi ve tedarik", s: "Kontrolör, vana, sensör, pompa ve armatürler ihtiyaca göre seçilip temin edilir. Teslim: onaylı ürün listesi." },
      { t: "Kurulum", s: "Hat, vana, sensör ve pano montajı yapılır; uygun olan mevcut hatlar korunur. Teslim: kurulum kontrol listesi." },
      { t: "Devreye alma ve test", s: "Her bölge, senaryo ve uyarı tek tek denenir; uygulama ve panel kullanıcıya gösterilir. Teslim: test kaydı ve kullanım notu." },
      { t: "Bakım", s: "İsteğe bağlı periyodik bakım sözleşmesiyle mevsim geçişlerinde ayar ve kontrol yapılır. Teslim: bakım planı." },
    ],
    trends: [
      { term: "Sektörde öne çıkan eğilimler:", text: "takvim yerine sensöre dayalı sulama, hava durumu verisini kullanan kontrolörler, peyzaj sistemlerinin ev ve bina otomasyonuyla birlikte yönetimi, elektrik hattının zor ulaştığı noktalarda güneş enerjili ekipman ve aydınlatmada senaryo yönetimi. Hangisinin uygun olduğu keşifte, alanın ihtiyacına göre değerlendirilir." },
    ],
    scenarios: [
      { term: "Villa", text: "Bölgeli sulama, yağmurda bekleme, akşam aydınlatma senaryosu; tatil döneminde uzaktan izleme." },
      { term: "Site", text: "Ortak alanlarda çok bölgeli sulama, merkezi izleme ve arızada bakım ekibine uyarı." },
      { term: "Açık alan", text: "Otel ya da ticari yapı peyzajında aydınlatma ve sulamanın bina otomasyonuyla birlikte yönetimi." },
    ],
    faq: [
      { q: "Peyzaj otomasyonu neleri kapsar?", a: "Sulama otomasyonu, bahçe ve dış mekân aydınlatma kontrolü, pompa ve kontrol panosu, sensörler ve uzaktan izleme. Kapsam keşifte alanın ihtiyacına göre netleşir." },
      { q: "Mevcut sulama sistemime eklenebilir mi?", a: "Çoğu durumda evet. Mevcut hatlar ve vanalar keşifte incelenir; uygun olan korunur, gerekirse kontrolör, sensör ve vana eklenir." },
      { q: "Su tasarrufu sağlar mı?", a: "Toprak nemi ve hava durumuna göre çalışan sulama gereksiz sulamayı azaltır; tasarrufun miktarı bahçeye ve kullanıma bağlıdır." },
      { q: "Telefondan yönetilebilir mi?", a: "Uzaktan erişimli kontrolör seçilirse sulama ve aydınlatma telefondan ya da panelden izlenir ve ayarlanır; seçim keşifte birlikte yapılır." },
      { q: "Sistemi siz mi üretiyorsunuz?", a: "Hayır. Sistemin üreticisi değiliz; uygun ürünü seçip temin ediyor, ihtiyaca göre kurup devreye alıyoruz." },
      { q: "Hangi markalarla çalışıyorsunuz?", a: "Üretici ya da bayi değiliz. Ürünü şartnameye, alanın ihtiyacına ve bütçeye göre birlikte seçiyoruz." },
      { q: "Teklif için hangi bilgiler gerekir?", a: "Alanın türü ve yaklaşık büyüklüğü, su kaynağı ve mevcut sulama hattı, aydınlatılacak alanlar, varsa pompa ve havuz bilgisi. Plan ya da fotoğraf işimizi hızlandırır; ilk adım keşiftir." },
    ],
  },

  "villa-guvenlik": {
    flow: [
      { t: "Keşif", s: "Giriş noktaları, çevre, aydınlatma, kablo güzergâhları ve kullanım alışkanlıkları yerinde incelenir. Teslim: keşif notu ve izlenecek noktalar listesi." },
      { t: "Tasarım", s: "Kamera açıları, plaka tanıma noktası, geçiş kontrollü kapılar, kayıt ve ağ yapısı planlanır. Teslim: yerleşim planı ve malzeme listesi." },
      { t: "Ürün seçimi ve tedarik", s: "Kamera, kayıt cihazı, okuyucu ve ağ ekipmanı ihtiyaca göre seçilip temin edilir. Teslim: onaylı ürün listesi." },
      { t: "Kurulum", s: "Kablolama, montaj ve kayıt cihazı kurulumu yapılır; ana hatlarda kablolu altyapı tercih edilir. Teslim: kurulum kontrol listesi." },
      { t: "Devreye alma ve test", s: "Görüntü, plaka okuma, geçiş yetkileri ve bildirimler tek tek denenir; şifreler ve kullanıcı yetkileri kullanıcıyla birlikte tanımlanır. Teslim: test kaydı ve kullanım notu." },
      { t: "Bakım", s: "İsteğe bağlı periyodik bakım sözleşmesiyle kamera, kayıt ve yazılım güncellemeleri kontrol edilir. Teslim: bakım planı." },
    ],
    trends: [
      { term: "Sektörde öne çıkan eğilimler:", text: "insan ve araç ayrımı yapan görüntü analizi (yanlış alarmları azaltabilir), mobil uygulamadan izleme ve bildirim, kamera ve kayıt cihazlarında ağ güvenliği önlemleri (güçlü şifre, güncelleme, ayrı ağ) ve geçiş kontrolüyle aydınlatma senaryolarının birlikte çalışması. Hangisinin uygun olduğu keşifte değerlendirilir." },
    ],
    scenarios: [
      { term: "Villa", text: "Çevre ve bahçe kameraları, kapıda geçiş kontrolü, alarm anında dış aydınlatma." },
      { term: "Villa sitesi", text: "Site girişinde plaka tanıma, her villada bağımsız kamera ve kayıt." },
      { term: "Yazlık ya da uzun süre boş kalan konut", text: "Uzaktan izleme ve hareket bildirimi." },
    ],
    faq: [
      { q: "Villa Güvenlik paketi neleri kapsar?", a: "IP kamera ve CCTV, araç girişinde plaka tanıma, giriş ve geçiş kontrolü, kayıt ve uzaktan izleme. Kapsam keşifte netleşir." },
      { q: "AVM, otel ya da ofis gibi tesislerde de çalışıyor musunuz?", a: "Bu paket villa ve müstakil konutlar içindir. Tesis ölçeğinde kamera, kartlı geçiş ve turnike sistemlerini BMS, Zayıf Akım ve Yangın Güvenliği hizmetimiz kapsamında planlıyoruz." },
      { q: "Kişisel veriler nasıl ele alınıyor?", a: "Kamera, plaka ve geçiş kayıtları kişisel veri işler; kayıt, erişim ve saklama düzenini kurarken KVKK gerekliliklerini tasarım aşamasında ele alıyoruz." },
      { q: "Mevcut kameralarıma ekleme yapılabilir mi?", a: "Çoğu durumda evet. Mevcut kamera, kayıt cihazı ve kablolama keşifte incelenir; uygun olan korunur, gerekirse yenisi eklenir." },
      { q: "Sistemi siz mi üretiyorsunuz?", a: "Hayır. Sistemin üreticisi değiliz; uygun ürünü seçip temin ediyor, ihtiyaca göre kurup devreye alıyoruz." },
      { q: "Hangi markalarla çalışıyorsunuz?", a: "Üretici ya da bayi değiliz. Ürünü ihtiyaca, mevcut altyapıya ve bütçeye göre birlikte seçiyoruz." },
      { q: "Teklif için hangi bilgiler gerekir?", a: "Konut tipi ve yaklaşık alan, izlenmesi istenen noktalar, araç ve yaya giriş sayısı, mevcut kamera ya da kablolama, internet bağlantısı. Plan ya da fotoğraf işimizi hızlandırır; ilk adım keşiftir." },
    ],
  },
};
