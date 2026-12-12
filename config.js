/* =====================================================================
   PROFİL AYARLARI — sitedeki bütün içerik buradan gelir.
   Sadece bu dosyayı düzenlemen yeterli.
   ===================================================================== */
window.PROFIL = {
  ad: "Veli",
  soyad: "ERSÖZ",
  unvan: "Biyomedikal Mühendisi",
  // Hero'da sırayla yazılan satırlar
  roller: [
    "Biyomedikal Mühendisi",
    "Kendi otomasyon araçlarımı geliştiriyorum",
  ],
  ozet: "Hastanede sahada gördüğüm tekrar eden işleri yazılımla otomatikleştiriyorum. Bakım platformundan portal atama botuna, kendi kullandığım araçları geliştirip ekiple birlikte kullanıyorum. Şimdi bu deneyimi yapay zeka ile birleştirip AI Engineer olarak büyütmek istiyorum.",
  konum: "Kocaeli · Ankara",
  durum: "AI Engineer pozisyonlarına açığım",
  istatistik: [
    { sayi: 3, etiket: "sahada kullanılan yazılım" },
    { sayi: 2, etiket: "yapay zeka projesi" },
    { sayi: 3, etiket: "dilde kod: Python, C++, C#" },
  ],
  hakkimda: [
    "Ben Veli. Kocaeli Üniversitesi <strong>Biyomedikal Mühendisliği</strong> mezunuyum ve <strong>Bilişim Sistemleri Mühendisliği</strong> yüksek lisansına devam ediyorum.",
    "Kocaeli Şehir Hastanesi'nde klinik mühendislik ekibinde tıbbi cihazların bakım, onarım ve kalibrasyonu üzerinde çalışıyorum. Bu sırada elle yapılan işleri fark edip <strong>otomasyon araçları</strong> yazdım: portal atamalarını otomatikleştiren bir masaüstü bot, sahada çalışan bir bakım platformu ve CI/CD ile dağıtılan bir Android uygulaması.",
    "Lisans projelerimde <strong>açıklanabilir yapay zeka (XAI)</strong> ile deri kanseri tespiti ve <strong>EKG/EMG sinyalleriyle</strong> el hareketi sınıflandırması yaptım. Hedefim: gerçek iş süreçlerini anlayan ve onları yapay zeka ile otomatikleştiren bir AI Engineer olmak.",
  ],
  etiketler: ["Python", "PyTorch", "Explainable AI", "Otomasyon", "Chrome DevTools", "GitHub Actions", "Biyomedikal", "C++ / C#"],
  alinti: "Elle iki kez yaptığın işi üçüncüde otomatikleştir.",

  yetenekler: [
    { baslik: "Yapay zeka & ML", ogeler: ["PyTorch / torchvision", "Grad-CAM, LIME (XAI)", "Görüntü sınıflandırma", "EKG / EMG sinyal işleme", "scikit-learn, Pandas, NumPy", "Streamlit"] },
    { baslik: "Otomasyon", ogeler: ["Web portal otomasyonu", "Chrome DevTools Protocol", "Önizleme (dry-run) modlu botlar", "Python masaüstü araçları (.exe)", "Veritabanı ve evrak süreçleri", "UTS kayıt işlemleri"] },
    { baslik: "Yazılım & dağıtım", ogeler: ["Python web uygulaması", "PythonAnywhere", "Android (WebView)", "GitHub Actions ile derleme + imzalama", "Uygulama içi güncelleme", "C++ / C# / C (mikrodenetleyici)"] },
    { baslik: "Mühendislik & diğer", ogeler: ["Tıbbi cihaz bakım / kalibrasyon", "Fujifilm endoskopi eğitimi", "SolidWorks, Blender 3D", "Süreç yönetimi", "İngilizce (B2)", "Ekip ve proje yönetimi (IEEE)"] },
  ],

  // video: YouTube linki (ör. https://youtu.be/XXXX) ya da repodaki dosya (ör. "videolar/atama.mp4"). Boşsa düğme çıkmaz.
  projeler: [
    { tur: "Otomasyon", baslik: "VelarityAtama", aciklama: "Hastane portalındaki görev atamalarını otomatikleştiren masaüstü aracı. Chrome DevTools üzerinden çalışıyor; gerçek kayıt yazmadan sonucu gösteren önizleme modu ile güvenli test sağlıyor.", teknolojiler: ["Python", "Chrome DevTools", ".exe"], kod: "", link: "", video: "videolar/velarity-atama.mp4" },
    { tur: "Web platformu", baslik: "Velarity", aciklama: "Cihaz bakım ve teknik servis süreçlerini tek yerde toplayan platform. Mobilde ana ekrana eklenebilen arayüzüyle sahada kullanılıyor.", teknolojiler: ["Python", "PythonAnywhere", "Mobil web"], kod: "", link: "", video: "videolar/velarity.mp4" },
    { tur: "Mobil · CI/CD", baslik: "KSH Cep", aciklama: "Portal işlemlerini mobilde yapmaya yarayan Android uygulaması. GitHub Actions ile otomatik derleniyor, imzalanıyor ve uygulama içinden güncelleniyor.", teknolojiler: ["Android", "WebView", "GitHub Actions"], kod: "", link: "", video: "videolar/ksh-cep.mp4" },
    { tur: "Explainable AI", baslik: "Deri kanseri tespiti (XAI)", aciklama: "Dermoskopi görüntülerinden deri kanseri sınıflandırması. Modelin kararı Grad-CAM ve LIME ile görselleştirilerek hekim için açıklanabilir hale getirildi.", teknolojiler: ["PyTorch", "Grad-CAM", "LIME", "Streamlit"], kod: "https://github.com/Velarity/BitirmeB", link: "" },
    { tur: "Sinyal işleme · ML", baslik: "EKG/EMG ile el hareketi sınıflandırma", aciklama: "Biyolojik sinyallerden öznitelik çıkarıp el hareketlerini sınıflandıran lisans projesi.", teknolojiler: ["Python", "Sinyal işleme", "Makine öğrenmesi"], kod: "", link: "" },
    { tur: "Sosyal etki", baslik: "Gokido akıllı baston", aciklama: "Görme engelli bireyler için akıllı baston geliştiren girişimde, sponsor firmayla ücretsiz bastonlar üretip deprem bölgesindeki ailelere dağıttık.", teknolojiler: ["Donanım", "Biyomedikal"], kod: "", link: "" },
  ],

  deneyim: [
    { tarih: "Biyomedikal Mühendisi", baslik: "Uniarch Klinik Mühendislik", yer: "Kocaeli Şehir Hastanesi (GE Healthcare bünyesi)", aciklama: "Tıbbi cihazların tamir, bakım ve kalibrasyonu. Süreç yönetimi, UTS, veritabanı ve evrak işlemleri. Ekibin elle yaptığı portal işleri için otomasyon araçları geliştirdim." },
    { tarih: "Biyomedikal Mühendisliği", baslik: "Prometheus Mühendislik A.Ş.", yer: "Medikal estetik cihazlar", aciklama: "Lazer epilasyon, IPL ve benzeri cihazların bakım, satış ve tamir süreçleri." },
    { tarih: "Part-time", baslik: "Mavi Giyim San. ve Tic. A.Ş.", yer: "Satış", aciklama: "Müşteri ilişkileri, müşteri memnuniyeti ve ikna becerileri." },
    { tarih: "2023 — 2024", baslik: "Genel Sekreter, KOK Projesi Sorumlusu", yer: "IEEE KOU Student Branch", aciklama: "Kardeş öğrenci kolları projesini yürüttüm; etkinlik yönetimi, liderlik ve takım çalışması." },
    { tarih: "2026 —", baslik: "Bilişim Sistemleri Mühendisliği (Yüksek Lisans)", yer: "Kocaeli Üniversitesi", aciklama: "" },
    { tarih: "2020 — 2025", baslik: "Biyomedikal Mühendisliği (Lisans)", yer: "Kocaeli Üniversitesi", aciklama: "Bitirme: açıklanabilir yapay zeka destekli deri kanseri tespiti." },
  ],

  iletisim: {
    eposta: "veliersozkou@gmail.com",
    github: "https://github.com/Velarity",
    linkedin: "", // LinkedIn adresini buraya yaz
    cv: "", // örn. "cv.pdf"
  },
};
