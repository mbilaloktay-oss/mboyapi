// Hizmetler. Metinler mevcut siteden birebir alınmıştır.
// `summary` ana sayfa ve hizmet listesindeki kart metni,
// `lead` + `body` + `points` ise hizmetin kendi sayfasıdır.

export const services = [
  {
    slug: "elektrik-taahhut-guc-sistemleri",
    index: "01",
    title: "Elektrik Taahhüt ve Güç Sistemleri",
    pageTitle: "Elektrik Taahhüt ve Güç Sistemleri",
    seoTitle: "Elektrik Taahhüt ve Güç Sistemleri | MBO Yapı Sistem",
    description:
      "AG dağıtım, pano, kompanzasyon, aydınlatma, topraklama ve yedek güç entegrasyonu: kapsamı ve arayüzleri yazılı, testleri kayıtlı uygulama. MBO Yapı Sistem.",
    summary:
      "AG dağıtım, pano, kompanzasyon, aydınlatma, topraklama ve yedek güç entegrasyonu: kapsamı ve arayüzleri yazılı, testleri kayıtlı uygulama.",
    lead:
      "Binanın elektrik altyapısında tasarımdan devreye almaya tek muhatap oluyoruz: AG dağıtımı, panoları, aydınlatmayı, topraklamayı ve yedek güç entegrasyonunu kuruyor, test edip kayıtlarıyla teslim ediyoruz. Kapsamı ve diğer disiplinlerle sınırı işe başlamadan yazarız; küçük işleri kendi ekibimizle, büyük işleri alt yüklenicilerle yapar, uygulamayı biz yönetiriz. Zayıf akım, yangın ve güvenlik sistemleri için: BMS, Zayıf Akım ve Yangın Güvenliği.",
    blocks: [
      { t: "h2", x: "Ne zaman çağrılırız?" },
      { t: "ul", x: [
        "Yeni bir yapıda AG dağıtım, pano ve aydınlatma işlerini kapsamı yazılı tek bir yükleniciye vermek istiyorsanız",
        "Ana yüklenici olarak elektrik paketini mekanik, otomasyon ve yangın arayüzleriyle birlikte devretmek istiyorsanız",
        "Tadilat ya da yeni yükler (EV şarj, güneş, jeneratör) için mevcut tesisatın yeniden ele alınması gerekiyorsa",
        "Reaktif enerji bedeli, ısınan pano ya da sık açan koruma gibi sorunlar ölçümle çözülmek isteniyorsa",
      ] },
      { t: "h2", x: "Kapsam" },
      { t: "table", head: ["Kalem", "Kapsam"], rows: [
        ["AG dağıtım ve tesisat", "Ana ve tali dağıtım hatları, kablo taşıma sistemleri, kuvvet ve priz tesisatı, mekanik cihaz beslemeleri"],
        ["Dağıtım panoları ve MCC", "Ana, kat ve tali panolar; motor kontrol (MCC) panoları: seçim, FAT, montaj ve devreye alma (Pano Çözümleri)"],
        ["Kompanzasyon", "Enerji analizörüyle ölçüm, kademe ve reaktör kararı, kurulum ve röle ayarları (Pano Çözümleri)"],
        ["Aydınlatma ve aydınlatma kontrolü", "Genel ve acil aydınlatma; KNX ve DALI altyapısının kurulumu ve devreye alınması. Programlamayı proje bazlı entegratör yapar; testleri biz planlar ve kayda alırız"],
        ["Topraklama ve paratoner", "Topraklama tesisi, eş potansiyel bağlantıları, paratoner tesisatı ve kabul ölçümleri"],
        ["Jeneratör, ATS ve UPS entegrasyonu", "Kritik yüklerin ayrı panoda toplanması, ATS geçiş senaryosu, UPS beslemeleri ve geçiş testleri (Enerji Sürekliliği)"],
        ["Güneş paneli ve akü", "Pano bağlantısı, koruma ve kesintide besleme senaryosu; villalarda Yeşil Evler (Enerji Sürekliliği)"],
        ["EV şarj", "Bağlantı gücü ve kablo hesabı, ayrı devre ve kaçak akım koruması, yük yönetimi (Enerji Sürekliliği)"],
        ["Enerji ölçümü", "Enerji analizörleri ve izleme altyapısı; ölçüme dayalı verimlilik raporu"],
        ["Dağıtım şirketi süreçleri", "Bağlantı, güç artırımı ve enerjilendirme başvuruları: belgeler yetkili müellif mühendislerle hazırlanır, takibini biz yürütürüz"],
      ] },
      { t: "h2", x: "Arayüzler: kim neyi sağlar, nerede biter" },
      { t: "p", x: "Arayüzleri teklifte satır satır yazarız; tipik ayrım aşağıdadır, kesin sınır şartname ve sözleşmeyle netleşir." },
      { t: "table", head: ["Arayüz", "Elektrik tarafında biz", "Karşı taraf", "Sınır"], rows: [
        ["Mekanik", "Cihaz ve mekanik pano beslemeleri; MCC bizdeyse motor güç ve kumanda bağlantıları", "Cihaz montajı, cihaz içi kablaj, üretici devreye alması", "Cihaz panosu ya da motor klemensi"],
        ["BMS ve otomasyon", "DDC (SBS) pano beslemeleri; panolarda durum, arıza ve ölçüm sinyalleri", "Nokta listesi, kontrolör programlaması, grafik ekranlar", "Pano klemensi ya da haberleşme portu"],
        ["Yangın algılama ve söndürme", "Panel beslemeleri; yangın sinyaliyle kesilecek ya da çalışacak devreler", "Algılama ve söndürme sistemi, yangın matrisi", "Matristeki her çıkışın kontağı"],
        ["Zayıf akım", "Kabin ve sistem beslemeleri, topraklama barası, güç ve data güzergâhlarının ayrılması", "Kablolama, cihazlar ve testleri", "Kabin besleme girişi"],
        ["Mimari", "Pano odası, şaft, tavan ve cihaz yerleşimi ihtiyaçları", "Mekânların yapımı, asma tavan ve nişler", "Mimari projeyle koordineli onaylı plan"],
      ] },
      { t: "h2", x: "Test ve kabul" },
      { t: "p", x: "İzolasyon, döngü empedansı, termal ve enerji ölçümlerini kendi cihazlarımızla yaparız." },
      { t: "ul", x: [
        "**FAT:** panolar sevkiyattan önce imalatçı atölyesinde kablaj ve fonksiyon kontrolünden geçer.",
        "**Saha ölçümleri:** izolasyon, süreklilik, döngü empedansı ve kaçak akım testleri; topraklama ölçümü.",
        "**Fonksiyon testleri:** koruma ayarları, kompanzasyon kademeleri, ATS ve UPS geçişleri, aydınlatma senaryoları ve acil aydınlatma.",
        "**Termal kontrol:** Panolar yük altındayken termal kamerayla taranır; ısınan bağlantı ve elemanlar arıza ya da yangına dönüşmeden tespit edilir, bulgular fotoğraflı raporla önceliklendirilir.",
        "**Entegre testler:** elektrik kesintisi, jeneratöre geçiş ve yangın senaryolarında sistemlerin birlikte çalışması ilgili taraflarla doğrulanır.",
      ] },
      { t: "p", x: "Test seviyeleri ve kabul düzeninin ayrıntısı: Test, Devreye Alma ve QA/QC." },
      { t: "h2", x: "Nasıl çalışıyoruz" },
      { t: "ol", x: [
        "**Keşif ve doküman incelemesi:** projeler, şartname, yük listesi ve mevcut tesisat incelenir; gerekirse enerji analizörüyle ölçüm yapılır. Teslim: ön değerlendirme notu ve eksik bilgi listesi.",
        "**Kapsam ve arayüzler:** kalemler, sınırlar ve kabul kriterleri yazılır. Teslim: kapsam tablosu ve arayüz listesi.",
        "**Uygulama projesi ve malzeme onayı:** uygulama projesi, imalat çizimleri ve pano şemaları hazırlanır, malzemeler onaya sunulur. Teslim: onaylı çizimler ve malzeme onay dosyaları.",
        "**Uygulama:** küçük işlerde kendi ekibimiz, büyük işlerde alt yüklenicilerimiz çalışır; saha kontrollerini biz yaparız. Teslim: ilerleme raporları ve saha kontrol formları.",
        "**Test ve devreye alma:** FAT, saha ölçümleri, fonksiyon ve entegre testler yapılır. Teslim: test formları, ölçüm kayıtları ve açık madde listesi.",
        "**Kabul ve teslim:** açık maddeler kapatılır, işletme ekibi bilgilendirilir. Teslim: teslim dosyası ve kabul tutanağı.",
      ] },
      { t: "h2", x: "Teslim dosyası" },
      { t: "ul", x: [
        "As-built çizimler, pano tek hat şemaları ve devre listeleri",
        "FAT tutanakları ve saha ölçüm formları",
        "Koruma, kompanzasyon rölesi ve ATS ayar listeleri",
        "Yük altında termal tarama raporu",
        "Malzeme onay dosyaları ve üretici dokümanları",
        "Açık madde listesi, kabul tutanağı ve eğitim kaydı",
      ] },
      { t: "h2", x: "Sizden beklediklerimiz" },
      { t: "ul", x: [
        "Güncel mimari ve elektrik projeleri, şartname ve varsa yük listesi",
        "Bağlantı gücü, abonelik bilgisi ve son dönem faturalar",
        "Diğer disiplinlerin kapsam sınırları ve sorumluları",
        "Çalışma ve enerji kesme izinleri; kabulü onaylayacak kişinin belirlenmesi",
      ] },
      { t: "h2", x: "Kapsam dışı" },
      { t: "ul", x: [
        "OG ve trafo merkezi kurulumu; OG tarafındaki yetkili firmayla arayüzü biz koordine ederiz",
        "Proje imzası ve müelliflik",
        "Yasal periyodik kontroller ve belgeleri",
        "Üretici servis işlemleri",
      ] },
      { t: "h2", x: "Deneyim" },
      { t: "ul", x: [
        "MBO projesi: Address Hotel İstanbul, elektrik taahhüt işleri: saha uygulamasında teknik sorumluluk.",
        "MBO projesi: İFM VakıfBank, elektrik kesin hesap çalışmaları (yüklenici adına): kesin hesap ve dokümantasyon yönetimi.",
        "Önceki görevler: Emaar Square projesinde uygulama ve devreye almada teknik sorumlulukla, Metropol İstanbul projesinde teknik ofis ve saha koordinasyonunda görev almış mühendislik kadromuz, arayüzleri ve test planını uygulama başlamadan yazılı hâle getirir.",
      ] },
    ],
    faq: [
      { q: "OG ve trafo merkezi kurulumu yapıyor musunuz?", a: "Hayır. AG tarafında çalışırız; OG tesisini kuran yetkili firmayla trafo çıkışı, ana pano girişi ve enerjilendirme takvimini koordine ederiz." },
      { q: "Panoları siz mi üretiyorsunuz?", a: "Hayır. Panolar anlaşmalı imalatçı atölyesinde üretilir ve sevkiyattan önce fabrika kabul testinden (FAT) geçer; kurulum ve devreye almayı ekibimiz yürütür." },
      { q: "Elektrik ruhsat projesini siz mi imzalıyorsunuz?", a: "Hayır. Elektrik ruhsat projesini yetkili müellif mühendislerle hazırlar, koordinasyonunu yürütürüz; projeyi müellif imzalar. Ayrıntı: Ruhsat Projeleri." },
      { q: "Teklif için hangi bilgiler gerekir?", a: "Projeler ya da tek hat şeması, yük listesi, bağlantı gücü, işin aşaması, hedef takvim ve sahadaki diğer taraflar." },
    ],
    related: [
      { label: "Pano Çözümleri", href: "/sistemler/pano-cozumleri/" },
      { label: "Enerji Sürekliliği", href: "/sistemler/enerji-surekliligi/" },
      { label: "Ruhsat Projeleri", href: "/hizmetler/ruhsat-projeleri/" },
      { label: "Test, Devreye Alma ve QA/QC", href: "/hizmetler/test-devreye-alma/" },
      { label: "BMS, Zayıf Akım ve Yangın Güvenliği", href: "/hizmetler/bms-zayif-akim-yangin-guvenligi/" },
      { label: "Kompanzasyon Panosu: İşletmeler İçin Karar Rehberi", href: "/dokuman-merkezi/kompanzasyon-panosu-karar-rehberi/" },
      { label: "MCC Panosu: Proje ve Sipariş Öncesi Kontrol Listesi", href: "/dokuman-merkezi/mcc-panosu-kontrol-listesi/" },
      { label: "Enerji Sürekliliği: Karar Vermeden Önce 8 Soru", href: "/dokuman-merkezi/enerji-surekliligi-8-soru/" },
      { label: "EV Şarj İstasyonu Kurulumu Öncesi Kontrol Listesi", href: "/dokuman-merkezi/ev-sarj-istasyonu-kontrol-listesi/" },
      { label: "Aydınlatma Hesabı: Lüks, Kelvin, CRI ve Armatür Sayısı", href: "/dokuman-merkezi/aydinlatma-hesabi-luks-kelvin/" },
      { label: "DALI Nedir? DALI-2, Adresleme ve Hat Hesabı", href: "/dokuman-merkezi/dali-nedir/" },
      { label: "KNX Nedir? Akıllı Bina ve Villa Otomasyonu", href: "/dokuman-merkezi/knx-nedir/" },
    ],
    call: {
      text: "Elektrik paketinizin kapsamını ve arayüzlerini birlikte netleştirmek isterseniz bilgi ve teklif için bizimle iletişime geçebilirsiniz.",
      actions: [
        { label: "Keşif İste", href: "/kesif-iste/" },
        { label: "WhatsApp", href: "https://wa.me/905424747479" },
      ],
    },
  },

  {
    slug: "mekanik-hvac-sistemleri",
    index: "02",
    title: "Mekanik Tesisat & HVAC",
    pageTitle: "Mekanik Tesisat ve HVAC: Uygulama, Test ve Balanslama",
    seoTitle: "Mekanik Tesisat ve HVAC: Uygulama ve TAB | MBO Yapı Sistem",
    description:
      "Isıtma, soğutma, havalandırma ve sıhhi tesisatta uygulama, test, ayar ve balanslama (TAB): ölçülmüş debiler, yazılı arayüzler, kayıtlı teslim. MBO Yapı Sistem.",
    summary:
      "Isıtma, soğutma, havalandırma ve sıhhi tesisatta uygulama, test, ayar ve balanslama (TAB): ölçülmüş debiler, yazılı arayüzler, kayıtlı teslim.",
    lead:
      "Isıtma, soğutma, havalandırma ve sıhhi tesisat, bir binada hem en çok yer kaplayan hem de en çok enerji tüketen tesisatlar arasındadır. Mekanik tesisatı projeye ve şartnameye göre taahhüt ediyor, işi test, ayar ve balanslamayla (TAB) ölçülmüş debilerle teslim ediyoruz. Elektrik, otomasyon ve yangın arayüzlerini işin başında yazılı hâle getiriyor; tasarımdan devreye almaya tek muhatap oluyoruz.",
    blocks: [
      { t: "h2", x: "Ne zaman çağrılırız?" },
      { t: "ul", x: [
        "Mekanik işleri tek muhataba vermek, kapsamı ve arayüzleri baştan yazılı hâle getirmek istiyorsanız",
        "Projeniz hazır ama sahaya uygun uygulama projesi, shop drawing ve malzeme onayı eksikse",
        "Tesis çalışıyor ama bazı mahaller ısınmıyor ya da soğumuyor ve debiler hiç ölçülmemişse",
        "Mevcut tesiste kazan, chiller, pompa ya da klima santrali yenilemesi planlıyorsanız",
      ] },
      { t: "h2", x: "Kapsam" },
      { t: "table", head: ["İş", "Kapsam"], rows: [
        ["Isıtma ve soğutma", "Kazan, ısı pompası ve chiller daireleri; pompa grupları, genleşme ve basınç sabitleme, eşanjör, kollektör ve denge kabı; fan-coil ve VRF sistemleri; boru tesisatı ve yalıtım"],
        ["Klima santralleri ve havalandırma", "Klima santralleri, taze hava ve egzoz fanları, kanal tesisatı ve damperler; otopark ve ıslak hacim havalandırması"],
        ["Sıhhi tesisat", "Soğuk ve sıcak kullanım suyu, sirkülasyon hattı, su deposu ve hidrofor grupları, pis su ve yağmur suyu hatları"],
        ["Yangın tesisatı arayüzü", "Sprinkler ve yangın dolabı hatlarının diğer tesisatla koordinasyonu; yangın damperleri, duman egzozu ve merdiven basınçlandırma fanlarının yangın senaryosuna bağlanması"],
        ["Otomatik kontrol bağlantıları", "Sensör, motorlu vana ve damper motorlarının montajı, DDC (SBS) panosuna bağlantısı ve nokta testleri"],
        ["Test, ayar ve balanslama (TAB)", "Hava ve su debilerinin ölçülmesi, balans vanaları ve damperlerle proje değerlerine ayarlanması, ölçüm raporu"],
        ["Mutfak egzozu ve ekoloji ünitesi", "Davlumbaz egzozu, taze hava dengesi ve ekoloji ünitesinin entegrasyonu; ayrıntı Endüstriyel Mutfak Projeleri sayfasında"],
      ] },
      { t: "p", x: "Ekipmanı şartnameye ve ihtiyaca göre seçip yurt içi ve yurt dışı tedarik seçenekleriyle temin ederiz." },
      { t: "h2", x: "Arayüzler" },
      { t: "table", head: ["Arayüz", "Netleşen konular", "Kayıt ve ilgili sayfa"], rows: [
        ["Elektrik", "Ekipman güç listesi, motor beslemeleri, MCC ve pompa panoları, frekans konvertörleri", "Güç listesi; panolar Pano Çözümleri kapsamında"],
        ["BMS ve otomasyon", "Nokta listesi, saha cihazları, kontrol senaryoları, alarm sınırları", "Nokta listesi ve test kayıtları; ayrıntı BMS, Zayıf Akım ve Yangın Güvenliği sayfasında"],
        ["Yangın", "Yangın damperleri, duman egzozu ve basınçlandırma fanları, klima santrallerinin yangın senaryosundaki davranışı", "Yangın senaryosu; entegre test Test, Devreye Alma ve QA/QC sayfasında"],
        ["Mimari ve statik", "Şaft, duvar ve döşeme geçişleri, askı ve taşıyıcılar, tavan boşluğu, ağır ekipman yükleri", "Geçiş ve askı detayları, kritik kesitler; koordinasyon MEP Koordinasyon ve Teknik Ofis sayfasında"],
      ] },
      { t: "p", x: "Programlamayı proje bazlı entegratör yapar; testleri biz planlar ve kayda alırız." },
      { t: "h2", x: "Test, ayar ve balanslama (TAB)" },
      { t: "p", x: "TAB, tesisatın proje debileriyle çalıştığını ölçümle gösterir. Hava tarafında santral, kanal ve menfez debileri; su tarafında pompa, devre ve batarya debileri ölçülür, balans vanaları ve damperlerle proje değerlerine ayarlanır. TAB'ı biz planlar ve yönetiriz; ölçüm ve ayarlar işin büyüklüğüne göre kendi ekibimizle ya da alt yükleniciyle yapılır. Sonuç, proje ve ölçülen değerleri, ayar konumlarını ve düzeltici işlemleri gösteren ölçüm raporuyla teslim edilir." },
      { t: "h2", x: "Ölçüm olanaklarımız" },
      { t: "p", x: "Termal kamera ve enerji analizörü kendi cihazlarımızdır. Pompa ve fan motorlarının besleme bağlantıları yük altında termal kamerayla taranır; chiller, pompa ve fan gruplarının elektrik tüketimi ölçülerek işletme için başlangıç değeri kayda geçer." },
      { t: "h2", x: "Nasıl çalışıyoruz" },
      { t: "ol", x: [
        "**Keşif ve proje incelemesi:** proje, şartname, ekipman listesi ve saha incelenir; eksikler ve arayüzler çıkarılır. Teslim: ön değerlendirme notu ve eksik doküman listesi.",
        "**Uygulama projesi ve malzeme onayı:** shop drawing ve kritik kesitler hazırlanır, ekipman seçimi hesapla kontrol edilir. Teslim: onaya sunulan çizimler ve malzeme onay dosyası.",
        "**Tedarik ve montaj:** ekipman temin edilir, montaj onaylı çizimlere göre ilerler. Teslim: saha kontrol formları ve ilerleme raporu.",
        "**Basınç testleri ve kapatma öncesi kontrol:** borular basınç testinden geçer; kanal sızdırmazlığı, yalıtım ve askılar kontrol edilir. Teslim: test tutanakları ve fotoğraflı kontrol formları.",
        "**Devreye alma ve TAB:** ekipmanlar çalıştırılır, debiler ölçülüp ayarlanır, kontrol senaryoları BMS ile denenir. Teslim: devreye alma formları ve TAB ölçüm raporu.",
        "**Entegre test ve teslim:** yangın ve enerji kesintisi senaryolarında sistemlerin birlikte çalışması ilgili taraflarla doğrulanır; işletme ekibi eğitilir. Teslim: senaryo test kaydı, teslim dosyası ve eğitim kaydı.",
      ] },
      { t: "h2", x: "Teslim dosyası" },
      { t: "ul", x: [
        "Onaylı uygulama projesi ve shop drawing'ler; as-built'e işlenecek saha değişiklikleri listesi",
        "Malzeme onay dosyası ve ekipman teknik föyleri",
        "Basınç ve sızdırmazlık test tutanakları",
        "TAB ölçüm raporu",
        "Devreye alma formları ve ekipman parametre listeleri",
        "Nokta listesi ve nokta test kayıtları",
        "Ekipman listesi, bakım için kullanım notları ve eğitim kaydı",
      ] },
      { t: "h2", x: "Sizden beklediklerimiz" },
      { t: "ul", x: [
        "Onaylı mimari, statik ve mekanik projeler, şartname ve ekipman listesi",
        "Elektrik projesi ve pano yerleşimi",
        "Sahaya erişim, malzeme depolama alanı ve çalışma izinleri",
        "Test günlerinde su ve enerji ile diğer yüklenicilerin sahada bulunması",
      ] },
      { t: "h2", x: "Kapsam dışı" },
      { t: "ul", x: [
        "Proje imzası ve müelliflik; ruhsat projelerinin hazırlık ve koordinasyonu Ruhsat Projeleri sayfasında",
        "Doğalgaz iç tesisatı ve gaz projesinin onay süreci (dağıtım şirketinin yetkilendirdiği firmalarca; cihaz bağlantısını ve gaz kesme entegrasyonunu koordine ederiz)",
        "Ekipman üretimi, üretici servis işlemleri ve yazılım lisansları",
        "Kazan ve basınçlı kap gibi ekipmanın yasal periyodik kontrolleri",
      ] },
      { t: "h2", x: "Deneyim" },
      { t: "ul", x: [
        "Medine Havalimanı HBMS ve mekanik otomasyon projesinde şantiye şefi olarak görev almış mühendislik kadromuz, mekanik sistemlerin otomasyonla birlikte devreye alınmasını bu deneyimle planlar. Sahadan çıkan ders: otomasyon senaryoları, mekanik devreler dolu, havası alınmış ve balans ayarı yapılmış olmadan teste alınmamalıdır.",
        "MBO projesi: İFM Ziraat Bankası, başkanlık katları elektrik ve mekanik projeleri: uygulama projeleri ve teknik dokümantasyon.",
      ] },
    ],
    faq: [
      { q: "Uygulamayı kendi ekibiniz mi yapıyor?", a: "Küçük işleri kendi ekibimizle, büyük işleri alt yüklenicilerle yaparız; uygulamayı, kaliteyi ve testleri biz yönetiriz. Hangi işin kimde olduğu teklifte yazılıdır." },
      { q: "TAB raporunu kim hazırlıyor?", a: "Ölçüm raporunu biz düzenler ve teslim ederiz. Raporlarımız mühendislik ölçüm ve ayar kayıtlarıdır; şartname akredite kuruluş raporu istiyorsa bunu teklifte ayrıca belirtir, ilgili kuruluşla koordinasyonu yürütürüz." },
      { q: "Mevcut tesiste revizyon yapıyor musunuz?", a: "Evet. Önce mevcut durum tespit edilir ve debiler ölçülür; projesi güncel olmayan tesislerde işe as-built ile başlanır." },
      { q: "Teklif için hangi bilgiler gerekir?", a: "Proje ve şartname, ekipman listesi, işin bugünkü aşaması, sahadaki diğer yükleniciler ve hedef tarih." },
    ],
    related: [
      { label: "Proje Tasarımı ve Mühendislik", href: "/hizmetler/proje-tasarimi-muhendislik/" },
      { label: "BMS, Zayıf Akım ve Yangın Güvenliği", href: "/hizmetler/bms-zayif-akim-yangin-guvenligi/" },
      { label: "Pano Çözümleri", href: "/sistemler/pano-cozumleri/" },
      { label: "Test, Devreye Alma ve QA/QC", href: "/hizmetler/test-devreye-alma/" },
      { label: "Endüstriyel Mutfak Projeleri", href: "/hizmetler/endustriyel-mutfak-projeleri/" },
      { label: "As-Built ve Mevcut Durum Projeleri", href: "/hizmetler/as-built-projeleri/" },
      { label: "DDC (SBS) Panoları: Devreye Alma Kontrol Listesi", href: "/dokuman-merkezi/ddc-panosu-devreye-alma/" },
      { label: "Devreye Alma Süreci: Aşamalar ve Teslim Dokümanları", href: "/dokuman-merkezi/devreye-alma-sureci/" },
    ],
    relatedNote:
      "**Mekanik tesisat rehberleri:** [[/dokuman-merkezi/genlesme-tanki-secimi/|Genleşme Tankı Seçimi ve Hesabı]] · [[/dokuman-merkezi/chiller-secimi/|Chiller Seçimi: Kapasite, Verim ve Su Debisi]] · [[/dokuman-merkezi/sirkulasyon-pompasi-secimi/|Sirkülasyon Pompası Seçimi: Debi ve Basma Yüksekliği]] · [[/dokuman-merkezi/plakali-esanjor-secimi/|Plakalı Eşanjör Seçimi: LMTD ve Basınç Kaybı]] · [[/dokuman-merkezi/motorlu-vana-secimi/|Motorlu Vana Seçimi: Kvs ve Vana Otoritesi]] · [[/dokuman-merkezi/hidrofor-secimi/|Hidrofor Seçimi: Debi, Basınç ve Tank Hesabı]] · [[/dokuman-merkezi/kollektor-ve-denge-kabi/|Kollektör ve Denge Kabı Boyutlandırma]] · [[/dokuman-merkezi/bina-otomasyonu-sensorleri/|Bina Otomasyonu Sensörleri: Çeşitler ve Seçim]]",
    call: {
      text: "Mekanik tesisat, TAB ya da revizyon işiniz varsa bilgi ve teklif için bizimle iletişime geçebilirsiniz.",
      actions: [
        { label: "Keşif İste", href: "/kesif-iste/" },
        { label: "WhatsApp", href: "https://wa.me/905424747479" },
      ],
    },
  },

  {
    slug: "bms-zayif-akim-yangin-guvenligi",
    index: "03",
    title: "BMS, Zayıf Akım ve Yangın Güvenliği",
    pageTitle: "BMS, Zayıf Akım ve Yangın Güvenliği",
    seoTitle: "BMS, Zayıf Akım ve Yangın Güvenliği | MBO Yapı Sistem",
    description:
      "Bina otomasyonu, zayıf akım ve yangın güvenliği sistemlerinde kurulum, entegrasyon ve test: nokta listesi, senaryo testi, kayıtlı teslim. MBO Yapı Sistem.",
    summary:
      "Bina otomasyonu, zayıf akım ve yangın güvenliği sistemlerinde kurulum, entegrasyon ve test: nokta listesi, senaryo testi, kayıtlı teslim.",
    lead:
      "Bina otomasyonu, zayıf akım ve yangın güvenliği sistemleri çoğu zaman ayrı yüklenicilerden gelir ama binada tek bir senaryoyla çalışmak zorundadır: yangın alarmı geldiğinde santraller durur, damperler kapanır, anons başlar, kaçış yolundaki kartlı geçiş kapıları açılır. Bu sistemlerin kurulumunu, birbirleriyle ve elektrik-mekanik tesisatla entegrasyonunu yönetiyor; her noktayı ve her senaryoyu test edip kayıtlarıyla teslim ediyoruz. Programlamayı proje bazlı entegratör yapar; testleri biz planlar ve kayda alırız.",
    blocks: [
      { t: "h2", x: "Ne zaman çağrılırız?" },
      { t: "ul", x: [
        "Yeni bir binada BMS, yangın ve zayıf akım işlerini tek bir koordinasyon ve test planına bağlamak istiyorsanız",
        "BMS ekranında noktalar var ama sahadaki cihazla doğrulanmamışsa ve alarmlara güvenilmiyorsa",
        "Yangın senaryosunda hangi sistemin ne yapacağı (yangın matrisi) yazılı değilse ya da hiç denenmediyse",
        "Data, CCTV ya da kartlı geçiş altyapısı kurulacak, mevcut altyapı test edilip belgelenecekse",
      ] },
      { t: "h2", x: "Kapsam" },
      { t: "table", head: ["Sistem", "Kapsam"], rows: [
        ["BMS ve otomasyon", "DDC (SBS) panoları, saha cihazları (sensör, vana ve damper motoru), kontrolör ağı; nokta listesi, nokta testleri, alarm ve trend kontrolü; KNX ve DALI altyapısı"],
        ["Yangın algılama ve acil anons", "Dedektör, buton, siren ve modüllerin kurulumu; yangın matrisine göre çıkış bağlantıları; acil anons ve seslendirme"],
        ["Gazlı söndürme ve sprinkler", "Pano odası ve teknik hacimlerde gazlı söndürme (FK-5-1-12 ve inert gaz gibi), sprinkler tesisatı; projelendirme ve kurulum sürecinin yönetimi"],
        ["Yapısal kablolama ve fiber", "Cat6 ve Cat6A kablolama, fiber omurga, rack kabinler; kablo sertifikasyon testi ve raporu"],
        ["CCTV ve güvenlik", "Kamera, kayıt ve izleme altyapısı; kartlı geçiş ve turnike altyapısı"],
      ] },
      { t: "h2", x: "BMS mimarisi: dört katman, dört test" },
      { t: "table", head: ["Katman", "Ne içerir", "Nasıl test edilir"], rows: [
        ["Saha cihazları", "Sensörler, vana ve damper motorları, durum kontakları", "Nokta testi: sahadaki değer ekrandaki değerle karşılaştırılır"],
        ["Kontrolör ve DDC (SBS) panosu", "Giriş-çıkış modülleri, kontrol programı", "Fonksiyon testi: kontrol senaryosu adım adım denenir"],
        ["Ağ ve haberleşme", "Kontrolör ağı; BACnet ya da Modbus gibi protokollerle üçüncü taraf bağlantılar", "Haberleşme testi: her cihazın verisi ve alarmı doğru adreste"],
        ["Arayüz", "Grafik ekranlar, alarm listesi, trendler", "Alarm ve trend testi: öncelik, mesaj ve kayıt doğru"],
      ] },
      { t: "h2", x: "Üçüncü taraf sistemlerle arayüz" },
      { t: "p", x: "Tipik ayrım aşağıdadır; kesin sınır şartname ve sözleşmeyle netleşir." },
      { t: "table", head: ["Sistem", "Tipik bağlantı", "Sağlayan", "Test"], rows: [
        ["Yangın algılama paneli", "Kontak ya da haberleşme ağ geçidi", "Yangın sistemi yüklenicisi", "Yangın senaryosu entegre testi"],
        ["Jeneratör ve ATS", "Durum ve arıza kontakları, haberleşme", "Jeneratör tedarikçisi", "Şebeke kesintisi senaryosu"],
        ["Enerji analizörleri", "Haberleşme (Modbus gibi)", "Elektrik yüklenicisi", "Ölçülen değerlerin karşılaştırılması"],
        ["Asansörler", "Durum ve arıza kontakları; yangında kat davranışı", "Asansör firması", "Yangın senaryosunda asansör davranışı"],
        ["Paket mekanik cihazlar (chiller, VRF)", "Haberleşme ağ geçidi", "Cihaz tedarikçisi", "Nokta ve alarm testi"],
        ["Aydınlatma kontrolü (KNX, DALI)", "Ağ geçidi", "Entegratör", "Senaryo ve zaman programı testi"],
      ] },
      { t: "h2", x: "Yangın güvenliğinde rol ayrımı" },
      { t: "p", x: "Yangın algılama ve söndürme sistemlerinde projelendirme ve kurulum sürecini yönetiyoruz; uygulama işin büyüklüğüne göre kendi ekibimizle ya da alt yüklenicilerle yapılır. Projelendirme ve uygulamada ilgili standartlar ve üretici gereklilikleri esas alınır. Yangın matrisi (sebep-sonuç tablosu) proje başında yazılır ve bütün taraflarla entegre testte denenir. Pano odalarında termal kamerayla pano kontrolü ve gazlı söndürme birlikte ele alınır: Pano Çözümleri." },
      { t: "h2", x: "Nasıl çalışıyoruz" },
      { t: "ol", x: [
        "**Keşif ve doküman incelemesi:** projeler, şartname, cihaz ve nokta listeleri incelenir; eksikler ve arayüzler çıkarılır. Teslim: ön değerlendirme notu ve eksik doküman listesi.",
        "**Plan:** nokta listesi, yangın matrisi, arayüz listesi ve test planı yazılır. Teslim: onaya sunulan nokta listesi, yangın matrisi ve test planı.",
        "**Kurulum:** cihazlar ve kablolama onaylı çizimlere göre kurulur, kablolar etiketlenir. Teslim: saha kontrol formları ve etiket listesi.",
        "**Testler:** kablo sertifikasyon testleri, nokta testleri, alarm ve trend kontrolleri yapılır. Teslim: sertifikasyon raporu ve nokta test kayıtları.",
        "**Entegre senaryo testleri:** yangın, şebeke kesintisi ve jeneratöre geçiş senaryoları ilgili taraflarla denenir. Teslim: senaryo test raporu ve açık madde listesi.",
        "**İşletmeye teslim:** işletme ekibi eğitilir, yazılım yedekleri entegratörden alınır. Teslim: teslim dosyası ve eğitim kaydı.",
      ] },
      { t: "h2", x: "Teslim dosyası" },
      { t: "ul", x: [
        "Nokta listesi ve nokta test kayıtları",
        "Yangın matrisi ve senaryo test raporu",
        "Kablo sertifikasyon raporu, etiket ve port listeleri",
        "Sistem şemaları ve as-built çizimlere işlenecek saha değişiklikleri",
        "Entegratörden alınan yazılım yedekleri ve parametre listeleri",
        "Açık madde listesi, kullanım notları ve eğitim kaydı",
      ] },
      { t: "h2", x: "Sizden beklediklerimiz" },
      { t: "ul", x: [
        "Güncel projeler, şartname ve cihaz listeleri",
        "Mekanik ve elektrik tarafının kontrol senaryoları",
        "Üçüncü taraf sistemlerin haberleşme bilgileri ve sorumluları",
        "Test günleri için erişim, kesinti izinleri ve tarafların sahada bulunması",
      ] },
      { t: "h2", x: "Kapsam dışı" },
      { t: "ul", x: [
        "Proje imzası ve müelliflik",
        "Gaz dolumu ve üreticinin gerektirdiği servis işlemleri (üretici onaylı firmalarca yapılır)",
        "Yazılım lisansları ve üretici yazılım geliştirmesi",
        "Yasal periyodik kontroller ve belgeleri",
      ] },
      { t: "h2", x: "Deneyim" },
      { t: "p", x: "Medine Havalimanı HBMS ve mekanik otomasyon projesinde şantiye şefi olarak görev almış mühendislik kadromuz, nokta testlerini ve entegre senaryoları bu deneyimle planlar: bir sensör ekranda göründüğü için değil, sahadaki cihazla doğrulandığı için teslim edilir." },
    ],
    faq: [
      { q: "BMS programlamasını siz mi yapıyorsunuz?", a: "Hayır. Programlama proje bazlı entegratörle yapılır; nokta listesini, test senaryolarını ve kabul kayıtlarını biz planlar ve yönetiriz." },
      { q: "Gazlı söndürmede hangi gaz kullanılır?", a: "Gaz türü mahallin kullanımına, insanlı ya da insansız olmasına ve hacmine göre seçilir; FK-5-1-12 ve inert gaz gibi seçenekler değerlendirilir. Projelendirme ve uygulamada ilgili standartlar ve üretici gereklilikleri esas alınır." },
      { q: "Mevcut BMS çalışıyor ama güvenilmiyor; ne yaparsınız?", a: "Önce nokta listesi sahadaki cihazlarla karşılaştırılır, çalışmayan noktalar ve yanlış alarmlar listelenir; düzeltme planı bu listeye göre yapılır." },
      { q: "Teklif için hangi bilgiler gerekir?", a: "Projeler ve şartname, sistem ve cihaz listesi, kurulumun bugünkü durumu, sahadaki diğer yükleniciler ve hedef kabul tarihi." },
    ],
    related: [
      { label: "Pano Çözümleri", href: "/sistemler/pano-cozumleri/" },
      { label: "Test, Devreye Alma ve QA/QC", href: "/hizmetler/test-devreye-alma/" },
      { label: "Mekanik Tesisat ve HVAC", href: "/hizmetler/mekanik-hvac-sistemleri/" },
      { label: "Elektrik Taahhüt ve Güç Sistemleri", href: "/hizmetler/elektrik-taahhut-guc-sistemleri/" },
      { label: "DDC (SBS) Panoları: Devreye Alma Kontrol Listesi", href: "/dokuman-merkezi/ddc-panosu-devreye-alma/" },
      { label: "Yangın Algılama Senaryosu: Alarmdan Tahliyeye Adımlar", href: "/dokuman-merkezi/yangin-algilama-senaryosu/" },
      { label: "Yangın Matrisi Nedir? Sebep-Sonuç Tablosu Nasıl Hazırlanır?", href: "/dokuman-merkezi/yangin-matrisi/" },
      { label: "Yapısal Kablolama: Cat6, Cat6A ve Data Altyapısı", href: "/dokuman-merkezi/yapisal-kablolama-data-altyapisi/" },
      { label: "Fiber Optik Nedir? Single-mode, Multimode ve Kayıp Hesabı", href: "/dokuman-merkezi/fiber-optik-altyapi/" },
    ],
    call: {
      text: "Bina otomasyonu, yangın ya da zayıf akım işiniz varsa bilgi ve teklif için bizimle iletişime geçebilirsiniz.",
      actions: [
        { label: "Teklif iste", href: "mailto:info@mboyapi.com?subject=%5BTEKLIF-WEB%5D%20Zay%C4%B1f%20Ak%C4%B1m" },
        { label: "WhatsApp", href: "https://wa.me/905424747479" },
        { label: "Keşif İste", href: "/kesif-iste/" },
      ],
    },
  },

  {
    slug: "proje-tasarimi-muhendislik",
    index: "04",
    title: "Proje Tasarımı & Mühendislik",
    pageTitle: "Proje Tasarımı ve Mühendislik",
    seoTitle: "Proje Tasarımı ve Mühendislik | MBO Yapı Sistem",
    description:
      "Elektrik ve mekanik tesisatta ön proje, uygulama projesi, shop drawing, koordinasyon ve as-built: her aşamada ne teslim edileceği baştan belli. MBO Yapı Sistem.",
    summary:
      "Elektrik ve mekanik tesisatta ön proje, uygulama projesi, shop drawing, koordinasyon ve as-built: her aşamada ne teslim edileceği baştan belli.",
    lead:
      "Ruhsat projeleri, MEP koordinasyon ve as-built için ayrı sayfalarımız var: [[/hizmetler/ruhsat-projeleri/|Ruhsat Projeleri]], [[/hizmetler/mep-koordinasyon/|MEP Koordinasyon ve Teknik Ofis]], [[/hizmetler/as-built-projeleri/|As-Built ve Mevcut Durum Projeleri]].",
    blocks: [
      { t: "p", x: "Bu sayfa elektrik ve mekanik tesisattaki proje işlerini bir arada gösterir: hangi aşamada hangi projeye ihtiyaç olduğunu, kimin hazırladığını, kimin imzaladığını ve size ne teslim edildiğini. Projeyi sahada uygulanacak gibi hazırlıyoruz; uygulamayı ve devreye almayı da yürüten bir ekip olarak, masada çözülmeyen her kararın sahada zaman ve bütçe kaybına dönüştüğünü biliyoruz." },
      { t: "h2", x: "Ne zaman çağrılırız?" },
      { t: "ul", x: [
        "Mimari proje hazır ve elektrik ve mekanik projelerin mimariyle eş zamanlı hazırlanması gerekiyorsa",
        "Ruhsat projesi var ama sahada uygulanacak ayrıntıda bir uygulama projesi yoksa",
        "Yüklenici olarak işverene shop drawing ve malzeme onay dosyası sunmanız gerekiyorsa",
        "Mevcut bir binada tadilattan önce tesisatın gerçek durumu bilinmiyorsa",
      ] },
      { t: "h2", x: "Proje türleri ve teslim çıktıları" },
      { t: "table", head: ["Proje işi", "Ne zaman", "Teslim edilen", "Ayrıntı"], rows: [
        ["Keşif ve metraj", "Fizibilite, ihale ya da teklif öncesi", "Keşif notu, metraj ve miktar cetveli", "Bu sayfa"],
        ["Ön proje ve sistem seçimi", "Mimari konsept netleşirken", "Sistem seçim notu, yük ve kapasite özeti, pano, şaft ve teknik hacim yerleri", "Bu sayfa"],
        ["Ruhsat projesi hazırlık ve koordinasyonu", "Ruhsat başvurusundan önce", "Elektrik, mekanik ve statik ruhsat projeleri; imzayı yetkili müellif mühendisler atar", "[[/hizmetler/ruhsat-projeleri/|Ruhsat Projeleri]]"],
        ["Uygulama projesi", "İhale ya da yapım öncesi", "Sahada uygulanacak ayrıntıda planlar, kesitler, tek hat şemaları ve ekipman listeleri", "Bu sayfa"],
        ["Shop drawing ve malzeme onayı", "Yapım sırasında, imalattan önce", "Montaj detayları, onaya sunulan çizimler, malzeme onay dosyaları", "[[/hizmetler/mep-koordinasyon/|MEP Koordinasyon ve Teknik Ofis]]"],
        ["Koordinasyon ve çakışma kontrolü", "Uygulama projesiyle birlikte", "Kombine plan ve kritik kesitler (2B), çakışma ve karar listesi", "[[/hizmetler/mep-koordinasyon/|MEP Koordinasyon ve Teknik Ofis]]"],
        ["As-built ve mevcut durum projesi", "Teslimde ya da tadilattan önce", "Elektrik, mekanik ve zayıf akım as-built çizimleri, pano tek hat şemaları, durum raporu", "[[/hizmetler/as-built-projeleri/|As-Built ve Mevcut Durum Projeleri]]"],
      ] },
      { t: "h2", x: "İmza ve sorumluluk" },
      { t: "p", x: "Ruhsat ve resmi başvuruya giren projeleri ilgili meslek odasına kayıtlı yetkili müellif mühendisler imzalar; hazırlık ve koordinasyonu biz yürütürüz. Statik projeler yetkili statik mühendisle koordineli ilerler. Uygulama projesi, shop drawing ve as-built çizimlerinde hazırlık, kontrol ve teslim bizdedir." },
      { t: "h2", x: "Koordinasyon yöntemi" },
      { t: "p", x: "Elektrik, mekanik ve mimari projeleri kombine planlar ve kritik kesitlerle (2B) üst üste getirerek kontrol ederiz: tavan boşluğu, şaftlar, teknik hacimler ve geçişler. Her çakışma karar listesine işlenir, kararın sahibi ve tarihi yazılır; proje revizyonları bu listeyle izlenir." },
      { t: "h2", x: "Nasıl çalışıyoruz" },
      { t: "ol", x: [
        "**Keşif ve ihtiyaç listesi:** mimari proje, işveren ihtiyaçları ve saha incelenir. Teslim: ihtiyaç listesi ve eksik bilgi listesi.",
        "**Ön proje:** sistemler seçilir, yükler ve kapasiteler hesaplanır; pano, şaft ve teknik hacim yerleri mimariyle netleşir. Teslim: sistem seçim notu ve yerleşim kararları.",
        "**Proje:** ruhsat ya da uygulama projesi hazırlanır, disiplinler kombine planla kontrol edilir. Teslim: proje seti ve çakışma ve karar listesi.",
        "**Onay ve revizyon:** işveren, müşavir ve müellif yorumları işlenir, revizyonlar sürüm numarasıyla dağıtılır. Teslim: onaylı proje seti ve revizyon listesi.",
        "**Saha desteği ve as-built:** uygulamada çıkan değişiklikler kaydedilir, teslimde as-built çizimlere işlenir. Teslim: saha değişiklik listesi ve as-built çizimler.",
      ] },
      { t: "h2", x: "Sizden beklediklerimiz" },
      { t: "ul", x: [
        "Güncel mimari proje (plan, kesit, görünüş) ve varsa statik proje",
        "İşveren ihtiyaçları: kullanım, kritik yükler, istenen sistemler ve şartname",
        "Mevcut binalarda eski projeler, abonelik ve bağlantı bilgileri",
        "Projeyi onaylayacak kişi ve hedef tarihler",
      ] },
      { t: "h2", x: "Kapsam dışı" },
      { t: "ul", x: [
        "Proje imzası ve müelliflik",
        "Mimari proje ve mimari rölöve (ortak mimarda)",
        "Statik hesap ve imzası (yetkili statik mühendiste; koordinasyonu biz yürütürüz)",
        "3B model ve BIM modellemesi",
      ] },
      { t: "h2", x: "Deneyim" },
      { t: "ul", x: [
        "Zorlu Center karma kullanım projesinde keşif, metraj, dizayn ve saha yönlendirmesinde; Metropol İstanbul projesinde teknik ofis ve saha koordinasyonunda görev almış mühendislik kadromuz, projeyi sahadaki uygulama sırasıyla birlikte düşünür.",
        "MBO projeleri: İFM Ziraat Bankası başkanlık katları elektrik ve mekanik projeleri (uygulama projeleri ve teknik dokümantasyon); İFM VakıfBank elektrik kesin hesap çalışmaları, yüklenici adına (kesin hesap ve dokümantasyon yönetimi).",
      ] },
    ],
    faq: [
      { q: "Projeleri siz mi imzalıyorsunuz?", a: "Hayır. Ruhsat ve resmi başvuruya giren projeleri yetkili müellif mühendisler imzalar; hazırlık ve koordinasyonu biz yürütürüz." },
      { q: "BIM ya da 3B model kullanıyor musunuz?", a: "Çakışma kontrolünü kombine plan ve kritik kesitlerle (2B) yapıyoruz; 3B model sunmuyoruz." },
      { q: "Yalnız proje mi, uygulamayla birlikte mi çalışıyorsunuz?", a: "İkisi de mümkün. Yalnız proje hizmeti verebiliriz; uygulamayı da üstlendiğimizde proje, uygulama ve devreye alma tek muhatapta kalır." },
      { q: "Teklif için hangi bilgiler gerekir?", a: "Mimari proje, yapının türü ve kullanımı, istenen proje türleri, hedef tarih ve varsa şartname." },
    ],
    related: [
      { label: "Ruhsat Projeleri", href: "/hizmetler/ruhsat-projeleri/" },
      { label: "MEP Koordinasyon ve Teknik Ofis", href: "/hizmetler/mep-koordinasyon/" },
      { label: "As-Built ve Mevcut Durum Projeleri", href: "/hizmetler/as-built-projeleri/" },
      { label: "Elektrik Taahhüt ve Güç Sistemleri", href: "/hizmetler/elektrik-taahhut-guc-sistemleri/" },
      { label: "Mekanik Tesisat ve HVAC", href: "/hizmetler/mekanik-hvac-sistemleri/" },
      { label: "Ruhsat Öncesi Elektrik ve Mekanik İhtiyaç Listesi", href: "/dokuman-merkezi/ruhsat-oncesi-ihtiyac-listesi/" },
      { label: "Proje Sırası: Mimari, Elektrik ve Mekanik Hangi Sırayla?", href: "/dokuman-merkezi/proje-sirasi/" },
      { label: "Elektrik-Mekanik Koordinasyon Nedir? Ne Yapılmalı?", href: "/dokuman-merkezi/elektrik-mekanik-koordinasyon/" },
      { label: "As-Built Nedir? Eski Binada Mevcut Durum Projesi Ne Zaman Gerekir?", href: "/dokuman-merkezi/as-built-nedir/" },
      { label: "shop drawing ve uygulama projesi rehberi", href: "/dokuman-merkezi/shop-drawing-uygulama-projesi-nedir/" },
    ],
    call: {
      text: "Projeniz hangi aşamada olursa olsun bilgi ve teklif için bizimle iletişime geçebilirsiniz.",
      actions: [
        { label: "Teklif iste: Ruhsat", href: "mailto:info@mboyapi.com?subject=%5BTEKLIF-WEB%5D%20Ruhsat" },
        { label: "Teklif iste: MEP Koordinasyon / Teknik Ofis", href: "mailto:info@mboyapi.com?subject=%5BTEKLIF-WEB%5D%20MEP%20Koordinasyon%20%2F%20Teknik%20Ofis" },
        { label: "Teklif iste: As-Built", href: "mailto:info@mboyapi.com?subject=%5BTEKLIF-WEB%5D%20As-Built" },
        { label: "WhatsApp", href: "https://wa.me/905424747479" },
        { label: "Keşif İste", href: "/kesif-iste/" },
      ],
    },
  },

  {
    slug: "test-devreye-alma",
    index: "05",
    title: "Test & Devreye Alma",
    pageTitle: "Test, Devreye Alma ve QA/QC",
    seoTitle: "Test, Devreye Alma ve QA/QC | MBO Yapı Sistem",
    description:
      "Elektrik, mekanik ve otomasyon sistemlerinde QA/QC, test ve devreye alma: test planı, kabul kayıtları ve işletme ekibine kontrollü teslim. MBO Yapı Sistem.",
    summary:
      "Elektrik, mekanik ve otomasyon sistemlerinde QA/QC, test ve devreye alma: test planı, kabul kayıtları ve işletme ekibine kontrollü teslim.",
    lead:
      "Bir sistemin kurulmuş olması, çalışır hâlde teslim edildiği anlamına gelmez. Malzeme onayından kabul tutanağına kadar her adımı bir kontrol planına bağlıyor; elektrik, mekanik ve otomasyon sistemlerini sahada test edip kayıtlarıyla birlikte işletme ekibine teslim ediyoruz.",
    blocks: [
      { t: "h2", x: "Ne zaman çağrılırız?" },
      { t: "ul", x: [
        "Kurulum bitmek üzere ama yazılı bir devreye alma planı yoksa",
        "Ana yüklenici olarak test ve kabul dokümantasyonunu bir mühendislik ekibine devretmek istiyorsanız",
        "Mevcut bir tesiste sistemler birlikte çalışmıyor, senaryolar belirsiz ya da kayıtlar eksikse",
        "İşveren kabulünden önce açık maddeleri dışarıdan bir mühendis gözüyle listelemek istiyorsanız",
      ] },
      { t: "h2", x: "Kapsam" },
      { t: "ul", x: [
        "**QA/QC:** malzeme onay dosyaları, kontrol ve test planı (ITP), saha kontrol formları, uygunsuzluk ve düzeltme kayıtları",
        "**Ön testler:** izolasyon, süreklilik ve döngü empedansı ölçümleri, kablo sertifikasyon testleri, pano bağlantı ve etiket kontrolleri",
        "**Ekipman devreye alma:** pano, sürücü, jeneratör ve ATS, pompa ve klima santrali gibi ekipmanların ayar ve fonksiyon testleri; üretici gereklilikleriyle uyum kontrolü",
        "**Otomasyon ve BMS:** nokta listesine göre nokta testleri, alarm ve trend kontrolleri. Programlamayı proje bazlı entegratör yapar; testleri biz planlar ve kayda alırız",
        "**Entegre sistem testleri:** elektrik kesintisi, jeneratöre geçiş ve yangın senaryolarında sistemlerin birlikte çalışmasının ilgili taraflarla doğrulanması",
        "**Test, ayar ve balanslama (TAB):** hava ve su debilerinin proje değerlerine göre ayarlanması ve raporlanması",
        "**İşletmeye geçiş:** eğitim, teslim dosyası ve açık maddelerin kapanış takibi",
      ] },
      { t: "h2", x: "Test seviyeleri" },
      { t: "table", head: ["Seviye", "Ne doğrulanır", "Kayıt"], rows: [
        ["Fabrika kabul testi (FAT)", "Panonun imalatçı atölyesinde, sevkiyattan önce kablaj ve fonksiyon kontrolü", "FAT tutanağı"],
        ["Saha ön testleri", "Kurulumun doğruluğu: bağlantı, ölçüm, etiket", "Ölçüm formları"],
        ["Ekipman devreye alma", "Her ekipmanın ayarları ve tek başına çalışması", "Devreye alma formu, parametre listesi"],
        ["Fonksiyon testleri", "Sistemin kontrol senaryolarına göre çalışması", "Fonksiyon test formu"],
        ["Entegre sistem testi", "Sistemlerin birlikte, senaryo altında çalışması", "Senaryo test raporu"],
        ["Kabul", "Açık maddelerin kapanması ve işletmeye teslim", "Kabul tutanağı"],
      ] },
      { t: "h2", x: "Nasıl çalışıyoruz" },
      { t: "ol", x: [
        "**Keşif ve doküman incelemesi:** projeler, şartname, ekipman listesi ve mevcut kayıtlar incelenir. Teslim: ön değerlendirme notu ve eksik doküman listesi.",
        "**Plan:** test seviyeleri, sıra, sorumlular ve kabul kriterleri yazılı hâle gelir. Teslim: devreye alma planı ve ITP.",
        "**QA/QC ve ön testler:** malzeme onayları, saha kontrolleri ve ölçümler yapılır. Teslim: kontrol formları, ölçüm kayıtları, uygunsuzluk listesi.",
        "**Ekipman ve fonksiyon testleri:** ekipmanlar ayarlanır, senaryolar tek tek denenir. Teslim: test formları ve parametre listeleri.",
        "**Entegre testler ve kabul:** sistemler birlikte test edilir, açık maddeler kapatılır. Teslim: senaryo test raporu, açık madde listesi, kabul tutanağı.",
        "**İşletmeye teslim:** işletme ekibi eğitilir, dosya teslim edilir. Teslim: teslim dosyası ve eğitim kaydı.",
      ] },
      { t: "h2", x: "Teslim dosyası" },
      { t: "ul", x: [
        "Devreye alma planı ve ITP",
        "Ölçüm ve test formları, FAT tutanakları",
        "Ekipman parametre listeleri ve ayar değerleri",
        "Nokta listesi, nokta test kayıtları ve entegratörden alınan yazılım yedekleri",
        "Açık madde listesi ve kapanış kayıtları",
        "As-built çizimlere işlenecek saha değişiklikleri listesi",
        "İşletme ve bakım için kısa kullanım notları, eğitim kaydı",
      ] },
      { t: "h2", x: "Sizden beklediklerimiz" },
      { t: "ul", x: [
        "Güncel projeler, şartname, ekipman listesi ve üretici dokümanları",
        "Test günleri için enerji, su, erişim ve kesinti izinleri",
        "Tedarikçi ve entegratörün test günlerinde sahada bulunması",
        "Kabul kriterlerini onaylayacak yetkilinin belirlenmesi",
      ] },
      { t: "h2", x: "Kapsam dışı" },
      { t: "ul", x: [
        "Yasal periyodik kontroller ve bu kontrollerin belgeleri",
        "Akredite kuruluş raporu gerektiren testler",
        "Proje imzası ve müelliflik",
        "Üretici servis işlemleri ve yazılım lisansları",
      ] },
      { t: "h2", x: "Ölçüm ve test olanaklarımız" },
      { t: "p", x: "Termal kamera, enerji analizörü, izolasyon ve döngü empedansı test cihazı ve kablo sertifikasyon test cihazıyla ölçümleri kendi cihazlarımızla yapıyoruz. Panolar yük altındayken termal kamerayla taranır; ısınan bağlantı ve elemanlar arıza ya da yangına dönüşmeden tespit edilir, bulgular fotoğraflı raporla önceliklendirilir." },
      { t: "h2", x: "Deneyim" },
      { t: "p", x: "Mühendislik kadromuz Emaar Square'de uygulama ve devreye almada teknik sorumluluk üstlendi; Medine Havalimanı HBMS ve mekanik otomasyon projesinde şantiye şefi olarak görev aldı. Bu görevlerden çıkan temel ders: devreye alma planı kurulum bittikten sonra değil, proje başında hazırlanmalıdır." },
    ],
    faq: [
      { q: "Devreye almayı kurulumu yapan yüklenici yapamaz mı?", a: "Yapabilir; önemli olan testlerin plana, kabul kriterine ve kayda bağlanmasıdır. Kurulumu başka bir firma yaptıysa planlamayı, test yönetimini ve kayıt düzenini üstlenebiliriz." },
      { q: "Akredite test raporu veriyor musunuz?", a: "Raporlarımız mühendislik test ve kabul kayıtlarıdır. Akredite kuruluş raporu gereken işlerde bunu teklifte ayrıca belirtir, ilgili kuruluşla koordinasyonu yürütürüz." },
      { q: "Otomasyon programlamasını siz mi yapıyorsunuz?", a: "Programlama proje bazlı entegratörle yapılır; test senaryolarını, nokta testlerini ve kabul kayıtlarını biz planlar ve yönetiriz." },
      { q: "Teklif için hangi bilgiler gerekir?", a: "Projeler ve şartname, sistem listesi, kurulumun bugünkü durumu, hedef kabul tarihi ve sahadaki diğer taraflar." },
    ],
    related: [
      { label: "Periyodik Bakım ve Teknik İşletme", href: "/hizmetler/periyodik-bakim-tesis-isletmesi/" },
      { label: "As-Built ve Mevcut Durum Projeleri", href: "/hizmetler/as-built-projeleri/" },
      { label: "Pano Çözümleri", href: "/sistemler/pano-cozumleri/" },
      { label: "Devreye alma (commissioning) süreci rehberi", href: "/dokuman-merkezi/devreye-alma-sureci/" },
    ],
    call: {
      text: "Devreye alma aşamasına yaklaşan bir projeniz varsa bilgi ve teklif için bizimle iletişime geçebilirsiniz.",
      actions: [
        { label: "Keşif İste", href: "/kesif-iste/" },
        { label: "WhatsApp", href: "https://wa.me/905424747479" },
      ],
    },
  },

  {
    slug: "teknik-danismanlik-denetim",
    index: "06",
    title: "Teknik Danışmanlık & Denetim",
    pageTitle: "Teknik Danışmanlık: Kalite Kontrol, Hakediş ve Kesin Hesap",
    seoTitle: "Teknik Danışmanlık, Hakediş ve Kesin Hesap | MBO Yapı Sistem",
    description:
      "Elektrik ve mekanik tesisatta ihale dosyası, saha kalite kontrolü (QA/QC), hakediş ve kesin hesap desteği; rol ve sınırlar baştan yazılı. MBO Yapı Sistem.",
    summary:
      "Elektrik ve mekanik tesisatta ihale dosyası, saha kalite kontrolü (QA/QC), hakediş ve kesin hesap desteği; rol ve sınırlar baştan yazılı.",
    lead:
      "Bir projede kalite, hakediş ve kesin hesap aynı sorunun parçalarıdır: yapılan iş projeye ve şartnameye uygun mu, doğru ölçüldü mü, belgesiyle teslim edildi mi? Elektrik ve mekanik tesisatta ihale dosyası, saha kalite kontrolü (QA/QC), hakediş ve metraj kontrolü, kesin hesap ve teknik dokümantasyon desteği veriyoruz. Rolümüzü ve sorumluluk sınırımızı işe başlamadan yazılı olarak netleştiririz.",
    blocks: [
      { t: "h2", x: "Kimler için" },
      { t: "ul", x: [
        "Yatırımcılar ve tesis sahipleri: ihale dosyasını hazırlatmak ya da uygulamanın projeye ve şartnameye uygunluğunu kayıtlı kontrollerle izlemek isteyenler.",
        "Ana yükleniciler: hakediş ve kesin hesap dosyasını dayanaklarıyla hazırlamak ya da kontrol ettirmek isteyenler.",
      ] },
      { t: "h2", x: "Hizmet modülleri" },
      { t: "table", head: ["Modül", "Ne yapılır", "Teslim"], rows: [
        ["İhale dosyası desteği", "Metraj ve keşif özetinin çıkarılması, teknik şartnamenin hazırlanması ya da kontrolü", "Metraj listesi, keşif özeti, teknik şartname"],
        ["Saha kalite kontrolü (QA/QC)", "Malzeme onaylarının kontrolü, uygulamanın proje ve şartnameye uygunluğu, ölçüm ve test kayıtlarının izlenmesi, uygunsuzluk takibi", "Kontrol formları, fotoğraflı saha raporu, uygunsuzluk listesi"],
        ["Hakediş ve metraj kontrolü", "Metrajın projeye ve sahaya göre kontrolü, ataşman düzeni, kalemlerin sözleşme pozlarıyla eşleştirilmesi", "Kontrollü metraj, ataşman listesi, kontrol notu"],
        ["Kesin hesap ve dokümantasyon", "Kesin hesap dosyasının hazırlanması ya da kontrolü, as-built ile metraj uyumu, eksik doküman takibi", "Kesin hesap dosyası, doküman listesi, açık madde listesi"],
      ] },
      { t: "h2", x: "Nasıl çalışırız" },
      { t: "ol", x: [
        "**Kapsam ve rol:** hangi tarafta, hangi sistemlerde ve hangi dönemde çalışacağımız yazılır. Teslim: kapsam ve rol tanımı.",
        "**Doküman incelemesi:** proje, şartname, sözleşme ekleri, onaylı malzeme listeleri ve önceki hakedişler incelenir. Teslim: eksik doküman listesi.",
        "**Saha ve dosya kontrolü:** saha ziyaret planına göre, metraj ve dosyalar masa başında kontrol edilir. Teslim: kontrol formları ve fotoğraflı saha raporu.",
        "**Rapor ve toplantı:** bulgular önceliklendirilir; ilgili taraflarla toplantıda sorumlu ve kapanış tarihi belirlenir. Teslim: toplantı tutanağı ve açık madde listesi.",
        "**Kapanış:** açık maddeler kapatılır, kesin hesap ya da teslim dosyası tamamlanır. Teslim: kapanış raporu.",
      ] },
      { t: "h2", x: "Kontrol raporunda neler var" },
      { t: "ul", x: [
        "Kontrol edilen alan ve sistem",
        "Bulgu, fotoğraf ve dayanağı (proje, şartname ya da onaylı malzeme)",
        "Önem derecesi, sorumlu taraf ve kapanış tarihi",
        "Önceki raporlardaki açık maddelerin durumu",
      ] },
      { t: "h2", x: "Sorumluluk sınırı" },
      { t: "ul", x: [
        "Yapı denetim kuruluşu değiliz; yasal yapı denetimi ve sorumluluğu bu hizmetin dışındadır.",
        "Proje imzası ve müelliflik bu hizmetin parçası değildir; ruhsat projelerini yetkili müellif mühendisler imzalar.",
        "Raporlarımız mühendislik kontrol kayıtlarıdır; akredite kuruluş raporu gereken işlerde bunu teklifte ayrıca belirtiriz.",
        "Onay ve ödeme kararı sözleşme taraflarına aittir; biz bulguyu ve dayanağını sunarız.",
      ] },
      { t: "h2", x: "Rol ve ücretlendirme" },
      { t: "p", x: "Rolümüzü teklifte açıkça yazarız; aynı işte hem uygulama yüklenicisi hem kontrol tarafı olmayız. Ücretlendirme kapsama ve süreye göre iş paketi bazında ya da aylık olarak teklifte netleşir." },
      { t: "h2", x: "Deneyim" },
      { t: "ul", x: [
        "MBO projesi: İFM VakıfBank, elektrik kesin hesap çalışmaları (yüklenici adına): kesin hesap ve dokümantasyon yönetimi.",
        "MBO projesi: İFM Ziraat Bankası, başkanlık katları elektrik ve mekanik projeleri: uygulama projeleri ve teknik dokümantasyon.",
        "Mühendislik kadromuzun MBO öncesi görevi: Metropol İstanbul, teknik ofis ve saha koordinasyonu.",
      ] },
    ],
    faq: [
      { q: "Yapı denetim hizmeti veriyor musunuz?", a: "Hayır. Yapı denetim kuruluşu değiliz; yasal yapı denetimi bu hizmetin dışındadır. Uygulamanın proje ve şartnameye uygunluğunu kontrol eder, bulguları kayıt altına alırız." },
      { q: "Yalnız kesin hesap için de çalışıyor musunuz?", a: "Evet. Kesin hesap dosyasının hazırlanması ya da kontrolü tek başına bir iş paketi olabilir." },
      { q: "Raporlarınız resmi geçerli mi?", a: "Raporlarımız mühendislik kontrol kayıtlarıdır. Akredite kuruluş raporu gereken işlerde bunu teklifte ayrıca belirtir, ilgili kuruluşla koordinasyonu yürütürüz." },
      { q: "Teklif için hangi bilgiler gerekir?", a: "Proje ve sistem listesi, işin bugünkü durumu, sözleşme ve şartname, önceki hakedişler ve beklediğiniz rol (ihale dosyası, kalite kontrol, hakediş ya da kesin hesap)." },
    ],
    related: [
      { label: "Test, Devreye Alma ve QA/QC", href: "/hizmetler/test-devreye-alma/" },
      { label: "MEP Koordinasyon ve Teknik Ofis", href: "/hizmetler/mep-koordinasyon/" },
      { label: "As-Built ve Mevcut Durum Projeleri", href: "/hizmetler/as-built-projeleri/" },
    ],
    call: {
      text: "Projenizde ihale dosyası, kalite kontrol, hakediş ya da kesin hesap desteğine ihtiyacınız varsa bilgi ve teklif için bizimle iletişime geçebilirsiniz.",
      actions: [
        { label: "Keşif İste", href: "/kesif-iste/" },
        { label: "WhatsApp", href: "https://wa.me/905424747479" },
      ],
    },
  },

  {
    slug: "magaza-kafe-fit-out",
    index: "07",
    title: "Mağaza, Restoran ve Kafe Projeleri",
    pageTitle: "Mağaza, Restoran ve Kafe Projeleri",
    seoTitle: "Mağaza, Restoran ve Kafe Projeleri | MBO Yapı Sistem",
    description:
      "Cadde mağazası, restoran ve kafeler için elektrik ve mekanik proje ve uygulama: aydınlatma, klima, havalandırma, mutfak egzozu, devreye alma. MBO Yapı Sistem.",
    summary:
      "Cadde mağazası, restoran ve kafeler için elektrik ve mekanik proje ve uygulama: aydınlatma, klima, havalandırma, mutfak egzozu, devreye alma.",
    lead:
      "Cadde mağazaları, restoran ve kafeler için elektrik ve mekanik proje ve uygulama. AVM içindeki mağazalar için: AVM Mağaza Projeleri.",
    blocks: [
      { t: "p", x: "Bir mağazanın ya da restoranın tesisatı, iç mimari tasarımın görünmeyen yarısıdır: aydınlatma, priz ve cihaz noktaları, klima ve egzoz yerleşimle birlikte planlanmazsa değişiklik sahaya ve açılış takvimine yansır. İç mimari projeye ve cihaz listesine göre elektrik ve mekanik projeyi hazırlıyor, uygulamayı yönetiyor, sistemleri test edip kayıtlarıyla teslim ediyoruz. Elektrik ve mekanik tarafta tasarımdan devreye almaya tek muhatap oluruz ve işi açılış takvimine göre planlıyoruz. Dekorasyon ve mobilya işveren ya da iç mimarın yüklenicisindedir; biz onlarla koordinasyonu yürütürüz." },
      { t: "h2", x: "Ne zaman çağrılırız?" },
      { t: "ul", x: [
        "Yeni bir mağaza, restoran ya da kafe için mekân kiraladıysanız ve elektrik ve mekanik işler projelendirilip uygulanacaksa",
        "Kiralamadan önce mekânın bağlantı gücünü, klima ve egzoz imkânlarını kontrol ettirmek istiyorsanız",
        "Mevcut mekânınızı yeni bir konsepte göre yeniliyor ve tesisatı yeni yerleşime uyarlamanız gerekiyorsa",
        "İç mimarınız ve dekorasyon yüklenicinizle çalışırken elektrik ve mekanik tarafta tek muhatap istiyorsanız",
      ] },
      { t: "h2", x: "Kapsam" },
      { t: "table", head: ["Başlık", "Kapsam"], rows: [
        ["Elektrik dağıtım", "Mekân panosu ve dağıtım hatları, koruma ve topraklama"],
        ["Aydınlatma", "Genel aydınlatma, vitrin ve ürün aydınlatması, tabela beslemesi, acil aydınlatma"],
        ["Priz ve özel beslemeler", "Priz düzeni; soğutucu vitrin, kahve makinesi ve mutfak cihazları gibi cihazlar için ayrı hatlar"],
        ["Kasa, POS ve zayıf akım", "Kasa ve POS noktalarına ayrı besleme ve data hattı; data ve CCTV altyapısı, kablo sertifikasyon testi"],
        ["İklimlendirme ve havalandırma", "Klima, taze hava ve egzoz; dış ünite ve kanal güzergâhının mekânla birlikte planlanması"],
        ["Sıhhi tesisat", "Su ve gider hatları, lavabo ve cihaz bağlantıları"],
        ["Restoran ve kafe mutfağı", "Mutfak egzozu ve ekoloji ünitesi entegrasyonu: fan beslemesi ve kumandası, taze hava dengesi. Ayrıntı: Endüstriyel Mutfak Projeleri"],
        ["Proje ve onay dokümanları", "Elektrik ve mekanik uygulama projeleri; proje onayı için gereken teknik dokümanlar"],
        ["Devreye alma", "Ölçümler, ayarlar ve fonksiyon testleri; kayıtlı teslim"],
      ] },
      { t: "h2", x: "İş bölümü: kim ne yapar" },
      { t: "table", head: ["İş", "Kimde", "Bizim rolümüz"], rows: [
        ["Mimari ve iç mimari proje", "İç mimar", "Armatür, priz, menfez ve cihaz noktalarını projeyle birlikte netleştiririz"],
        ["Dekorasyon, mobilya ve ince işler", "İşveren ya da iç mimarın yüklenicisi", "İş sırasını ve tesisat noktalarını onlarla koordine ederiz"],
        ["Elektrik ve mekanik proje ve uygulama", "MBO Yapı Sistem", "Proje, uygulama yönetimi, test ve devreye alma"],
        ["Mutfak yerleşimi ve cihaz listesi", "Mutfak tasarımcısı ya da işveren", "Cihaz listesine göre güç, su, gider ve egzoz bağlantıları"],
        ["Davlumbaz ve ekoloji ünitesinin üretimi ve kurulumu", "Uzman imalatçı", "Projelendirme, entegrasyon ve testler"],
        ["Bina ya da mal sahibinin teknik şartları", "Bina yönetimi ya da mal sahibi", "Proje ve uygulamayı bu şartlara göre hazırlarız"],
        ["Resmi başvuruya girecek projelerin imzası", "Yetkili müellif mühendisler", "Hazırlık ve koordinasyon"],
      ] },
      { t: "h2", x: "Nasıl çalışıyoruz" },
      { t: "ol", x: [
        "**Keşif:** mekân yerinde incelenir: bağlantı gücü, mevcut pano ve tesisat, klima dış ünitesi ve egzoz çıkışı için uygun yerler, bina ya da mal sahibinin teknik şartları. Teslim: keşif notu ve eksik bilgi listesi.",
        "**Proje:** iç mimari projeye ve cihaz listesine göre elektrik ve mekanik uygulama projeleri hazırlanır; yerleşim iç mimarla birlikte netleşir. Teslim: uygulama projeleri, yük listesi ve malzeme listesi.",
        "**Plan ve onay:** iş programı açılış tarihine göre geriye doğru kurulur; malzeme onayları ve proje onayı için gereken teknik dokümanlar hazırlanır. Teslim: iş programı, malzeme onay dosyası ve teknik doküman seti.",
        "**Uygulama ve koordinasyon:** uygulamayı küçük işlerde kendi ekibimizle, büyük işlerde alt yüklenicilerle yapar ve yönetiriz; dekorasyon yüklenicisiyle iş sırası birlikte planlanır, tavan ve duvar kapanmadan tesisat kontrol edilir. Teslim: kapatma öncesi kontrol kayıtları ve saha notları.",
        "**Test ve devreye alma:** izolasyon, süreklilik ve döngü empedansı ölçümleri; aydınlatma ve klima ayarları; mutfak egzozu ve ekoloji ünitesinin fonksiyon testleri; data hatlarında kablo sertifikasyon testi. Teslim: ölçüm ve test kayıtları, açık madde listesi.",
        "**İşletmeye teslim:** as-built çizimler, pano şemaları ve kullanım notları teslim edilir; isteğe bağlı olarak periyodik bakım ve panoların yük altında termal kamerayla kontrolü planlanır. Teslim: teslim dosyası.",
      ] },
      { t: "h2", x: "Teslim dosyası" },
      { t: "ul", x: [
        "Elektrik ve mekanik uygulama projeleri ve as-built çizimler",
        "Pano tek hat şeması ve etiketli devre listesi",
        "Ölçüm ve test kayıtları; data hatlarının kablo sertifikasyon raporu",
        "Klima, havalandırma ve mutfak egzozunun devreye alma kayıtları",
        "Malzeme listesi ve üretici dokümanları",
        "Açık madde listesi ve kapanış kaydı",
      ] },
      { t: "h2", x: "Sizden beklediklerimiz" },
      { t: "ul", x: [
        "Mimari ve iç mimari proje: yerleşim, tavan ve aydınlatma planı",
        "Cihaz listesi: güç, faz ve bağlantı bilgisiyle; restoran ve kafede mutfak cihaz listesi",
        "Bina ya da mal sahibinin teknik şartları ve mekânın teslim durumu",
        "Hedef açılış tarihi; iç mimar ve dekorasyon yüklenicisinin iletişim bilgisi",
      ] },
      { t: "h2", x: "Kapsam dışı" },
      { t: "ul", x: [
        "Dekorasyon, mobilya ve ince işlerin imalatı ve uygulaması",
        "Mimari, iç mimari ve mutfak ekipman tasarımı",
        "Davlumbaz ve ekoloji ünitesinin üretimi ve kurulumu (uzman imalatçıda)",
        "Doğalgaz iç tesisatı (dağıtım şirketinin yetkilendirdiği firmalarca yapılır); cihaz bağlantısını ve gaz kesme entegrasyonunu koordine ederiz",
        "Proje imzası ve müelliflik",
      ] },
      { t: "h2", x: "Deneyim" },
      { t: "p", x: "MBO'nun kendi işleri arasında restoran ve kafe ile mağaza ve perakende fit-out projeleri var; müşteri adlarını izin olmadan paylaşmıyoruz. Bu işlerdeki ilkemiz, yerleşimi ve cihaz listesini proje başında netleştirmektir: sonradan eklenen tek bir cihaz pano gücünü ve hat düzenini değiştirebilir." },
    ],
    faq: [
      { q: "Dekorasyon ve mobilyayı da yapıyor musunuz?", a: "Hayır. Dekorasyon, mobilya ve ince işler işveren ya da iç mimarın yüklenicisindedir. Biz tesisat noktalarını ve iş sırasını onlarla koordine eder, elektrik ve mekanik tarafı yürütürüz." },
      { q: "Restoranımızın mutfağı da kapsamda mı?", a: "Evet. Mutfak cihazlarının elektrik ve mekanik bağlantıları, mutfak egzozu ve ekoloji ünitesi entegrasyonu kapsamdadır. Davlumbaz ve ekoloji ünitesi uzman imalatçılarca üretilir ve kurulur; projelendirme, entegrasyon ve testleri biz yönetiriz. Mutfak ağırlıklı projelerin ayrıntısı Endüstriyel Mutfak Projeleri sayfasındadır." },
      { q: "Açılış tarihimize yetişir mi?", a: "İş programını açılış tarihine göre geriye doğru kurarız. Süre mekânın durumuna, onaylara ve cihaz teslimlerine bağlıdır; keşiften sonra teklifte birlikte netleşir." },
      { q: "Devraldığımız mekânın tesisatını kullanabilir miyiz?", a: "Keşifte mevcut pano, hatlar ve mekanik tesisat incelenir; ölçümle kullanılabilecek kısımlar yenilenmesi gerekenlerden ayrılır. Kayıt yoksa önce mevcut durum tespiti öneririz." },
    ],
    related: [
      { label: "AVM Mağaza Projeleri", href: "/hizmetler/avm-magaza-projeleri/" },
      { label: "Endüstriyel Mutfak Projeleri", href: "/hizmetler/endustriyel-mutfak-projeleri/" },
      { label: "MEP Koordinasyon ve Teknik Ofis", href: "/hizmetler/mep-koordinasyon/" },
      { label: "Endüstriyel mutfak projesi kontrol listesi rehberi", href: "/dokuman-merkezi/endustriyel-mutfak-projesi/" },
      { label: "Ekoloji ünitesi rehberi", href: "/dokuman-merkezi/ekoloji-unitesi/" },
      { label: "Aydınlatma hesabı rehberi", href: "/dokuman-merkezi/aydinlatma-hesabi-luks-kelvin/" },
      { label: "Armatür çeşitleri rehberi", href: "/dokuman-merkezi/armatur-cesitleri/" },
    ],
    call: {
      text: "Bir mağaza, restoran ya da kafe açıyor ya da yeniliyorsanız bilgi ve teklif için bizimle iletişime geçebilirsiniz.",
      actions: [
        { label: "Keşif İste", href: "/kesif-iste/" },
        { label: "WhatsApp", href: "https://wa.me/905424747479" },
      ],
      note: "Mutfak ağırlıklı projelerde teklif iste: info@mboyapi.com, konu \"[TEKLIF-WEB] Endüstriyel Mutfak\".",
      noteHref: "mailto:info@mboyapi.com?subject=%5BTEKLIF-WEB%5D%20End%C3%BCstriyel%20Mutfak",
    },
  },

  {
    slug: "endustriyel-ekipman-yedek-parca",
    index: "08",
    title: "Endüstriyel Ekipman & Yedek Parça",
    pageTitle: "Kritik Ekipman Tedariki ve Yedek Parça Yönetimi",
    summary:
      "Tesislerin kesintisiz çalışması için kritik önem taşıyan otomasyon, mekanik ve elektrik şalt malzemelerinin doğru seçimini yapıyor ve tedarik sürecini yönetiyoruz.",
    lead:
      "Zamanın maliyet olduğu endüstriyel tesislerde ve ticari işletmelerde, kritik bileşenlerin arızalanması büyük operasyonel kayıplara yol açar. Tesisinizin kalbi olan elektromekanik ve otomasyon ekipmanlarının doğru analizini yapıyor, yurt içi ve yurt dışı tedarik seçeneklerimizle en doğru donanımı teslim sürelerini baştan netleştirerek sahaya ulaştırıyoruz.",
    points: [
      {
        term: "Mühendislik Destekli Seçim",
        text:
          "Sadece parça satışı değil; bozulan veya ömrünü tamamlayan sistemin yerine, güncel teknolojiye ve kapasiteye en uygun ürünün (Retrofit) mühendislik hesaplarıyla seçilmesi.",
      },
      {
        term: "Otomasyon ve Şalt Malzemeleri",
        text:
          "Kesiciler, frekans konvertörleri (sürücüler), BMS kontrolörleri ve sensör/valf gruplarında dünya markalarının (Siemens, Schneider, ABB vb.) tedariki.",
      },
      {
        term: "Hızlı Tedarik ve Lojistik",
        text:
          "Üretim hattının durmaması için kritik yedek parçaların planlanması ve sahaya zamanında teslim operasyonunun yönetilmesi.",
      },
    ],
  },

  {
    slug: "periyodik-bakim-tesis-isletmesi",
    index: "09",
    title: "Periyodik Bakım & Tesis İşletmesi",
    pageTitle: "Tesis Yönetimi ve Önleyici Periyodik Bakım",
    summary:
      "Sistemlerde performansın ölçümle izlenmesi ve korunması için proaktif önleyici bakım, iyileştirme (Capex) çalışmaları yapıyor ve profesyonel teknik işletme hizmeti sunuyoruz.",
    lead:
      "Kurulan sistemlerin yatırım ömrünü uzatmak ve performansın ölçümle izlenmesi ve korunmasını sağlamak, en az doğru projelendirme kadar önemlidir. MBO Yapı Sistem, binalarınızın “nefes almaya” devam etmesi için arıza bekleyen değil, arızayı önleyen proaktif bir bakım ve işletme altyapısı sunar.",
    points: [
      {
        term: "Kestirimci ve Önleyici Bakım",
        text:
          "Chiller, AHU, UPS, Jeneratör ve pano sistemlerinin termal ölçümlerinin yapılması, aşınan parçaların arıza vermeden tespiti.",
      },
      {
        term: "Sistem Optimizasyonu (Retro-Commissioning)",
        text:
          "Mevcut binalarda zamanla azalan enerji verimliliğini artırmak için otomasyon senaryolarının güncellenmesi ve iyileştirme yatırımları (Capex) çıkarılması.",
      },
      {
        term: "Teknik İşletme",
        text:
          "Tesisinizin elektromekanik yönetiminin profesyonel ekiplerimiz tarafından, iş sağlığı ve güvenliği standartlarına uygun olarak yürütülmesi.",
      },
    ],
  },

  {
    slug: "ruhsat-projeleri",
    index: "10",
    title: "Ruhsat Projeleri",
    pageTitle: "Ruhsat Projeleri: Hazırlık ve Koordinasyon",
    seoTitle: "Elektrik, Mekanik ve Statik Ruhsat Projeleri – MBO Yapı",
    description:
      "Villa ve konut projelerinde elektrik, mekanik ve statik ruhsat projelerinin hazırlanması ve koordinasyonu: uygulamada sorun çıkarmayan kararlar.",
    summary:
      "Villa ve konut projelerinde elektrik, mekanik ve statik ruhsat projelerinin hazırlanması ve koordinasyonu: uygulamada sorun çıkarmayan kararlar.",
    lead:
      "Ruhsat projesi bir formalite değil, binanın nasıl yapılacağının ilk planıdır. Villa ve konut projelerinde elektrik, mekanik ve statik ruhsat projelerinin, ilgili meslek odasına kayıtlı yetkili müellif mühendislerle hazırlanmasını ve koordinasyonunu üstleniriz; projeleri müellifler imzalar. Mimari projeyle eş zamanlı çalışır, uygulamada mimariyi değiştirecek kararları ruhsat aşamasında netleştiririz.",
    points: [
      {
        term: "Elektrik ruhsat projesi",
        text: "Yük listesi, kurulu güç ve talep gücü; ana pano, sayaç ve jeneratör yeri.",
      },
      {
        term: "Mekanik ruhsat projesi",
        text: "Isı kaynağı ve teknik oda, havalandırma, sıhhi tesisat; şaft ve tesisat geçişleri.",
      },
      {
        term: "Statik ruhsat projesi",
        text: "Yetkili statik mühendisle koordineli.",
      },
      {
        term: "Koordinasyon",
        text: "Mimar ve proje ekibiyle disiplinler arası uyum, revizyonların takibi.",
      },
    ],
    decisions: {
      title: "Ruhsatta ezbere verilmeyecek 6 karar",
      items: [
        "Isı kaynağı ve teknik oda yeri",
        "Şaft ve tesisat geçişleri",
        "Ana pano, sayaç ve jeneratör yeri",
        "Kurulu güç ve talep gücü, güneş paneli dahil",
        "Havuz varsa makine dairesi",
        "Asma tavan kotları",
      ],
      note:
        "Bu kararlar ruhsatta geçiştirilirse uygulamada şaft, tavan ve teknik oda için mimari değişir. Ruhsat ile uygulama arasındaki fark büyürse iskân aşamasında sorun çıkabilir.",
    },
    steps: {
      title: "Nasıl çalışıyoruz",
      items: [
        { t: "İhtiyaç listesi", s: "Mimari projeyle birlikte elektrik ve mekanik ihtiyaçlar netleşir." },
        { t: "Ruhsat projeleri", s: "Elektrik, mekanik ve statik projeler yetkili müelliflerce hazırlanır; koordinasyonu biz yürütürüz." },
        { t: "Onay süreci", s: "Revizyonlar takip edilir." },
        { t: "İsteğe bağlı", s: "Uygulama projesi, uygulama ve devreye alma." },
      ],
    },
    quote: "Ruhsat Projeleri",
    related: [
      { label: "Ruhsat Öncesi Elektrik ve Mekanik İhtiyaç Listesi", href: "/dokuman-merkezi/ruhsat-oncesi-ihtiyac-listesi/" },
      { label: "Enerji Sürekliliği: yedek güç ve EV şarj altyapısı", href: "/sistemler/enerji-surekliligi/" },
    ],
    service: true,
  },

  {
    slug: "mep-koordinasyon",
    index: "11",
    title: "MEP Koordinasyon ve Teknik Ofis",
    pageTitle: "MEP Koordinasyon ve Teknik Ofis",
    seoTitle: "MEP Koordinasyon ve Teknik Ofis Hizmeti – MBO Yapı Sistem",
    description:
      "Elektrik, mekanik ve mimari projelerin koordinasyonu: çakışma kontrolü, tavan aplikasyonu, proje ve iş sırası, kapatma öncesi kontroller.",
    summary:
      "Elektrik, mekanik ve mimari projelerin koordinasyonu: çakışma kontrolü, tavan aplikasyonu, proje ve iş sırası, kapatma öncesi kontroller.",
    lead:
      "Elektrik, mekanik ve mimari projeler ayrı ayrı doğru olabilir ama sahaya birlikte çıktıklarında çakışabilir. MEP koordinasyonla tesisatların tavanda, şaftta ve teknik hacimlerde birbirine çarpmadan yerleşmesini, projelerin ve şantiye işlerinin doğru sırayla ilerlemesini sağlıyoruz.",
    blocks: [
      { t: "h2", x: "Kimler için" },
      { t: "ul", x: [
        "Müteahhitler ve yatırımcılar: konut, ofis, otel, AVM ve karma projeler",
        "Mimarlık ofisleri: tesisat projelerinin mimariyle eşzamanlı yürütülmesi",
        "Kiracı projeleri: AVM ve ofis içi tadilatlar (bkz. [[/hizmetler/avm-magaza-projeleri/|AVM Mağaza Projeleri]])",
      ] },
      { t: "h2", x: "Kapsam" },
      { t: "ul", x: [
        "Koordineli tesisat planları ve kritik kesitler",
        "Çakışma kontrolü (kombine plan ve kritik kesitler) ve çözüm toplantıları",
        "Tavan aplikasyon planı",
        "Elektrik-mimari yerleşim ve yükseklik tabloları",
        "Proje takvimi, bilgi akışı ve revizyon yönetimi",
        "İmalat çizimlerinin kontrolü",
        "Şantiye iş programı ve kapatma öncesi kontrol planı",
        "Test, devreye alma ve as-built yönetimi",
      ] },
      { t: "p", x: "**Süreç:** Proje setinin incelenmesi → koordinasyon planı ve öncelik kuralı → çakışma kontrolü ve toplantılar → onaylı koordineli set → sahada aplikasyon ve kapatma öncesi kontroller → test, devreye alma ve as-built." },
      { t: "h2", x: "Neden MBO" },
      { t: "ul", x: [
        "Kurucumuz Mehmet Bilal Oktay; Metropol İstanbul'da teknik ofis ve saha koordinasyonunda, Emaar Square'de uygulama ve devreye almada teknik sorumlulukla, Zorlu Center'da keşif, metraj, dizayn ve saha yönlendirmesinde görev aldı",
        "Mühendislik kadromuz Metropol İstanbul AVM ve rezidans kompleksinde teknik ofis ve saha koordinasyonunda, Zorlu Center karma kullanım projesinde keşif, metraj, dizayn ve saha yönlendirmesinde görev aldı",
        "Elektrik, zayıf akım, otomasyon ve mekanik bilgisini aynı masada birleştiriyoruz",
        "Koordinasyonu kağıtta bırakmıyor, sahada kapatma öncesi kontrollerle takip ediyoruz",
      ] },
    ],
    faq: [
      { q: "BIM (3B model) şart mı?", a: "Büyük projelerde 3B model çakışma kontrolünü hızlandırır. Küçük ve orta projelerde kombine planlar ve kritik kesitlerle de etkili koordinasyon yapılır." },
      { q: "Projeleri başka ofisler çizdiyse koordinasyon yapar mısınız?", a: "Evet. Mevcut proje ekiplerinin çizimleri üzerinden koordinasyon, kontrol ve revizyon takibi yapılır." },
      { q: "Sahada da yer alıyor musunuz?", a: "Aplikasyon, kapatma öncesi kontroller, test ve devreye alma yönetimiyle sahada da yer alırız." },
    ],
    quote: "MEP Koordinasyon",
    quoteHeading: "Projeniz için bilgi ve teklif",
    related: [
      { label: "Elektrik-Mekanik Koordinasyon Nedir? Ne Yapılmalı?", href: "/dokuman-merkezi/elektrik-mekanik-koordinasyon/" },
      { label: "Elektrik-Mimari Koordinasyon: Priz, Armatür ve Pano Yeri", href: "/dokuman-merkezi/elektrik-mimari-koordinasyon/" },
      { label: "Tavan Aplikasyonu Nedir? Asma Tavanda Koordinasyon", href: "/dokuman-merkezi/tavan-aplikasyonu/" },
      { label: "Proje Sırası: Mimari, Elektrik ve Mekanik Hangi Sırayla?", href: "/dokuman-merkezi/proje-sirasi/" },
      { label: "Şantiyede İş Sırası: Kaba İnşaattan Teslime MEP İşleri", href: "/dokuman-merkezi/santiye-is-sirasi/" },
      { label: "AVM'de Mağaza Projesi: Teslimden Açılışa Koordinasyon", href: "/dokuman-merkezi/avm-magaza-koordinasyonu/" },
      { label: "Dekorasyon Şartnamesi Nedir? AVM Kiracı Kriterleri", href: "/dokuman-merkezi/dekorasyon-sartnamesi/" },
      { label: "Endüstriyel Mutfak Projeleri", href: "/hizmetler/endustriyel-mutfak-projeleri/" },
    ],
    service: true,
  },

  {
    slug: "avm-magaza-projeleri",
    index: "12",
    title: "AVM Mağaza Projeleri",
    pageTitle: "AVM Mağaza Projeleri",
    seoTitle: "AVM Mağaza Projeleri: MEP Proje ve Koordinasyon – MBO",
    description:
      "AVM'de mağaza açılışı için elektrik, mekanik, yangın ve zayıf akım projeleri; dekorasyon şartnamesine uygun onay, uygulama ve test koordinasyonu.",
    summary:
      "AVM'de mağaza açılışı için elektrik, mekanik, yangın ve zayıf akım projeleri; dekorasyon şartnamesine uygun onay, uygulama ve test koordinasyonu.",
    lead:
      "AVM'de mağaza açmak, mağazanın tasarımı kadar AVM'nin kurallarına uyum demektir. Elektrik, mekanik, yangın algılama ve zayıf akım projelerinizi dekorasyon şartnamesine göre hazırlıyor, AVM onay sürecini yürütüyor, uygulamayı ve entegrasyon testlerini açılışa kadar koordine ediyoruz.",
    blocks: [
      { t: "h2", x: "Kimler için" },
      { t: "ul", x: [
        "AVM'de yeni mağaza açan ya da mağazasını yenileyen markalar",
        "Kiracı mimarları ve dekorasyon firmaları",
        "MEP konularında destek isteyen AVM yönetimleri",
      ] },
      { t: "h2", x: "Kapsam" },
      { t: "ul", x: [
        "Dekorasyon şartnamesinin teknik incelemesi; bağlantı gücü ve soğutma kontrolü",
        "Elektrik ve aydınlatma projeleri; aydınlatma senaryoları",
        "Mekanik projeler: iklimlendirme, taze hava ve egzoz bağlantıları",
        "Yangın algılama ve sprinkler bağlantıları; AVM yangın paneline entegrasyonun koordinasyonu",
        "Zayıf akım: data, CCTV, acil anons hoparlörleri, müzik susturma",
        "AVM onay süreci, çalışma izinleri ve şantiye koordinasyonu",
        "Uygulama, testler ve kabul dosyası (as-built, raporlar, belgeler)",
        "Açılış sonrası periyodik bakım",
      ] },
      { t: "p", x: "**Süreç:** Ön görüşme ve şartname incelemesi → teslim alma tespiti → MEP projeleri ve AVM onayı → uygulama ve koordinasyon → entegrasyon ve testler → kabul ve açılış." },
      { t: "h2", x: "Neden MBO" },
      { t: "ul", x: [
        "Kurucumuz Mehmet Bilal Oktay; Metropol İstanbul'da teknik ofis ve saha koordinasyonunda, Emaar Square'de uygulama ve devreye almada teknik sorumlulukla, Zorlu Center'da keşif, metraj, dizayn ve saha yönlendirmesinde görev aldı",
        "AVM yönetiminin beklediği belge ve test düzenini baştan kuruyoruz",
        "Yangın, anons ve BMS entegrasyonunu takvimin başına alıyoruz",
        "Mimari ekip ve dekorasyon uygulayıcısıyla tek koordinasyon noktası oluyoruz",
      ] },
    ],
    faq: [
      { q: "Dekorasyon uygulamasını da yapıyor musunuz?", a: "Mimari tasarım ve dekorasyon uygulaması kiracının mimarı ve uygulayıcısındadır; biz MEP proje, uygulama ve AVM koordinasyonunu yürütürüz. Resmi başvuruya girecek projeler yetkili müellif mühendislerce imzalanır." },
      { q: "AVM yangın paneline bağlantıyı kim yapar?", a: "Birçok AVM'de panel programlamasını AVM'nin yetkili firması yapar; bu işin takvimini, hazırlığını ve testini biz koordine ederiz." },
      { q: "Mağaza açılışı ne kadar sürer?", a: "Alana, onay sürelerine ve AVM programına göre değişir; örnek bir takvim [[/dokuman-merkezi/avm-magaza-koordinasyonu/|Rehber 38]]'de yer alır." },
    ],
    quote: "AVM Mağaza Projeleri",
    quoteHeading: "Mağaza projeniz için bilgi ve teklif",
    related: [
      { label: "Dekorasyon Şartnamesi Nedir? AVM Kiracı Kriterleri", href: "/dokuman-merkezi/dekorasyon-sartnamesi/" },
      { label: "AVM'de Mağaza Projesi: Teslimden Açılışa Koordinasyon", href: "/dokuman-merkezi/avm-magaza-koordinasyonu/" },
      { label: "Yangın Algılama Senaryosu: Alarmdan Tahliyeye Adımlar", href: "/dokuman-merkezi/yangin-algilama-senaryosu/" },
      { label: "Yangın Matrisi Nedir? Sebep-Sonuç Tablosu Nasıl Hazırlanır?", href: "/dokuman-merkezi/yangin-matrisi/" },
      { label: "Seslendirme ve Acil Anons: Müzik, Mikrofon ve Amfi Seçimi", href: "/dokuman-merkezi/seslendirme-ve-acil-anons/" },
      { label: "Aydınlatma Senaryoları: AVM, Mağaza, Ofis ve Villa", href: "/dokuman-merkezi/aydinlatma-senaryolari/" },
      { label: "Aydınlatma Şartnamesi ve Yapım Tarifi Nasıl Yazılır?", href: "/dokuman-merkezi/aydinlatma-sartnamesi/" },
      { label: "Endüstriyel Mutfak Projeleri", href: "/hizmetler/endustriyel-mutfak-projeleri/" },
    ],
    service: true,
  },

  {
    slug: "endustriyel-mutfak-projeleri",
    index: "13",
    title: "Endüstriyel Mutfak Projeleri",
    pageTitle: "Endüstriyel Mutfak Projeleri",
    seoTitle: "Endüstriyel Mutfak Projeleri – MBO Yapı Sistem",
    description:
      "Endüstriyel mutfak elektrik ve mekanik projesi: davlumbaz ve egzoz, ekoloji ünitesi, söndürme ve gaz güvenliği, itfaiye süreci, bakım.",
    summary:
      "Endüstriyel mutfak elektrik ve mekanik projesi: davlumbaz ve egzoz, ekoloji ünitesi, söndürme ve gaz güvenliği, itfaiye süreci, bakım.",
    lead:
      "Restoran, otel ve yemekhane mutfaklarında elektrik ve mekanik projeyi, davlumbaz-egzoz sistemini, söndürme ve gaz güvenliğini tek elden koordine ediyoruz. Hedef: ilk denetimde eksiksiz, işletmede dumansız ve bakımı planlı bir mutfak.",
    blocks: [
      { t: "h2", x: "Kapsam" },
      { t: "ul", x: [
        "Elektrik: cihaz güç listesi ve eşzamanlılık, mutfak panosu, cihaz bağlantıları, aydınlatma",
        "Mekanik: davlumbaz tipi ve debisi, taze hava dengesi, temizlenebilir kanal, gaz tesisatı koordinasyonu, yağ ayırıcı",
        "Entegrasyon: ekoloji ünitesi ve söndürme sistemi için gaz ve elektrik kesme, yangın alarm bağlantısı, fark basınç izleme",
        "Belgeler: itfaiye ve bina şartnamesi kontrol listesi, test tutanakları, as-built",
        "İşletme: filtre, ekoloji ünitesi, kanal kontrolü ve söndürme servisi için bakım takvimi",
      ] },
      { t: "p", x: "**Kapsam dışı:** Davlumbaz, ekoloji ünitesi ve söndürme sistemi uzman imalatçı ve yetkili firmalarca üretilir ve kurulur; projelendirme, entegrasyon ve kabul testlerini biz yönetiriz. Mutfak ekipman tasarımı mutfak tasarımcısındadır. Resmi başvuruya girecek projeler yetkili müellif mühendislerce imzalanır." },
      { t: "h2", x: "Süreç" },
      { t: "ol", x: [
        "Keşif: bina ve AVM şartnamesi, itfaiye gereklilikleri",
        "Proje girdileri: ekipman planı ve cihaz listesi",
        "Elektrik ve mekanik proje, disiplinler arası koordinasyon",
        "Uygulama kontrolü ve kapatma öncesi kontroller",
        "Testler: debi ve basınç farkı, söndürme fonksiyon testi, gaz kabulü",
        "Teslim: as-built ve bakım takvimi",
      ] },
      { t: "p", x: "**Deneyim:** Kurucumuz Mehmet Bilal Oktay; Metropol İstanbul'da teknik ofis ve saha koordinasyonunda, Emaar Square'de uygulama ve devreye almada teknik sorumlulukla, Zorlu Center'da keşif, metraj, dizayn ve saha yönlendirmesinde görev aldı." },
    ],
    faq: [
      { q: "Ekoloji ünitesi zorunlu mu?", a: "Koku Oluşturan Emisyonların Kontrolü Hakkında Yönetmelik işletmeye kokuyu önleme ve şikâyette ek tedbir alma yükümlülüğü verir; AVM ve bina şartnameleri çoğunlukla ekoloji ünitesi ister. Ayrıntı: [[/dokuman-merkezi/ekoloji-unitesi/|Rehber 46]]." },
      { q: "Kanal ne sıklıkla temizlenir?", a: "NFPA 96, katı yakıtta aylık, yoğun pişirmede 3 ayda bir, orta yoğunlukta 6 ayda bir, düşük yoğunlukta yılda bir kontrol ister. Ayrıntı: [[/dokuman-merkezi/davlumbaz-kanal-temizligi/|Rehber 47]]." },
      { q: "İtfaiye raporu kimden istenir?", a: "Otuz kişiden fazla çalışanı olan işyerleri ve konaklama yerleri rapor alır; AVM gibi çok işyerli binalarda raporu bina yönetimi alır. Ayrıntı: [[/dokuman-merkezi/mutfak-itfaiye-sureci/|Rehber 50]]." },
    ],
    quote: "Endüstriyel Mutfak",
    related: [
      { label: "Endüstriyel Mutfak Projesi: Mimari, Elektrik ve Mekanik Kontrol Listesi", href: "/dokuman-merkezi/endustriyel-mutfak-projesi/" },
      { label: "Davlumbaz Çeşitleri: Seçim ve Egzoz Debisi Hesabı", href: "/dokuman-merkezi/davlumbaz-cesitleri/" },
      { label: "Ekoloji Ünitesi Nedir? Filtre Çeşitleri, Yasal Çerçeve ve Bakım", href: "/dokuman-merkezi/ekoloji-unitesi/" },
      { label: "Davlumbaz ve Kanal Temizliği: Ne Sıklıkla, Nasıl Yapılır?", href: "/dokuman-merkezi/davlumbaz-kanal-temizligi/" },
      { label: "Davlumbaz Söndürme Sistemi Nedir? Islak Kimyasal, Gaz ve Elektrik Kesme", href: "/dokuman-merkezi/davlumbaz-sondurme-sistemi/" },
      { label: "Yağ Ayırıcı (Yağ Tutucu) Nedir? Boyut Hesabı ve Bakım", href: "/dokuman-merkezi/yag-ayirici-secimi/" },
      { label: "Endüstriyel Mutfakta İtfaiye Süreci: Ruhsat Öncesi Kontrol Listesi", href: "/dokuman-merkezi/mutfak-itfaiye-sureci/" },
      { label: "AVM'de Mağaza Projesi: Teslimden Açılışa Koordinasyon", href: "/dokuman-merkezi/avm-magaza-koordinasyonu/" },
      { label: "AVM Mağaza Projeleri", href: "/hizmetler/avm-magaza-projeleri/" },
      { label: "MEP Koordinasyon ve Teknik Ofis", href: "/hizmetler/mep-koordinasyon/" },
    ],
    service: true,
  },

  {
    slug: "as-built-projeleri",
    index: "14",
    title: "As-Built ve Mevcut Durum Projeleri",
    pageTitle: "As-Built ve Mevcut Durum Projeleri",
    seoTitle: "As-Built ve Mevcut Durum Projeleri – MBO Yapı Sistem",
    description:
      "Eski binalarda elektrik, mekanik ve zayıf akım as-built: yerinde tespit, mevcut durum projesi, tek hat şeması, ölçüm ve uygunsuzluk raporu.",
    summary:
      "Eski binalarda elektrik, mekanik ve zayıf akım as-built: yerinde tespit, mevcut durum projesi, tek hat şeması, ölçüm ve uygunsuzluk raporu.",
    lead:
      "Projesi olmayan ya da projesi güncel olmayan binalarda elektrik, mekanik ve zayıf akım tesisatını yerinde tespit ediyor, ölçüyor ve güncel projeye dönüştürüyoruz. Tadilat, periyodik kontrol, itfaiye denetimi, satın alma ve bakım devri için güvenilir bir başlangıç noktası.",
    blocks: [
      { t: "h2", x: "Kimler için" },
      { t: "ul", x: [
        "Tadilat ya da kullanım değişikliği planlayan bina sahipleri ve işletmeler",
        "Periyodik kontrol ve itfaiye denetimine hazırlanan işyerleri",
        "Bina satın alan ya da kiralayan şirketler (teknik inceleme)",
        "Bakımı devralan tesis yönetimleri ve işletme ekipleri",
      ] },
      { t: "h2", x: "Kapsam" },
      { t: "ul", x: [
        "Elektrik: pano envanteri, devre takibi, tek hat şeması, pano devre listeleri, ölçümler ve koruma uyum kontrolü",
        "Mekanik: ısıtma-soğutma, havalandırma, sıhhi ve yangın tesisatı rölövesi; debi ve sıcaklık ölçümüyle kapasite kontrolü",
        "Zayıf akım: yangın algılama, anons, CCTV, data ve kartlı geçişte saha, plan ve yazılım eşleştirmesi",
        "Rapor: ekipman envanteri, öncelik sıralı uygunsuzluk listesi, yenileme ve bakım önerisi",
      ] },
      { t: "p", x: "**Kapsam dışı:** Mimari rölöve ortak mimarla koordine edilir; statik değerlendirme bu hizmetin kapsamında değildir. Yasal periyodik kontrol raporu Bakanlığa kayıtlı yetkili kişilerce düzenlenir. Resmi başvuruya girecek projeler yetkili müellif mühendislerce imzalanır." },
      { t: "h2", x: "Süreç" },
      { t: "ol", x: [
        "Belge toplama ve keşif",
        "Erişim ve enerji kesme planı",
        "Yerinde tespit ve ölçüm",
        "Çizim ve şemalar",
        "Değerlendirme ve rapor",
        "Teslim ve güncelleme planı",
      ] },
      { t: "p", x: "**Teslim:** DWG ve PDF çizimler, tek hat ve prensip şemaları, ekipman ve cihaz listeleri, ölçüm raporları, uygunsuzluk listesi." },
      { t: "p", x: "**Deneyim:** Kurucumuz Mehmet Bilal Oktay; Metropol İstanbul'da teknik ofis ve saha koordinasyonunda, Emaar Square'de uygulama ve devreye almada teknik sorumlulukla, Zorlu Center'da keşif, metraj, dizayn ve saha yönlendirmesinde görev aldı." },
    ],
    faq: [
      { q: "Binanın hiç projesi yoksa as-built çıkarılabilir mi?", a: "Evet; tesisat yerinde tespit edilerek mevcut durum projesi çizilir. Mimari altlık yoksa rölöve ortak mimarla yapılır." },
      { q: "As-built ile rölöve farkı nedir?", a: "As-built, yapılan işin son durum projesidir; rölöve, bugünkü durumun yerinde ölçülerek çizilmesidir. Eski binalarda ikisi aynı hedefe gider: güncel ve doğru proje. Ayrıntı: [[/dokuman-merkezi/as-built-nedir/|Rehber 51]]." },
      { q: "Ölçüm de yapılıyor mu?", a: "As-built kapsamında tespit amaçlı ölçümler yapılır: topraklama, izolasyon, döngü empedansı, kaçak akım, termal kamera, debi ve sıcaklık. Ayrıntı: [[/dokuman-merkezi/elektrik-as-built/|Rehber 52]] ve [[/dokuman-merkezi/mekanik-as-built/|53]]." },
    ],
    quote: "As-Built ve Rölöve",
    related: [
      { label: "As-Built Nedir? Eski Binada Mevcut Durum Projesi Ne Zaman Gerekir?", href: "/dokuman-merkezi/as-built-nedir/" },
      { label: "Elektrik As-Built: Pano, Tek Hat Şeması ve Ölçümler", href: "/dokuman-merkezi/elektrik-as-built/" },
      { label: "Mekanik As-Built: Tesisat Rölövesi ve Kapasite Kontrolü", href: "/dokuman-merkezi/mekanik-as-built/" },
      { label: "Zayıf Akım As-Built: Yangın Algılama, Anons, CCTV ve Data", href: "/dokuman-merkezi/zayif-akim-as-built/" },
      { label: "Proje Sırası: Mimari, Elektrik ve Mekanik Hangi Sırayla?", href: "/dokuman-merkezi/proje-sirasi/" },
      { label: "Endüstriyel Mutfakta İtfaiye Süreci: Ruhsat Öncesi Kontrol Listesi", href: "/dokuman-merkezi/mutfak-itfaiye-sureci/" },
      { label: "MEP Koordinasyon ve Teknik Ofis", href: "/hizmetler/mep-koordinasyon/" },
    ],
    service: true,
  },

  {
    slug: "pcb-smt-dizgi",
    index: "15",
    title: "PCB/SMT Dizgi Koordinasyonu",
    pageTitle: "PCB/SMT Dizgi Koordinasyonu",
    seoTitle: "PCB/SMT Dizgi Koordinasyonu | MBO Yapı Sistem",
    description:
      "SMT dizgi, prototip ve seri üretim taleplerinde koordinasyon: talebi alır, Gerber ve BOM'u toplar, üretici firmadan teklif alır, teslimi takip ederiz.",
    summary:
      "SMT dizgi, prototip ve seri üretim taleplerinde koordinasyon: talebi alır, Gerber ve BOM'u toplar, üretici firmadan teklif alır, teslimi takip ederiz.",
    lead:
      "Elektronik kart ihtiyaçlarında SMT dizgi, prototip ve seri üretim taleplerinin koordinasyonunu yürütüyoruz. Talebi alır, Gerber ve BOM'u toplar, üretici firmadan teklif alır ve teslimi takip ederiz. Üretim, üretici firmanın SMT hattında yapılır.",
    blocks: [
      { t: "h2", x: "Kapsam" },
      { t: "ul", x: [
        "SMT dizgi (PCB montajı): yüzey montaj bileşenlerinin karta dizilmesi",
        "Prototip üretim: az adetli deneme kartları",
        "OEM ve seri üretim: tasarımınıza göre adetli üretim",
        "Komponent tedariki: malzeme listesindeki (BOM) bileşenlerin temini",
      ] },
      { t: "h2", x: "Süreç" },
      { t: "ol", x: [
        "Talep: Ürün, adet ve ihtiyaç tarihi bilgisi alınır.",
        "Dosyalar: Gerber ve BOM dosyaları toplanır; eksikler birlikte tamamlanır.",
        "Teklif: Üretici firmadan teklif alınır ve size iletilir.",
        "Üretim: Üretim, üretici firmanın SMT hattında yapılır.",
        "Takip ve teslim: Üretim ve teslim süreci takip edilir, size düzenli bilgi verilir.",
      ] },
      { t: "h2", x: "Teklif için gereken bilgiler" },
      { t: "ul", x: [
        "Gerber dosyaları",
        "Malzeme listesi (BOM)",
        "Adet: prototip mi, seri üretim mi",
        "Komponent tedarikinin kapsama girip girmediği",
        "İhtiyaç tarihi",
      ] },
    ],
    faq: [
      { q: "Kartları siz mi üretiyorsunuz?", a: "Hayır. Üretici değiliz; PCB/SMT dizgi koordinasyonu yapıyoruz. Talebi alır, Gerber ve BOM'u toplar, üretici firmadan teklif alır ve teslimi takip ederiz." },
      { q: "Prototip ve az adetli iş alıyor musunuz?", a: "Evet, prototip üretim kapsamdadır; adet ve takvim teklif aşamasında netleşir." },
      { q: "Komponentleri kim temin ediyor?", a: "Malzeme listesindeki (BOM) bileşenlerin tedariki kapsamdadır; tedarik düzeni teklifte netleşir." },
      { q: "Teklif için hangi dosyalar gerekir?", a: "Gerber dosyaları ve malzeme listesi (BOM) başlangıç için yeterlidir; adet ve ihtiyaç tarihi teklifi netleştirir." },
    ],
    call: {
      text: "Elektronik kart ihtiyacınız için bilgi ve teklif almak isterseniz bizimle iletişime geçebilirsiniz.",
      actions: [
        { label: "Teklif iste", href: "mailto:info@mboyapi.com?subject=%5BTEKLIF-WEB%5D%20PCB%2FSMT" },
        { label: "WhatsApp", href: "https://wa.me/905424747479" },
        { label: "Telefon", href: "tel:+905424747479" },
      ],
    },
    service: true,
  },
];

// Her hizmet sayfasının altında tekrarlanan kapanış — mevcut sitedeki metin.
export const serviceClosing = {
  title: "Neden MBO Yapı Sistem?",
  text:
    "Sadece kurulum yapmıyor, projenin devreye alma (commissioning) ve işletme aşamasında yaşanabilecek krizleri öngörerek, şantiye ve bakım dostu “uygulanabilir” mühendislik üretiyoruz.",
};
