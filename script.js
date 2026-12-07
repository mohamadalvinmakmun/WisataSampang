document.addEventListener('DOMContentLoaded', function () {
    const isDetailPage = Boolean(document.querySelector('.detail-page'));
    const pathPrefix = isDetailPage ? '../' : '';
    const STORAGE_KEY = 'wisatasampang_plan_v1';
    const LANG_KEY = 'wisatasampang_lang_v1';

    const MADURA_LOGO_SVG = `
        <svg viewBox="0 0 86 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 17c1-5 6-8 13-9l8 1-1 15-6 2c-5 0-11-2-14-9z" fill="#e6dfd3" stroke="#1a1716" stroke-width="1.2"/>
            <path d="M26 9l18-1-2 17-7 2-10-3 1-15z" fill="#b91c1c" stroke="#1a1716" stroke-width="1.2"/>
            <path d="M44 8l14 1-1 18-7 2-8-4 2-17z" fill="#e6dfd3" stroke="#1a1716" stroke-width="1.2"/>
            <path d="M58 9c7-2 16-2 22 3 2 2 2 5-1 7-4 2-9 2-13 5l-9 3 1-18z" fill="#e6dfd3" stroke="#1a1716" stroke-width="1.2"/>
            <circle cx="34" cy="30" r="1.6" fill="#b91c1c"/>
            <ellipse cx="75" cy="24" rx="3.2" ry="1.3" fill="#e6dfd3" stroke="#1a1716" stroke-width="0.9"/>
            <circle cx="35" cy="18" r="2.3" fill="#ffffff" stroke="#1a1716" stroke-width="1"/>
        </svg>
    `;

    // Katalog lengkap 24 destinasi, kuliner, dan situs sejarah
    const CATALOG = [
        { path: 'wisata/pantaicamplong.html', group: 'Wisata', tag: 'Pantai', title: 'Pantai Camplong', loc: 'Camplong', img: 'https://nativeindonesia.com/foto/2024/03/pantai-camplong-sampang.jpg' },
        { path: 'wisata/airterjuntoroan.html', group: 'Wisata', tag: 'Alam', title: 'Air Terjun Toroan', loc: 'Banyuates', img: 'https://img.inews.co.id/media/600/files/inews_new/2019/03/13/madura.jpg?1552467874268' },
        { path: 'wisata/pulaumandangin.html', group: 'Wisata', tag: 'Pantai', title: 'Pulau Mandangin', loc: 'Sampang', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTMBiGvWXoY97MQgtvWtf80V2rUDIPI7bMdvAuapAlvFO6kFG9UWu2FoIa&s=10' },
        { path: 'wisata/bukitjaddih.html', group: 'Wisata', tag: 'Alam', title: 'Bukit Jaddih', loc: 'Jaddih', img: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/07/30/65/img-20170102-005423-658.jpg?w=1200&h=-1&s=1' },
        { path: 'wisata/goalebar.html', group: 'Wisata', tag: 'Alam', title: 'Goa Lebar Madura', loc: 'Madura', img: 'https://cdn.suaranetwork.com/images/2022/08/06/b7caddb6ea4d.jpg' },
        { path: 'wisata/baharigiliketapang.html', group: 'Wisata', tag: 'Pantai', title: 'Bahari Giliketapang', loc: 'Ketapang', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxV_cp4AVVWq1g8dNh994o6exsPjp6idAFzLAdjBrXbEXCk3m-teJuzf0&s=10' },
        { path: 'wisata/aluntrunjoyo.html', group: 'Wisata', tag: 'Keluarga', title: 'Alun Alun Trunjoyo', loc: 'Kota Sampang', img: 'https://jatimnet.com/jinet/assets/media/news/news/image_front/IMG-20231018-WA0030.jpg.2000x1333_q85_crop.jpg' },
        { path: 'wisata/sampangwaterpark.html', group: 'Wisata', tag: 'Keluarga', title: 'Sampang Water Park', loc: 'Kota Sampang', img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgAkn8TcoSMTV5EBbdQADILLh1UFvuVa5yV-6TxkEJgBzMxaakc0QJBbXz7T2dVYLGtlF8QnXWM_lwbLuMGtfA5hYpFUny3_5HFmqBNM-3BZmqkRcDDGCHYSpt6WQNNLDNSf4XjWSIE1ZkUHq28t3BT_dh8PcBXQaDAhwbBldw13Votunqr9tDgfY-5ew/s450/RUTE%20DAN%20HTM%20SAMPANG%20WATERPARK,%20KOLAM%20RENANG%20TERBESAR%20DI%20MADURA2.png' },
        { path: 'kuliner/satemadura.html', group: 'Kuliner', tag: 'Kuliner Ikonik', title: 'Sate Madura', loc: 'Khas Madura', img: 'https://cdn.suaranetwork.com/images/2025/01/17/851cdfcd7a5d.jpg' },
        { path: 'kuliner/bebeksinjay.html', group: 'Kuliner', tag: 'Daging & Rempah', title: 'Bebek Sinjay', loc: 'Bangkalan', img: 'https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/2e51e3a8-b63e-458b-bebe-683bce27833a_restaurant-image_1623989121188.jpg' },
        { path: 'kuliner/nasikobel.html', group: 'Kuliner', tag: 'Kuliner Nelayan', title: 'Nasi Kobel', loc: 'Khas Sampang', img: 'https://img.okezone.com/content/2022/09/29/301/2677274/mengenal-nasi-kobel-makanan-nelayan-khas-sampang-madura-yang-melegenda-MFFWhwCWBU.JPG' },
        { path: 'kuliner/lenolen.html', group: 'Kuliner', tag: 'Jajanan Tradisional', title: 'Len Olen', loc: 'Khas Sampang', img: 'https://awsimages.detik.net.id/community/media/visual/2021/03/30/lenjongan-yu-sum-2.jpeg?w=1280' },
        { path: 'kuliner/nasiserpang.html', group: 'Kuliner', tag: 'Hidangan Pesisir', title: 'Nasi Serpang', loc: 'Khas Sampang', img: 'https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/fab55ff0-22e8-4124-b9e7-0790065010bf_0b4322c3-7248-4eb0-99a7-4b688c38c765_Go-Biz_20190624_195649.jpeg' },
        { path: 'kuliner/sotomadura.html', group: 'Kuliner', tag: 'Kuah Rempah', title: 'Soto Madura', loc: 'Khas Madura', img: 'https://rajominang.id/blog/uploads/images/202502/image_750x_67bf5652c99c6.jpg' },
        { path: 'kuliner/lontongcampur.html', group: 'Kuliner', tag: 'Kuliner Rakyat', title: 'Lontong Campur', loc: 'Khas Sampang', img: 'https://assets.promediateknologi.id/crop/0x0:0x0/750x500/webp/photo/sinergimadura/2021/10/IMG-20211024-WA0004.jpg' },
        { path: 'kuliner/kueladrang.html', group: 'Kuliner', tag: 'Oleh-Oleh Khas', title: 'Kue Ladrang', loc: 'Khas Sampang', img: 'https://pdbifiles.nos.jkt-1.neo.id/files/2018/12/13/azeee__184.jpg' },
        { path: 'sejarah/masjidjamisampang.html', group: 'Sejarah', tag: 'Religi & Sejarah', title: "Masjid Jami' Sampang", loc: 'Pusat Kota', img: 'https://nativeindonesia.com/foto/2024/03/Masjid-Agung-Sampang-1.jpg' },
        { path: 'sejarah/astatinggi.html', group: 'Sejarah', tag: 'Situs Keraton', title: 'Asta Tinggi', loc: 'Madura', img: 'https://img.okezone.com/content/2023/06/11/519/2828822/asta-tinggi-kompleks-pemakaman-raja-raja-sumenep-punya-aura-mistis-0EOnRV2ngf.jpg' },
        { path: 'sejarah/wamassampang.html', group: 'Sejarah', tag: 'Arsip Budaya', title: 'Wamas Sampang', loc: 'Pusat Kota', img: 'https://assets.promediateknologi.id/crop/0x0:0x0/0x0/webp/photo/radarmadura/2019/09/wisata-arsip-masyarakat-wamas-satu-satunya-di-madura_m_155727.jpg' },
        { path: 'sejarah/makamratuibu.html', group: 'Sejarah', tag: 'Ziarah Leluhur', title: 'Makam Ratu Ibu Sampang', loc: 'Madegen', img: 'https://nativeindonesia.com/foto/2024/03/makam-ratu-ibu-1.jpg' },
        { path: 'sejarah/makampangerantjakraningrat.html', group: 'Sejarah', tag: 'Tokoh Sejarah', title: 'Makam Pangeran Tjakraningrat', loc: 'Sampang', img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg9Mctj1gMPDD2sM0UWZ5kZY5-75rhNuQ6xuQFPKSwlF4Nv3BaZIjQ57vojPevUVrsz-hEbiiIXVJv6dWW4Hwm5jf5YsQGlMlWZgQGSSneZuw6YWfcqYpTnNDd2u7Y2O6h7sNyYZxNh8aY/s320/MAKAM+CAKRANINGRAT+IV.jpg' },
        { path: 'sejarah/situsbabarantrunojoyo.html', group: 'Sejarah', tag: 'Arkeologi', title: 'Situs Pababaran Trunojoyo', loc: 'Aeng Sareh', img: 'https://www.tempatwisata.pro/users_media/3092/trunojoyo2.jpg' },
        { path: 'sejarah/rumahadatmadura.html', group: 'Sejarah', tag: 'Arsitektur Adat', title: 'Rumah Adat Madura', loc: 'Sampang', img: 'https://beritalima.com/wp-content/uploads/2020/04/IMG_20200416_110716.jpg' },
        { path: 'sejarah/monumenperjuangan.html', group: 'Sejarah', tag: 'Monumen', title: 'Monumen Perjuangan Sampang', loc: 'Pusat Kota', img: 'https://media.zcreators.id/crop/0x0:0x0/750x500/photo/indizone/2023/02/22/jzs7l0j/unik-monumen-kota-ini-berbentuk-tombak-ada-3-unsur-islam-di-dalamnya61.jpg' }
    ];

    // Data Peta Interaktif Pulau Madura
    const MAP_PINS = {
        camplong: {
            img: 'https://nativeindonesia.com/foto/2024/03/pantai-camplong-sampang.jpg',
            href: 'wisata/pantaicamplong.html',
            rating: '4.5',
            i18n: {
                id: { tag: 'Pesisir Selatan Sampang', title: 'Pantai Camplong', desc: 'Pantai berpasir putih dengan ombak tenang di tepi jalur utama selatan Sampang, sekitar 15 menit dari pusat kota.', dist: '± 10 km dari Kota Sampang' },
                en: { tag: 'South Coast of Sampang', title: 'Camplong Beach', desc: 'White sandy beach with calm waves along Sampang’s southern coastal road, about 15 minutes from downtown.', dist: '± 10 km from Sampang City' },
                ar: { tag: 'الساحل الجنوبي لسامبانغ', title: 'شاطئ كامبلونغ', desc: 'شاطئ رملي أبيض بأمواج هادئة على الطريق الساحلي الجنوبي، يبعد حوالي 15 دقيقة عن وسط المدينة.', dist: '± 10 كم من مدينة سامبانغ' },
                zh: { tag: '桑邦南部海岸', title: '甘普隆海滩', desc: '位于桑邦南部主干道旁的白沙滩，风平浪静，距市中心约15分钟车程。', dist: '距桑邦市区约 10 公里' }
            }
        },
        toroan: {
            img: 'https://img.inews.co.id/media/600/files/inews_new/2019/03/13/madura.jpg?1552467874268',
            href: 'wisata/airterjuntoroan.html',
            rating: '4.3',
            i18n: {
                id: { tag: 'Pesisir Utara • Banyuates', title: 'Air Terjun Toroan', desc: 'Air terjun setinggi 25 meter di pesisir utara Sampang yang mengalir langsung ke Laut Jawa.', dist: '± 42 km ke arah utara' },
                en: { tag: 'North Coast • Banyuates', title: 'Toroan Waterfall', desc: 'A 25-meter coastal waterfall on northern Sampang whose freshwater flows straight into the Java Sea.', dist: '± 42 km north of Sampang' },
                ar: { tag: 'الساحل الشمالي • بانيواتيس', title: 'شلال توروآن', desc: 'شلال ساحلي بارتفاع 25 متراً في شمال سامبانغ تصب مياهه العذبة مباشرة في بحر جاوة.', dist: '± 42 كم شمالاً' },
                zh: { tag: '北海岸 • 巴纽阿特斯', title: '托罗安瀑布', desc: '位于桑邦北海岸的25米高海岸瀑布，淡水直入爪哇海。', dist: '桑邦市以北约 42 公里' }
            }
        },
        mandangin: {
            img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTMBiGvWXoY97MQgtvWtf80V2rUDIPI7bMdvAuapAlvFO6kFG9UWu2FoIa&s=10',
            href: 'wisata/pulaumandangin.html',
            rating: '4.6',
            i18n: {
                id: { tag: 'Kepulauan Selatan Sampang', title: 'Pulau Mandangin', desc: 'Pulau kecil berpenghuni nelayan tradisional Madura, dapat dijangkau perahu dari Pelabuhan Tanglok.', dist: '± 30 menit perahu dari Tanglok' },
                en: { tag: 'Southern Island • Sampang', title: 'Mandangin Island', desc: 'A tranquil island of traditional Madurese fishermen, reachable by boat from Tanglok Harbor.', dist: '± 30 mins by boat from Tanglok' },
                ar: { tag: 'جزيرة جنوب سامبانغ', title: 'جزيرة ماندانغين', desc: 'جزيرة هادئة يسكنها صيادو مادورا التقليديون، يمكن الوصول إليها بالقارب من ميناء تانغلوك.', dist: '± 30 دقيقة بالقارب' },
                zh: { tag: '桑邦南部海岛', title: '曼丹金岛', desc: '充满马都拉传统渔民风情的小岛，可从坦格洛克港乘船抵达。', dist: '乘船约 30 分钟' }
            }
        },
        ketapang: {
            img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxV_cp4AVVWq1g8dNh994o6exsPjp6idAFzLAdjBrXbEXCk3m-teJuzf0&s=10',
            href: 'wisata/baharigiliketapang.html',
            rating: '4.2',
            i18n: {
                id: { tag: 'Pesisir Utara • Ketapang', title: 'Bahari Giliketapang', desc: 'Kawasan wisata bahari dengan aktivitas memancing, panorama perahu nelayan, dan menikmati laut utara.', dist: '± 38 km dari Kota Sampang' },
                en: { tag: 'North Coast • Ketapang', title: 'Giliketapang Marine', desc: 'Coastal marine spot featuring fishing activities, traditional boats, and northern sea views.', dist: '± 38 km from Sampang City' },
                ar: { tag: 'الساحل الشمالي • كيتابانغ', title: 'سياحة جيلي كيتابانغ البحرية', desc: 'وجهة بحرية تضم أنشطة الصيد ومشاهدة القوارب التقليدية على الساحل الشمالي.', dist: '± 38 كم من وسط سامبانغ' },
                zh: { tag: '北海岸 • 克塔邦', title: '吉利克塔邦海洋区', desc: '集海钓、传统渔船景观与北海岸风光于一体的滨海旅游区。', dist: '距桑邦市区约 38 公里' }
            }
        },
        alun: {
            img: 'https://jatimnet.com/jinet/assets/media/news/news/image_front/IMG-20231018-WA0030.jpg.2000x1333_q85_crop.jpg',
            href: 'wisata/aluntrunjoyo.html',
            rating: '4.0',
            i18n: {
                id: { tag: 'Jantung Kota Sampang', title: 'Alun-Alun Trunjoyo & Masjid Jami’', desc: 'Pusat kota Sampang yang dikelilingi taman kota asri, Masjid Jami’ bersejarah, dan kuliner malam.', dist: '0 km (Pusat Kota Sampang)' },
                en: { tag: 'Heart of Sampang City', title: 'Trunjoyo Square & Grand Mosque', desc: 'City center surrounded by green park space, historic Jami’ Mosque, and evening Madurese street food.', dist: '0 km (City Center)' },
                ar: { tag: 'قلب مدينة سامبانغ', title: 'ساحة ترونوجويو والجامع الكبير', desc: 'مركز المدينة المحاط بالحدائق الخضراء والمسجد الجامع التاريخي وأسواق الطعام المسائية.', dist: '0 كم (وسط المدينة)' },
                zh: { tag: '桑邦市中心', title: '特鲁诺乔约广场与大清真寺', desc: '桑邦市中心地标，周边绿树成荫，毗邻历史悠久的清真大寺与夜市美食。', dist: '0 公里（市中心）' }
            }
        },
        jaddih: {
            img: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/07/30/65/img-20170102-005423-658.jpg?w=1200&h=-1&s=1',
            href: 'wisata/bukitjaddih.html',
            rating: '4.7',
            i18n: {
                id: { tag: 'Madura Barat • Jalur Suramadu', title: 'Bukit Kapur Jaddih', desc: 'Bukit kapur putih dramatis dan danau toska di sisi barat Pulau Madura, populer dilewati dari Suramadu.', dist: '± 55 km barat Kota Sampang' },
                en: { tag: 'West Madura • Suramadu Route', title: 'Jaddih Limestone Hills', desc: 'Dramatic white limestone cliffs and turquoise lagoon in western Madura along the Suramadu route.', dist: '± 55 km west of Sampang' },
                ar: { tag: 'غرب مادورا • طريق سورامادو', title: 'تلال جاديه الجيرية', desc: 'منحدرات جيرية بيضاء وبحيرة فيروزية في غرب جزيرة مادورا على طريق جسر سورامادو.', dist: '± 55 كم غرب سامبانغ' },
                zh: { tag: '马都拉西部 • 苏拉马都路线', title: '贾迪石灰岩山丘', desc: '马都拉岛西部的白色石灰岩峭壁与碧绿湖泊，靠近苏拉马都大桥路线。', dist: '桑邦市以西约 55 公里' }
            }
        }
    };

    // Kamus terjemahan 4 Bahasa: Indonesia (id), English (en), Arabic (ar), Chinese (zh)
    const TRANSLATIONS = {
        id: {
            docTitle: 'Wisata Sampang - Jelajah Alam, Kuliner & Budaya Madura',
            logoSub: 'Pulau Madura • Jawa Timur',
            nav: ['Beranda', 'Wisata', 'Kuliner', 'Sejarah', 'Budaya', 'Peta', 'Tentang'],
            btnSearch: 'Cari',
            btnPlan: 'Rencana',
            heroSlides: [
                { kicker: 'Sorotan Utama • Sampang', title: 'Menjelajahi Keindahan Sampang di Tanah Madura', desc: 'Potret destinasi pesisir, kuliner rempah otentik, dan jejak sejarah masyarakat Madura di Kota Garam.', cta: 'Jelajahi Wisata' },
                { kicker: 'Pasèsèr Madura', title: 'Pantai Camplong dan Pesona Selat Madura', desc: 'Hamparan pasir putih yang tenang dan kehidupan nelayan tradisional pesisir selatan Sampang.', cta: 'Baca Selengkapnya' },
                { kicker: 'Bentang Alam', title: 'Keunikan Bukit Kapur hingga Air Terjun Tepi Laut', desc: 'Menyusuri keajaiban geologi dan bentang alam eksotis yang tersimpan di Pulau Madura.', cta: 'Lihat Destinasi' }
            ],
            sidebarHeading: 'Pilihan Redaksi',
            sidebarItems: [
                { tag: 'Wisata Alam', title: 'Air Terjun Toroan, Air Tawar yang Jatuh Langsung ke Laut' },
                { tag: 'Kuliner Pesisir', title: 'Nasi Kobel, Bekal Legendaris Para Nelayan Sampang' },
                { tag: 'Sejarah', title: 'Jejak Pahlawan Raden Trunojoyo di Situs Pababaran' },
                { tag: 'Budaya Madura', title: 'Filosofi Tanean Lanjhang dalam Arsitektur Adat Madura' }
            ],
            bandLeft: 'KABUPATEN SAMPANG — KOTA GARAM & BHUMI TRUNOJOYO',
            bandQuote: '“Bhuppa’ Bhâbhu’ Ghuru Rato” — Penghormatan Luhur Masyarakat Madura',
            sections: {
                wisata: { kicker: 'Rubrik Wisata', title: 'Destinasi Wisata', desc: 'Menjelajahi keindahan pantai, bukit kapur, air terjun, dan taman keluarga di Sampang dan sekitarnya.', searchPh: 'Cari wisata atau lokasi...' },
                kuliner: { kicker: 'Rubrik Kuliner', title: 'Kuliner Khas', desc: 'Cita rasa bumbu rempah kuat, hidangan laut pesisir, dan jajanan tradisional khas Sampang dan Madura.' },
                sejarah: { kicker: 'Rubrik Sejarah & Arkeologi', title: 'Situs Bersejarah', desc: 'Menelusuri warisan kerajaan, perjuangan tokoh Madura, dan arsitektur tradisional yang menjadi jati diri Sampang.' },
                budaya: { kicker: 'Antropologi & Tradisi', title: 'Warisan Budaya Suku Madura', desc: 'Mengenal karakter, busana adat, kesenian, serta falsafah hidup yang mengakar kuat di tengah masyarakat Sampang.' },
                peta: { kicker: 'Geografi Pulau Madura', title: 'Peta Interaktif Pulau Madura & Sampang', desc: 'Klik titik destinasi pada peta Pulau Madura untuk melihat ringkasan lokasi, jarak tempuh, dan tautan halaman detail.' },
                panduan: { kicker: 'Kalender & Tips Lapangan', title: 'Agenda Tradisi & Panduan Berkunjung', desc: 'Informasi tradisi musiman masyarakat Madura serta panduan rute dan etika lokal sebelum berangkat ke Sampang.' },
                tentang: { kicker: 'Profil Daerah', title: 'Tentang Kabupaten Sampang', p1: 'Sampang adalah sebuah kabupaten di Pulau Madura, Jawa Timur, yang kaya akan destinasi wisata bahari, kuliner otentik, dan situs bersejarah.', p2: 'Dikenal dengan julukan "Kota Garam", Sampang menawarkan pengalaman perjalanan yang khas: perpaduan pantai eksotis, jejak perjuangan Raden Trunojoyo, serta keramahan masyarakat Suku Madura yang menjunjung tinggi nilai persaudaraan (Settong Dhere).', backTop: 'Kembali ke Atas' }
            },
            filters: {
                wisata: ['Semua', 'Pantai', 'Alam', 'Keluarga'],
                kuliner: ['Semua', 'Hidangan Utama', 'Khas Pesisir', 'Jajanan & Oleh-Oleh'],
                sejarah: ['Semua', 'Religi & Ziarah', 'Keraton & Tokoh', 'Budaya & Arkeologi']
            },
            readMore: 'Lihat Selengkapnya',
            openDetail: 'Buka Halaman Detail',
            emptySearch: 'Destinasi tidak ditemukan. Silakan ubah kata kunci atau pilih kategori Semua.',
            cultureCards: [
                { tag: 'Busana Adat', title: "Pesa'an, Sakera & Odheng", desc: "Pakaian serba hitam Pesa'an berpadu merah-putih dan ikat kepala Odheng menjadi simbol ketegasan, kesederhanaan, dan kehormatan masyarakat Madura." },
                { tag: 'Seni Kriya', title: 'Batik Tulis Madura', desc: 'Dikenal lewat corak berani berwarna merah marun, kuning keemasan, dan hijau pesisir dengan motif gentongan serta flora bahari.' },
                { tag: 'Tradisi Rakyat', title: 'Karapan Sapi & Saronen', desc: 'Tradisi pacuan sapi yang diiringi musik Saronen rancak, mencerminkan semangat sportivitas dan keguyuban warga Madura.' },
                { tag: 'Tata Ruang', title: 'Tanean Lanjhang', desc: 'Pola permukiman keluarga besar Madura yang memusat pada halaman panjang dan surau, menguatkan ikatan kekerabatan.' }
            ],
            quoteMeaning: 'Berbantal ombak, berselimut angin — falsafah ketangguhan pelaut dan perantau Suku Madura dalam menghadapi tantangan hidup.',
            quoteBtn: 'Pelajari Budaya Lokal',
            dictTitle: 'Kamus Mini Bahasa Madura untuk Wisatawan',
            dictTabs: ['Sapaan & Umum', 'Kuliner & Pasar', 'Sopan Santun'],
            agenda: [
                { time: 'Agustus – Oktober', title: 'Karapan Sapi Madura', desc: 'Perlombaan pacuan sapi tradisional antarkabupaten di Madura yang penuh sorak dan iringan musik Saronen.' },
                { time: 'Musiman Pesisir', title: 'Rokat Tase’ (Petik Laut)', desc: 'Tradisi syukuran masyarakat nelayan pesisir Sampang dan Pulau Mandangin atas limpahan hasil laut.' },
                { time: 'Tahunan Budaya', title: 'Kontes Sapi Sonok', desc: 'Parade keindahan dan ketangkasan pasangan sapi hias berbusana ukir Madura yang berjalan serempak.' },
                { time: 'Bulan Hijriah', title: 'Ziarah & Haul Leluhur', desc: 'Kunjungan ziarah ke Makam Ratu Ibu, Masjid Jami’ Sampang, dan situs tokoh ulama serta bangsawan Madura.' }
            ],
            guideTabs: ['Rute & Akses', 'Waktu Terbaik', 'Etika Lokal'],
            footer: { desc: 'Portal informasi wisata, kuliner otentik, situs bersejarah, dan budaya Suku Madura di Kabupaten Sampang.', col2: 'Rubrik', col3: 'Kontak', col4: 'Jam Operasional' },
            searchModalPh: 'Cari wisata, kuliner, atau situs sejarah Sampang...',
            planTitle: 'Rencana Kunjungan Sampang',
            planEmpty: 'Belum ada tempat atau kuliner yang disimpan. Klik ikon bookmark pada kartu untuk menyusun daftar kunjungan Anda ke Sampang.',
            planCopy: 'Salin Daftar',
            planClear: 'Kosongkan',
            detailUI: { home: 'Beranda', save: 'Simpan ke Rencana Wisata', saved: 'Tersimpan di Rencana', shareWa: 'Bagikan ke WhatsApp', copy: 'Salin Tautan', copied: 'Tautan Disalin', related: 'Baca Juga di Sampang', read: 'Baca' }
        },
        en: {
            docTitle: 'Wisata Sampang - Explore Nature, Culinary & Madura Culture',
            logoSub: 'Madura Island • East Java',
            nav: ['Home', 'Destinations', 'Culinary', 'History', 'Culture', 'Map', 'About'],
            btnSearch: 'Search',
            btnPlan: 'Itinerary',
            heroSlides: [
                { kicker: 'Featured • Sampang', title: 'Exploring the Beauty of Sampang in Madura', desc: 'Coastal wonders, authentic spiced dishes, and historic Madurese heritage in Indonesia’s Salt City.', cta: 'Explore Destinations' },
                { kicker: 'Madura Coast', title: 'Camplong Beach & the Charm of Madura Strait', desc: 'Calm white-sand shores and authentic traditional fishermen communities along southern Sampang.', cta: 'Read More' },
                { kicker: 'Landscapes', title: 'From Limestone Cliffs to Coastal Waterfalls', desc: 'Discover geological wonders and unspoiled natural landscapes across Madura Island.', cta: 'View Destinations' }
            ],
            sidebarHeading: 'Editors’ Picks',
            sidebarItems: [
                { tag: 'Nature', title: 'Toroan Waterfall, Freshwater Cascading Straight into the Sea' },
                { tag: 'Coastal Food', title: 'Nasi Kobel, the Legendary Meal of Sampang Fishermen' },
                { tag: 'History', title: 'Tracing Hero Raden Trunojoyo at Pababaran Site' },
                { tag: 'Madura Culture', title: 'Tanean Lanjhang Philosophy in Madurese Architecture' }
            ],
            bandLeft: 'SAMPANG REGENCY — CITY OF SALT & LAND OF TRUNOJOYO',
            bandQuote: '“Bhuppa’ Bhâbhu’ Ghuru Rato” — Core Hierarchy of Respect in Madurese Culture',
            sections: {
                wisata: { kicker: 'Travel', title: 'Tourist Destinations', desc: 'Explore scenic beaches, limestone hills, waterfalls, and family parks across Sampang.', searchPh: 'Search destination or location...' },
                kuliner: { kicker: 'Gastronomy', title: 'Traditional Culinary', desc: 'Rich spiced recipes, coastal seafood, and authentic traditional snacks of Sampang and Madura.' },
                sejarah: { kicker: 'Heritage & Archaeology', title: 'Historical Sites', desc: 'Discover royal heritage, Madurese heroes, and traditional architecture shaping Sampang’s identity.' },
                budaya: { kicker: 'Anthropology & Tradition', title: 'Cultural Heritage of the Madurese People', desc: 'Learn about traditional attire, fine batik crafts, folk traditions, and timeless local wisdom.' },
                peta: { kicker: 'Island Geography', title: 'Interactive Map of Madura Island & Sampang', desc: 'Click any destination pin on the Madura map to preview location details, distance, and guide link.' },
                panduan: { kicker: 'Calendar & Field Tips', title: 'Cultural Calendar & Visitor Guide', desc: 'Seasonal Madurese traditions along with practical routes and local etiquette tips for visiting Sampang.' },
                tentang: { kicker: 'Regional Profile', title: 'About Sampang Regency', p1: 'Sampang is a regency on Madura Island, East Java, rich in marine destinations, authentic cuisine, and historical landmarks.', p2: 'Known as the "City of Salt," Sampang blends exotic beaches, the legacy of Raden Trunojoyo, and warm Madurese hospitality rooted in brotherhood (Settong Dhere).', backTop: 'Back to Top' }
            },
            filters: {
                wisata: ['All', 'Beach', 'Nature', 'Family'],
                kuliner: ['All', 'Main Dishes', 'Coastal Food', 'Snacks & Gifts'],
                sejarah: ['All', 'Religion & Pilgrimage', 'Royal & Figures', 'Culture & Archaeology']
            },
            readMore: 'Read More',
            openDetail: 'Open Full Page',
            emptySearch: 'No destinations found. Try another keyword or select All.',
            cultureCards: [
                { tag: 'Traditional Attire', title: "Pesa'an, Sakera & Odheng", desc: "Black Pesa'an attire paired with red-and-white tones and the Odheng headband symbolize firmness, simplicity, and dignity." },
                { tag: 'Fine Craft', title: 'Madura Hand-Drawn Batik', desc: 'Celebrated for bold maroon, golden yellow, and coastal green hues featuring traditional gentongan and marine motifs.' },
                { tag: 'Folk Tradition', title: 'Karapan Sapi & Saronen', desc: 'Traditional bull racing accompanied by lively Saronen music, uniting community pride and sportsmanship.' },
                { tag: 'Living Space', title: 'Tanean Lanjhang', desc: 'Traditional extended-family Madurese compound centered around a courtyard and prayer hall, strengthening kinship.' }
            ],
            quoteMeaning: 'Pillowed by waves, blanketed by the wind — the Madurese seafarers’ philosophy of courage and resilience.',
            quoteBtn: 'Explore Local Culture',
            dictTitle: 'Mini Madurese Phrasebook for Travelers',
            dictTabs: ['Greetings & General', 'Food & Market', 'Polite Phrases'],
            agenda: [
                { time: 'August – October', title: 'Karapan Sapi Bull Race', desc: 'Iconic traditional bull racing festival across Madura accompanied by vibrant Saronen music.' },
                { time: 'Coastal Season', title: 'Rokat Tase’ (Sea Offering)', desc: 'A coastal thanksgiving ceremony held by Sampang and Mandangin fishermen for abundant catches.' },
                { time: 'Annual Cultural Event', title: 'Sapi Sonok Contest', desc: 'A graceful parade of decorated cows dressed in ornate Madurese carvings walking in harmony.' },
                { time: 'Hijri Calendar', title: 'Heritage Pilgrimage & Haul', desc: 'Spiritual visits to Ratu Ibu Tomb, Sampang Grand Mosque, and tombs of respected Madurese leaders.' }
            ],
            guideTabs: ['Routes & Access', 'Best Time', 'Local Etiquette'],
            footer: { desc: 'Complete guide to tourism, authentic cuisine, historical sites, and Madurese culture in Sampang.', col2: 'Sections', col3: 'Contact', col4: 'Opening Hours' },
            searchModalPh: 'Search Sampang destinations, food, or historical sites...',
            planTitle: 'Sampang Trip Plan',
            planEmpty: 'No places or dishes saved yet. Click the bookmark icon on any card to build your Sampang itinerary.',
            planCopy: 'Copy List',
            planClear: 'Clear All',
            detailUI: { home: 'Home', save: 'Save to Trip Plan', saved: 'Saved in Plan', shareWa: 'Share via WhatsApp', copy: 'Copy Link', copied: 'Link Copied', related: 'Related in Sampang', read: 'Read' }
        },
        ar: {
            docTitle: 'سياحة سامبانغ - استكشاف الطبيعة والمطبخ وثقافة مادورا',
            logoSub: 'جزيرة مادورا • جاوة الشرقية',
            nav: ['الرئيسية', 'السياحة', 'المأكولات', 'التاريخ', 'الثقافة', 'الخريطة', 'حول'],
            btnSearch: 'بحث',
            btnPlan: 'خطتي',
            heroSlides: [
                { kicker: 'أبرز المعالم • سامبانغ', title: 'استكشاف جمال سامبانغ في أرض مادورا', desc: 'وجهات ساحلية خلابة ومأكولات تقليدية متبلة ومعالم تاريخية عريقة في مدينة الملح.', cta: 'استكشف الوجهات' },
                { kicker: 'ساحل مادورا', title: 'شاطئ كامبلونغ وسحر مضيق مادورا', desc: 'رمال بيضاء هادئة وحياة صيادين أصيلة على طول الساحل الجنوبي لسامبانغ.', cta: 'اقرأ المزيد' },
                { kicker: 'المناظر الطبيعية', title: 'من التلال الجيرية إلى الشلالات الساحلية', desc: 'اكتشف العجائب الجيولوجية والطبيعة البكر المنتشرة في جزيرة مادورا.', cta: 'عرض الوجهات' }
            ],
            sidebarHeading: 'اختيارات التحرير',
            sidebarItems: [
                { tag: 'طبيعة', title: 'شلال توروآن، مياه عذبة تنحدر مباشرة نحو البحر' },
                { tag: 'مطبخ ساحلي', title: 'ناسي كوبيل، الوجبة الأسطورية لصيادي سامبانغ' },
                { tag: 'تاريخ', title: 'آثار البطل رادين ترونوجويو في موقع باباباران' },
                { tag: 'ثقافة مادورا', title: 'فلسفة تانيان لانجانغ في العمارة المادورية التقليدية' }
            ],
            bandLeft: 'مقاطعة سامبانغ — مدينة الملح وأرض ترونوجويو',
            bandQuote: '«بهوبا بهابهو غورو راتو» — هرمية الاحترام الرفيعة في ثقافة مادورا',
            sections: {
                wisata: { kicker: 'قسم السياحة', title: 'الوجهات السياحية', desc: 'استكشف الشواطئ الجميلة والتلال الجيرية والشلالات والحدائق العائلية في سامبانغ.', searchPh: 'ابحث عن وجهة أو موقع...' },
                kuliner: { kicker: 'قسم المطبخ', title: 'المأكولات التقليدية', desc: 'نكهات التوابل القوية والمأكولات البحرية والحلويات الشعبية الأصيلة في سامبانغ ومادورا.' },
                sejarah: { kicker: 'التاريخ والآثار', title: 'المواقع التاريخية', desc: 'تعرّف على إرث الممالك وأبطال مادورا والعمارة التقليدية التي تشكّل هوية سامبانغ.' },
                budaya: { kicker: 'التراث والتقاليد', title: 'التراث الثقافي لقبيلة مادورا', desc: 'التعرف على الأزياء التقليدية وفن الباتيك والسباقات الشعبية والحكمة المحلية.' },
                peta: { kicker: 'جغرافية جزيرة مادورا', title: 'الخريطة التفاعلية لجزيرة مادورا وسامبانغ', desc: 'انقر على أي نقطة في خريطة مادورا لعرض تفاصيل الموقع والمسافة ورابط الصفحة.' },
                panduan: { kicker: 'التقويم والنصائح', title: 'أجندة التقاليد ودليل الزائر', desc: 'أبرز المواسم الثقافية في مادورا مع نصائح الطريق وآداب الزيارة المحلية.' },
                tentang: { kicker: 'نبذة عن المنطقة', title: 'حول مقاطعة سامبانغ', p1: 'سامبانغ هي مقاطعة تقع في جزيرة مادورا بجاوة الشرقية، وتزخر بالمعالم البحرية والمأكولات الأصيلة والمواقع التاريخية.', p2: 'تُعرف بلقب «مدينة الملح»، وتجمع بين الشواطئ الساحرة وإرث رادين ترونوجويو وكرم ضيافة شعب مادورا القائم على روح الأخوة (سيتونغ ديري).', backTop: 'العودة للأعلى' }
            },
            filters: {
                wisata: ['الكل', 'شواطئ', 'طبيعة', 'عائلي'],
                kuliner: ['الكل', 'أطباق رئيسية', 'مأكولات ساحلية', 'حلويات وهدايا'],
                sejarah: ['الكل', 'ديني وزيارة', 'ملكي وشخصيات', 'ثقافة وآثار']
            },
            readMore: 'اقرأ المزيد',
            openDetail: 'فتح صفحة التفاصيل',
            emptySearch: 'لم يتم العثور على نتائج. جرّب كلمة أخرى أو اختر الكل.',
            cultureCards: [
                { tag: 'الزي التقليدي', title: 'بيساأن وساكيرا وأودينغ', desc: 'اللباس الأسود التقليدي مع لمسات الأحمر والأبيض وغطاء الرأس أودينغ رمزاً للشجاعة والكرامة.' },
                { tag: 'الحرف اليدوية', title: 'باتيك مادورا المرسوم يدوياً', desc: 'يشتهر بألوانه الجريئة من الأحمر الداكن والأصفر الذهبي والأخضر الساحلي بزخارف بحرية أصيلة.' },
                { tag: 'تراث شعبي', title: 'سباق كارابان سابي وسارونين', desc: 'سباق الثيران التقليدي بمصاحبة موسيقى سارونين الحماسية التي تعكس روح التضامن.' },
                { tag: 'العمارة الشعبية', title: 'تانيان لانجانغ', desc: 'نمط السكن العائلي الممتد في مادورا حول فناء طويل ومصلى لتعزيز الترابط الأسري.' }
            ],
            quoteMeaning: 'وسادتنا الأمواج ولحافنا الرياح — فلسفة الصمود والشجاعة لدى بحارة وأبناء مادورا.',
            quoteBtn: 'تعرّف على الثقافة المحلية',
            dictTitle: 'قاموس مادورا المصغّر للزوار',
            dictTabs: ['التحية والعامة', 'الطعام والسوق', 'آداب اللباقة'],
            agenda: [
                { time: 'أغسطس – أكتوبر', title: 'سباق كارابان سابي', desc: 'سباق الثيران التقليدي الشهير بين مناطق مادورا على أنغام موسيقى سارونين.' },
                { time: 'موسم الساحل', title: 'روكات تاسي (شكر البحر)', desc: 'احتفالية شكر سنوية يقيمها صيادو سامبانغ وجزيرة ماندانغين.' },
                { time: 'فعالية سنوية', title: 'مسابقة سابي سونوك', desc: 'استعراض جمالي للأبقار المزينة بنقوش مادورا التقليدية وهي تسير بتناغم.' },
                { time: 'التقويم الهجري', title: 'الزيارة والحول التراثي', desc: 'زيارات روحانية وتاريخية لضريح راتو إيبو والجامع الكبير ومعالم الأجداد.' }
            ],
            guideTabs: ['المسار والوصول', 'أفضل وقت', 'الآداب المحلية'],
            footer: { desc: 'دليل شامل للسياحة والمأكولات الأصيلة والمعالم التاريخية وثقافة قبيلة مادورا في سامبانغ.', col2: 'الأقسام', col3: 'التواصل', col4: 'ساعات العمل' },
            searchModalPh: 'ابحث عن وجهات أو مأكولات أو معالم سامبانغ...',
            planTitle: 'خطة زيارة سامبانغ',
            planEmpty: 'لم يتم حفظ أي مواقع بعد. اضغط على أيقونة الحفظ في أي بطاقة لإعداد قائمة رحلتك.',
            planCopy: 'نسخ القائمة',
            planClear: 'مسح الكل',
            detailUI: { home: 'الرئيسية', save: 'حفظ في خطة الزيارة', saved: 'محفوظ في الخطة', shareWa: 'مشاركة عبر واتساب', copy: 'نسخ الرابط', copied: 'تم نسخ الرابط', related: 'اقرأ أيضاً في سامبانغ', read: 'اقرأ' }
        },
        zh: {
            docTitle: '桑邦旅游 - 探索马都拉自然风光、美食与文化',
            logoSub: '马都拉岛 • 东爪哇',
            nav: ['首页', '景点', '美食', '历史', '文化', '地图', '关于'],
            btnSearch: '搜索',
            btnPlan: '行程单',
            heroSlides: [
                { kicker: '焦点推荐 • 桑邦', title: '探索马都拉岛桑邦的独特魅力', desc: '在“盐之城”桑邦领略迷人海岸线、地道香料美食与深厚的马都拉族历史人文。', cta: '探索景点' },
                { kicker: '马都拉海岸', title: '甘普隆海滩与马都拉海峡风光', desc: '宁静的白沙滩与桑邦南部海岸原生态传统渔民生活。', cta: '阅读详情' },
                { kicker: '自然奇观', title: '从白色石灰岩崖壁到入海瀑布', desc: '穿行马都拉岛，感受独一无二的地质奇观与自然画卷。', cta: '查看景点' }
            ],
            sidebarHeading: '编辑精选',
            sidebarItems: [
                { tag: '自然景观', title: '托罗安瀑布：淡水飞流直入大海的奇景' },
                { tag: '海岸美食', title: '科贝尔饭：桑邦渔民流传百年的经典餐食' },
                { tag: '历史遗迹', title: '探访马都拉英雄特鲁诺乔约诞生地遗址' },
                { tag: '马都拉文化', title: '马都拉传统民居 Tanean Lanjhang 的建筑哲学' }
            ],
            bandLeft: '桑邦县 — 印尼盐之城与特鲁诺乔约故土',
            bandQuote: '“Bhuppa’ Bhâbhu’ Ghuru Rato” — 马都拉族崇高的尊师敬长传统',
            sections: {
                wisata: { kicker: '旅游专栏', title: '旅游景点', desc: '探索桑邦及周边的迷人海滩、石灰岩山丘、海岸瀑布与亲子乐园。', searchPh: '搜索景点或地区...' },
                kuliner: { kicker: '美食专栏', title: '特色美食', desc: '浓郁香料风味、沿海鲜味以及桑邦与马都拉地道传统小吃。' },
                sejarah: { kicker: '历史与考古', title: '历史古迹', desc: '追寻古代王国遗迹、马都拉先贤足迹与传统民居建筑文化。' },
                budaya: { kicker: '人类学与传统', title: '马都拉族文化遗产', desc: '了解马都拉传统服饰、手绘蜡染、民俗竞技与世代相传的生活智慧。' },
                peta: { kicker: '马都拉岛地理', title: '马都拉岛与桑邦互动地图', desc: '点击马都拉岛地图上的任意坐标，查看景点简介、距离信息与详情链接。' },
                panduan: { kicker: '节庆日历与指南', title: '传统节庆与出行指南', desc: '了解马都拉季节性民俗盛会以及前往桑邦的交通路线与当地礼仪。' },
                tentang: { kicker: '地区简介', title: '关于桑邦县', p1: '桑邦位于东爪哇马都拉岛，拥有丰富的滨海风光、地道传统美食和珍贵历史遗迹。', p2: '素有“盐之城”美誉的桑邦，融合了迷人海滩、特鲁诺乔约历史精神以及马都拉族重情重义（Settong Dhere）的好客传统。', backTop: '返回顶部' }
            },
            filters: {
                wisata: ['全部', '海滩', '自然', '亲子'],
                kuliner: ['全部', '主食风味', '海鲜特色', '糕点伴手礼'],
                sejarah: ['全部', '宗教朝圣', '王室与人物', '文化与考古']
            },
            readMore: '查看详情',
            openDetail: '打开详情页',
            emptySearch: '未找到相关景点，请更换关键词或选择“全部”。',
            cultureCards: [
                { tag: '传统服饰', title: "Pesa'an、Sakera 与 Odheng", desc: '黑色宽松传统服饰搭配红白元素及 Odheng 头巾，象征马都拉人的刚毅、朴实与尊严。' },
                { tag: '传统工艺', title: '马都拉手绘蜡染（Batik）', desc: '以浓烈的深红、金黄与海绿色调著称，常见海洋与传统纹样。' },
                { tag: '民俗竞技', title: '赛牛节与 Saronen 传统乐舞', desc: '马都拉著名的传统赛牛活动，伴随欢快激昂的 Saronen 音乐，凝聚社区团结精神。' },
                { tag: '聚落建筑', title: 'Tanean Lanjhang 传统院落', desc: '围绕长形庭院与礼拜堂布局的大家族聚落，体现深厚的亲情纽带。' }
            ],
            quoteMeaning: '以海浪为枕，以海风为被 —— 马都拉航海者勇往直前的坚毅精神。',
            quoteBtn: '了解当地文化',
            dictTitle: '游客实用马都拉语迷你词典',
            dictTabs: ['日常问候', '美食与集市', '礼貌用语'],
            agenda: [
                { time: '8月 – 10月', title: '马都拉传统赛牛节', desc: '马都拉各地盛大举办的传统赛牛盛会，现场伴随热烈的 Saronen 鼓乐。' },
                { time: '沿海渔季', title: 'Rokat Tase’ 海祭感恩节', desc: '桑邦沿海与曼丹金岛渔民为感恩海洋丰收而举办的传统祈福仪式。' },
                { time: '年度文化节', title: 'Sapi Sonok 选美牛游行', desc: '装扮着马都拉精致木雕饰品的成对牛只随着鼓点整齐行进的文化巡游。' },
                { time: '伊斯兰历月', title: '历史朝圣与纪念活动', desc: '前往拉图伊布陵墓、桑邦大清真寺及马都拉先贤遗址的传统参访活动。' }
            ],
            guideTabs: ['交通路线', '最佳季节', '当地礼仪'],
            footer: { desc: '全面介绍东爪哇马都拉岛桑邦县的旅游景点、地道美食、历史古迹与马都拉族文化。', col2: '栏目导航', col3: '联系方式', col4: '服务时间' },
            searchModalPh: '搜索桑邦景点、美食或历史遗迹...',
            planTitle: '桑邦行程清单',
            planEmpty: '暂未收藏任何地点。点击卡片右上角书签图标即可规划您的桑邦之旅。',
            planCopy: '复制清单',
            planClear: '清空',
            detailUI: { home: '首页', save: '加入行程单', saved: '已加入行程', shareWa: '分享到 WhatsApp', copy: '复制链接', copied: '链接已复制', related: '桑邦相关推荐', read: '阅读' }
        }
    };

    const DICT_DATA = {
        id: {
            umum: [
                { word: 'Sakalangkong', phonetic: 'dibaca: sa-ka-lang-kong', meaning: 'Terima kasih (bentuk halus / hormat)' },
                { word: 'Taretan', phonetic: 'dibaca: ta-rè-tan', meaning: 'Saudara / kerabat / sesama' },
                { word: 'Bhâghus', phonetic: 'dibaca: bhâ-ghus', meaning: 'Bagus, indah, baik' },
                { word: 'Èntar ka...', phonetic: 'dibaca: èn-tar ka', meaning: 'Pergi menuju ke... (lokasi)' }
            ],
            kuliner: [
                { word: 'Nèka bârâmpa?', phonetic: 'dibaca: nè-ka bâ-râm-pa', meaning: 'Ini harganya berapa?' },
                { word: 'Nyaman', phonetic: 'dibaca: nya-man', meaning: 'Enak, lezat (makanan / suasana)' },
                { word: 'Peddhis', phonetic: 'dibaca: ped-dhis', meaning: 'Pedas (sering dipakai untuk sambal)' },
                { word: 'Ngèrèng ngakan', phonetic: 'dibaca: ngè-rèng nga-kan', meaning: 'Mari silakan makan bersama' }
            ],
            adat: [
                { word: 'Engghi / Bhunten', phonetic: 'dibaca: eng-ghi / bhun-ten', meaning: 'Iya / Tidak (bahasa halus Madura)' },
                { word: 'Sèttong Dhèrè', phonetic: 'dibaca: sèt-tong dhè-rè', meaning: 'Satu darah, ikatan persaudaraan kuat' },
                { word: 'Abhâktè', phonetic: 'dibaca: a-bhâk-tè', meaning: 'Berbakti & menghormati orang tua/guru' },
                { word: 'Samporna', phonetic: 'dibaca: sam-por-na', meaning: 'Sempurna, selesai dengan baik' }
            ]
        },
        en: {
            umum: [
                { word: 'Sakalangkong', phonetic: 'pronounced: sa-ka-lang-kong', meaning: 'Thank you (polite / respectful)' },
                { word: 'Taretan', phonetic: 'pronounced: ta-reh-tan', meaning: 'Brother / sister / fellow kin' },
                { word: 'Bhâghus', phonetic: 'pronounced: bha-ghus', meaning: 'Beautiful, good, wonderful' },
                { word: 'Èntar ka...', phonetic: 'pronounced: en-tar ka', meaning: 'Going to... (destination)' }
            ],
            kuliner: [
                { word: 'Nèka bârâmpa?', phonetic: 'pronounced: neh-ka ba-ram-pa', meaning: 'How much does this cost?' },
                { word: 'Nyaman', phonetic: 'pronounced: nya-man', meaning: 'Delicious, tasty, pleasant' },
                { word: 'Peddhis', phonetic: 'pronounced: ped-dhis', meaning: 'Spicy (often for chili sambal)' },
                { word: 'Ngèrèng ngakan', phonetic: 'pronounced: nge-reng nga-kan', meaning: 'Let’s eat together / please enjoy' }
            ],
            adat: [
                { word: 'Engghi / Bhunten', phonetic: 'pronounced: eng-ghi / bhun-ten', meaning: 'Yes / No (polite Madurese)' },
                { word: 'Sèttong Dhèrè', phonetic: 'pronounced: set-tong dhe-reh', meaning: 'One blood, deep brotherhood bond' },
                { word: 'Abhâktè', phonetic: 'pronounced: a-bhak-teh', meaning: 'Respect & devotion to parents/elders' },
                { word: 'Samporna', phonetic: 'pronounced: sam-por-na', meaning: 'Complete, fulfilled gracefully' }
            ]
        },
        ar: {
            umum: [
                { word: 'Sakalangkong', phonetic: 'النطق: سا-كا-لانغ-كونغ', meaning: 'شكراً جزيلاً (بصيغة مهذبة)' },
                { word: 'Taretan', phonetic: 'النطق: تا-ري-تان', meaning: 'أخ / أخت / قريب' },
                { word: 'Bhâghus', phonetic: 'النطق: بها-غوس', meaning: 'جميل، رائع، جيد' },
                { word: 'Èntar ka...', phonetic: 'النطق: إن-تار كا', meaning: 'الذهاب إلى... (وجهة)' }
            ],
            kuliner: [
                { word: 'Nèka bârâmpa?', phonetic: 'النطق: ني-كا با-رام-با', meaning: 'كم سعر هذا؟' },
                { word: 'Nyaman', phonetic: 'النطق: نيا-مان', meaning: 'لذيذ، شهي، مريح' },
                { word: 'Peddhis', phonetic: 'النطق: بيد-ديس', meaning: 'حار (للفلفل والصلصة)' },
                { word: 'Ngèrèng ngakan', phonetic: 'النطق: نغي-رينغ نغا-كان', meaning: 'تفضلوا لتناول الطعام معاً' }
            ],
            adat: [
                { word: 'Engghi / Bhunten', phonetic: 'النطق: إنغ-غي / بهون-تين', meaning: 'نعم / لا (باللهجة المهذبة)' },
                { word: 'Sèttong Dhèrè', phonetic: 'النطق: سيت-تونغ دهي-ري', meaning: 'دم واحد، رابطة أخوة متينة' },
                { word: 'Abhâktè', phonetic: 'النطق: أ-بهاك-تي', meaning: 'بر الوالدين واحترام المعلمين' },
                { word: 'Samporna', phonetic: 'النطق: سام-بور-نا', meaning: 'كامل ومُنجز على خير وجه' }
            ]
        },
        zh: {
            umum: [
                { word: 'Sakalangkong', phonetic: '读音: sa-ka-lang-kong', meaning: '谢谢（礼貌敬语）' },
                { word: 'Taretan', phonetic: '读音: ta-rè-tan', meaning: '兄弟姐妹 / 同胞' },
                { word: 'Bhâghus', phonetic: '读音: bhâ-ghus', meaning: '好看、美好、不错' },
                { word: 'Èntar ka...', phonetic: '读音: èn-tar ka', meaning: '前往……（目的地）' }
            ],
            kuliner: [
                { word: 'Nèka bârâmpa?', phonetic: '读音: nè-ka bâ-râm-pa', meaning: '这个多少钱？' },
                { word: 'Nyaman', phonetic: '读音: nya-man', meaning: '好吃、美味、舒适' },
                { word: 'Peddhis', phonetic: '读音: ped-dhis', meaning: '辣（常用于辣酱）' },
                { word: 'Ngèrèng ngakan', phonetic: '读音: ngè-rèng nga-kan', meaning: '请一起用餐' }
            ],
            adat: [
                { word: 'Engghi / Bhunten', phonetic: '读音: eng-ghi / bhun-ten', meaning: '是 / 不是（马都拉礼貌语）' },
                { word: 'Sèttong Dhèrè', phonetic: '读音: sèt-tong dhè-rè', meaning: '同血同源，手足情深' },
                { word: 'Abhâktè', phonetic: '读音: a-bhâk-tè', meaning: '孝敬父母与尊师重道' },
                { word: 'Samporna', phonetic: '读音: sam-por-na', meaning: '圆满、完善' }
            ]
        }
    };

    const GUIDE_DATA = {
        id: {
            rute: {
                title: 'Menuju Sampang via Jembatan Suramadu',
                desc: 'Dari Surabaya, perjalanan darat melintasi Jembatan Suramadu ke Kota Sampang memakan waktu sekitar 2 hingga 2,5 jam.',
                points: ['Jalur utama melewati Bangkalan – Blega – Torjun – Kota Sampang.', 'Untuk pantai utara (Air Terjun Toroan), gunakan jalur Pantura Ketapang–Banyuates.', 'Penyeberangan ke Pulau Mandangin tersedia dari Pelabuhan Tanglok, Sampang.']
            },
            waktu: {
                title: 'Waktu Terbaik Menjelajahi Sampang',
                desc: 'Musim kemarau (Mei–September) sangat ideal untuk wisata bahari, bukit kapur, dan melihat tambak garam rakyat.',
                points: ['Pagi hari atau menjelang senja cocok untuk Pantai Camplong dan Pulau Mandangin.', 'Agustus–Oktober biasanya diramaikan agenda budaya Karapan Sapi dan Sapi Sonok.', 'Saat musim hujan, debit Air Terjun Toroan lebih deras dan tebing sekitar lebih hijau.']
            },
            etika: {
                title: 'Adab & Kearifan Lokal Masyarakat Madura',
                desc: 'Masyarakat Sampang sangat ramah kepada tamu (taretan) selama pengunjung menjaga kesopanan dan menghormati adat.',
                points: ['Kenakan pakaian sopan terutama saat berziarah ke Masjid Jami’, Makam Ratu Ibu, dan Asta Tinggi.', 'Menyapa warga dengan senyum atau ucapan "Sakalangkong" akan sangat dihargai.', 'Jaga kebersihan kawasan pesisir, situs sejarah, dan hormati tradisi nelayan setempat.']
            }
        },
        en: {
            rute: {
                title: 'Reaching Sampang via Suramadu Bridge',
                desc: 'From Surabaya, driving across the Suramadu Bridge to Sampang City takes roughly 2 to 2.5 hours.',
                points: ['Main southern route passes Bangkalan – Blega – Torjun – Sampang City.', 'For northern coast spots (Toroan Waterfall), take the Ketapang–Banyuates coastal road.', 'Boats to Mandangin Island depart from Tanglok Harbor in Sampang.']
            },
            waktu: {
                title: 'Best Season to Visit Sampang',
                desc: 'The dry season (May–September) offers clear skies for beaches, limestone cliffs, and salt farms.',
                points: ['Early morning or sunset is ideal for Camplong Beach and Mandangin Island.', 'August–October brings vibrant Karapan Sapi bull races and Sapi Sonok parades.', 'During the rainy season, Toroan Waterfall flows at full strength amid lush greenery.']
            },
            etika: {
                title: 'Local Etiquette & Madurese Hospitality',
                desc: 'Madurese locals warmly welcome visitors (taretan) when cultural norms and courtesy are respected.',
                points: ['Dress modestly when visiting religious and heritage sites like Jami’ Mosque and Asta Tinggi.', 'Greeting locals with a warm smile or saying "Sakalangkong" (thank you) is greatly appreciated.', 'Keep beaches and historic monuments clean and respect local fishermen’s traditions.']
            }
        },
        ar: {
            rute: {
                title: 'الوصول إلى سامبانغ عبر جسر سورامادو',
                desc: 'من سورابايا، تستغرق الرحلة البرية عبر جسر سورامادو إلى مدينة سامبانغ حوالي ساعتين إلى ساعتين ونصف.',
                points: ['يمر الطريق الرئيسي عبر بانغالان – بليغا – تورجون – مدينة سامبانغ.', 'للساحل الشمالي (شلال توروآن)، اسلك الطريق الساحلي كيتابانغ – بانيواتيس.', 'تتوفر القوارب إلى جزيرة ماندانغين من ميناء تانغلوك في سامبانغ.']
            },
            waktu: {
                title: 'أفضل وقت لزيارة سامبانغ',
                desc: 'فصل الجفاف (مايو – سبتمبر) مثالي للرحلات البحرية والتلال الجيرية ومشاهدة ملاحات الملح.',
                points: ['الصباح الباكر أو وقت الغروب مثاليان لشاطئ كامبلونغ وجزيرة ماندانغين.', 'تشهد أشهر أغسطس – أكتوبر فعاليات كارابان سابي وسابي سونوك التراثية.', 'في موسم الأمطار يكون تدفق شلال توروآن أغزر والطبيعة أكثر خضرة.']
            },
            etika: {
                title: 'آداب الزيارة وكرم الضيافة المادورية',
                desc: 'يرحب أهالي سامبانغ بالضيوف بحفاوة بالغة مع مراعاة الاحترام والآداب المحلية.',
                points: ['ارتدِ ملابس محتشمة عند زيارة المسجد الجامع وضريح راتو إيبو وأستا تينغي.', 'التحية بابتسامة أو قول «ساكالانغكونغ» (شكراً) تلقى تقديراً كبيراً.', 'حافظ على نظافة الشواطئ والمواقع التاريخية واحترم تقاليد الصيادين.']
            }
        },
        zh: {
            rute: {
                title: '经苏拉马都大桥前往桑邦',
                desc: '从泗水出发，驾车跨越苏拉马都大桥前往桑邦市区约需 2 至 2.5 小时。',
                points: ['主干线经过邦加兰 – 布莱加 – 托尔君 – 桑邦市区。', '前往北海岸（托罗安瀑布）可走克塔邦–巴纽阿特斯滨海公路。', '前往曼丹金岛可在桑邦坦格洛克港乘船。']
            },
            waktu: {
                title: '最佳旅游季节',
                desc: '旱季（5月至9月）天气晴朗，最适合海岛观光、石灰岩丘陵游览与观看盐田风光。',
                points: ['清晨或傍晚最适合游览甘普隆海滩与曼丹金岛。', '8月至10月期间通常举行盛大的马都拉赛牛节与 Sapi Sonok 活动。', '雨季期间托罗安瀑布水量更充沛，周边植被更加翠绿。']
            },
            etika: {
                title: '当地礼仪与马都拉风俗',
                desc: '只要尊重当地习俗并保持礼貌，热情好客的桑邦民众都会把访客当作亲人（Taretan）。',
                points: ['参观桑邦大清真寺、拉图伊布陵墓及历史陵园时请着装得体。', '微笑问候或说一句“Sakalangkong”（谢谢）会非常受欢迎。', '爱护海滩与文物古迹环境，尊重当地渔民传统习俗。']
            }
        }
    };

    const CARD_TRANSLATIONS = {
        en: {
            'wisata/pantaicamplong.html': { cat: 'Beach', title: 'Camplong Beach', desc: 'White sandy beach with stunning ocean views, ideal for swimming and relaxing.' },
            'wisata/airterjuntoroan.html': { cat: 'Nature', title: 'Toroan Waterfall', desc: 'A 25-meter coastal waterfall surrounded by lush trees that flows directly into the sea.' },
            'wisata/pulaumandangin.html': { cat: 'Beach', title: 'Mandangin Island', desc: 'Small island featuring authentic Madurese fishing communities and unspoiled beaches.' },
            'wisata/bukitjaddih.html': { cat: 'Nature', title: 'Jaddih Limestone Hill', desc: 'Unique white limestone landscape with a striking turquoise lake in western Madura.' },
            'wisata/goalebar.html': { cat: 'Nature', title: 'Goa Lebar Cave', desc: 'Natural limestone cave with dramatic rock formations and spacious caverns to explore.' },
            'wisata/baharigiliketapang.html': { cat: 'Beach', title: 'Giliketapang Marine', desc: 'Coastal destination offering sea activities like snorkeling, diving, and fishing.' },
            'wisata/aluntrunjoyo.html': { cat: 'Family', title: 'Trunjoyo City Square', desc: 'Lush public square in central Sampang with family attractions and photo spots.' },
            'wisata/sampangwaterpark.html': { cat: 'Family', title: 'Sampang Water Park', desc: 'Family water park offering fun pools and water slides for visitors of all ages.' },
            'kuliner/satemadura.html': { cat: 'Iconic Dish', title: 'Madura Satay', desc: 'Grilled skewers served with rich savory peanut sauce, rice cakes, and shallots.' },
            'kuliner/bebeksinjay.html': { cat: 'Spiced Duck', title: 'Bebek Sinjay', desc: 'Crispy-yet-tender spiced fried duck served with grated coconut and tangy mango sambal.' },
            'kuliner/nasikobel.html': { cat: 'Fishermen Dish', title: 'Nasi Kobel', desc: 'Traditional Sampang fishermen rice dish with salted fish, shrimp-paste sambal, and greens.' },
            'kuliner/lenolen.html': { cat: 'Traditional Snack', title: 'Len Olen', desc: 'Classic Sampang chewy sweet snack topped with grated coconut and palm sugar.' },
            'kuliner/nasiserpang.html': { cat: 'Coastal Dish', title: 'Nasi Serpang', desc: 'Coastal Madurese rice platter served with assorted seafood sides and spicy sambal.' },
            'kuliner/sotomadura.html': { cat: 'Spiced Soup', title: 'Soto Madura', desc: 'Aromatic turmeric-broth soup served with beef, bean sprouts, vermicelli, and boiled egg.' },
            'kuliner/lontongcampur.html': { cat: 'Local Comfort', title: 'Lontong Campur', desc: 'Compressed rice cakes with vegetables, egg, and tofu in creamy coconut peanut gravy.' },
            'kuliner/kueladrang.html': { cat: 'Local Souvenir', title: 'Kue Ladrang', desc: 'Crispy traditional rice-flour pastry flavored with palm sugar from Sampang.' },
            'sejarah/masjidjamisampang.html': { cat: 'Religious Heritage', title: "Jami' Mosque Sampang", desc: 'Sampang’s oldest 17th-century mosque showcasing classic Madurese architectural details.' },
            'sejarah/astatinggi.html': { cat: 'Royal Complex', title: 'Asta Tinggi', desc: 'Grand stone-carved royal burial complex of Madura’s historic ruling dynasties.' },
            'sejarah/wamassampang.html': { cat: 'Cultural Archive', title: 'Wamas Sampang', desc: 'Public historical archive gallery showcasing Sampang’s cultural records and photos.' },
            'sejarah/makamratuibu.html': { cat: 'Pilgrimage Site', title: 'Ratu Ibu Tomb', desc: 'Revered historical pilgrimage site of Syarifah Ambami in Madegen, Sampang.' },
            'sejarah/makampangerantjakraningrat.html': { cat: 'Historical Figure', title: 'Prince Tjakraningrat Tomb', desc: 'Historic tomb of a Madurese noble who contributed greatly to Islam and governance.' },
            'sejarah/situsbabarantrunojoyo.html': { cat: 'Archaeology', title: 'Pababaran Trunojoyo Site', desc: 'Historical site believed to be the birthplace of Madurese hero Raden Trunojoyo.' },
            'sejarah/rumahadatmadura.html': { cat: 'Traditional Architecture', title: 'Madurese Traditional House', desc: 'Tanean Lanjhang traditional Madurese homes reflecting strong family kinship.' },
            'sejarah/monumenperjuangan.html': { cat: 'Monument', title: 'Sampang Struggle Monument', desc: 'Iconic monument honoring the courage of Sampang’s people during independence.' }
        },
        ar: {
            'wisata/pantaicamplong.html': { cat: 'شواطئ', title: 'شاطئ كامبلونغ', desc: 'شاطئ برمال بيضاء وإطلالة بحرية رائعة مثالي للسباحة والاسترخاء.' },
            'wisata/airterjuntoroan.html': { cat: 'طبيعة', title: 'شلال توروآن', desc: 'شلال بارتفاع 25 متراً تحيط به الأشجار ويصب مباشرة في البحر.' },
            'wisata/pulaumandangin.html': { cat: 'شواطئ', title: 'جزيرة ماندانغين', desc: 'جزيرة صغيرة تضم مجتمع صيادي مادورا الأصيل وشواطئ بكر هادئة.' },
            'wisata/bukitjaddih.html': { cat: 'طبيعة', title: 'تلال جاديه الجيرية', desc: 'تشكيلات صخرية جيرية بيضاء فريدة تتوسطها بحيرة فيروزية ساحرة.' },
            'wisata/goalebar.html': { cat: 'طبيعة', title: 'كهف غوا ليبار', desc: 'كهف طبيعي واسع بتكوينات صخرية جيرية مدهشة لعشاق المغامرة.' },
            'wisata/baharigiliketapang.html': { cat: 'شواطئ', title: 'سياحة جيلي كيتابانغ البحرية', desc: 'وجهة بحرية لأنشطة الغطس والغوص وصيد الأسماك على الساحل.' },
            'wisata/aluntrunjoyo.html': { cat: 'عائلي', title: 'ساحة ترونوجويو', desc: 'حديقة مركزية خضراء في قلب سامبانغ تضم مرافق ترفيهية عائلية.' },
            'wisata/sampangwaterpark.html': { cat: 'عائلي', title: 'حديقة سامبانغ المائية', desc: 'مدينة ألعاب مائية توفر مسابح وألعاباً ترفيهية لجميع الأعمار.' },
            'kuliner/satemadura.html': { cat: 'طبق شهير', title: 'ساتي مادورا', desc: 'أسياخ لحم مشوية بصلصة الفول السوداني الغنية مع اللونتوج والبصل.' },
            'kuliner/bebeksinjay.html': { cat: 'بط متبل', title: 'بط سينجاي المقلي', desc: 'بط مقرمش بتوابل مادورا يُقدم مع مبشور جوز الهند وصلصة المانجو الحارة.' },
            'kuliner/nasikobel.html': { cat: 'طبق الصيادين', title: 'ناسي كوبيل', desc: 'وجبة صيادي سامبانغ التقليدية مع السمك المملح وصلصة الروبيان الحارة.' },
            'kuliner/lenolen.html': { cat: 'حلوى شعبية', title: 'لين أولين', desc: 'حلوى تقليدية من سامبانغ بقوام طري ومذاق حلو مع جوز الهند.' },
            'kuliner/nasiserpang.html': { cat: 'طبق ساحلي', title: 'ناسي سيربانغ', desc: 'أرز مع تشكيلة أطباق بحرية من سواحل مادورا وصلصة فلفل حارة.' },
            'kuliner/sotomadura.html': { cat: 'شوربة متبلة', title: 'سوتو مادورا', desc: 'حساء كركم عطري مع اللحم والشعيرية وبراعم الفول والبيض المسلوق.' },
            'kuliner/lontongcampur.html': { cat: 'طبق شعبي', title: 'لونتونغ شامبور', desc: 'كعك الأرز مع الخضار والبيض والتوفو في مرق جوز الهند وصلصة الفول السوداني.' },
            'kuliner/kueladrang.html': { cat: 'هدايا شعبية', title: 'كعكة لادرانغ', desc: 'مقرمشات تقليدية من دقيق الأرز وسكر النخيل بنكهة سامبانغ الأصيلة.' },
            'sejarah/masjidjamisampang.html': { cat: 'تراث ديني', title: 'مسجد سامبانغ الجامع', desc: 'أقدم مسجد في سامبانغ بُني في القرن السابع عشر بطراز مادورا المعماري.' },
            'sejarah/astatinggi.html': { cat: 'مجمع ملكي', title: 'أستا تينغي', desc: 'مجمع أضرحة ملكية تاريخية لسلالات مادورا الحاكمة بنقوش حجرية مهيبة.' },
            'sejarah/wamassampang.html': { cat: 'أرشيف ثقافي', title: 'معرض واماس سامبانغ', desc: 'معرض أرشيف تاريخي يوثق ذاكرة المجتمع المادوري في قلب المدينة.' },
            'sejarah/makamratuibu.html': { cat: 'مزار تاريخي', title: 'ضريح راتو إيبو', desc: 'موقع زيارة تاريخي وروحاني عريق في منطقة ماديغين بسامبانغ.' },
            'sejarah/makampangerantjakraningrat.html': { cat: 'شخصية تاريخية', title: 'ضريح الأمير جاكرانينغرات', desc: 'ضريح تاريخي لأحد أمراء مادورا الذين أسهموا في نشر الإسلام وبناء المنطقة.' },
            'sejarah/situsbabarantrunojoyo.html': { cat: 'آثار', title: 'موقع باباباران ترونوجويو', desc: 'موقع أثري يُعتقد أنه مسقط رأس البطل القومي المادوري رادين ترونوجويو.' },
            'sejarah/rumahadatmadura.html': { cat: 'عمارة تقليدية', title: 'البيت المادوري التقليدي', desc: 'عمارة تانيان لانجانغ التقليدية التي تجسد الترابط الأسري في مادورا.' },
            'sejarah/monumenperjuangan.html': { cat: 'نصب تذكاري', title: 'نصب كفاح سامبانغ', desc: 'نصب تذكاري بارز يخلّد بسالة أهالي سامبانغ في الدفاع عن الاستقلال.' }
        },
        zh: {
            'wisata/pantaicamplong.html': { cat: '海滩', title: '甘普隆海滩', desc: '洁白细腻的沙滩与开阔海景，非常适合游泳与休闲漫步。' },
            'wisata/airterjuntoroan.html': { cat: '自然', title: '托罗安瀑布', desc: '高约25米、绿林环绕并直接落入大海的罕见海岸瀑布。' },
            'wisata/pulaumandangin.html': { cat: '海滩', title: '曼丹金岛', desc: '保留马都拉传统渔民生活风貌与原生态海滩的小岛。' },
            'wisata/bukitjaddih.html': { cat: '自然', title: '贾迪石灰岩山丘', desc: '白色石灰岩奇观与碧绿湖泊交相辉映的独特地貌。' },
            'wisata/goalebar.html': { cat: '自然', title: '勒巴尔天然溶洞', desc: '拥有宏伟石灰岩穹顶与宽阔洞穴通道的探险胜地。' },
            'wisata/baharigiliketapang.html': { cat: '海滩', title: '吉利克塔邦海洋区', desc: '提供浮潜、潜水与海钓等多种水上活动的滨海景区。' },
            'wisata/aluntrunjoyo.html': { cat: '亲子', title: '特鲁诺乔约广场', desc: '桑邦市中心绿意盎然的市民公园，适合亲子休闲与拍照打卡。' },
            'wisata/sampangwaterpark.html': { cat: '亲子', title: '桑邦水上乐园', desc: '适合各年龄段游客的综合性水上戏水与亲子游乐场。' },
            'kuliner/satemadura.html': { cat: '经典美食', title: '马都拉沙爹', desc: '炭烤肉串搭配浓郁花生酱、米糕与红葱头，风味十足。' },
            'kuliner/bebeksinjay.html': { cat: '香料炸鸭', title: '辛杰脆皮鸭', desc: '外酥里嫩的香料炸鸭，配椰丝碎和酸辣青芒辣酱。' },
            'kuliner/nasikobel.html': { cat: '渔民料理', title: '科贝尔饭', desc: '桑邦渔民传统餐食，配咸鱼、虾酱辣椒与新鲜蔬菜。' },
            'kuliner/lenolen.html': { cat: '传统小吃', title: 'Len Olen 甜糕', desc: '桑邦传统软糯点心，香甜软Q并伴有椰香风味。' },
            'kuliner/nasiserpang.html': { cat: '海鲜风味', title: '瑟庞海鲜饭', desc: '搭配多种马都拉沿海特色海鲜配菜与香辣酱料的米饭拼盘。' },
            'kuliner/sotomadura.html': { cat: '香料汤品', title: '马都拉索托汤', desc: '姜黄香料熬制的金黄肉汤，配粉丝、豆芽与水煮蛋。' },
            'kuliner/lontongcampur.html': { cat: '平民美味', title: '什锦米糕汤', desc: '米糕搭配蔬菜、鸡蛋与豆腐，淋上浓郁椰香花生酱汁。' },
            'kuliner/kueladrang.html': { cat: '特色伴手礼', title: '拉德朗脆饼', desc: '以米粉和棕榈糖制成的桑邦传统酥脆点心。' },
            'sejarah/masjidjamisampang.html': { cat: '宗教古迹', title: '桑邦大清真寺', desc: '建于17世纪的桑邦最古老清真寺，融合经典马都拉建筑特色。' },
            'sejarah/astatinggi.html': { cat: '王室陵园', title: '阿斯塔廷吉王陵', desc: '马都拉历代王室贵族陵寝群，石雕工艺宏伟庄严。' },
            'sejarah/wamassampang.html': { cat: '文化档案馆', title: '桑邦 WAMAS 档案馆', desc: '位于桑邦市中心的社会历史档案与文化影像展馆。' },
            'sejarah/makamratuibu.html': { cat: '朝圣遗址', title: '拉图伊布陵墓', desc: '位于桑邦马德根的历史名胜与重要精神文化朝圣地。' },
            'sejarah/makampangerantjakraningrat.html': { cat: '历史人物', title: '查克拉宁拉特王子墓', desc: '马都拉历史名臣陵墓，纪念其对伊斯兰传播与地方治理的贡献。' },
            'sejarah/situsbabarantrunojoyo.html': { cat: '考古遗址', title: '特鲁诺乔约诞生地遗址', desc: '相传为马都拉民族英雄拉登·特鲁诺乔约出生地的历史遗址。' },
            'sejarah/rumahadatmadura.html': { cat: '传统建筑', title: '马都拉传统民居', desc: '展现马都拉家族聚居智慧与地方建筑美学的传统院落。' },
            'sejarah/monumenperjuangan.html': { cat: '纪念碑', title: '桑邦独立斗争纪念碑', desc: '纪念桑邦人民保卫国家独立英勇事迹的城市地标纪念碑。' }
        }
    };

    // Simpan salinan teks asli bahasa Indonesia dari DOM saat halaman dimuat
    const ORIGINAL_CARDS = new Map();
    document.querySelectorAll('#wisata .grid-item, #kuliner .grid-item, #sejarah .grid-item').forEach(card => {
        const href = card.getAttribute('href');
        const catEl = card.querySelector('.item-category');
        const titleEl = card.querySelector('h3');
        const descEl = card.querySelector('p');
        if (href && titleEl) {
            ORIGINAL_CARDS.set(href, {
                cat: catEl ? catEl.textContent : '',
                title: titleEl.textContent,
                desc: descEl ? descEl.textContent : ''
            });
        }
    });

    let currentLang = 'id';
    try {
        const savedLang = localStorage.getItem(LANG_KEY);
        if (savedLang && TRANSLATIONS[savedLang]) currentLang = savedLang;
    } catch (e) { /* abaikan */ }

    let currentActivePin = 'camplong';
    let currentDictTab = 'umum';
    let currentGuideTab = 'rute';

    // Helper: penyimpanan Daftar Rencana Wisata
    function getSavedPlan() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (err) {
            return [];
        }
    }

    function savePlan(list) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (err) { /* abaikan */ }
    }

    function isSaved(path) {
        return getSavedPlan().some(item => item.path === path);
    }

    function togglePlanItem(itemData) {
        const list = getSavedPlan();
        const idx = list.findIndex(x => x.path === itemData.path);
        if (idx >= 0) list.splice(idx, 1);
        else list.push(itemData);
        savePlan(list);
        syncPlanUI();
        return idx < 0;
    }

    // 1. Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show');
            const icon = mobileMenuToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars', !navMenu.classList.contains('show'));
                icon.classList.toggle('fa-times', navMenu.classList.contains('show'));
            }
        });
    }

    // 2. Pastikan kontrol header (Bahasa, Cari, Rencana) & Logo Peta Madura tampil konsisten di halaman detail
    const navEl = document.querySelector('header nav');
    if (navEl && !document.getElementById('openSearchBtn')) {
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'header-actions';
        actionsDiv.innerHTML = `
            <select id="langSelect" class="lang-select" aria-label="Pilih bahasa">
                <option value="id">ID • Indonesia</option>
                <option value="en">EN • English</option>
                <option value="ar">AR • العربية</option>
                <option value="zh">ZH • 中文</option>
            </select>
            <button type="button" class="header-action-btn" id="openSearchBtn" aria-label="Cari seluruh konten">
                <i class="fas fa-search"></i>
                <span class="action-label">Cari</span>
            </button>
            <button type="button" class="header-action-btn" id="openPlanBtn" aria-label="Daftar rencana kunjungan">
                <i class="far fa-bookmark"></i>
                <span class="action-label">Rencana</span>
                <span class="plan-badge" id="planCount">0</span>
            </button>
        `;
        if (mobileMenuToggle) navEl.insertBefore(actionsDiv, mobileMenuToggle);
        else navEl.appendChild(actionsDiv);
    }

    if (isDetailPage) {
        const logoIcon = document.querySelector('header .logo-icon');
        if (logoIcon) {
            logoIcon.className = 'logo-map';
            logoIcon.innerHTML = MADURA_LOGO_SVG;
        }
        const logoText = document.querySelector('header .logo-text');
        if (logoText && !logoText.querySelector('.logo-sub')) {
            const sub = document.createElement('span');
            sub.className = 'logo-sub';
            sub.id = 'logoSubText';
            sub.textContent = 'Pulau Madura • Jawa Timur';
            logoText.appendChild(sub);
        }
        const logoBox = document.querySelector('header .logo');
        if (logoBox && logoBox.tagName !== 'A') {
            logoBox.style.cursor = 'pointer';
            logoBox.addEventListener('click', () => { window.location.href = '../index.html'; });
        }
    }

    // 3. Back-to-top button
    let backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) {
        backToTopBtn = document.createElement('a');
        backToTopBtn.id = 'backToTop';
        backToTopBtn.className = 'back-to-top';
        backToTopBtn.href = '#';
        backToTopBtn.setAttribute('aria-label', 'Kembali ke atas');
        backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        document.body.appendChild(backToTopBtn);
    }

    function toggleBackToTopButton() {
        if (backToTopBtn) backToTopBtn.classList.toggle('visible', window.scrollY > 300);
    }

    backToTopBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (header) header.classList.toggle('scrolled', window.scrollY > 30);
        toggleBackToTopButton();
    });

    // 4. Hero Slider
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    let currentSlide = 0;

    function showSlide(index) {
        if (slides.length === 0) return;
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        slides[index].classList.add('active');
        if (indicators[index]) indicators[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() { if (slides.length > 0) showSlide((currentSlide + 1) % slides.length); }
    function prevSlide() { if (slides.length > 0) showSlide((currentSlide - 1 + slides.length) % slides.length); }

    if (slides.length > 0) {
        let slideInterval = setInterval(nextSlide, 5500);
        const resetInterval = () => { clearInterval(slideInterval); slideInterval = setInterval(nextSlide, 5500); };
        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetInterval(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetInterval(); });
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => { showSlide(index); resetInterval(); });
        });
    }

    // 5. Filter terpadu untuk Wisata, Kuliner, dan Sejarah
    function setupSectionFilter(sectionId, searchInputId, emptyStateId) {
        const section = document.getElementById(sectionId);
        if (!section) return;
        const filterButtons = section.querySelectorAll('.filter-btn');
        const gridItems = section.querySelectorAll('.grid-item');
        const searchInput = searchInputId ? document.getElementById(searchInputId) : null;
        const emptyState = emptyStateId ? document.getElementById(emptyStateId) : null;
        let activeFilter = 'all';

        function applyFilters() {
            const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
            let visibleCount = 0;
            gridItems.forEach(item => {
                const category = item.getAttribute('data-category') || '';
                const text = item.textContent.toLowerCase();
                const matchCat = activeFilter === 'all' || category === activeFilter;
                const matchText = query === '' || text.includes(query);
                if (matchCat && matchText) { item.style.display = 'flex'; visibleCount++; }
                else { item.style.display = 'none'; }
            });
            if (emptyState) emptyState.classList.toggle('show', visibleCount === 0);
        }

        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeFilter = btn.getAttribute('data-filter') || 'all';
                applyFilters();
            });
        });

        if (searchInput) searchInput.addEventListener('input', applyFilters);
    }

    setupSectionFilter('wisata', 'wisataSearch', 'wisataEmpty');
    setupSectionFilter('kuliner', null, null);
    setupSectionFilter('sejarah', null, null);

    // 6. Kamus Mini Bahasa Madura
    const dictGrid = document.getElementById('dictGrid');
    const dictTabs = document.querySelectorAll('.dict-tab');

    function renderDict(tabKey) {
        currentDictTab = tabKey || 'umum';
        if (!dictGrid) return;
        const langPack = DICT_DATA[currentLang] || DICT_DATA.id;
        const entries = langPack[currentDictTab] || langPack.umum;
        dictGrid.innerHTML = entries.map(entry => `
            <div class="dict-card">
                <div class="dict-word">${entry.word}</div>
                <div class="dict-phonetic">${entry.phonetic}</div>
                <div class="dict-meaning">${entry.meaning}</div>
            </div>
        `).join('');
    }

    if (dictTabs.length > 0) {
        dictTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                dictTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                renderDict(tab.getAttribute('data-dict'));
            });
        });
    }

    // 7. Panduan Berkunjung Tabs
    const guideBody = document.getElementById('guideBody');
    const guideTabs = document.querySelectorAll('.guide-tab');

    function renderGuide(tabKey) {
        currentGuideTab = tabKey || 'rute';
        if (!guideBody) return;
        const langPack = GUIDE_DATA[currentLang] || GUIDE_DATA.id;
        const data = langPack[currentGuideTab] || langPack.rute;
        guideBody.innerHTML = `
            <h4>${data.title}</h4>
            <p>${data.desc}</p>
            <ul class="guide-points">
                ${data.points.map(pt => `<li><i class="fas fa-chevron-right"></i> ${pt}</li>`).join('')}
            </ul>
        `;
    }

    if (guideTabs.length > 0) {
        guideTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                guideTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                renderGuide(tab.getAttribute('data-guide'));
            });
        });
    }

    // 8. Peta Interaktif Pulau Madura
    const mapPins = document.querySelectorAll('.map-pin');
    const mapPills = document.querySelectorAll('.map-pill-btn');

    function selectMapPin(pinKey) {
        const pin = MAP_PINS[pinKey];
        if (!pin) return;
        currentActivePin = pinKey;

        mapPins.forEach(el => el.classList.toggle('active', el.getAttribute('data-pin') === pinKey));
        mapPills.forEach(el => el.classList.toggle('active', el.getAttribute('data-pin') === pinKey));

        const locData = pin.i18n[currentLang] || pin.i18n.id;
        const t = TRANSLATIONS[currentLang] || TRANSLATIONS.id;

        const imgEl = document.getElementById('mapInfoImg');
        const tagEl = document.getElementById('mapInfoTag');
        const titleEl = document.getElementById('mapInfoTitle');
        const descEl = document.getElementById('mapInfoDesc');
        const distEl = document.getElementById('mapInfoDistance');
        const rateEl = document.getElementById('mapInfoRating');
        const linkEl = document.getElementById('mapInfoLink');

        if (imgEl) { imgEl.src = pin.img; imgEl.alt = locData.title; }
        if (tagEl) tagEl.textContent = locData.tag;
        if (titleEl) titleEl.textContent = locData.title;
        if (descEl) descEl.textContent = locData.desc;
        if (distEl) distEl.innerHTML = `<i class="fas fa-road"></i> ${locData.dist}`;
        if (rateEl) rateEl.innerHTML = `<i class="fas fa-star" style="color:#c8961e;"></i> ${pin.rating}`;
        if (linkEl) {
            linkEl.href = pin.href;
            linkEl.innerHTML = `${t.openDetail} <i class="fas fa-arrow-right"></i>`;
        }
    }

    mapPins.forEach(pin => pin.addEventListener('click', () => selectMapPin(pin.getAttribute('data-pin'))));
    mapPills.forEach(pill => pill.addEventListener('click', () => selectMapPin(pill.getAttribute('data-pin'))));

    // 9. Tombol Bookmark di setiap kartu halaman utama
    if (!isDetailPage) {
        document.querySelectorAll('.grid-item').forEach(card => {
            const href = card.getAttribute('href');
            const imgWrap = card.querySelector('.item-img-wrap');
            const match = CATALOG.find(item => item.path === href);
            if (!imgWrap || !match) return;

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'card-bookmark-btn';
            btn.setAttribute('data-path', match.path);
            btn.setAttribute('aria-label', `Simpan ${match.title} ke rencana wisata`);
            btn.innerHTML = '<i class="far fa-bookmark"></i>';
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                togglePlanItem(match);
            });
            imgWrap.appendChild(btn);
        });
    }

    // 10. Fitur Halaman Detail: Breadcrumb, Simpan & Share, Baca Juga
    if (isDetailPage) {
        const currentFile = window.location.pathname.split('/').slice(-2).join('/');
        const currentItem = CATALOG.find(item => item.path === currentFile);
        const detailContainer = document.querySelector('.detail-page .container');
        const detailHeader = document.querySelector('.detail-header');

        if (currentItem && detailHeader) {
            const sectionAnchor = currentItem.group.toLowerCase();
            const breadcrumb = document.createElement('div');
            breadcrumb.className = 'detail-breadcrumb';
            breadcrumb.id = 'detailBreadcrumb';
            breadcrumb.innerHTML = `
                <a href="../index.html" id="bcHome">Beranda</a>
                <span>/</span>
                <a href="../index.html#${sectionAnchor}" id="bcGroup">${currentItem.group}</a>
                <span>/</span>
                <span id="bcTitle">${currentItem.title}</span>
            `;
            detailHeader.parentNode.insertBefore(breadcrumb, detailHeader);

            const actionsBar = document.createElement('div');
            actionsBar.className = 'detail-actions';
            actionsBar.innerHTML = `
                <button type="button" class="detail-action-btn" id="detailSaveBtn" data-path="${currentItem.path}">
                    <i class="far fa-bookmark"></i> <span>Simpan ke Rencana Wisata</span>
                </button>
                <a class="detail-action-btn" id="detailWaBtn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(currentItem.title + ' - Wisata Sampang Madura: ' + window.location.href)}">
                    <i class="fab fa-whatsapp"></i> <span id="waLabel">Bagikan ke WhatsApp</span>
                </a>
                <button type="button" class="detail-action-btn" id="copyLinkBtn">
                    <i class="fas fa-link"></i> <span id="copyLinkLabel">Salin Tautan</span>
                </button>
            `;
            detailHeader.appendChild(actionsBar);

            const detailSaveBtn = document.getElementById('detailSaveBtn');
            if (detailSaveBtn) detailSaveBtn.addEventListener('click', () => togglePlanItem(currentItem));

            const copyLinkBtn = document.getElementById('copyLinkBtn');
            if (copyLinkBtn) {
                copyLinkBtn.addEventListener('click', () => {
                    if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
                    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
                    const lbl = document.getElementById('copyLinkLabel');
                    if (lbl) lbl.textContent = t.detailUI.copied;
                    setTimeout(() => { if (lbl) lbl.textContent = t.detailUI.copy; }, 1800);
                });
            }
        }

        if (currentItem && detailContainer) {
            const related = CATALOG.filter(item => item.group === currentItem.group && item.path !== currentItem.path).slice(0, 3);
            if (related.length > 0) {
                const relatedSection = document.createElement('div');
                relatedSection.className = 'related-section';
                relatedSection.id = 'relatedSection';
                relatedSection.innerHTML = `
                    <h2 id="relatedHeading">Baca Juga di Sampang</h2>
                    <div class="related-grid">
                        ${related.map(item => `
                            <a href="../${item.path}" class="grid-item" data-rel-path="${item.path}">
                                <div class="item-img-wrap">
                                    <img src="${item.img}" alt="${item.title}" class="item-img">
                                </div>
                                <div class="item-content">
                                    <span class="item-category">${item.tag}</span>
                                    <h3>${item.title}</h3>
                                    <div class="item-meta">
                                        <span class="location"><i class="fas fa-map-marker-alt"></i> ${item.loc}</span>
                                        <span class="read-more-btn" style="margin-top:0">Baca <i class="fas fa-arrow-right"></i></span>
                                    </div>
                                </div>
                            </a>
                        `).join('')}
                    </div>
                `;
                detailContainer.appendChild(relatedSection);
            }
        }
    }

    // 11. Modal Pencarian Global
    const searchModal = document.createElement('div');
    searchModal.className = 'search-modal';
    searchModal.innerHTML = `
        <div class="search-modal-box" role="dialog" aria-label="Pencarian Wisata Sampang">
            <div class="search-modal-head">
                <i class="fas fa-search"></i>
                <input type="text" id="globalSearchInput" placeholder="Cari wisata, kuliner, atau situs sejarah Sampang..." autocomplete="off">
                <button type="button" class="search-modal-close" id="closeSearchBtn" aria-label="Tutup pencarian"><i class="fas fa-times"></i></button>
            </div>
            <div class="search-results-list" id="globalSearchResults"></div>
        </div>
    `;
    document.body.appendChild(searchModal);

    const globalSearchInput = document.getElementById('globalSearchInput');
    const globalSearchResults = document.getElementById('globalSearchResults');
    const closeSearchBtn = document.getElementById('closeSearchBtn');
    const openSearchBtn = document.getElementById('openSearchBtn');

    function getLocalizedCardText(item) {
        if (currentLang === 'id') return { title: item.title, cat: item.tag };
        const dict = CARD_TRANSLATIONS[currentLang] && CARD_TRANSLATIONS[currentLang][item.path];
        return dict ? { title: dict.title, cat: dict.cat } : { title: item.title, cat: item.tag };
    }

    function renderSearchResults(query) {
        const q = query.trim().toLowerCase();
        const matches = q === ''
            ? CATALOG.slice(0, 6)
            : CATALOG.filter(item => {
                const locText = getLocalizedCardText(item);
                return (
                    item.title.toLowerCase().includes(q) ||
                    locText.title.toLowerCase().includes(q) ||
                    item.group.toLowerCase().includes(q) ||
                    item.tag.toLowerCase().includes(q) ||
                    item.loc.toLowerCase().includes(q)
                );
            });

        if (matches.length === 0) {
            const t = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
            globalSearchResults.innerHTML = `<p style="padding:18px 0;color:#666;text-align:center;">${t.emptySearch}</p>`;
            return;
        }

        globalSearchResults.innerHTML = matches.map(item => {
            const locText = getLocalizedCardText(item);
            return `
                <a href="${pathPrefix}${item.path}" class="search-result-item">
                    <div>
                        <span class="search-result-tag">${item.group} • ${locText.cat}</span>
                        <h4>${locText.title}</h4>
                    </div>
                    <span class="search-result-loc"><i class="fas fa-map-marker-alt"></i> ${item.loc}</span>
                </a>
            `;
        }).join('');
    }

    function openSearchModal() {
        searchModal.classList.add('open');
        renderSearchResults('');
        setTimeout(() => globalSearchInput && globalSearchInput.focus(), 50);
    }

    function closeSearchModal() { searchModal.classList.remove('open'); }

    if (openSearchBtn) openSearchBtn.addEventListener('click', openSearchModal);
    if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearchModal);
    if (globalSearchInput) globalSearchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
    searchModal.addEventListener('click', (e) => { if (e.target === searchModal) closeSearchModal(); });

    // 12. Drawer Rencana Wisata
    const planBackdrop = document.createElement('div');
    planBackdrop.className = 'plan-backdrop';
    const planDrawer = document.createElement('aside');
    planDrawer.className = 'plan-drawer';
    planDrawer.setAttribute('aria-label', 'Daftar Rencana Kunjungan');
    planDrawer.innerHTML = `
        <div class="plan-drawer-header">
            <h3 id="planDrawerTitle">Rencana Kunjungan Sampang</h3>
            <button type="button" class="search-modal-close" id="closePlanBtn" aria-label="Tutup daftar"><i class="fas fa-times"></i></button>
        </div>
        <div class="plan-drawer-body" id="planDrawerBody"></div>
        <div class="plan-drawer-footer">
            <button type="button" class="btn btn-dark" id="copyPlanBtn"><i class="far fa-copy"></i> <span>Salin Daftar</span></button>
            <button type="button" class="btn" id="clearPlanBtn"><i class="far fa-trash-alt"></i> <span>Kosongkan</span></button>
        </div>
    `;
    document.body.appendChild(planBackdrop);
    document.body.appendChild(planDrawer);

    const openPlanBtn = document.getElementById('openPlanBtn');
    const closePlanBtn = document.getElementById('closePlanBtn');
    const planDrawerBody = document.getElementById('planDrawerBody');
    const copyPlanBtn = document.getElementById('copyPlanBtn');
    const clearPlanBtn = document.getElementById('clearPlanBtn');

    function syncPlanUI() {
        const t = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
        const saved = getSavedPlan();
        const badge = document.getElementById('planCount');
        if (badge) badge.textContent = String(saved.length);

        document.querySelectorAll('.card-bookmark-btn').forEach(btn => {
            const savedState = isSaved(btn.getAttribute('data-path'));
            btn.classList.toggle('saved', savedState);
            const icon = btn.querySelector('i');
            if (icon) icon.className = savedState ? 'fas fa-bookmark' : 'far fa-bookmark';
        });

        const detailSaveBtn = document.getElementById('detailSaveBtn');
        if (detailSaveBtn) {
            const savedState = isSaved(detailSaveBtn.getAttribute('data-path'));
            detailSaveBtn.classList.toggle('saved', savedState);
            detailSaveBtn.innerHTML = savedState
                ? `<i class="fas fa-bookmark"></i> <span>${t.detailUI.saved}</span>`
                : `<i class="far fa-bookmark"></i> <span>${t.detailUI.save}</span>`;
        }

        if (saved.length === 0) {
            planDrawerBody.innerHTML = `<div class="plan-empty">${t.planEmpty}</div>`;
        } else {
            planDrawerBody.innerHTML = saved.map(item => {
                const loc = getLocalizedCardText(item);
                return `
                    <div class="plan-item-row">
                        <div>
                            <span class="plan-item-cat">${item.group} • ${item.loc}</span>
                            <a href="${pathPrefix}${item.path}">${loc.title}</a>
                        </div>
                        <button type="button" class="plan-remove-btn" data-remove="${item.path}" aria-label="Hapus ${loc.title}">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `;
            }).join('');

            planDrawerBody.querySelectorAll('.plan-remove-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const targetPath = btn.getAttribute('data-remove');
                    savePlan(getSavedPlan().filter(item => item.path !== targetPath));
                    syncPlanUI();
                });
            });
        }
    }

    function openPlanDrawer() {
        syncPlanUI();
        planBackdrop.classList.add('open');
        planDrawer.classList.add('open');
    }

    function closePlanDrawer() {
        planBackdrop.classList.remove('open');
        planDrawer.classList.remove('open');
    }

    if (openPlanBtn) openPlanBtn.addEventListener('click', openPlanDrawer);
    if (closePlanBtn) closePlanBtn.addEventListener('click', closePlanDrawer);
    planBackdrop.addEventListener('click', closePlanDrawer);

    if (copyPlanBtn) {
        copyPlanBtn.addEventListener('click', () => {
            const saved = getSavedPlan();
            if (saved.length === 0) return;
            const summary = saved.map((it, i) => `${i + 1}. ${getLocalizedCardText(it).title} (${it.loc})`).join('\n');
            if (navigator.clipboard) navigator.clipboard.writeText(summary);
            const t = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
            copyPlanBtn.innerHTML = `<i class="fas fa-check"></i> <span>${t.detailUI.copied}</span>`;
            setTimeout(() => {
                copyPlanBtn.innerHTML = `<i class="far fa-copy"></i> <span>${t.planCopy}</span>`;
            }, 1800);
        });
    }

    if (clearPlanBtn) {
        clearPlanBtn.addEventListener('click', () => { savePlan([]); syncPlanUI(); });
    }

    // 13. Terapkan Perubahan Bahasa (ID / EN / AR / ZH)
    function applyLanguage(lang) {
        if (!TRANSLATIONS[lang]) lang = 'id';
        currentLang = lang;
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* abaikan */ }

        const t = TRANSLATIONS[lang];
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

        const langSelect = document.getElementById('langSelect');
        if (langSelect) langSelect.value = lang;

        const logoSub = document.getElementById('logoSubText');
        if (logoSub) logoSub.textContent = t.logoSub;

        const searchBtnLbl = document.querySelector('#openSearchBtn .action-label');
        if (searchBtnLbl) searchBtnLbl.textContent = t.btnSearch;
        const planBtnLbl = document.querySelector('#openPlanBtn .action-label');
        if (planBtnLbl) planBtnLbl.textContent = t.btnPlan;

        const navLinks = document.querySelectorAll('#nav-menu li a');
        if (!isDetailPage && navLinks.length >= 7) {
            navLinks.forEach((a, i) => { if (t.nav[i]) a.textContent = t.nav[i]; });
        } else if (isDetailPage && navLinks.length >= 5) {
            const detailNavMap = [t.nav[0], t.nav[1], t.nav[2], t.nav[3], t.nav[6]];
            navLinks.forEach((a, i) => { if (detailNavMap[i]) a.textContent = detailNavMap[i]; });
        }

        // Modal Search & Drawer
        if (globalSearchInput) globalSearchInput.placeholder = t.searchModalPh;
        const drawerTitle = document.getElementById('planDrawerTitle');
        if (drawerTitle) drawerTitle.textContent = t.planTitle;
        if (copyPlanBtn) copyPlanBtn.innerHTML = `<i class="far fa-copy"></i> <span>${t.planCopy}</span>`;
        if (clearPlanBtn) clearPlanBtn.innerHTML = `<i class="far fa-trash-alt"></i> <span>${t.planClear}</span>`;

        if (!isDetailPage) {
            document.title = t.docTitle;

            // Hero slides
            document.querySelectorAll('.hero-slider .slide').forEach((slide, i) => {
                const s = t.heroSlides[i];
                if (!s) return;
                const k = slide.querySelector('.hero-kicker');
                const h = slide.querySelector('h1');
                const p = slide.querySelector('p');
                const b = slide.querySelector('.btn');
                if (k) k.textContent = s.kicker;
                if (h) h.textContent = s.title;
                if (p) p.textContent = s.desc;
                if (b) b.innerHTML = `${s.cta} <i class="fas fa-arrow-right"></i>`;
            });

            // Sidebar Pilihan Redaksi
            const sbHead = document.querySelector('.sidebar-heading');
            if (sbHead) sbHead.textContent = t.sidebarHeading;
            document.querySelectorAll('.sidebar-item').forEach((item, i) => {
                const s = t.sidebarItems[i];
                if (!s) return;
                const tg = item.querySelector('.sidebar-tag');
                const h3 = item.querySelector('h3');
                if (tg) tg.textContent = s.tag;
                if (h3) h3.textContent = s.title;
            });

            // Pita bawah hero
            const bLeft = document.querySelector('.madura-band strong');
            const bQuote = document.querySelector('.madura-band-quote');
            if (bLeft) bLeft.textContent = t.bandLeft;
            if (bQuote) bQuote.textContent = t.bandQuote;

            // Section Headers
            ['wisata', 'kuliner', 'sejarah', 'budaya', 'peta', 'panduan'].forEach(secId => {
                const sec = document.getElementById(secId);
                const sData = t.sections[secId];
                if (!sec || !sData) return;
                const k = sec.querySelector('.section-header-editorial .kicker');
                const h = sec.querySelector('.section-header-editorial h2');
                const p = sec.querySelector('.section-header-editorial p');
                if (k) k.textContent = sData.kicker;
                if (h) h.textContent = sData.title;
                if (p) p.textContent = sData.desc;
            });

            const wSearch = document.getElementById('wisataSearch');
            if (wSearch) wSearch.placeholder = t.sections.wisata.searchPh;
            const wEmpty = document.getElementById('wisataEmpty');
            if (wEmpty) wEmpty.textContent = t.emptySearch;

            // Filter Buttons
            document.querySelectorAll('#wisata .filter-btn').forEach((btn, i) => { if (t.filters.wisata[i]) btn.textContent = t.filters.wisata[i]; });
            document.querySelectorAll('#kulinerFilters .filter-btn').forEach((btn, i) => { if (t.filters.kuliner[i]) btn.textContent = t.filters.kuliner[i]; });
            document.querySelectorAll('#sejarahFilters .filter-btn').forEach((btn, i) => { if (t.filters.sejarah[i]) btn.textContent = t.filters.sejarah[i]; });

            // Semua 24 Kartu (Wisata, Kuliner, Sejarah)
            document.querySelectorAll('#wisata .grid-item, #kuliner .grid-item, #sejarah .grid-item').forEach(card => {
                const href = card.getAttribute('href');
                const orig = ORIGINAL_CARDS.get(href);
                if (!orig) return;
                const catEl = card.querySelector('.item-category');
                const titleEl = card.querySelector('h3');
                const descEl = card.querySelector('p');
                const rmEl = card.querySelector('.read-more-btn');

                if (lang === 'id') {
                    if (catEl) catEl.textContent = orig.cat;
                    if (titleEl) titleEl.textContent = orig.title;
                    if (descEl) descEl.textContent = orig.desc;
                } else {
                    const tr = CARD_TRANSLATIONS[lang] && CARD_TRANSLATIONS[lang][href];
                    if (tr) {
                        if (catEl) catEl.textContent = tr.cat;
                        if (titleEl) titleEl.textContent = tr.title;
                        if (descEl) descEl.textContent = tr.desc;
                    }
                }
                if (rmEl) rmEl.innerHTML = `${t.readMore} <i class="fas fa-arrow-right"></i>`;
            });

            // Budaya cards & quote & Kamus
            document.querySelectorAll('#budaya .culture-card').forEach((card, i) => {
                const c = t.cultureCards[i];
                if (!c) return;
                const sp = card.querySelector('span');
                const h3 = card.querySelector('h3');
                const p = card.querySelector('p');
                if (sp) sp.textContent = c.tag;
                if (h3) h3.textContent = c.title;
                if (p) p.textContent = c.desc;
            });

            const qMeaning = document.querySelector('#budaya .madura-quote-box p');
            const qBtn = document.querySelector('#budaya .madura-quote-box .btn');
            if (qMeaning) qMeaning.textContent = t.quoteMeaning;
            if (qBtn) qBtn.innerHTML = `${t.quoteBtn} <i class="fas fa-arrow-right"></i>`;

            const dTitle = document.querySelector('#kamusMadura .dict-header h3');
            if (dTitle) dTitle.textContent = t.dictTitle;
            document.querySelectorAll('#kamusMadura .dict-tab').forEach((tab, i) => { if (t.dictTabs[i]) tab.textContent = t.dictTabs[i]; });
            renderDict(currentDictTab);

            // Peta & Panduan
            selectMapPin(currentActivePin);
            document.querySelectorAll('#panduan .agenda-item').forEach((item, i) => {
                const ag = t.agenda[i];
                if (!ag) return;
                const tm = item.querySelector('.agenda-time');
                const h3 = item.querySelector('h3');
                const p = item.querySelector('p');
                if (tm) tm.textContent = ag.time;
                if (h3) h3.textContent = ag.title;
                if (p) p.textContent = ag.desc;
            });
            document.querySelectorAll('#panduan .guide-tab').forEach((tab, i) => { if (t.guideTabs[i]) tab.textContent = t.guideTabs[i]; });
            renderGuide(currentGuideTab);

            // Tentang Sampang
            const aboutSec = document.getElementById('tentang');
            if (aboutSec) {
                const abK = aboutSec.querySelector('.kicker');
                const abH = aboutSec.querySelector('h2');
                const abPs = aboutSec.querySelectorAll('.about-text p');
                const abBtn = aboutSec.querySelector('.btn');
                if (abK) abK.textContent = t.sections.tentang.kicker;
                if (abH) abH.textContent = t.sections.tentang.title;
                if (abPs[0]) abPs[0].textContent = t.sections.tentang.p1;
                if (abPs[1]) abPs[1].textContent = t.sections.tentang.p2;
                if (abBtn) abBtn.innerHTML = `${t.sections.tentang.backTop} <i class="fas fa-arrow-up"></i>`;
            }
        } else {
            // Halaman detail: terjemahkan breadcrumb, tombol aksi, dan kartu terkait
            const bcHome = document.getElementById('bcHome');
            if (bcHome) bcHome.textContent = t.detailUI.home;
            const waLbl = document.getElementById('waLabel');
            if (waLbl) waLbl.textContent = t.detailUI.shareWa;
            const cpLbl = document.getElementById('copyLinkLabel');
            if (cpLbl) cpLbl.textContent = t.detailUI.copy;
            const relH = document.getElementById('relatedHeading');
            if (relH) relH.textContent = t.detailUI.related;

            document.querySelectorAll('#relatedSection .grid-item').forEach(card => {
                const relPath = card.getAttribute('data-rel-path');
                const catItem = CATALOG.find(x => x.path === relPath);
                if (!catItem) return;
                const locText = getLocalizedCardText(catItem);
                const catEl = card.querySelector('.item-category');
                const h3El = card.querySelector('h3');
                const rmEl = card.querySelector('.read-more-btn');
                if (catEl) catEl.textContent = locText.cat;
                if (h3El) h3El.textContent = locText.title;
                if (rmEl) rmEl.innerHTML = `${t.detailUI.read} <i class="fas fa-arrow-right"></i>`;
            });
        }

        // Footer
        const fCols = document.querySelectorAll('footer .footer-column');
        if (fCols.length >= 4) {
            const fDesc = fCols[0].querySelector('p');
            if (fDesc) fDesc.textContent = t.footer.desc;
            const fH2 = fCols[1].querySelector('h3');
            const fH3 = fCols[2].querySelector('h3');
            const fH4 = fCols[3].querySelector('h3');
            if (fH2) fH2.textContent = t.footer.col2;
            if (fH3) fH3.textContent = t.footer.col3;
            if (fH4) fH4.textContent = t.footer.col4;
        }

        syncPlanUI();
    }

    const langSelectEl = document.getElementById('langSelect');
    if (langSelectEl) {
        langSelectEl.addEventListener('change', (e) => applyLanguage(e.target.value));
    }

    // 14. Smooth scrolling untuk link jangkar (#)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                if (navMenu && navMenu.classList.contains('show')) {
                    navMenu.classList.remove('show');
                    const icon = mobileMenuToggle && mobileMenuToggle.querySelector('i');
                    if (icon) { icon.classList.remove('fa-times'); icon.classList.add('fa-bars'); }
                }
                window.scrollTo({ top: targetElement.offsetTop - 74, behavior: 'smooth' });
            }
        });
    });

    // 15. Active navigation link on scroll (index.html)
    if (document.getElementById('home')) {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('nav a[href^="#"]');
        window.addEventListener('scroll', () => {
            let currentSection = 'home';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 120;
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + section.clientHeight) {
                    currentSection = section.getAttribute('id');
                }
            });
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
            });
        });
    }

    // 16. Lightbox galeri foto di halaman detail
    const galleryImages = document.querySelectorAll('.gallery-item img');
    if (galleryImages.length > 0) {
        const modal = document.createElement('div');
        modal.className = 'lightbox-modal';
        modal.innerHTML = `
            <button type="button" class="lightbox-close" aria-label="Tutup galeri"><i class="fas fa-times"></i></button>
            <img src="" alt="Preview galeri">
        `;
        document.body.appendChild(modal);

        const modalImg = modal.querySelector('img');
        const closeBtn = modal.querySelector('.lightbox-close');
        const closeModal = () => modal.classList.remove('open');

        galleryImages.forEach(img => {
            img.addEventListener('click', () => {
                modalImg.src = img.src;
                modalImg.alt = img.alt || 'Galeri Wisata Sampang';
                modal.classList.add('open');
            });
        });

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSearchModal();
            closePlanDrawer();
            const lb = document.querySelector('.lightbox-modal.open');
            if (lb) lb.classList.remove('open');
        }
    });

    // Inisialisasi bahasa & status awal
    applyLanguage(currentLang);
    toggleBackToTopButton();
});
