document.addEventListener('DOMContentLoaded', function () {
    const isDetailPage = Boolean(document.querySelector('.detail-page'));
    const pathPrefix = isDetailPage ? '../' : '';
    // Gambar lokal (assets/img/...) otomatis diberi awalan folder; URL luar / data: dibiarkan apa adanya
    const imgSrc = (u) => (!u || /^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(u)) ? u : pathPrefix + u;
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
        { path: 'wisata/pantaicamplong.html', group: 'Wisata', tag: 'Pantai', title: 'Pantai Camplong', loc: 'Camplong', img: 'https://nativeindonesia.com/foto/2024/03/pantai-camplong-sampang.jpg', quizTags: ['pantai', 'santai', 'keluarga', 'foto'], zone: 1 },
        { path: 'wisata/airterjuntoroan.html', group: 'Wisata', tag: 'Alam', title: 'Air Terjun Toroan', loc: 'Banyuates', img: 'https://img.inews.co.id/media/600/files/inews_new/2019/03/13/madura.jpg?1552467874268', quizTags: ['alam', 'aktif', 'foto'], zone: 3 },
        { path: 'wisata/pulaumandangin.html', group: 'Wisata', tag: 'Pantai', title: 'Pulau Mandangin', loc: 'Sampang', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTMBiGvWXoY97MQgtvWtf80V2rUDIPI7bMdvAuapAlvFO6kFG9UWu2FoIa&s=10', quizTags: ['pantai', 'aktif', 'foto'], zone: 1 },
        { path: 'wisata/bukitjaddih.html', group: 'Wisata', tag: 'Alam', title: 'Bukit Jaddih', loc: 'Jaddih', img: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/07/30/65/img-20170102-005423-658.jpg?w=1200&h=-1&s=1', quizTags: ['alam', 'aktif', 'foto'], zone: 2 },
        { path: 'wisata/goalebar.html', group: 'Wisata', tag: 'Alam', title: 'Goa Lebar Madura', loc: 'Madura', img: 'https://cdn.suaranetwork.com/images/2022/08/06/b7caddb6ea4d.jpg', quizTags: ['alam', 'aktif', 'edukatif'] },
        { path: 'wisata/baharigiliketapang.html', group: 'Wisata', tag: 'Pantai', title: 'Bahari Giliketapang', loc: 'Ketapang', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxV_cp4AVVWq1g8dNh994o6exsPjp6idAFzLAdjBrXbEXCk3m-teJuzf0&s=10', quizTags: ['pantai', 'santai', 'foto', 'tenang'], zone: 3 },
        { path: 'wisata/aluntrunjoyo.html', group: 'Wisata', tag: 'Keluarga', title: 'Alun Alun Trunjoyo', loc: 'Kota Sampang', img: 'https://jatimnet.com/jinet/assets/media/news/news/image_front/IMG-20231018-WA0030.jpg.2000x1333_q85_crop.jpg', quizTags: ['santai', 'keluarga'] },
        { path: 'wisata/sampangwaterpark.html', group: 'Wisata', tag: 'Keluarga', title: 'Sampang Water Park', loc: 'Kota Sampang', img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgAkn8TcoSMTV5EBbdQADILLh1UFvuVa5yV-6TxkEJgBzMxaakc0QJBbXz7T2dVYLGtlF8QnXWM_lwbLuMGtfA5hYpFUny3_5HFmqBNM-3BZmqkRcDDGCHYSpt6WQNNLDNSf4XjWSIE1ZkUHq28t3BT_dh8PcBXQaDAhwbBldw13Votunqr9tDgfY-5ew/s450/RUTE%20DAN%20HTM%20SAMPANG%20WATERPARK,%20KOLAM%20RENANG%20TERBESAR%20DI%20MADURA2.png', quizTags: ['aktif', 'keluarga'] },
        { path: 'kuliner/satemadura.html', group: 'Kuliner', tag: 'Kuliner Ikonik', title: 'Sate Madura', loc: 'Khas Madura', img: 'https://cdn.suaranetwork.com/images/2025/01/17/851cdfcd7a5d.jpg', quizTags: ['kuliner', 'santai', 'keluarga'] },
        { path: 'kuliner/bebeksinjay.html', group: 'Kuliner', tag: 'Daging & Rempah', title: 'Bebek Sinjay', loc: 'Bangkalan', img: 'https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/2e51e3a8-b63e-458b-bebe-683bce27833a_restaurant-image_1623989121188.jpg', quizTags: ['kuliner', 'santai', 'keluarga'] },
        { path: 'kuliner/nasikobel.html', group: 'Kuliner', tag: 'Kuliner Nelayan', title: 'Nasi Kobel', loc: 'Khas Sampang', img: 'https://img.okezone.com/content/2022/09/29/301/2677274/mengenal-nasi-kobel-makanan-nelayan-khas-sampang-madura-yang-melegenda-MFFWhwCWBU.JPG', quizTags: ['kuliner', 'edukatif'] },
        { path: 'kuliner/lenolen.html', group: 'Kuliner', tag: 'Jajanan Tradisional', title: 'Len Olen', loc: 'Khas Sampang', img: 'https://awsimages.detik.net.id/community/media/visual/2021/03/30/lenjongan-yu-sum-2.jpeg?w=1280', quizTags: ['kuliner', 'santai'] },
        { path: 'kuliner/nasiserpang.html', group: 'Kuliner', tag: 'Hidangan Pesisir', title: 'Nasi Serpang', loc: 'Khas Sampang', img: 'https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/fab55ff0-22e8-4124-b9e7-0790065010bf_0b4322c3-7248-4eb0-99a7-4b688c38c765_Go-Biz_20190624_195649.jpeg', quizTags: ['kuliner', 'tenang'] },
        { path: 'kuliner/sotomadura.html', group: 'Kuliner', tag: 'Kuah Rempah', title: 'Soto Madura', loc: 'Khas Madura', img: 'https://rajominang.id/blog/uploads/images/202502/image_750x_67bf5652c99c6.jpg', quizTags: ['kuliner', 'santai', 'keluarga'] },
        { path: 'kuliner/lontongcampur.html', group: 'Kuliner', tag: 'Kuliner Rakyat', title: 'Lontong Campur', loc: 'Khas Sampang', img: 'https://assets.promediateknologi.id/crop/0x0:0x0/750x500/webp/photo/sinergimadura/2021/10/IMG-20211024-WA0004.jpg', quizTags: ['kuliner', 'santai', 'tenang'] },
        { path: 'kuliner/kueladrang.html', group: 'Kuliner', tag: 'Oleh-Oleh Khas', title: 'Kue Ladrang', loc: 'Khas Sampang', img: 'https://pdbifiles.nos.jkt-1.neo.id/files/2018/12/13/azeee__184.jpg', quizTags: ['kuliner', 'edukatif', 'keluarga'] },
        { path: 'sejarah/masjidjamisampang.html', group: 'Sejarah', tag: 'Religi & Sejarah', title: "Masjid Jami' Sampang", loc: 'Pusat Kota', img: 'https://nativeindonesia.com/foto/2024/03/Masjid-Agung-Sampang-1.jpg', quizTags: ['sejarah', 'tenang', 'edukatif'] },
        { path: 'sejarah/astatinggi.html', group: 'Sejarah', tag: 'Situs Keraton', title: 'Asta Tinggi', loc: 'Madura', img: 'https://img.okezone.com/content/2023/06/11/519/2828822/asta-tinggi-kompleks-pemakaman-raja-raja-sumenep-punya-aura-mistis-0EOnRV2ngf.jpg', quizTags: ['sejarah', 'edukatif', 'tenang'] },
        { path: 'sejarah/wamassampang.html', group: 'Sejarah', tag: 'Arsip Budaya', title: 'Wamas Sampang', loc: 'Pusat Kota', img: 'https://assets.promediateknologi.id/crop/0x0:0x0/0x0/webp/photo/radarmadura/2019/09/wisata-arsip-masyarakat-wamas-satu-satunya-di-madura_m_155727.jpg', quizTags: ['sejarah', 'edukatif', 'keluarga'] },
        { path: 'sejarah/makamratuibu.html', group: 'Sejarah', tag: 'Ziarah Leluhur', title: 'Makam Ratu Ibu Sampang', loc: 'Madegen', img: 'https://nativeindonesia.com/foto/2024/03/makam-ratu-ibu-1.jpg', quizTags: ['sejarah', 'tenang'] },
        { path: 'sejarah/makampangerantjakraningrat.html', group: 'Sejarah', tag: 'Tokoh Sejarah', title: 'Makam Pangeran Tjakraningrat', loc: 'Sampang', img: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg9Mctj1gMPDD2sM0UWZ5kZY5-75rhNuQ6xuQFPKSwlF4Nv3BaZIjQ57vojPevUVrsz-hEbiiIXVJv6dWW4Hwm5jf5YsQGlMlWZgQGSSneZuw6YWfcqYpTnNDd2u7Y2O6h7sNyYZxNh8aY/s320/MAKAM+CAKRANINGRAT+IV.jpg', quizTags: ['sejarah', 'tenang', 'edukatif'] },
        { path: 'sejarah/situsbabarantrunojoyo.html', group: 'Sejarah', tag: 'Arkeologi', title: 'Situs Pababaran Trunojoyo', loc: 'Aeng Sareh', img: 'https://www.tempatwisata.pro/users_media/3092/trunojoyo2.jpg', quizTags: ['sejarah', 'edukatif', 'aktif'] },
        { path: 'sejarah/rumahadatmadura.html', group: 'Sejarah', tag: 'Arsitektur Adat', title: 'Rumah Adat Madura', loc: 'Sampang', img: 'https://beritalima.com/wp-content/uploads/2020/04/IMG_20200416_110716.jpg', quizTags: ['sejarah', 'edukatif', 'foto'] },
        { path: 'sejarah/monumenperjuangan.html', group: 'Sejarah', tag: 'Monumen', title: 'Monumen Perjuangan Sampang', loc: 'Pusat Kota', img: 'https://media.zcreators.id/crop/0x0:0x0/750x500/photo/indizone/2023/02/22/jzs7l0j/unik-monumen-kota-ini-berbentuk-tombak-ada-3-unsur-islam-di-dalamnya61.jpg', quizTags: ['sejarah', 'foto', 'keluarga'] }
    ];

    // Koordinat lokasi [lat, lng]. Hanya tempat yang terverifikasi dari sumber tercantum.
    // Tempat yang belum ada di sini otomatis tidak tampil di peta / "terdekat".
    // Cara menambah: salin koordinat dari Google Maps (klik kanan titik > angka pertama) lalu tambahkan baris baru.
    const PLACE_COORDS = {
        'wisata/pantaicamplong.html': [-7.21786, 113.31958], // Jurnal Teknik ITS (7°13'4.30"S 113°19'10.49"E); cocok dgn Direktori Pariwisata Indonesia
        'wisata/airterjuntoroan.html': [-6.89329, 113.3117], // Jurnal Teknik ITS (6°53'35.86"S 113°18'42.12"E) - satu sumber, mohon cek di Google Maps
        'wisata/bukitjaddih.html': [-7.08311, 112.7609], // Jurnal Teknik ITS Vol.5 No.2 2016 (7°4'59.2"S 112°45'39.25"E)
        'sejarah/astatinggi.html': [-6.997166, 113.843864] // Direktori Pariwisata Indonesia (Kemenparekraf); lokasinya di Sumenep
    };

    const MAP_PINS = {
        suramadu: {
            img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2IjjTml_ZoWKzXZ3fz09dGkM1MUKn0QmDYz0_as1478cvph4hSRjlD34&s=10',
            href: '#suramadu',
            rating: '4.8',
            i18n: {
                id: { tag: 'Penghubung Jawa – Madura', title: 'Jembatan Suramadu', desc: 'Jembatan sepanjang 5.438 meter yang menghubungkan Surabaya dan Pulau Madura sejak 2009, menggantikan antrean feri Ujung–Kamal.', dist: 'Gerbang Utama Pulau Madura' },
                en: { tag: 'Java – Madura Link', title: 'Suramadu Bridge', desc: 'A 5,438-meter bridge connecting Surabaya and Madura Island since 2009, replacing the Ujung–Kamal ferry queues.', dist: 'Main Gateway to Madura' },
                ar: { tag: 'جسر جاوة – مادورا', title: 'جسر سورامادو', desc: 'جسر بطول 5,438 مترًا يربط سورابايا بجزيرة مادورا منذ عام 2009.', dist: 'البوابة الرئيسية لمادورا' },
                zh: { tag: '爪哇—马都拉跨海大桥', title: '马都拉跨海大桥', desc: '全长5,438米，自2009年起连接泗水与马都拉岛。', dist: '马都拉岛主门户' },
                mad: { tag: 'Panyambhung Jhâbâ – Madhurâ', title: 'Jembatan Suramadu', desc: 'Jembatan lanjhângnga 5.438 mèter sè nyambhung Sorbhâjâ bân Polo Madhurâ molaè 2009.', dist: 'Labâng Otama Polo Madhurâ' }
            }
        },
        camplong: {
            img: 'https://nativeindonesia.com/foto/2024/03/pantai-camplong-sampang.jpg',
            href: 'wisata/pantaicamplong.html',
            rating: '4.5',
            i18n: {
                id: { tag: 'Pesisir Selatan Sampang', title: 'Pantai Camplong', desc: 'Pantai berpasir putih dengan ombak tenang di tepi jalur utama selatan Sampang, sekitar 15 menit dari pusat kota.', dist: '± 10 km dari Kota Sampang' },
                en: { tag: 'South Coast of Sampang', title: 'Camplong Beach', desc: 'White sandy beach with calm waves along Sampang’s southern coastal road, about 15 minutes from downtown.', dist: '± 10 km from Sampang City' },
                ar: { tag: 'الساحل الجنوبي لسامبانغ', title: 'شاطئ كامبلونغ', desc: 'شاطئ رملي أبيض بأمواج هادئة على الطريق الساحلي الجنوبي، يبعد حوالي 15 دقيقة عن وسط المدينة.', dist: '± 10 كم من مدينة سامبانغ' },
                zh: { tag: '桑邦南部海岸', title: '甘普隆海滩', desc: '位于桑邦南部主干道旁的白沙滩，风平浪静，距市中心约15分钟车程。', dist: '距桑邦市区约 10 公里' },
                mad: { tag: 'Pasèsèr Lao’ Sampang', title: 'Pantai Camplong', desc: 'Pasèsèr beddhi potè kalabân ombâ’ tennang è pengghir jhâlân otama lao’ Sampang, ra-kèra 15 mènit dâri pusat kotta.', dist: '± 10 km dâri Kotta Sampang' }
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
                zh: { tag: '北海岸 • 巴纽阿特斯', title: '托罗安瀑布', desc: '位于桑邦北海岸的25米高海岸瀑布，淡水直入爪哇海。', dist: '桑邦市以北约 42 公里' },
                mad: { tag: 'Pasèsèr Dâjâ • Banyuates', title: 'Air Terjun Toroan', desc: 'Aèng terjun tèngghina 25 mèter è pasèsèr dâjâ Sampang sè ngalèr langsung ka Tasè’ Jhâbâ.', dist: '± 42 km ka arah dâjâ' }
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
                zh: { tag: '桑邦南部海岛', title: '曼丹金岛', desc: '充满马都拉传统渔民风情的小岛，可从坦格洛克港乘船抵达。', dist: '乘船约 30 分钟' },
                mad: { tag: 'Kapoloan Lao’ Sampang', title: 'Polo Mandangin', desc: 'Polo kènè’ kennengnganna para majâng tradisional Madhurâ, bisa ètapa’è lèbât parao dâri Palabbhuwân Tanglok.', dist: '± 30 mènit parao dâri Tanglok' }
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
                zh: { tag: '北海岸 • 克塔邦', title: '吉利克塔邦海洋区', desc: '集海钓、传统渔船景观与北海岸风光于一体的滨海旅游区。', dist: '距桑邦市区约 38 公里' },
                mad: { tag: 'Pasèsèr Dâjâ • Ketapang', title: 'Bahari Giliketapang', desc: 'Kawasan wisata tasè’ kalabân kegiatan mancing, pamandhângan parao majâng, bân nikmati tasè’ dâjâ.', dist: '± 38 km dâri Kotta Sampang' }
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
                zh: { tag: '桑邦市中心', title: '特鲁诺乔约广场与大清真寺', desc: '桑邦市中心地标，周边绿树成荫，毗邻历史悠久的清真大寺与夜市美食。', dist: '0 公里（市中心）' },
                mad: { tag: 'Pusat Kotta Sampang', title: 'Alun-Alun Trunjoyo & Masjid Jami’', desc: 'Pusat kotta Sampang sè èkalèlèngè taman kotta asri, Masjid Jami’ asajhârâ, bân kulinèr malem.', dist: '0 km (Pusat Kotta Sampang)' }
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
                zh: { tag: '马都拉西部 • 苏拉马都路线', title: '贾迪石灰岩山丘', desc: '马都拉岛西部的白色石灰岩峭壁与碧绿湖泊，靠近苏拉马都大桥路线。', dist: '桑邦市以西约 55 公里' },
                mad: { tag: 'Madhurâ Bârâ’ • Jhâlân Suramadu', title: 'Ghunong Kapur Jaddih', desc: 'Ghunong kapur potè sè èndhâ bân danau bhbiru toska è bâgiyân bârâ’ Polo Madhurâ, rammè èlèbadhi dâri Suramadu.', dist: '± 55 km bârâ’ Kotta Sampang' }
            }
        }
    };

    const TRANSLATIONS = {
        id: {
            docTitle: 'Wisata Sampang - Jelajah Alam, Kuliner & Budaya Madura',
            logoSubHtml: 'Pulau Madura<br>Jawa Timur',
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
            mapPills: ['Pantai Camplong', 'Air Terjun Toroan', 'Pulau Mandangin', 'Bahari Ketapang', 'Kota Sampang', 'Bukit Jaddih', 'Jembatan Suramadu'],
            mapLegend: ['Wilayah Kabupaten Sampang', 'Bangkalan', 'Pamekasan', 'Sumenep'],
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
            footer: {
                brandTitle: 'Wisata Sampang',
                desc: 'Portal informasi wisata, kuliner otentik, situs bersejarah, dan budaya Suku Madura di Kabupaten Sampang.',
                col2: 'Rubrik',
                col2Links: ['Beranda', 'Destinasi Wisata', 'Kuliner Khas', 'Situs Bersejarah', 'Budaya Madura'],
                col3: 'Kontak',
                col4: 'Jam Operasional',
                hours: ['Senin - Jumat: 9:00 - 17:00', 'Sabtu: 9:00 - 15:00', 'Minggu: Tutup']
            },
            searchModalPh: 'Cari wisata, kuliner, atau situs sejarah Sampang...',
            planTitle: 'Rencana Kunjungan Sampang',
            planEmpty: 'Belum ada tempat atau kuliner yang disimpan. Klik ikon bookmark pada kartu untuk menyusun daftar kunjungan Anda ke Sampang.',
            planCopy: 'Salin Daftar',
            planClear: 'Kosongkan',
            groups: { Wisata: 'Wisata', Kuliner: 'Kuliner', Sejarah: 'Sejarah' },
            detailUI: { home: 'Beranda', save: 'Simpan ke Rencana Wisata', saved: 'Tersimpan di Rencana', shareWa: 'Bagikan ke WhatsApp', copy: 'Salin Tautan', copied: 'Tautan Disalin', gallery: 'Galeri Foto', related: 'Baca Juga di Sampang', read: 'Baca' }
        },
        en: {
            docTitle: 'Wisata Sampang - Explore Nature, Culinary & Madura Culture',
            logoSubHtml: 'Madura Island<br>East Java',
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
            mapPills: ['Camplong Beach', 'Toroan Waterfall', 'Mandangin Island', 'Ketapang Marine', 'Sampang City', 'Jaddih Hills', 'Suramadu Bridge'],
            mapLegend: ['Sampang Regency', 'Bangkalan', 'Pamekasan', 'Sumenep'],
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
            footer: {
                brandTitle: 'Wisata Sampang',
                desc: 'Complete guide to tourism, authentic cuisine, historical sites, and Madurese culture in Sampang.',
                col2: 'Sections',
                col2Links: ['Home', 'Tourist Destinations', 'Traditional Culinary', 'Historical Sites', 'Madura Culture'],
                col3: 'Contact',
                col4: 'Opening Hours',
                hours: ['Monday - Friday: 9:00 - 17:00', 'Saturday: 9:00 - 15:00', 'Sunday: Closed']
            },
            searchModalPh: 'Search Sampang destinations, food, or historical sites...',
            planTitle: 'Sampang Trip Plan',
            planEmpty: 'No places or dishes saved yet. Click the bookmark icon on any card to build your Sampang itinerary.',
            planCopy: 'Copy List',
            planClear: 'Clear All',
            groups: { Wisata: 'Destinations', Kuliner: 'Culinary', Sejarah: 'History' },
            detailUI: { home: 'Home', save: 'Save to Trip Plan', saved: 'Saved in Plan', shareWa: 'Share via WhatsApp', copy: 'Copy Link', copied: 'Link Copied', gallery: 'Photo Gallery', related: 'Related in Sampang', read: 'Read' }
        },
        ar: {
            docTitle: 'سياحة سامبانغ - استكشاف الطبيعة والمطبخ وثقافة مادورا',
            logoSubHtml: 'جزيرة مادورا<br>جاوة الشرقية',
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
            mapPills: ['شاطئ كامبلونغ', 'شلال توروآن', 'جزيرة ماندانغين', 'سياحة كيتابانغ', 'مدينة سامبانغ', 'تلال جاديه', 'جسر سورامادو'],
            mapLegend: ['مقاطعة سامبانغ', 'بانغالان', 'باميكاسان', 'سومينيب'],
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
            footer: {
                brandTitle: 'سياحة سامبانغ',
                desc: 'دليل شامل للسياحة والمأكولات الأصيلة والمعالم التاريخية وثقافة قبيلة مادورا في سامبانغ.',
                col2: 'الأقسام',
                col2Links: ['الرئيسية', 'الوجهات السياحية', 'المأكولات التقليدية', 'المواقع التاريخية', 'ثقافة مادورا'],
                col3: 'التواصل',
                col4: 'ساعات العمل',
                hours: ['الاثنين - الجمعة: 9:00 - 17:00', 'السبت: 9:00 - 15:00', 'الأحد: مغلق']
            },
            searchModalPh: 'ابحث عن وجهات أو مأكولات أو معالم سامبانغ...',
            planTitle: 'خطة زيارة سامبانغ',
            planEmpty: 'لم يتم حفظ أي مواقع بعد. اضغط على أيقونة الحفظ في أي بطاقة لإعداد قائمة رحلتك.',
            planCopy: 'نسخ القائمة',
            planClear: 'مسح الكل',
            groups: { Wisata: 'السياحة', Kuliner: 'المأكولات', Sejarah: 'التاريخ' },
            detailUI: { home: 'الرئيسية', save: 'حفظ في خطة الزيارة', saved: 'محفوظ في الخطة', shareWa: 'مشاركة عبر واتساب', copy: 'نسخ الرابط', copied: 'تم نسخ الرابط', gallery: 'معرض الصور', related: 'اقرأ أيضاً في سامبانغ', read: 'اقرأ' }
        },
        zh: {
            docTitle: '桑邦旅游 - 探索马都拉自然风光、美食与文化',
            logoSubHtml: '马都拉岛<br>东爪哇',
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
            mapPills: ['甘普隆海滩', '托罗安瀑布', '曼丹金岛', '克塔邦海洋区', '桑邦市区', '贾迪山丘', '苏拉马都大桥'],
            mapLegend: ['桑邦县区域', '邦加兰', '巴米加三', '苏梅内普'],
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
            footer: {
                brandTitle: '桑邦旅游',
                desc: '全面介绍东爪哇马都拉岛桑邦县的旅游景点、地道美食、历史古迹与马都拉族文化。',
                col2: '栏目导航',
                col2Links: ['首页', '旅游景点', '特色美食', '历史古迹', '马都拉文化'],
                col3: '联系方式',
                col4: '服务时间',
                hours: ['周一至周五: 9:00 - 17:00', '周六: 9:00 - 15:00', '周日: 休息']
            },
            searchModalPh: '搜索桑邦景点、美食或历史遗迹...',
            planTitle: '桑邦行程清单',
            planEmpty: '暂未收藏任何地点。点击卡片右上角书签图标即可规划您的桑邦之旅。',
            planCopy: '复制清单',
            planClear: '清空',
            groups: { Wisata: '景点', Kuliner: '美食', Sejarah: '历史' },
            detailUI: { home: '首页', save: '加入行程单', saved: '已加入行程', shareWa: '分享到 WhatsApp', copy: '复制链接', copied: '链接已复制', gallery: '照片画廊', related: '桑邦相关推荐', read: '阅读' }
        }
    };

    TRANSLATIONS.mad = {
        ...TRANSLATIONS.id,
        docTitle: 'Wisata Sampang - Njelajâh Alam, Kulinèr & Bhudhâjâ Madhurâ',
        logoSubHtml: 'Polo Madhurâ<br>Jhâbâ Tèmor',
        nav: ['Beranda', 'Wisata', 'Kulinèr', 'Sajhârâ', 'Bhudhâjâ', 'Pèta', 'Parkara'],
        btnSearch: 'Sarè',
        btnPlan: 'Rencana',
        heroSlides: [
            { kicker: 'Sorotan Otama • Sampang', title: 'Njelajâh Èndhâna Sampang è Tana Madhurâ', desc: 'Potrèt wisata pasèsèr, kulinèr rempah otèntik, bân jhâjhâk sajhârâ masyarakat Madhurâ è Kotta Bujâ.', cta: 'Jelajâh Wisata' },
            { kicker: 'Pasèsèr Madhurâ', title: 'Pantai Camplong bân Pesona Selat Madhurâ', desc: 'Hamparan beddhi potè sè tennang bân kaoḍi’ân para majâng tradisional pasèsèr lao’ Sampang.', cta: 'Bâca Salanjhângnga' },
            { kicker: 'Bèntang Alam', title: 'Kaunikan Ghunong Kapur kantos Aèng Terjun Pengghir Tasè’', desc: 'Nyusuri kaajâibân alam sè èndhâ sè tasèmpen è Polo Madhurâ.', cta: 'Oladhi Destinasi' }
        ],
        sidebarHeading: 'Pèlèyan Redaksi',
        sidebarItems: [
            { tag: 'Wisata Alam', title: 'Air Terjun Toroan, Aèng Tabâr sè Ghâgghâr Langsung ka Tasè’' },
            { tag: 'Kulinèr Pasèsèr', title: 'Nasi Kobel, Bhâkal Legendaris Para Majâng Sampang' },
            { tag: 'Sajhârâ', title: 'Jhâjhâk Pahlawan Raden Trunojoyo è Situs Pababaran' },
            { tag: 'Bhudhâjâ Madhurâ', title: 'Filosofi Tanean Lanjhang dâlem Arsitèktur Adhât Madhurâ' }
        ],
        bandLeft: 'KABUPATÈN SAMPANG — KOTTA BUJÂ & BHUMI TRUNOJOYO',
        bandQuote: '“Bhuppa’ Bhâbhu’ Ghuru Rato” — Kahormadhân Luhur Masyarakat Madhurâ',
        sections: {
            wisata: { kicker: 'Rubrik Wisata', title: 'Kennengngan Wisata', desc: 'Njelajâh èndhâna pasèsèr, ghunong kapur, aèng terjun, bân taman kalowarga è Sampang.', searchPh: 'Sarè wisata otabâ kennengngan...' },
            kuliner: { kicker: 'Rubrik Kulinèr', title: 'Kulinèr Khas', desc: 'Rassa bumbhu rempah sè kowat, kakanan tasè’, bân jhâjhân tradisional khas Sampang bân Madhurâ.' },
            sejarah: { kicker: 'Rubrik Sajhârâ & Arkeologi', title: 'Situs Sajhârâ', desc: 'Nalèktèghi warisân karaton, parjuwângan tokoh Madhurâ, bân arsitèktur tradisional Sampang.' },
            budaya: { kicker: 'Antropologi & Tradisi', title: 'Warisân Bhudhâjâ Soko Madhurâ', desc: 'Ngennal bâtek, kalambhi adhât, kasèniyân, bân falsafah odhi’ masyarakat Sampang.' },
            peta: { kicker: 'Geografi Polo Madhurâ', title: 'Pèta Interaktif Polo Madhurâ & Sampang', desc: 'Klik titik kennengngan è pèta Polo Madhurâ kaangghuy ngoladhi ringkesanna.' },
            panduan: { kicker: 'Kalènder & Tips', title: 'Agenda Tradisi & Panduan Èntar', desc: 'Informasi tradisi masyarakat Madhurâ bân panduan jhâlân sabellunna èntar ka Sampang.' },
            tentang: {
                kicker: 'Profil Daèrah',
                title: 'Parkara Kabupatèn Sampang',
                p1: 'Sampang panèka kabupatèn è Polo Madhurâ, Jhâbâ Tèmor, sè soghi wisata tasè’, kulinèr otèntik, bân situs sajhârâ.',
                p2: 'Èkennal kalabân jhulughân "Kotta Bujâ", Sampang nyadiyaaghi pengalaman parjhâlânan sè khas: pasèsèr èndhâ, jhâjhâk Raden Trunojoyo, bân karamahan masyarakat Madhurâ (Sèttong Dhèrè).',
                backTop: 'Abâli ka Attas'
            }
        },
        filters: {
            wisata: ['Sadhâjâ', 'Pasèsèr', 'Alam', 'Kalowarga'],
            kuliner: ['Sadhâjâ', 'Kakanan Otama', 'Khas Pasèsèr', 'Jhâjhân & Olè-Olè'],
            sejarah: ['Sadhâjâ', 'Religi & Ziarah', 'Karaton & Tokoh', 'Bhudhâjâ & Arkeologi']
        },
        mapPills: ['Pantai Camplong', 'Air Terjun Toroan', 'Polo Mandangin', 'Bahari Ketapang', 'Kotta Sampang', 'Ghunong Jaddih', 'Jembatan Suramadu'],
        mapLegend: ['Wilayah Kabupatèn Sampang', 'Bhângkalan', 'Pamekasan', 'Songennep'],
        readMore: 'Oladhi Salanjhângnga',
        openDetail: 'Bukka’ Halaman Detail',
        emptySearch: 'Kennengngan ta’ ètemmo. Obâ oca’ sarè otabâ pèlè Sadhâjâ.',
        cultureCards: [
            { tag: 'Kalambhi Adhât', title: "Pesa'an, Sakera & Odheng", desc: "Kalambhi celleng Pesa'an ècampor mèra-potè bân odheng dhâddhi lambhâng kategasan bân kahormadhân masyarakat Madhurâ." },
            { tag: 'Seni Kriya', title: 'Bhâthèk Tolès Madhurâ', desc: 'Èkennal lèbât bârna mèra marun, konèng emmas, bân bhiru pasèsèr kalabân motif gentongan.' },
            { tag: 'Tradisi Rakyat', title: 'Karapan Sapè & Saronen', desc: 'Tradisi balap sapè sè èirèngi musik Saronen, nandhâaghi semangat bân kaguyubân warga Madhurâ.' },
            { tag: 'Tata Ruang', title: 'Tanean Lanjhang', desc: 'Pola pamukiman kalowarga rajâ Madhurâ sè mapolongan è tanèyan lanjhâng bân langghâr.' }
        ],
        quoteMeaning: 'Abhântal ombâ’, asapok angèn — falsafah kategguwân para majâng bân parantau Soko Madhurâ dâlem ngadhebbi kaoḍi’ân.',
        quoteBtn: 'Ajhâr Bhudhâjâ Lokal',
        dictTitle: 'Kamus Kènè’ Bhâsa Madhurâ kaangghuy Wisatawan',
        dictTabs: ['Sapaan & Umum', 'Kulinèr & Pasar', 'Sopan Santon'],
        agenda: [
            { time: 'Agustus – Oktober', title: 'Karapan Sapè Madhurâ', desc: 'Lomba balap sapè tradisional antarkabupatèn è Madhurâ kalabân irèngan musik Saronen.' },
            { time: 'Mosèm Pasèsèr', title: 'Rokat Tasè’ (Petik Laut)', desc: 'Tradisi sokoran para majâng pasèsèr Sampang bân Polo Mandangin attas hasèl tasè’.' },
            { time: 'Taonan Bhudhâjâ', title: 'Kontes Sapè Sonok', desc: 'Parade kaèndhâan pasangan sapè hias kalabân busana okèr Madhurâ sè ajhâlân sareng-sareng.' },
            { time: 'Bulân Hijriah', title: 'Ziarah & Haul Lèluhur', desc: 'Ziarah ka Makam Rato Èbhu, Masjid Jami’ Sampang, bân situs para ulama sarta bhângsawan Madhurâ.' }
        ],
        guideTabs: ['Jhâlân & Aksès', 'Bâkto Palèng Bhâghus', 'Etika Lokal'],
        footer: {
            brandTitle: 'Wisata Sampang',
            desc: 'Portal informasi wisata, kulinèr otèntik, situs sajhârâ, bân bhudhâjâ Soko Madhurâ è Kabupatèn Sampang.',
            col2: 'Rubrik',
            col2Links: ['Beranda', 'Kennengngan Wisata', 'Kulinèr Khas', 'Situs Sajhârâ', 'Bhudhâjâ Madhurâ'],
            col3: 'Kontak',
            col4: 'Jhâm Buka’',
            hours: ['Sennèn - Juma’at: 9:00 - 17:00', 'Sabtu: 9:00 - 15:00', 'Minggu: Totop']
        },
        searchModalPh: 'Sarè wisata, kulinèr, otabâ situs sajhârâ Sampang...',
        planTitle: 'Rencana Kunjungan Sampang',
        planEmpty: 'Ghita’ bâdâ kennengngan sè èsèmpen. Klik ikon bookmark kaangghuy nyoson dhaftar kunjungan.',
        planCopy: 'Salin Dhaftar',
        planClear: 'Kosongaghi',
        groups: { Wisata: 'Wisata', Kuliner: 'Kulinèr', Sejarah: 'Sajhârâ' },
        detailUI: { home: 'Beranda', save: 'Sèmpen ka Rencana', saved: 'Tarsèmpen è Rencana', shareWa: 'Bâgi ka WhatsApp', copy: 'Salin Tautan', copied: 'Tautan Èsalin', gallery: 'Galeri Foto', related: 'Bâca Jhughân è Sampang', read: 'Bâca' }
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
        },
        mad: {
            umum: [
                { word: 'Sakalangkong', phonetic: 'èbâca: sa-ka-lang-kong', meaning: 'Matorkasowon / Tarèma kasè (bhâsa alos)' },
                { word: 'Taretan', phonetic: 'èbâca: ta-rè-tan', meaning: 'Sadulur / karabat / sasama' },
                { word: 'Bhâghus', phonetic: 'èbâca: bhâ-ghus', meaning: 'Bhâghus, èndhâ, saè' },
                { word: 'Èntar ka...', phonetic: 'èbâca: èn-tar ka', meaning: 'Mèyos / mangkat nojjhu ka...' }
            ],
            kuliner: [
                { word: 'Nèka bârâmpa?', phonetic: 'èbâca: nè-ka bâ-râm-pa', meaning: 'Ka’dinto arghâna saponapa?' },
                { word: 'Nyaman', phonetic: 'èbâca: nya-man', meaning: 'Ènna’, lèzzhât (kakanan / suasana)' },
                { word: 'Peddhis', phonetic: 'èbâca: ped-dhis', meaning: 'Peddhis (serreng èangghuy kaangghuy sambhâl)' },
                { word: 'Ngèrèng ngakan', phonetic: 'èbâca: ngè-rèng nga-kan', meaning: 'Marè ngèrèng adhâ’âr areng-sareng' }
            ],
            adat: [
                { word: 'Engghi / Bhunten', phonetic: 'èbâca: eng-ghi / bhun-ten', meaning: 'Engghi / Bhunten (bhâsa alos èngghi-bhunten)' },
                { word: 'Sèttong Dhèrè', phonetic: 'èbâca: sèt-tong dhè-rè', meaning: 'Sèttong dhârâ, talè pasadulurân kowat' },
                { word: 'Abhâktè', phonetic: 'èbâca: a-bhâk-tè', meaning: 'Abhâktè & ngormati orèng towa/ghuru' },
                { word: 'Samporna', phonetic: 'èbâca: sam-por-na', meaning: 'Samporna, lastarè kalabân saè' }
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
        },
        mad: {
            rute: {
                title: 'Nojjhu ka Sampang lèbât Jembatan Suramadu',
                desc: 'Dâri Sorbhâjâ, parjhâlânan darat lèbât Jembatan Suramadu ka Kotta Sampang ra-kèra 2 kantos 2,5 jhâm.',
                points: ['Jhâlân otama lèbât Bhângkalan – Blega – Torjun – Kotta Sampang.', 'Kaangghuy pasèsèr dâjâ (Air Terjun Toroan), lèbât jhâlân Pantura Ketapang–Banyuates.', 'Panyebbrângan ka Polo Mandangin bâdâ dâri Palabbhuwân Tanglok, Sampang.']
            },
            waktu: {
                title: 'Bâkto Palèng Bhâghus Èntar ka Sampang',
                desc: 'Mosèm nèmor (Mèi–Sèptèmber) cè’ cocokka kaangghuy wisata tasè’, ghunong kapur, bân ngoladhi tambhâk bujâ.',
                points: ['Lagghu otabâ sorè cocok kaangghuy Pantai Camplong bân Polo Mandangin.', 'Agustus–Oktober biasana rammè kalabân agenda Karapan Sapè bân Sapè Sonok.', 'Bâkto mosèm ojhân, aèng Air Terjun Toroan lebbi deres bân bhiru èndhâ.']
            },
            etika: {
                title: 'Adhâb & Kearifan Lokal Masyarakat Madhurâ',
                desc: 'Masyarakat Sampang sanget rammah ka tamoy (taretan) asal pengunjung ajâgâ kasopanan bân ngormati adhât.',
                points: ['Angghuy kalambhi sopan otamana bâkto ziarah ka Masjid Jami’, Makam Rato Èbhu, bân Asta Tinggi.', 'Nyapa warga kalabân mèsèm otabâ oca’ "Sakalangkong" bhâkal sanget èhargai.', 'Jâgâ kabersèyan pasèsèr, situs sajhârâ, bân hormati tradisi para majâng.']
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
        },
        mad: {
            'wisata/pantaicamplong.html': { cat: 'Pasèsèr', title: 'Pantai Camplong', desc: 'Pasèsèr beddhi potè kalabân pamandhângan tasè’ sè èndhâ, cocok kaangghuy alangngoy bân santai.' },
            'wisata/airterjuntoroan.html': { cat: 'Alam', title: 'Air Terjun Toroan', desc: 'Aèng terjun tèngghina 25 mèter èkelèlèngè ka’-bhungka’an sè langsung ngalèr ka tasè’.' },
            'wisata/pulaumandangin.html': { cat: 'Pasèsèr', title: 'Polo Mandangin', desc: 'Polo kènè’ kalabân kaoḍi’ân para majâng asli Madhurâ bân pasèsèr sè ghi’ alami.' },
            'wisata/bukitjaddih.html': { cat: 'Alam', title: 'Ghunong Jaddih', desc: 'Bèntang alam ghunong kapur potè kalabân danau bhbiru toska sè unik è Madhurâ bârâ’.' },
            'wisata/goalebar.html': { cat: 'Alam', title: 'Goa Lebar Madhurâ', desc: 'Guwâ kapur alami kalabân bâto stalaktit sè èndhâ bân ruang dâlem sè lèbâr.' },
            'wisata/baharigiliketapang.html': { cat: 'Pasèsèr', title: 'Bahari Giliketapang', desc: 'Wisata tasè’ sè nyadiyaaghi snorkeling, nyellem, bân mancing è pasèsèr dâjâ.' },
            'wisata/aluntrunjoyo.html': { cat: 'Kalowarga', title: 'Alun-Alun Trunjoyo', desc: 'Taman kotta sè sejjuk è pusat Sampang kalabân wahana kalowarga bân kennengngan foto.' },
            'wisata/sampangwaterpark.html': { cat: 'Kalowarga', title: 'Sampang Water Park', desc: 'Taman wisata aèng kalowarga kalabân kolam bân seluncuran kaangghuy sadhâjâ omor.' },
            'kuliner/satemadura.html': { cat: 'Kulinèr Ikonik', title: 'Satè Madhurâ', desc: 'Satè bhâkar kalabân bumbhu kacang sè ghurih, lontong, bân èrèsan bhâbâng mèra.' },
            'kuliner/bebeksinjay.html': { cat: 'Dhâghing & Rempah', title: 'Bebek Sinjay', desc: 'Ètèk ghurèng rènnyah kalabân serundeng nyior bân sambhâl pencit (pao ngodâ) sè peddhis.' },
            'kuliner/nasikobel.html': { cat: 'Kakanan Majâng', title: 'Nasi Kobel', desc: 'Kakanan tradisional para majâng Sampang kalabân jhuko’ asin bân sambhâl trasi.' },
            'kuliner/lenolen.html': { cat: 'Jhâjhân Tradisional', title: 'Len Olen', desc: 'Jhâjhân khas Sampang sè kenyal bân manès kalabân nyior parod bân ghulâ mèra.' },
            'kuliner/nasiserpang.html': { cat: 'Kakanan Pasèsèr', title: 'Nasi Serpang', desc: 'Nasè’ pasèsèr Madhurâ kalabân macem-macem laok tasè’ bân sambhâl peddhis.' },
            'kuliner/sotomadura.html': { cat: 'Kowa Rempah', title: 'Soto Madhurâ', desc: 'Soto kowa konèng sè wângi rempah kalabân dhâghing sapè, toge, so’on, bân tellor.' },
            'kuliner/lontongcampur.html': { cat: 'Kakanan Rakyat', title: 'Lontong Campor', desc: 'Lontong kalabân ghângan, tellor, bân tahu èsiram kowa santan bumbhu kacang.' },
            'kuliner/kueladrang.html': { cat: 'Olè-Olè Khas', title: 'Kue Ladrang', desc: 'Jhâjhân ghurèng rènnyah khas Sampang dâri teppong bherrâs bân ghulâ mèra.' },
            'sejarah/masjidjamisampang.html': { cat: 'Religi & Sajhârâ', title: "Masjid Jami' Sampang", desc: 'Masjid palèng towa è Sampang dâri abad ka-17 kalabân arsitèktur khas Madhurâ.' },
            'sejarah/astatinggi.html': { cat: 'Situs Karaton', title: 'Asta Tinggi', desc: 'Kompleks makam karaton para rato Madhurâ kalabân okèran bâto sè megah.' },
            'sejarah/wamassampang.html': { cat: 'Arsip Bhudhâjâ', title: 'Wamas Sampang', desc: 'Galeri wisata arsip masyarakat sè nyèmpen dokumèn bân foto sajhârâ Sampang.' },
            'sejarah/makamratuibu.html': { cat: 'Ziarah Lèluhur', title: 'Makam Rato Èbhu Sampang', desc: 'Kennengngan ziarah sajhârâ Syarifah Ambami sè èhormati è Madegen, Sampang.' },
            'sejarah/makampangerantjakraningrat.html': { cat: 'Tokoh Sajhârâ', title: 'Makam Pangeran Tjakraningrat', desc: 'Makam bhângsawan Madhurâ sè ajhâsa rajâ dâlem panyebârân Islam bân pamarènta’an.' },
            'sejarah/situsbabarantrunojoyo.html': { cat: 'Arkeologi', title: 'Situs Pababaran Trunojoyo', desc: 'Situs sajhârâ kennengngan lahèrra pahlawan Madhurâ Raden Trunojoyo.' },
            'sejarah/rumahadatmadura.html': { cat: 'Arsitèktur Adhât', title: 'Roma Adhât Madhurâ', desc: 'Roma adhât Tanean Lanjhang sè ncerminaghi kalowarga bân karukunan Madhurâ.' },
            'sejarah/monumenperjuangan.html': { cat: 'Monumen', title: 'Monumen Perjuangan Sampang', desc: 'Monumen ikonik kaangghuy maènga’ kabanèyan masyarakat Sampang abèla kamardhika’an.' }
        }
    };

    // Terjemahan lengkap untuk seluruh 24 halaman detail (EN, AR, ZH)
    const DETAIL_TRANSLATIONS = {
        en: {
            'wisata/airterjuntoroan.html': {
                h1: 'Toroan Waterfall',
                sub: 'A unique waterfall flowing directly into the sea, offering breathtaking coastal scenery.',
                h2: 'About Toroan Waterfall',
                p1: 'Toroan Waterfall is one of the natural wonders of Sampang, Madura. Its uniqueness lies in its location directly facing the sea, creating a rare and mesmerizing sight. Freshwater cascading down a 25-meter cliff blends with the deep blue ocean for an unforgettable visual experience.',
                p2: 'The surrounding area remains lush and natural with green vegetation, making it an ideal spot for peaceful nature walks and photography. Although access requires a bit of effort, the beauty waiting at the shore is well worth the journey.',
                metas: ['Location: Banyuates, Sampang', 'Rating: 4.3/5', 'Category: Nature, Adventure', 'Entrance Fee: Free (parking fee may apply)'],
                back: 'Back to Tourist Destinations'
            },
            'wisata/aluntrunjoyo.html': {
                h1: 'Trunjoyo City Square',
                sub: 'A green city park equipped with family recreation areas and scenic photo spots.',
                h2: 'About Trunjoyo City Square',
                p1: 'Trunjoyo City Square is the lively heart of recreation and community life in Sampang. This spacious, well-kept urban park is a favorite spot to relax, exercise, or spend quality time with family, featuring playgrounds, a jogging track, and flower gardens.',
                p2: 'In the evening, the square comes alive with local street food vendors and decorative lights. It is a welcoming gathering place for residents and travelers of all ages.',
                metas: ['Location: Sampang City', 'Rating: 4.0/5', 'Category: Family, Recreation', 'Entrance Fee: Free'],
                back: 'Back to Tourist Destinations'
            },
            'wisata/baharigiliketapang.html': {
                h1: 'Giliketapang Marine',
                sub: 'A marine tourism destination with water activities including snorkeling, diving, and fishing.',
                h2: 'About Giliketapang Marine',
                p1: 'Giliketapang Marine is a paradise for ocean lovers in Madura. With clear waters and captivating underwater life, it is ideal for snorkeling and diving among preserved coral reefs and colorful marine species.',
                p2: 'Visitors can also enjoy fishing or simply relaxing by the beach in the gentle sea breeze. Snorkeling gear rentals and local boats are available to explore the best marine spots.',
                metas: ['Location: Ketapang, Sampang', 'Rating: 4.2/5', 'Category: Beach, Marine, Adventure', 'Entrance Fee: Rp 15,000'],
                back: 'Back to Tourist Destinations'
            },
            'wisata/bukitjaddih.html': {
                h1: 'Jaddih Limestone Hill',
                sub: 'A unique white limestone landscape with a turquoise lake, often called "Little Cappadocia".',
                h2: 'About Jaddih Limestone Hill',
                p1: 'Jaddih Hill is a former limestone quarry transformed into one of Madura’s most distinctive attractions. Natural and carved white rock formations create a dramatic landscape crowned by turquoise pools in the quarry basins.',
                p2: 'Extremely popular among photographers and nature travelers, visitors can explore small caves, climb scenic viewpoints, and enjoy the striking contrast of white cliffs and emerald water.',
                metas: ['Location: Jaddih, Madura', 'Rating: 4.7/5', 'Category: Nature, Photography', 'Entrance Fee: Rp 5,000'],
                back: 'Back to Tourist Destinations'
            },
            'wisata/goalebar.html': {
                h1: 'Goa Lebar Madura',
                sub: 'A natural limestone cave with impressive rock formations and spacious caverns.',
                h2: 'About Goa Lebar Madura',
                p1: 'Goa Lebar is an intriguing natural attraction known for its wide limestone passages and stunning stalactite and stalagmite formations shaped over thousands of years.',
                p2: 'Sunlight filtering through natural crevices creates dramatic lighting inside the cave, making it a rewarding stop for adventure seekers and photographers. Bring a flashlight and wear comfortable footwear.',
                metas: ['Location: Madura, East Java', 'Rating: 4.3/5', 'Category: Nature, Adventure', 'Entrance Fee: Rp 5,000'],
                back: 'Back to Tourist Destinations'
            },
            'wisata/pantaicamplong.html': {
                h1: 'Camplong Beach',
                sub: 'One of the finest beaches in Sampang, offering calming coastal scenery and leisure activities.',
                h2: 'About Camplong Beach',
                p1: 'Camplong Beach is a beloved destination in Sampang, Madura, famous for its soft white sand and clear coastal waters. Shaded by casuarina trees, the shoreline offers a cool and relaxing atmosphere for families and friends.',
                p2: 'Guests can swim, stroll along the shore, or watch tranquil sunsets over the Madura Strait. Facilities including food stalls, restrooms, and spacious parking are readily available.',
                metas: ['Location: Camplong, Sampang', 'Rating: 4.5/5', 'Category: Beach, Family', 'Entrance Fee: Rp 10,000'],
                back: 'Back to Tourist Destinations'
            },
            'wisata/pulaumandangin.html': {
                h1: 'Mandangin Island',
                sub: 'A serene small island with authentic Madurese fishermen life and unspoiled beaches.',
                h2: 'About Mandangin Island',
                p1: 'Mandangin Island lies just off the southern coast of Sampang, offering an authentic glimpse into traditional Madurese maritime life. Its clear waters and quiet beaches are ideal for relaxing far from city crowds.',
                p2: 'Visitors can interact warmly with local fishermen, learn about coastal traditions, and enjoy freshly caught seafood straight from the island.',
                metas: ['Location: Sampang', 'Rating: 4.6/5', 'Category: Beach, Culture, Nature', 'Entrance Fee: Free (boat fare applies)'],
                back: 'Back to Tourist Destinations'
            },
            'wisata/sampangwaterpark.html': {
                h1: 'Sampang Water Park',
                sub: 'The largest water park in Sampang, offering splash pools and rides for all ages.',
                h2: 'About Sampang Water Park',
                p1: 'Sampang Water Park is a popular family destination featuring diverse swimming pools, thrilling water slides, wave pools, and dedicated kids’ splash zones.',
                p2: 'Clean surroundings, complete facilities, and friendly staff make it an ideal weekend outing for families visiting Sampang.',
                metas: ['Location: Sampang City', 'Rating: 4.3/5', 'Category: Family, Water Recreation', 'Entrance Fee: Rp 30,000'],
                back: 'Back to Tourist Destinations'
            },
            'kuliner/bebeksinjay.html': {
                h1: 'Bebek Sinjay',
                sub: 'Spiced Madurese fried duck served with tangy and fiery young-mango sambal.',
                h2: 'About Bebek Sinjay',
                p1: 'Bebek Sinjay is a legendary Madurese dish widely loved in Sampang. Crispy on the outside and tender inside, the duck is marinated in rich spices and served with warm rice, toasted coconut flakes, and refreshing spicy young-mango sambal.',
                p2: 'Its unforgettable savory-spicy balance draws travelers from across East Java. Be sure to taste this Madurese classic during your trip.',
                metas: ['Location: Authentic Madura', 'Rating: 4.5/5', 'Category: Poultry, Spicy', 'Price: From Rp 25,000'],
                back: 'Back to Traditional Culinary'
            },
            'kuliner/kueladrang.html': {
                h1: 'Kue Ladrang',
                sub: 'Traditional crispy pastry sticks and sweet snacks from Sampang.',
                h2: 'About Kue Ladrang',
                p1: 'Kue Ladrang is a traditional crisp snack shaped like golden sticks, seasoned with savory garlic or palm sugar. Fried until crunchy and aromatic, it pairs wonderfully with tea or coffee at family gatherings.',
                p2: 'Loved by both children and elders, Kue Ladrang is a favorite Sampang treat and popular souvenir to bring home.',
                metas: ['Location: Authentic Sampang', 'Rating: 4.4/5', 'Category: Snack, Traditional', 'Price: From Rp 10,000'],
                back: 'Back to Traditional Culinary'
            },
            'kuliner/lenolen.html': {
                h1: 'Len Olen',
                sub: 'Sampang’s signature chewy, sweet traditional market delicacy.',
                h2: 'About Len Olen',
                p1: 'Len Olen is a traditional Sampang delicacy made from cassava or sweet potato dough, shaped and fried until pleasantly chewy, then topped with melted palm sugar or grated coconut.',
                p2: 'Often found at traditional morning markets in Sampang, Len Olen offers a comforting taste of classic Madurese sweets.',
                metas: ['Location: Authentic Sampang', 'Rating: 4.6/5', 'Category: Snack, Traditional', 'Price: From Rp 5,000'],
                back: 'Back to Traditional Culinary'
            },
            'kuliner/lontongcampur.html': {
                h1: 'Lontong Campur',
                sub: 'Compressed rice cakes with vegetables, egg, and tofu in creamy coconut peanut sauce.',
                h2: 'About Lontong Campur',
                p1: 'Lontong Campur is a beloved Sampang comfort meal combining sliced rice cakes, bean sprouts, fried tofu, and boiled egg, drenched in savory spiced coconut milk and peanut gravy.',
                p2: 'Its rich harmony of creamy, nutty, and fresh flavors makes it a satisfying choice for lunch or dinner in Sampang.',
                metas: ['Location: Authentic Sampang', 'Rating: 4.2/5', 'Category: Rice Cake, Traditional', 'Price: From Rp 15,000'],
                back: 'Back to Traditional Culinary'
            },
            'kuliner/nasikobel.html': {
                h1: 'Nasi Kobel',
                sub: 'Traditional Sampang fishermen meal of warm rice, salted fish, shrimp-paste sambal, and greens.',
                h2: 'About Nasi Kobel',
                p1: 'Nasi Kobel reflects the simple, hearty coastal life of Sampang fishermen. Steaming rice is paired with crispy salted fish, fiery terasi sambal, and fresh cucumber or basil leaves.',
                p2: 'The bold blend of savory, salty, spicy, and fresh flavors makes Nasi Kobel an authentic must-try coastal specialty.',
                metas: ['Location: Authentic Sampang', 'Rating: 4.4/5', 'Category: Rice, Fish, Traditional', 'Price: From Rp 15,000'],
                back: 'Back to Traditional Culinary'
            },
            'kuliner/nasiserpang.html': {
                h1: 'Nasi Serpang',
                sub: 'Coastal Sampang rice platter loaded with seasoned seafood sides and spicy sambal.',
                h2: 'About Nasi Serpang',
                p1: 'Nasi Serpang is a richly flavored coastal rice dish served with assorted Madurese-spiced seafood such as fried fish, squid, shrimp, and shellfish, paired with bold shrimp-paste sambal.',
                p2: 'Every plate captures the maritime richness of Sampang’s coastline in one memorable meal.',
                metas: ['Location: Authentic Sampang', 'Rating: 4.3/5', 'Category: Rice, Seafood, Spicy', 'Price: From Rp 25,000'],
                back: 'Back to Traditional Culinary'
            },
            'kuliner/satemadura.html': {
                h1: 'Madura Satay',
                sub: 'Charcoal-grilled skewers glazed in savory peanut sauce with rice cakes and shallots.',
                h2: 'About Madura Satay',
                p1: 'Madura Satay is one of Indonesia’s most iconic dishes, originating from Madura including Sampang. Tender chicken or mutton skewers are grilled over charcoal and smothered in rich, slightly sweet peanut sauce with fresh sliced shallots.',
                p2: 'Every bite delivers smoky tenderness and deep spice—an essential culinary experience in Madura.',
                metas: ['Location: Authentic Madura', 'Rating: 4.8/5', 'Category: Grilled Meat, Traditional', 'Price: From Rp 20,000'],
                back: 'Back to Traditional Culinary'
            },
            'kuliner/sotomadura.html': {
                h1: 'Soto Madura',
                sub: 'Savory golden turmeric broth soup with tender meat, bean sprouts, vermicelli, and egg.',
                h2: 'About Soto Madura',
                p1: 'Soto Madura is renowned for its aromatic, clear golden broth rich with turmeric, galangal, and Madurese spices, served with tender chicken or beef, bean sprouts, glass noodles, boiled egg, and crispy shallots.',
                p2: 'Warm, comforting, and flavorful at any hour of the day, it remains a favorite across Sampang.',
                metas: ['Location: Authentic Madura', 'Rating: 4.7/5', 'Category: Soup, Meat, Traditional', 'Price: From Rp 18,000'],
                back: 'Back to Traditional Culinary'
            },
            'sejarah/astatinggi.html': {
                h1: 'Asta Tinggi',
                sub: 'Royal burial complex of Madurese rulers from the Cakraningrat dynasty with grand stone architecture.',
                h2: 'About Asta Tinggi',
                p1: 'Asta Tinggi is an ancient royal cemetery complex reflecting the architectural artistry and royal heritage of Madura’s ruling dynasties. Carved stone gateways and ornate tombs showcase centuries of craftsmanship.',
                p2: 'Beyond its historical significance, Asta Tinggi serves as a peaceful pilgrimage destination offering insight into Madura’s royal past.',
                metas: ['Location: Madura', 'Period: 17th – 19th Century', 'Category: History, Royal Tomb, Culture', 'Entrance Fee: Free (voluntary donation)'],
                back: 'Back to Historical Sites'
            },
            'sejarah/makampangerantjakraningrat.html': {
                h1: 'Prince Tjakraningrat Tomb',
                sub: 'Historic tomb of a Madurese prince who played a vital role in spreading Islam and governance.',
                h2: 'About Prince Tjakraningrat Tomb',
                p1: 'The Tomb of Prince Tjakraningrat is a significant heritage site in Sampang honoring a respected noble leader remembered for his role in Islamic scholarship and regional development.',
                p2: 'Its distinctive traditional architecture and historical narratives offer visitors a meaningful window into Sampang’s past.',
                metas: ['Location: Sampang', 'Period: 17th Century', 'Category: History, Tomb, Heritage', 'Entrance Fee: Free (voluntary donation)'],
                back: 'Back to Historical Sites'
            },
            'sejarah/makamratuibu.html': {
                h1: 'Ratu Ibu Tomb Sampang',
                sub: 'A revered historical pilgrimage site rich in spiritual and cultural heritage.',
                h2: 'About Ratu Ibu Tomb Sampang',
                p1: 'The Tomb of Ratu Ibu (Syarifah Ambami) in Madegen, Sampang, is one of Madura’s most respected pilgrimage sites, honoring an influential figure in the spread of Islam and local culture.',
                p2: 'With serene surroundings and classic Madurese tomb architecture, visitors come for reflection, prayer, and historical appreciation.',
                metas: ['Location: Madegen, Sampang', 'Period: 17th Century', 'Category: History, Religion, Tomb', 'Entrance Fee: Free (voluntary donation)'],
                back: 'Back to Historical Sites'
            },
            'sejarah/masjidjamisampang.html': {
                h1: "Jami' Mosque Sampang",
                sub: 'Sampang’s oldest mosque, built in the 17th century with distinctive Madurese architecture.',
                h2: "About Jami' Mosque Sampang",
                p1: "Masjid Jami' Sampang is one of the oldest and most important religious landmarks in the regency. Built in the 17th century, it stands as a testament to the growth of Islam in Madura through classic Javanese-Madurese architecture.",
                p2: 'Today it remains an active center of worship, community gatherings, and living cultural heritage in central Sampang.',
                metas: ['Location: Central Sampang', 'Founded: 17th Century', 'Category: History, Religion', 'Entrance Fee: Free'],
                back: 'Back to Historical Sites'
            },
            'sejarah/monumenperjuangan.html': {
                h1: 'Sampang Struggle Monument',
                sub: 'A monument commemorating the bravery of Sampang’s people in defending Indonesian independence.',
                h2: 'About Sampang Struggle Monument',
                p1: 'The Sampang Struggle Monument symbolizes the courage and sacrifice of local patriots who fought against colonial forces. Its spear-like form with Islamic cultural motifs reflects strong Madurese identity.',
                p2: 'Standing proudly in the city center, the monument serves as an educational landmark and hosts annual independence commemorations.',
                metas: ['Location: Central Sampang', 'Built: Post-Independence (1950s)', 'Category: History, Monument', 'Entrance Fee: Free'],
                back: 'Back to Historical Sites'
            },
            'sejarah/rumahadatmadura.html': {
                h1: 'Madurese Traditional House',
                sub: 'Traditional Madurese architecture reflecting local wisdom and extended-family kinship.',
                h2: 'About Madurese Traditional House',
                p1: 'The Madurese Traditional House (Tanean Lanjhang) embodies local philosophy through wooden structures, pitched roofs, and intricate carvings, organized thoughtfully around daily life and communal traditions.',
                p2: 'Preserved traditional houses around Sampang offer visitors an authentic look at how Madurese families live in close harmony.',
                metas: ['Location: Sampang', 'Period: Traditional (18th Century – Present)', 'Category: Culture, Architecture', 'Entrance Fee: Free (voluntary guide)'],
                back: 'Back to Historical Sites'
            },
            'sejarah/situsbabarantrunojoyo.html': {
                h1: 'Pababaran Trunojoyo Site',
                sub: 'The historic birthplace site associated with Madurese national hero Raden Trunojoyo.',
                h2: 'About Pababaran Trunojoyo Site',
                p1: 'Located in Aeng Sareh, Sampang, Situs Pababaran Trunojoyo is linked to the birth and legacy of Prince Trunojoyo, the celebrated 17th-century Madurese hero who led resistance against colonial rule.',
                p2: 'Preserving historic stones and commemorative grounds, the site stands as a proud symbol of Madurese courage.',
                metas: ['Location: Aeng Sareh, Sampang', 'Period: 17th Century', 'Category: History, Archaeology, Hero', 'Entrance Fee: Free'],
                back: 'Back to Historical Sites'
            },
            'sejarah/wamassampang.html': {
                h1: 'Wamas Sampang Archive Museum',
                sub: 'A public historical archive gallery preserving Sampang’s cultural and documentary heritage.',
                h2: 'About Wamas Sampang',
                p1: 'WAMAS (Wisata Arsip Masyarakat Sampang) features the E-GASS digital archive gallery located across from the Sampang Archives Office, presenting local historical records in an accessible modern format.',
                p2: 'Visitors can explore vintage photographs, documents, and milestones that trace the social and cultural journey of Sampang.',
                metas: ['Location: Central Sampang', 'Category: History, Culture, Education', 'Entrance Fee: Rp 5,000'],
                back: 'Back to Historical Sites'
            }
        },
        ar: {
            'wisata/airterjuntoroan.html': {
                h1: 'شلال توروآن',
                sub: 'شلال فريد تصب مياهه العذبة مباشرة في البحر، ويمنح مشهداً طبيعياً خلاباً.',
                h2: 'حول شلال توروآن',
                p1: 'يُعد شلال توروآن إحدى العجائب الطبيعية في سامبانغ بجزيرة مادورا، إذ يتميز بموقعه المواجه للبحر مباشرة حيث تنحدر المياه العذبة من جرف بارتفاع 25 متراً لتلتقي بزرقة البحر في لوحة نادرة.',
                p2: 'تحيط بالشلال نباتات خضراء كثيفة تضفي أجواء هادئة مثالية للاستجمام والتصوير الفوتوغرافي، ما يجعل زيارته تجربة لا تُنسى.',
                metas: ['الموقع: بانيواتيس، سامبانغ', 'التقييم: 4.3/5', 'الفئة: طبيعة، مغامرة', 'رسوم الدخول: مجاني (قد توجد رسوم مواقف)'],
                back: 'العودة إلى الوجهات السياحية'
            },
            'wisata/aluntrunjoyo.html': {
                h1: 'ساحة ترونوجويو',
                sub: 'حديقة مركزية خضراء تضم مرافق ترفيهية عائلية ومساحات جميلة للتنزه والتصوير.',
                h2: 'حول ساحة ترونوجويو',
                p1: 'تُعد ساحة ترونوجويو قلب الأنشطة الاجتماعية والترفيهية في مدينة سامبانغ، وتضم مساحات خضراء واسعة وملاعب للأطفال ومسارات للمشي وحدائق مزهرة.',
                p2: 'وفي المساء تزداد الساحة حيوية بأكشاك المأكولات الشعبية والأضواء التزيينية، لتكون وجهة مفضلة للعائلات والزوار.',
                metas: ['الموقع: مدينة سامبانغ', 'التقييم: 4.0/5', 'الفئة: عائلي، ترفيه', 'رسوم الدخول: مجاني'],
                back: 'العودة إلى الوجهات السياحية'
            },
            'wisata/baharigiliketapang.html': {
                h1: 'سياحة جيلي كيتابانغ البحرية',
                sub: 'وجهة بحرية مميزة لأنشطة الغطس والغوص وصيد الأسماك.',
                h2: 'حول جيلي كيتابانغ البحرية',
                p1: 'تُعد منطقة جيلي كيتابانغ البحرية جنة لعشاق البحر بفضل مياهها الصافية وشعابها المرجانية الغنية بالكائنات البحرية المتنوعة المثالية للغطس والغوص.',
                p2: 'كما يمكن للزوار الاستمتاع بصيد الأسماك أو الاسترخاء على الشاطئ مع توفر خدمات استئجار المعدات والقوارب السياحية.',
                metas: ['الموقع: كيتابانغ، سامبانغ', 'التقييم: 4.2/5', 'الفئة: شواطئ، بحري، مغامرة', 'رسوم الدخول: 15,000 روبية'],
                back: 'العودة إلى الوجهات السياحية'
            },
            'wisata/bukitjaddih.html': {
                h1: 'تلال جاديه الجيرية',
                sub: 'تضاريس جيرية بيضاء فريدة تتوسطها بحيرة فيروزية ساحرة.',
                h2: 'حول تلال جاديه الجيرية',
                p1: 'تلال جاديه هي محجر جيري سابق تحول إلى معلم سياحي مذهل في مادورا، حيث تشكّل الصخور البيضاء المنحوتة وبحيراتها الفيروزية مشهداً طبيعياً استثنائياً.',
                p2: 'تجذب المنطقة المصورين وعشاق الطبيعة لاستكشاف الكهوف الصغيرة والاستمتاع بالإطلالات البانورامية الخلابة.',
                metas: ['الموقع: جاديه، مادورا', 'التقييم: 4.7/5', 'الفئة: طبيعة، تصوير', 'رسوم الدخول: 5,000 روبية'],
                back: 'العودة إلى الوجهات السياحية'
            },
            'wisata/goalebar.html': {
                h1: 'كهف غوا ليبار',
                sub: 'كهف طبيعي واسع بتشكيلات جيرية مدهشة وممرات رحبة للمغامرة.',
                h2: 'حول كهف غوا ليبار',
                p1: 'يشتهر كهف غوا ليبار بممراته الواسعة وتشكيلات الصواعد والهوابط الجيرية التي تشكلت طبيعياً على مدى آلاف السنين.',
                p2: 'يخلق الضوء المتسلل عبر فتحات الكهف مشهداً درامياً ساحراً لمحبي الاستكشاف والتصوير.',
                metas: ['الموقع: مادورا، جاوة الشرقية', 'التقييم: 4.3/5', 'الفئة: طبيعة، مغامرة', 'رسوم الدخول: 5,000 روبية'],
                back: 'العودة إلى الوجهات السياحية'
            },
            'wisata/pantaicamplong.html': {
                h1: 'شاطئ كامبلونغ',
                sub: 'أحد أجمل شواطئ سامبانغ برمال بيضاء ناعمة وأجواء بحرية هادئة.',
                h2: 'حول شاطئ كامبلونغ',
                p1: 'يُعد شاطئ كامبلونغ وجهة شهيرة في سامبانغ برماله البيضاء ومياهه الصافية وأشجار الكازوارينا التي تمنح ظلالاً مريحة للعائلات والأصدقاء.',
                p2: 'يمكن للزوار السباحة ومشاهدة غروب الشمس الساحر مع توفر المطاعم والمرافق ومواقف السيارات.',
                metas: ['الموقع: كامبلونغ، سامبانغ', 'التقييم: 4.5/5', 'الفئة: شواطئ، عائلي', 'رسوم الدخول: 10,000 روبية'],
                back: 'العودة إلى الوجهات السياحية'
            },
            'wisata/pulaumandangin.html': {
                h1: 'جزيرة ماندانغين',
                sub: 'جزيرة هادئة تعكس حياة صيادي مادورا التقليديين وشواطئها البكر.',
                h2: 'حول جزيرة ماندانغين',
                p1: 'تقع جزيرة ماندانغين قبالة ساحل سامبانغ وتتميز بحياة مجتمع الصيادين الأصيلة ومياهها الصافية وشواطئها الهادئة البعيدة عن صخب المدن.',
                p2: 'يمكن للزوار التعرف على ثقافة السكان المحليين وتذوق المأكولات البحرية الطازجة مباشرة من الجزيرة.',
                metas: ['الموقع: سامبانغ', 'التقييم: 4.6/5', 'الفئة: شواطئ، ثقافة، طبيعة', 'رسوم الدخول: مجاني (أجرة القارب)'],
                back: 'العودة إلى الوجهات السياحية'
            },
            'wisata/sampangwaterpark.html': {
                h1: 'حديقة سامبانغ المائية',
                sub: 'أكبر حديقة مائية في سامبانغ بألعاب ومسابح ممتعة لجميع الأعمار.',
                h2: 'حول حديقة سامبانغ المائية',
                p1: 'تُعد حديقة سامبانغ المائية وجهة عائلية محبوبة تضم مسابح متنوعة ومنزلقات مائية ومناطق لعب مخصصة للأطفال.',
                p2: 'المرافق النظيفة والخدمات المتكاملة تجعلها خياراً مثالياً لقضاء عطلة عائلية ممتعة في سامبانغ.',
                metas: ['الموقع: مدينة سامبانغ', 'التقييم: 4.3/5', 'الفئة: عائلي، ألعاب مائية', 'رسوم الدخول: 30,000 روبية'],
                back: 'العودة إلى الوجهات السياحية'
            },
            'kuliner/bebeksinjay.html': {
                h1: 'بط سينجاي المقلي',
                sub: 'بط مقلي بتوابل مادورا الأصيلة يُقدم مع صلصة المانجو الخضراء الحارة.',
                h2: 'حول بط سينجاي',
                p1: 'يُعد بط سينجاي من أشهر أطباق مادورا المحبوبة في سامبانغ، بقوامه المقرمش من الخارج والطري من الداخل مع تتبيلة التوابل الغنية وجوز الهند المبشور وصلصة المانجو الحارة.',
                p2: 'يجذب مذاقه الفريد الزوار من مختلف المناطق، وهو طبق لا يُفوّت عند زيارة مادورا.',
                metas: ['الموقع: خاص بمادورا', 'التقييم: 4.5/5', 'الفئة: لحوم، حار', 'السعر: يبدأ من 25,000 روبية'],
                back: 'العودة إلى المأكولات التقليدية'
            },
            'kuliner/kueladrang.html': {
                h1: 'كعكة لادرانغ',
                sub: 'مقرمشات تقليدية شهية من سامبانغ بنكهة متبلة أو سكر النخيل.',
                h2: 'حول كعكة لادرانغ',
                p1: 'كعكة لادرانغ هي وجبة خفيفة تقليدية على شكل أصابع ذهبية مقرمشة تُقدّم مع الشاي أو القهوة في المناسبات العائلية.',
                p2: 'تُعد من الهدايا التذكارية الغذائية المحبوبة التي يحرص الزوار على شرائها من سامبانغ.',
                metas: ['الموقع: خاص بسامبانغ', 'التقييم: 4.4/5', 'الفئة: وجبة خفيفة، تقليدي', 'السعر: يبدأ من 10,000 روبية'],
                back: 'العودة إلى المأكولات التقليدية'
            },
            'kuliner/lenolen.html': {
                h1: 'لين أولين',
                sub: 'حلوى تقليدية من سامبانغ بمذاق حلو وقوام طري متماسك.',
                h2: 'حول لين أولين',
                p1: 'لين أولين حلوى شعبية تُحضّر من الكسافا أو البطاطا الحلوة وتُقلى ثم تُقدّم مع شراب سكر النخيل أو جوز الهند المبشور.',
                p2: 'تتوفر بكثرة في الأسواق التقليدية في سامبانغ لتمنح الزائر تجربة أصيلة للحلويات المادورية.',
                metas: ['الموقع: خاص بسامبانغ', 'التقييم: 4.6/5', 'الفئة: حلوى، تقليدي', 'السعر: يبدأ من 5,000 روبية'],
                back: 'العودة إلى المأكولات التقليدية'
            },
            'kuliner/lontongcampur.html': {
                h1: 'لونتونغ شامبور',
                sub: 'كعك الأرز مع الخضار والبيض والتوفو في مرق جوز الهند وصلصة الفول السوداني.',
                h2: 'حول لونتونغ شامبور',
                p1: 'يجمع لونتونغ شامبور بين شرائح كعك الأرز وبراعم الفول والتوفو المقلي والبيض المسلوق مغموراً بصلصة حليب جوز الهند والفول السوداني الغنية.',
                p2: 'وجبة مشبعة ومتوازنة النكهات تناسب الغداء أو العشاء في سامبانغ.',
                metas: ['الموقع: خاص بسامبانغ', 'التقييم: 4.2/5', 'الفئة: أرز، تقليدي', 'السعر: يبدأ من 15,000 روبية'],
                back: 'العودة إلى المأكولات التقليدية'
            },
            'kuliner/nasikobel.html': {
                h1: 'ناسي كوبيل',
                sub: 'وجبة صيادي سامبانغ التقليدية من الأرز والسمك المملح وصلصة الروبيان الحارة.',
                h2: 'حول ناسي كوبيل',
                p1: 'يعكس ناسي كوبيل بساطة حياة الصيادين في سامبانغ وغنى خيرات البحر، حيث يُقدّم الأرز الدافئ مع السمك المقرمش والصلصة الحارة والخضار الطازجة.',
                p2: 'توليفة لذيذة تجمع بين الملوحة والحرارة والانتعاش في طبق ساحلي أصيل.',
                metas: ['الموقع: خاص بسامبانغ', 'التقييم: 4.4/5', 'الفئة: أرز، أسماك، تقليدي', 'السعر: يبدأ من 15,000 روبية'],
                back: 'العودة إلى المأكولات التقليدية'
            },
            'kuliner/nasiserpang.html': {
                h1: 'ناسي سيربانغ',
                sub: 'طبق أرز ساحلي غني بتشكيلة مأكولات بحرية متبلة على طريقة مادورا.',
                h2: 'حول ناسي سيربانغ',
                p1: 'ناسي سيربانغ طبق أرز تقليدي غني بأطباق البحر مثل السمك المقلي والحبار والروبيان والمحار المتبلة بتوابل مادورا مع صلصة حارة.',
                p2: 'يمثل هذا الطبق تنوع المطبخ الساحلي لسامبانغ لعشاق المأكولات البحرية.',
                metas: ['الموقع: خاص بسامبانغ', 'التقييم: 4.3/5', 'الفئة: أرز، مأكولات بحرية، حار', 'السعر: يبدأ من 25,000 روبية'],
                back: 'العودة إلى المأكولات التقليدية'
            },
            'kuliner/satemadura.html': {
                h1: 'ساتي مادورا',
                sub: 'أسياخ لحم مشوية على الفحم بصلصة الفول السوداني مع اللونتوج والبصل.',
                h2: 'حول ساتي مادورا',
                p1: 'يُعد ساتي مادورا أشهر أطباق الجزيرة وإندونيسيا، ويُحضّر من لحم الدجاج أو الضأن المشوي المغطى بصلصة الفول السوداني الغنية وشرائح البصل الأحمر.',
                p2: 'كل قضمة تجمع بين طراوة اللحم وعبق الشواء والتوابل المادورية الأصيلة.',
                metas: ['الموقع: خاص بمادورا', 'التقييم: 4.8/5', 'الفئة: مشويات، تقليدي', 'السعر: يبدأ من 20,000 روبية'],
                back: 'العودة إلى المأكولات التقليدية'
            },
            'kuliner/sotomadura.html': {
                h1: 'سوتو مادورا',
                sub: 'حساء كركم ذهبي غني بالتوابل مع اللحم والشعيرية والبيض المسلوق.',
                h2: 'حول سوتو مادورا',
                p1: 'يشتهر سوتو مادورا بمرقه الأصفر الصافي العطري الغني بالكركم والتوابل التقليدية مع قطع اللحم وبراعم الفول والشعيرية والبيض المسلوق والبصل المقلي.',
                p2: 'طبق دافئ ومغذٍ يُعد من الأطباق المفضلة في جميع أوقات اليوم في سامبانغ.',
                metas: ['الموقع: خاص بمادورا', 'التقييم: 4.7/5', 'الفئة: حساء، لحوم، تقليدي', 'السعر: يبدأ من 18,000 روبية'],
                back: 'العودة إلى المأكولات التقليدية'
            },
            'sejarah/astatinggi.html': {
                h1: 'أستا تينغي',
                sub: 'مجمع أضرحة ملكية لحكام مادورا التاريخيين بطراز معماري حجري مهيب.',
                h2: 'حول أستا تينغي',
                p1: 'يُعد أستا تينغي مجمع مقابر ملكية تاريخياً يعكس عظمة الفنون المعمارية والنقوش الحجرية في تاريخ ممالك مادورا.',
                p2: 'كما يشكل موقعاً هادئاً للزيارة والتعرف على التاريخ العريق والحضارة المادورية.',
                metas: ['الموقع: مادورا', 'الحقبة: القرن 17 - 19', 'الفئة: تاريخ، أضرحة، ثقافة', 'رسوم الدخول: مجاني (تبرع طوعي)'],
                back: 'العودة إلى المواقع التاريخية'
            },
            'sejarah/makampangerantjakraningrat.html': {
                h1: 'ضريح الأمير جاكرانينغرات',
                sub: 'ضريح تاريخي لأحد أمراء مادورا البارزين في نشر الإسلام وبناء المنطقة.',
                h2: 'حول ضريح الأمير جاكرانينغرات',
                p1: 'يُعد ضريح الأمير جاكرانينغرات معلماً تاريخياً هاماً في سامبانغ يخلّد ذكرى شخصية قيادية أسهمت في نشر الإسلام وتطوير المنطقة.',
                p2: 'تتيح زيارة الموقع التعرف على تاريخ القيادات المادورية وطراز العمارة التراثية.',
                metas: ['الموقع: سامبانغ', 'الحقبة: القرن 17', 'الفئة: تاريخ، ضريح، شخصيات', 'رسوم الدخول: مجاني (تبرع طوعي)'],
                back: 'العودة إلى المواقع التاريخية'
            },
            'sejarah/makamratuibu.html': {
                h1: 'ضريح راتو إيبو سامبانغ',
                sub: 'مزار تاريخي عريق يحمل قيمة روحانية وثقافية كبيرة في مادورا.',
                h2: 'حول ضريح راتو إيبو سامبانغ',
                p1: 'يحظى ضريح راتو إيبو (الشريفة أمبامي) في منطقة ماديغين باحترام كبير لدى أهالي مادورا لدورها التاريخي والروحي في نشر الإسلام.',
                p2: 'يتميز المجمع بأجوائه الهادئة وعمارته الكلاسيكية المناسبة للتأمل واستذكار التاريخ.',
                metas: ['الموقع: ماديغين، سامبانغ', 'الحقبة: القرن 17', 'الفئة: تاريخ، ديني، ضريح', 'رسوم الدخول: مجاني (تبرع طوعي)'],
                back: 'العودة إلى المواقع التاريخية'
            },
            'sejarah/masjidjamisampang.html': {
                h1: 'مسجد سامبانغ الجامع',
                sub: 'أقدم مسجد في سامبانغ بُني في القرن السابع عشر بطراز معماري مادوري أصيل.',
                h2: 'حول مسجد سامبانغ الجامع',
                p1: 'يُعد المسجد الجامع من أهم المعالم الدينية والتاريخية في سامبانغ، وقد شُيّد في القرن السابع عشر ليكون شاهداً على تاريخ الإسلام في مادورا.',
                p2: 'ولا يزال المسجد حتى اليوم مركزاً حيوياً للعبادة والأنشطة المجتمعية في قلب المدينة.',
                metas: ['الموقع: وسط مدينة سامبانغ', 'التأسيس: القرن 17', 'الفئة: تاريخ، ديني', 'رسوم الدخول: مجاني'],
                back: 'العودة إلى المواقع التاريخية'
            },
            'sejarah/monumenperjuangan.html': {
                h1: 'نصب كفاح سامبانغ',
                sub: 'نصب تذكاري يخلّد بطولات أهالي سامبانغ في الدفاع عن استقلال إندونيسيا.',
                h2: 'حول نصب كفاح سامبانغ',
                p1: 'يرمز النصب التذكاري في وسط سامبانغ إلى شجاعة وتضحية الأبطال المحليين في مقاومة الاستعمار، بتصميم على شكل رمح يضم رموزاً إسلامية ومادورية.',
                p2: 'يُعد معلماً تعليمياً مهماً للأجيال الشابة ومقراً للاحتفالات الوطنية السنوية.',
                metas: ['الموقع: وسط مدينة سامبانغ', 'البناء: خمسينيات القرن الماضي', 'الفئة: تاريخ، نصب تذكاري', 'رسوم الدخول: مجاني'],
                back: 'العودة إلى المواقع التاريخية'
            },
            'sejarah/rumahadatmadura.html': {
                h1: 'البيت المادوري التقليدي',
                sub: 'عمارة تقليدية فريدة تجسد الحكمة المحلية والترابط الأسري في سامبانغ.',
                h2: 'حول البيت المادوري التقليدي',
                p1: 'يجسد البيت المادوري التقليدي (تانيان لانجانغ) القيم الاجتماعية لشعب مادورا عبر الهياكل الخشبية المنقوشة وتنظيم المساحات للأسرة والمناسبات.',
                p2: 'تتيح زيارة هذه البيوت التراثية فهماً عميقاً لتقاليد الحياة اليومية في مادورا.',
                metas: ['الموقع: سامبانغ', 'الحقبة: تقليدي (القرن 18 - الآن)', 'الفئة: ثقافة، عمارة، تراث', 'رسوم الدخول: مجاني'],
                back: 'العودة إلى المواقع التاريخية'
            },
            'sejarah/situsbabarantrunojoyo.html': {
                h1: 'موقع باباباران ترونوجويو',
                sub: 'موقع تاريخي يُعتقد أنه مسقط رأس البطل القومي المادوري رادين ترونوجويو.',
                h2: 'حول موقع باباباران ترونوجويو',
                p1: 'يرتبط هذا الموقع في أينغ ساري بسامبانغ بميلاد وكفاح الأمير ترونوجويو الذي قاد مقاومة شهيرة ضد الاستعمار في القرن السابع عشر.',
                p2: 'يمثل المكان رمزاً بارزاً للشجاعة والفخر التاريخي لدى أبناء مادورا.',
                metas: ['الموقع: أينغ ساري، سامبانغ', 'الحقبة: القرن 17', 'الفئة: تاريخ، آثار، أبطال', 'رسوم الدخول: مجاني'],
                back: 'العودة إلى المواقع التاريخية'
            },
            'sejarah/wamassampang.html': {
                h1: 'متحف وأرشيف واماس سامبانغ',
                sub: 'معرض أرشيف رقمي وتاريخي يحفظ ذاكرة وثقافة مجتمع سامبانغ.',
                h2: 'حول واماس سامبانغ',
                p1: 'يقدم معرض واماس أمام مكتب الأرشيف في سامبانغ وثائق وصوراً تاريخية رقمية توثق مسيرة المنطقة وتراثها الثقافي بأسلوب حديث وسهل التصفح.',
                p2: 'يمنح المعرض الزوار تجربة تعليمية ثرية للتعرف على تطور سامبانغ عبر العصور.',
                metas: ['الموقع: وسط مدينة سامبانغ', 'الفئة: تاريخ، ثقافة، تعليم', 'رسوم الدخول: 5,000 روبية'],
                back: 'العودة إلى المواقع التاريخية'
            }
        },
        zh: {
            'wisata/airterjuntoroan.html': {
                h1: '托罗安瀑布',
                sub: '罕见的直接奔流入海的海岸瀑布，展现令人惊叹的自然奇观。',
                h2: '关于托罗安瀑布',
                p1: '托罗安瀑布是马都拉岛桑邦最独特的自然奇观之一。其独特之处在于瀑布正对大海，约25米高的崖壁淡水飞泻而下，与蔚蓝海水交融，形成罕见而震撼的画面。',
                p2: '瀑布周边绿树成荫、生态自然，是静享大自然与摄影打卡的理想去处。尽管前往路段略具挑战，但眼前的美景绝对不虚此行。',
                metas: ['地点：桑邦巴纽阿特斯', '评分：4.3/5', '类别：自然、探险', '门票：免费（可能收取停车费）'],
                back: '返回旅游景点'
            },
            'wisata/aluntrunjoyo.html': {
                h1: '特鲁诺乔约广场',
                sub: '绿意盎然的城市中心广场，配有亲子休闲设施与热门拍照景点。',
                h2: '关于特鲁诺乔约广场',
                p1: '特鲁诺乔约广场是桑邦市民休闲与社交的中心。宽阔整洁的公园内设有儿童游乐区、慢跑道与花卉绿地，是家庭出游和散步放松的热门场所。',
                p2: '夜晚时分，广场周边汇聚地道美食摊位与绚丽灯光，成为桑邦最具烟火气与活力的城市地标。',
                metas: ['地点：桑邦市区', '评分：4.0/5', '类别：亲子、休闲', '门票：免费'],
                back: '返回旅游景点'
            },
            'wisata/baharigiliketapang.html': {
                h1: '吉利克塔邦海洋区',
                sub: '汇集浮潜、潜水与海钓等多种海上体验的滨海旅游区。',
                h2: '关于吉利克塔邦海洋区',
                p1: '吉利克塔邦海洋区拥有清澈的海水与丰富多彩的水下生态，保存完好的珊瑚礁与海洋生物使其成为浮潜和潜水的胜地。',
                p2: '游客还可以体验海钓或在海边吹风休憩，当地亦提供潜水装备租赁与包船出海服务。',
                metas: ['地点：桑邦克塔邦', '评分：4.2/5', '类别：海滩、海洋、探险', '门票：Rp 15,000'],
                back: '返回旅游景点'
            },
            'wisata/bukitjaddih.html': {
                h1: '贾迪石灰岩山丘',
                sub: '白色石灰岩地貌与碧绿湖泊相映，常被称为“小卡帕多奇亚”。',
                h2: '关于贾迪石灰岩山丘',
                p1: '贾迪山由古代石灰岩采石场蜕变而来，自然风化与人工雕琢的白色岩壁环抱着碧绿清澈的湖水，构成宛如“小卡帕多奇亚”的震撼风景。',
                p2: '这里是摄影师和自然爱好者的天堂，游客可以探访岩洞并在各处绝佳观景点拍照留念。',
                metas: ['地点：马都拉贾迪', '评分：4.7/5', '类别：自然、摄影', '门票：Rp 5,000'],
                back: '返回旅游景点'
            },
            'wisata/goalebar.html': {
                h1: '勒巴尔天然溶洞',
                sub: '拥有宏伟石灰岩钟乳石奇观与宽阔洞道的天然探险溶洞。',
                h2: '关于勒巴尔天然溶洞',
                p1: '勒巴尔溶洞以宽敞的洞穴通道和历经千年自然形成的壮观钟乳石、石笋闻名。',
                p2: '从岩缝透入的自然光线在洞内营造出极具戏剧感的光影效果，非常适合喜爱探险与摄影的游客。',
                metas: ['地点：东爪哇马都拉', '评分：4.3/5', '类别：自然、探险', '门票：Rp 5,000'],
                back: '返回旅游景点'
            },
            'wisata/pantaicamplong.html': {
                h1: '甘普隆海滩',
                sub: '桑邦最美的海滩之一，兼具宁静海岸风光与多样海滨休闲体验。',
                h2: '关于甘普隆海滩',
                p1: '甘普隆海滩以细腻白沙与清澈海水闻名，岸边木麻黄树林荫蔽，带来凉爽宜人的海滨氛围，十分适合家庭出游。',
                p2: '游客可以游泳、踏沙漫步或欣赏马都拉海峡的迷人日落，周边餐饮与停车等配套齐全。',
                metas: ['地点：桑邦甘普隆', '评分：4.5/5', '类别：海滩、亲子', '门票：Rp 10,000'],
                back: '返回旅游景点'
            },
            'wisata/pulaumandangin.html': {
                h1: '曼丹金岛',
                sub: '保留纯朴马都拉渔民生活风貌与原生态沙滩的宁静海岛。',
                h2: '关于曼丹金岛',
                p1: '曼丹金岛坐落于桑邦南部近海，岛上保留着传统的马都拉渔村文化与清澈原生态海滩，远离城市喧嚣。',
                p2: '游客可以与当地渔民亲切交流、了解海岛风土人情，并品尝新鲜捕获的海味佳肴。',
                metas: ['地点：桑邦', '评分：4.6/5', '类别：海滩、文化、自然', '门票：免费（需船费）'],
                back: '返回旅游景点'
            },
            'wisata/sampangwaterpark.html': {
                h1: '桑邦水上乐园',
                sub: '桑邦规模最大的水上乐园，提供适合各年龄段的水上娱乐设施。',
                h2: '关于桑邦水上乐园',
                p1: '桑邦水上乐园是当地备受欢迎的亲子游乐胜地，拥有造浪池、刺激水滑梯以及专为儿童设计的安全戏水区。',
                p2: '整洁的环境、完善的设施和友善的工作人员，使其成为家庭周末出游的理想选择。',
                metas: ['地点：桑邦市区', '评分：4.3/5', '类别：亲子、水上乐园', '门票：Rp 30,000'],
                back: '返回旅游景点'
            },
            'kuliner/bebeksinjay.html': {
                h1: '辛杰脆皮鸭',
                sub: '以马都拉传统香料炸制的脆皮鸭，搭配香辣青芒辣酱。',
                h2: '关于辛杰脆皮鸭',
                p1: '辛杰脆皮鸭是享誉马都拉及桑邦的经典名菜。鸭肉外酥里嫩、香料入味，配热米饭、炒椰丝碎和酸辣爽口的青芒辣酱，令人回味无穷。',
                p2: '独特的咸香辛辣风味吸引了各地食客专程品尝，是到访桑邦不可错过的美食。',
                metas: ['地点：马都拉风味', '评分：4.5/5', '类别：肉类、香辣', '价格：Rp 25,000 起'],
                back: '返回特色美食'
            },
            'kuliner/kueladrang.html': {
                h1: '拉德朗脆饼',
                sub: '桑邦传统酥脆点心，兼具咸香与棕榈糖甜味风味。',
                h2: '关于拉德朗脆饼',
                p1: '拉德朗脆饼外形呈金黄长条状，口感酥脆芳香，常作为配茶或咖啡的点心，也是节庆待客的传统佳品。',
                p2: '无论是长辈还是孩子都非常喜爱，是桑邦极受欢迎的特色伴手礼。',
                metas: ['地点：桑邦特色', '评分：4.4/5', '类别：点心、传统', '价格：Rp 10,000 起'],
                back: '返回特色美食'
            },
            'kuliner/lenolen.html': {
                h1: 'Len Olen 甜糕',
                sub: '桑邦特色传统糕点，口感软糯香甜。',
                h2: '关于 Len Olen 甜糕',
                p1: 'Len Olen 以木薯或红薯制成Q弹面团油炸后，淋上融化的棕榈糖浆或新鲜椰丝，入口甜润软糯并带椰香。',
                p2: '常在桑邦传统早市看到，是体验马都拉地道甜点的绝佳选择。',
                metas: ['地点：桑邦特色', '评分：4.6/5', '类别：点心、传统', '价格：Rp 5,000 起'],
                back: '返回特色美食'
            },
            'kuliner/lontongcampur.html': {
                h1: '什锦米糕汤',
                sub: '米糕搭配蔬菜、鸡蛋与豆腐，浇上浓郁椰浆花生酱汁。',
                h2: '关于什锦米糕汤',
                p1: '什锦米糕汤将切块米糕、豆芽、炸豆腐与水煮蛋组合在一起，淋上香浓微甜的椰奶花生酱汁，风味层次丰富。',
                p2: '既有椰浆的醇厚又有蔬菜的清爽，是桑邦午餐或晚餐的经典饱腹美食。',
                metas: ['地点：桑邦特色', '评分：4.2/5', '类别：米食、传统', '价格：Rp 15,000 起'],
                back: '返回特色美食'
            },
            'kuliner/nasikobel.html': {
                h1: '科贝尔饭',
                sub: '桑邦渔民传统餐食，热米饭配咸鱼、虾酱辣酱与新鲜蔬菜。',
                h2: '关于科贝尔饭',
                p1: '科贝尔饭体现了桑邦渔民质朴却丰盛的沿海饮食文化，热气腾腾的白米饭配上酥炸咸鱼、开胃虾酱辣酱与黄瓜罗勒等鲜蔬。',
                p2: '咸、鲜、辣、爽完美融合，是感受桑邦渔港本味的首选菜肴。',
                metas: ['地点：桑邦特色', '评分：4.4/5', '类别：米饭、海鱼、传统', '价格：Rp 15,000 起'],
                back: '返回特色美食'
            },
            'kuliner/nasiserpang.html': {
                h1: '瑟庞海鲜饭',
                sub: '桑邦沿海特色海鲜拼盘米饭，配以马都拉风味香辣酱。',
                h2: '关于瑟庞海鲜饭',
                p1: '瑟庞海鲜饭在热米饭旁搭配煎海鱼、鱿鱼、鲜虾与贝类等多样海味，以马都拉传统香料烹调并配香辣虾酱。',
                p2: '每一口都充满海洋的鲜香与浓郁地方风味，深受海鲜爱好者喜爱。',
                metas: ['地点：桑邦特色', '评分：4.3/5', '类别：米饭、海鲜、香辣', '价格：Rp 25,000 起'],
                back: '返回特色美食'
            },
            'kuliner/satemadura.html': {
                h1: '马都拉沙爹',
                sub: '炭烤肉串淋上浓郁咸香花生酱，搭配米糕与红葱头。',
                h2: '关于马都拉沙爹',
                p1: '马都拉沙爹是源自马都拉（包括桑邦）的代表性印尼名菜，炭烤鲜嫩鸡肉或羊肉串浇上醇厚微甜的花生酱汁，佐以生红葱片与米糕。',
                p2: '炭火香气与浓香酱汁融为一体，是来到马都拉必尝的经典美味。',
                metas: ['地点：马都拉风味', '评分：4.8/5', '类别：烤肉、传统', '价格：Rp 20,000 起'],
                back: '返回特色美食'
            },
            'kuliner/sotomadura.html': {
                h1: '马都拉索托汤',
                sub: '姜黄香料金黄肉汤，搭配豆芽、粉丝与水煮蛋。',
                h2: '关于马都拉索托汤',
                p1: '马都拉索托汤以清澈浓郁的金黄香料高汤闻名，内含鸡肉或牛肉、豆芽、粉丝、水煮蛋及炸红葱酥，香气四溢。',
                p2: '温暖鲜美、老少皆宜，全天任何时段都是桑邦人气极高的美食。',
                metas: ['地点：马都拉风味', '评分：4.7/5', '类别：汤品、肉类、传统', '价格：Rp 18,000 起'],
                back: '返回特色美食'
            },
            'sejarah/astatinggi.html': {
                h1: '阿斯塔廷吉王陵',
                sub: '马都拉历代王室家族陵寝群，拥有宏伟精致的石雕建筑。',
                h2: '关于阿斯塔廷吉王陵',
                p1: '阿斯塔廷吉王陵是马都拉古代王室贵族安息之地，宏伟的石雕拱门与庄严墓室展现出马都拉王朝时期的建筑艺术与辉煌历史。',
                p2: '这里既是重要的历史遗址，也是静心瞻仰与了解马都拉王室文化的朝圣地。',
                metas: ['地点：马都拉', '时期：17–19世纪', '类别：历史、陵墓、文化', '门票：免费（自愿捐献）'],
                back: '返回历史古迹'
            },
            'sejarah/makampangerantjakraningrat.html': {
                h1: '查克拉宁拉特王子墓',
                sub: '纪念为马都拉传播伊斯兰教及地方建设作出重要贡献的王室先贤陵墓。',
                h2: '关于查克拉宁拉特王子墓',
                p1: '查克拉宁拉特王子墓是桑邦重要的历史遗迹，纪念这位在传播宗教文化与地方治理方面贡献卓著的马都拉贵族。',
                p2: '古朴庄重的建筑风貌让访客得以深入了解桑邦与马都拉的历史传承。',
                metas: ['地点：桑邦', '时期：17世纪', '类别：历史、陵墓、人物', '门票：免费（自愿捐献）'],
                back: '返回历史古迹'
            },
            'sejarah/makamratuibu.html': {
                h1: '桑邦拉图伊布陵墓',
                sub: '桑邦著名的历史朝圣遗址，蕴含深厚的精神与马都拉文化价值。',
                h2: '关于桑邦拉图伊布陵墓',
                p1: '位于桑邦马德根的拉图伊布陵墓（Syarifah Ambami）是马都拉备受尊崇的历史文化圣地，纪念她在弘扬伊斯兰与地方文化中的重要影响。',
                p2: '幽静典雅的陵园氛围十分适合静思追远与了解当地精神传统。',
                metas: ['地点：桑邦马德根', '时期：17世纪', '类别：历史、宗教、陵墓', '门票：免费（自愿捐献）'],
                back: '返回历史古迹'
            },
            'sejarah/masjidjamisampang.html': {
                h1: '桑邦大清真寺',
                sub: '始建于17世纪的桑邦最古老清真寺，展现经典马都拉建筑艺术。',
                h2: '关于桑邦大清真寺',
                p1: '桑邦大清真寺建于17世纪，是桑邦历史最悠久、最重要的宗教地标之一，融合了爪哇与马都拉古典清真寺建筑特色。',
                p2: '至今它仍是桑邦市中心重要的礼拜场所与宗教文化交流中心。',
                metas: ['地点：桑邦市中心', '始建：17世纪', '类别：历史、宗教', '门票：免费'],
                back: '返回历史古迹'
            },
            'sejarah/monumenperjuangan.html': {
                h1: '桑邦独立斗争纪念碑',
                sub: '纪念桑邦人民英勇抗击殖民者、捍卫印度尼西亚独立的地标纪念碑。',
                h2: '关于桑邦独立斗争纪念碑',
                p1: '桑邦独立斗争纪念碑象征着桑邦人民的不屈勇气与爱国奉献，长矛造型与伊斯兰装饰元素彰显了鲜明的马都拉文化精神。',
                p2: '这里不仅是青年一代的历史教育地标，也是每年举行独立纪念仪式的重要场所。',
                metas: ['地点：桑邦市中心', '建于：独立后（1950年代）', '类别：历史、纪念碑', '门票：免费'],
                back: '返回历史古迹'
            },
            'sejarah/rumahadatmadura.html': {
                h1: '马都拉传统民居',
                sub: '体现马都拉地方智慧与宗族和谐文化的传统木构建筑。',
                h2: '关于马都拉传统民居',
                p1: '马都拉传统民居（Tanean Lanjhang）通过精美的木雕构件、四坡屋顶以及围绕庭院与礼拜堂的空间布局，展现简朴而深邃的家族生活哲学。',
                p2: '保存至今的传统民居让游客能够近距离感受马都拉先辈的生活方式与建筑美学。',
                metas: ['地点：桑邦', '时期：传统建筑（18世纪至今）', '类别：文化、建筑、遗产', '门票：免费'],
                back: '返回历史古迹'
            },
            'sejarah/situsbabarantrunojoyo.html': {
                h1: '特鲁诺乔约诞生地遗址',
                sub: '相传为马都拉民族英雄拉登·特鲁诺乔约出生地的历史遗址。',
                h2: '关于特鲁诺乔约诞生地遗址',
                p1: '位于桑邦阿恩萨雷的特鲁诺乔约遗址与17世纪领导反抗殖民统治的马都拉英雄特鲁诺乔约王子息息相关。',
                p2: '遗址承载着马都拉人民勇敢抗争的历史记忆，是充满英雄气概的文化地标。',
                metas: ['地点：桑邦阿恩萨雷', '时期：17世纪', '类别：历史、考古、英雄', '门票：免费'],
                back: '返回历史古迹'
            },
            'sejarah/wamassampang.html': {
                h1: '桑邦 WAMAS 档案博物馆',
                sub: '保存并展示桑邦历史文献与社会记忆的数字化公共档案展馆。',
                h2: '关于 WAMAS 桑邦',
                p1: 'WAMAS（桑邦民众档案旅游馆）位于桑邦档案馆对面，通过 E-GASS 数字化档案展陈，以现代便捷的方式向公众呈现珍贵历史资料。',
                p2: '访客可在此浏览老照片与重要文献，深入了解桑邦数百年来的文化变迁。',
                metas: ['地点：桑邦市中心', '类别：历史、文化、教育', '门票：Rp 5,000'],
                back: '返回历史古迹'
            }
        },
        mad: {
            'wisata/airterjuntoroan.html': {
                h1: 'Air Terjun Toroan',
                sub: 'Aèng terjun unik sè langsung ngalèr ka tasè’, nyadiyaaghi pamandhângan pasèsèr sè cè’ èndhâna.',
                h2: 'Parkara Air Terjun Toroan',
                p1: 'Air Terjun Toroan panèka sala sèttong kaèndhâan alam è Sampang, Madhurâ. Kaunikanna bâdâ è kennengnganna sè langsung adhep-adhebbhân kalabân tasè’. Aèng tabâr sè ghâgghâr dâri tebing tèngghina 25 mèter nyampor kalabân aèng tasè’ bhbiru.',
                p2: 'Daèra sakètarra ghi’ asri kalabân ka’-bhungka’an ijo, cocok kaangghuy santai bân motrèt alam. Maskè jhâlânna parlo usaha, kaèndhâanna è pengghir tasè’ cè’ makasennengnga.',
                metas: ['Kennengngan: Banyuates, Sampang', 'Rating: 4.3/5', 'Kategori: Alam, Patualangan', 'Tiket Maso’: Gratis (bâjâr parkir)'],
                back: 'Abâli ka Kennengngan Wisata'
            },
            'wisata/aluntrunjoyo.html': {
                h1: 'Alun-Alun Trunjoyo',
                sub: 'Taman kotta sè sejjuk èlengkabi kennengngan rèkrèasi kalowarga bân spot foto sè èndhâ.',
                h2: 'Parkara Alun-Alun Trunjoyo',
                p1: 'Alun-Alun Trunjoyo panèka pusat rèkrèasi bân kegiatan masyarakat è Kotta Sampang. Taman sè lèbâr bân bhersè ka’dinto rammè èèntari kaangghuy santai, olahraga, otabâ abhâreng kalowarga.',
                p2: 'Bâkto malem, alun-alun sajân rammè sareng bârung kulinèr lokal bân lampu hias sè èndhâ kaangghuy sadhâjâ omor.',
                metas: ['Kennengngan: Kotta Sampang', 'Rating: 4.0/5', 'Kategori: Kalowarga, Rèkrèasi', 'Tiket Maso’: Gratis'],
                back: 'Abâli ka Kennengngan Wisata'
            },
            'wisata/baharigiliketapang.html': {
                h1: 'Bahari Giliketapang',
                sub: 'Wisata tasè’ kalabân kegiatan aèng akadhi snorkeling, nyellem, bân mancing.',
                h2: 'Parkara Bahari Giliketapang',
                p1: 'Bahari Giliketapang panèka kennengngan sè cocok kaangghuy orèng sè lèbur tasè’ è Madhurâ. Aèngnga bhersè bân terumbu karangnga ghi’ asri, sanget pas kaangghuy snorkeling bân nyellem.',
                p2: 'Pengunjung jhughân bisa mancing otabâ santai è pengghir tasè’ sambi ngarassaaghi angèn tasè’ dâjâ.',
                metas: ['Kennengngan: Ketapang, Sampang', 'Rating: 4.2/5', 'Kategori: Pasèsèr, Tasè’, Patualangan', 'Tiket Maso’: Rp 15.000'],
                back: 'Abâli ka Kennengngan Wisata'
            },
            'wisata/bukitjaddih.html': {
                h1: 'Ghunong Kapur Jaddih',
                sub: 'Bèntang alam ghunong kapur potè kalabân danau bhbiru toska sè segghut èsebbhut "Cappadocia Kènè’".',
                h2: 'Parkara Ghunong Kapur Jaddih',
                p1: 'Ghunong Jaddih panèka bekas tambhâng kapur sè aobâ dhâddhi wisata alam unik è Madhurâ. Okèran bân tebing bâto kapur potè abhânto pamandhângan sè megah kalabân danau bhbiru toska è tengngana.',
                p2: 'Cè’ èkalèburi sareng fotografer bân wisatawan alam sè terro ngoladhi guwâ kènè’ bân pamandhângan dâri attas tebing.',
                metas: ['Kennengngan: Jaddih, Madhurâ', 'Rating: 4.7/5', 'Kategori: Alam, Fotografi', 'Tiket Maso’: Rp 5.000'],
                back: 'Abâli ka Kennengngan Wisata'
            },
            'wisata/goalebar.html': {
                h1: 'Goa Lebar Madhurâ',
                sub: 'Guwâ kapur alami kalabân bâto stalaktit bân ruang dâlem sè lèbâr.',
                h2: 'Parkara Goa Lebar Madhurâ',
                p1: 'Goa Lebar panèka wisata alam sè narèk atè kalabân lorong kapur sè lèbâr sarta stalaktit bân stalagmit sè kabhânto èbuwân taon.',
                p2: 'Cahya mataarè sè maso’ lèbât celah-celah ghunong aghâbây suasana è dâlem guwâ cè’ èndhâna kaangghuy èpotrèt.',
                metas: ['Kennengngan: Madhurâ, Jhâbâ Tèmor', 'Rating: 4.3/5', 'Kategori: Alam, Patualangan', 'Tiket Maso’: Rp 5.000'],
                back: 'Abâli ka Kennengngan Wisata'
            },
            'wisata/pantaicamplong.html': {
                h1: 'Pantai Camplong',
                sub: 'Sala sèttong pasèsèr palèng èndhâ è Sampang, nyadiyaaghi alam sè tennang bân kegiatan seru.',
                h2: 'Parkara Pantai Camplong',
                p1: 'Pantai Camplong panèka kennengngan wisata populer è Sampang, Madhurâ, sè èkennal kalabân beddhi potè sè alos bân aèng tasè’ sè bhersè. Èkelèlèngè ka’-bhungka’an cemara sè rambun, pasèsèr ka’dinto sejjuk bân nyaman.',
                p2: 'Pengunjung bisa alangngoy, amain beddhi, otabâ toju’ ngoladhi mataarè terbenam è Selat Madhurâ. Fasilitas bârung, toilet, bân parkir cokop lengkap.',
                metas: ['Kennengngan: Camplong, Sampang', 'Rating: 4.5/5', 'Kategori: Pasèsèr, Kalowarga', 'Tiket Maso’: Rp 10.000'],
                back: 'Abâli ka Kennengngan Wisata'
            },
            'wisata/pulaumandangin.html': {
                h1: 'Polo Mandangin',
                sub: 'Polo kènè’ sè tennang kalabân kaoḍi’ân para majâng asli Madhurâ bân pasèsèr sè ghi’ alami.',
                h2: 'Parkara Polo Mandangin',
                p1: 'Polo Mandangin bâdâ è lao’na Sampang, nyadiyaaghi pengalaman langsung kaoḍi’ân masyarakat majâng Madhurâ. Aèng tasè’na bhersè bân pasèsèrra tennang, jhâu dâri rammèna kotta.',
                p2: 'Pengunjung bisa akanca kalabân para majâng lokal bân nyicipi kakanan tasè’ sè ghi’ segger langsung dâri polo.',
                metas: ['Kennengngan: Sampang', 'Rating: 4.6/5', 'Kategori: Pasèsèr, Bhudhâjâ, Alam', 'Tiket Maso’: Gratis (ongkos parao)'],
                back: 'Abâli ka Kennengngan Wisata'
            },
            'wisata/sampangwaterpark.html': {
                h1: 'Sampang Water Park',
                sub: 'Taman wisata aèng palèng rajâ è Sampang kalabân kolam bân wahana kaangghuy sadhâjâ omor.',
                h2: 'Parkara Sampang Water Park',
                p1: 'Sampang Water Park panèka destinasi favorit kalowarga sè nyadiyaaghi bânnya’ kolam renang, seluncuran aèng, kolam ombâ’, bân kennengngan amain na’-kana’.',
                p2: 'Kennengngan sè bhersè bân fasilitas lengkap aghâbây taman ka’dinto cocok kaangghuy liburan ahèr pekan kalowarga.',
                metas: ['Kennengngan: Kotta Sampang', 'Rating: 4.3/5', 'Kategori: Kalowarga, Wisata Aèng', 'Tiket Maso’: Rp 30.000'],
                back: 'Abâli ka Kennengngan Wisata'
            },
            'kuliner/bebeksinjay.html': {
                h1: 'Bebek Sinjay',
                sub: 'Ètèk ghurèng kalabân bumbhu rempah khas Madhurâ, èsajiyaghi kalabân sambhâl pencit sè peddhis.',
                h2: 'Parkara Bebek Sinjay',
                p1: 'Bebek Sinjay panèka sala sèttong kulinèr legendaris dâri Madhurâ sè cè’ èkalèburi, tamaso’ è Sampang. Ètèk ghurèng panèka rènnyah è lowar tapè empo’ è dâlem, kalabân bumbhu rempah sè nyerep, nasè’ anga’, serundeng nyior, bân sambhâl pao ngodâ.',
                p2: 'Rassana sè ghurih bân peddhis segger narèk bânnya’ pengunjung dâri man-dimman daèrah. Jhâ’ kaloppaè nyicipi bâkto bâdâ è Sampang.',
                metas: ['Kennengngan: Khas Madhurâ', 'Rating: 4.5/5', 'Kategori: Dhâghing, Peddhis', 'Arghâ: Molaè Rp 25.000'],
                back: 'Abâli ka Kulinèr Khas'
            },
            'kuliner/kueladrang.html': {
                h1: 'Kue Ladrang',
                sub: 'Jhâjhân ghurèng rènnyah khas Sampang sè cocok kaangghuy camilan bân olè-olè.',
                h2: 'Parkara Kue Ladrang',
                p1: 'Kue Ladrang panèka jhâjhân tradisional abhânto’ stik ghurèng sè èbumbhui bhâbâng potè ghurih otabâ ghulâ mèra. Rènnyah bân wângi, pas èdhâ’âr sareng tè otabâ kopi.',
                p2: 'Èkalèburi na’-kana’ kantos orèng towa, Kue Ladrang segghut èghibâ molè dhâddhi olè-olè khas Sampang.',
                metas: ['Kennengngan: Khas Sampang', 'Rating: 4.4/5', 'Kategori: Jhâjhân, Tradisional', 'Arghâ: Molaè Rp 10.000'],
                back: 'Abâli ka Kulinèr Khas'
            },
            'kuliner/lenolen.html': {
                h1: 'Len Olen',
                sub: 'Jhâjhân pasar khas Sampang sè kenyal, manès, bân ngangghuy nyior parod.',
                h2: 'Parkara Len Olen',
                p1: 'Len Olen panèka kakanan tradisional khas Sampang dâri adonan sabbhreng otabâ tèla sè èghurèng kantos kenyal, lajhu èberri’ ghulâ mèra cair bân nyior parod.',
                p2: 'Segghut ètemmo è pasar tradisional bâkto lagghu, Len Olen nyadiyaaghi rassa tradisional Madhurâ sè èkerrongè.',
                metas: ['Kennengngan: Khas Sampang', 'Rating: 4.6/5', 'Kategori: Jhâjhân, Tradisional', 'Arghâ: Molaè Rp 5.000'],
                back: 'Abâli ka Kulinèr Khas'
            },
            'kuliner/lontongcampur.html': {
                h1: 'Lontong Campor',
                sub: 'Lontong kalabân ghângan, tellor, bân tahu dâlem kowa santan bumbhu kacang sè ghurih.',
                h2: 'Parkara Lontong Campor',
                p1: 'Lontong Campor panèka kakanan rakyat khas Sampang sè nyampor èrèsan lontong, toge, tahu ghurèng, bân tellor rebus, èsiram kowa santan bân bumbhu kacang.',
                p2: 'Perpaduan rassa ghurih bân segger aghâbây hidangan ka’dinto pas kaangghuy ngakan sèyang otabâ malem.',
                metas: ['Kennengngan: Khas Sampang', 'Rating: 4.2/5', 'Kategori: Lontong, Tradisional', 'Arghâ: Molaè Rp 15.000'],
                back: 'Abâli ka Kulinèr Khas'
            },
            'kuliner/nasikobel.html': {
                h1: 'Nasi Kobel',
                sub: 'Kakanan tradisional para majâng Sampang kalabân jhuko’ asin, sambhâl trasi, bân lalapan.',
                h2: 'Parkara Nasi Kobel',
                p1: 'Nasi Kobel ncerminaghi kaoḍi’ân pasèsèr para majâng Sampang. Nasè’ anga’ èsajiyaghi kalabân jhuko’ asin rènnyah, sambhâl trasi sè peddhis, bân tèmon otabâ kemangi.',
                p2: 'Camporan rassa ghurih, accèn, peddhis, bân segger dhâddhiaghi Nasi Kobel kulinèr pasèsèr sè wâjib ècicipi.',
                metas: ['Kennengngan: Khas Sampang', 'Rating: 4.4/5', 'Kategori: Nasè’, Jhuko’, Tradisional', 'Arghâ: Molaè Rp 15.000'],
                back: 'Abâli ka Kulinèr Khas'
            },
            'kuliner/nasiserpang.html': {
                h1: 'Nasi Serpang',
                sub: 'Nasè’ pasèsèr Sampang kalabân bânnya’ laok hasèl tasè’ bumbhu rempah bân sambhâl peddhis.',
                h2: 'Parkara Nasi Serpang',
                p1: 'Nasi Serpang panèka hidangan pasèsèr sè soghi rassa, èsajiyaghi kalabân macem-macem hasèl tasè’ akadhi jhuko’, cumi, odâng, bân kerang bumbhu Madhurâ sarta sambhâl trasi.',
                p2: 'Sabbhân piring ngambhâraghi kasoghiyân tasè’ Sampang dâlem sèttong sajhian.',
                metas: ['Kennengngan: Khas Sampang', 'Rating: 4.3/5', 'Kategori: Nasè’, Hasèl Tasè’, Peddhis', 'Arghâ: Molaè Rp 25.000'],
                back: 'Abâli ka Kulinèr Khas'
            },
            'kuliner/satemadura.html': {
                h1: 'Satè Madhurâ',
                sub: 'Satè bhâkar kalabân bumbhu kacang sè ghurih, lontong, bân èrèsan bhâbâng mèra.',
                h2: 'Parkara Satè Madhurâ',
                p1: 'Satè Madhurâ panèka sala sèttong kulinèr palèng terkenal dâri Madhurâ tamaso’ Sampang. Dhâghing ajâm otabâ embè’ èbhâkar è attas areng bân èsiram bumbhu kacang sè kental bân kecap manès.',
                p2: 'Aroma bhâkar bân rempahna aghâbây Satè Madhurâ dhâddhi pangalaman kulinèr sè ta’ bisa èkaloppaè.',
                metas: ['Kennengngan: Khas Madhurâ', 'Rating: 4.8/5', 'Kategori: Dhâghing Bhâkar, Tradisional', 'Arghâ: Molaè Rp 20.000'],
                back: 'Abâli ka Kulinèr Khas'
            },
            'kuliner/sotomadura.html': {
                h1: 'Soto Madhurâ',
                sub: 'Soto kowa konèng sè wângi rempah kalabân dhâghing empo’, toge, so’on, bân tellor.',
                h2: 'Parkara Soto Madhurâ',
                p1: 'Soto Madhurâ èkennal kalabân kowa konèng sè benning bân wângi konnyè’, laos, sarta rempah Madhurâ, èsajiyaghi kalabân dhâghing sapè otabâ ajâm, toge, so’on, bân bhâbâng ghurèng.',
                p2: 'Anga’ bân nyegeraghi è bhân-sabbhân bâkto, pas èdhâ’âr lagghu kantos malem.',
                metas: ['Kennengngan: Khas Madhurâ', 'Rating: 4.7/5', 'Kategori: Soto, Dhâghing, Tradisional', 'Arghâ: Molaè Rp 18.000'],
                back: 'Abâli ka Kulinèr Khas'
            },
            'sejarah/astatinggi.html': {
                h1: 'Asta Tinggi',
                sub: 'Kompleks makam karaton para rato Madhurâ dâri dinasti Cakraningrat kalabân arsitèktur bâto sè megah.',
                h2: 'Parkara Asta Tinggi',
                p1: 'Asta Tinggi panèka kompleks pemakaman karaton kona sè ncerminaghi kasèniyân arsitèktur bân warisân karajaan Madhurâ. Gapura okèr bâto bân makam megah noddhuaghi kaahlian jhaman lambâ’.',
                p2: 'Salaèn nilai sajhârâna, Asta Tinggi jhughân dhâddhi kennengngan ziarah sè tennang kaangghuy ngennal sajhârâ karaton Madhurâ.',
                metas: ['Kennengngan: Madhurâ', 'Periode: Abad ka-17 – ka-19', 'Kategori: Sajhârâ, Makam Karaton, Bhudhâjâ', 'Tiket Maso’: Gratis (infak sukarela)'],
                back: 'Abâli ka Situs Sajhârâ'
            },
            'sejarah/makampangerantjakraningrat.html': {
                h1: 'Makam Pangeran Tjakraningrat',
                sub: 'Makam asajhârâ pangeran Madhurâ sè ajhâsa rajâ dâlem panyebârân Islam bân pamarènta’an.',
                h2: 'Parkara Makam Pangeran Tjakraningrat',
                p1: 'Makam Pangeran Tjakraningrat panèka situs warisân penting è Sampang kaangghuy ngormati tokoh bhângsawan sè berjasa dâlem dakwah Islam bân pamajhuân daèrah.',
                p2: 'Arsitèktur khas bân carèta sajhârâna aberri’ pangataoan berharga parkara masa lambâ’ Sampang.',
                metas: ['Kennengngan: Sampang', 'Periode: Abad ka-17', 'Kategori: Sajhârâ, Makam, Warisân', 'Tiket Maso’: Gratis (infak sukarela)'],
                back: 'Abâli ka Situs Sajhârâ'
            },
            'sejarah/makamratuibu.html': {
                h1: 'Makam Rato Èbhu Sampang',
                sub: 'Kennengngan ziarah sajhârâ sè èhormati bân soghi nilai spiritual sarta bhudhâjâ.',
                h2: 'Parkara Makam Rato Èbhu Sampang',
                p1: 'Makam Rato Èbhu (Syarifah Ambami) è Madegen, Sampang, panèka sala sèttong kennengngan ziarah palèng èhormati è Madhurâ, ngormati tokoh sè berpengaruh dâlem panyebârân Islam.',
                p2: 'Suasana sè tennang bân arsitèktur makam khas Madhurâ aghâbây peziarah dâteng kaangghuy adu’a bân ngormati lèluhur.',
                metas: ['Kennengngan: Madegen, Sampang', 'Periode: Abad ka-17', 'Kategori: Sajhârâ, Religi, Makam', 'Tiket Maso’: Gratis (infak sukarela)'],
                back: 'Abâli ka Situs Sajhârâ'
            },
            'sejarah/masjidjamisampang.html': {
                h1: "Masjid Jami' Sampang",
                sub: 'Masjid palèng towa è Sampang sè èbangun abad ka-17 kalabân arsitèktur khas Madhurâ.',
                h2: "Parkara Masjid Jami' Sampang",
                p1: "Masjid Jami' Sampang panèka sala sèttong bangunan religi palèng towa bân penting è kabupatèn ka’dinto. Èbangun abad ka-17, masjid panèka dhâddhi bukte perkembangan Islam è Madhurâ.",
                p2: 'Samangkèn pagghun dhâddhi pusat ibâdhâ, kompolan warga, bân warisân bhudhâjâ odhi’ è tengah Kotta Sampang.',
                metas: ['Kennengngan: Pusat Sampang', 'Èpaddhek: Abad ka-17', 'Kategori: Sajhârâ, Religi', 'Tiket Maso’: Gratis'],
                back: 'Abâli ka Situs Sajhârâ'
            },
            'sejarah/monumenperjuangan.html': {
                h1: 'Monumen Perjuangan Sampang',
                sub: 'Monumen kaangghuy maènga’ kabanèyan masyarakat Sampang dâlem abèla kamardhika’an Indonesia.',
                h2: 'Parkara Monumen Perjuangan Sampang',
                p1: 'Monumen Perjuangan Sampang ngambhâraghi semangat bân pengorbanan para pahlawan lokal ngalawan penjajah. Bhânto’ tombâk kalabân unsur Islam noddhuaghi jati diri masyarakat Madhurâ.',
                p2: 'Manjheng è pusat kotta, monumen ka’dinto dhâddhi sarana èdukasi sajhârâ bân kennengngan upacara kamardhika’an.',
                metas: ['Kennengngan: Pusat Sampang', 'Èbangun: Saellana Mardhika (1950-an)', 'Kategori: Sajhârâ, Monumen', 'Tiket Maso’: Gratis'],
                back: 'Abâli ka Situs Sajhârâ'
            },
            'sejarah/rumahadatmadura.html': {
                h1: 'Roma Adhât Madhurâ',
                sub: 'Arsitèktur tradisional Madhurâ sè ncerminaghi kearifan lokal bân kakraban kalowarga rajâ.',
                h2: 'Parkara Roma Adhât Madhurâ',
                p1: 'Roma Adhât Madhurâ (Tanean Lanjhang) nunjhuaghi falsafah lokal lèbât struktur kaju, atap tradisional, bân okèran khas sè èsoson ngalèlèngè tanèyan lanjhâng bân langghâr.',
                p2: 'Roma adhât sè ghi’ tajâgâ è Sampang aberri’ ghâmbhâran nyata cara odhi’ kalowarga Madhurâ sè rukun.',
                metas: ['Kennengngan: Sampang', 'Periode: Tradisional (Abad ka-18 – Samangkèn)', 'Kategori: Bhudhâjâ, Arsitèktur', 'Tiket Maso’: Gratis'],
                back: 'Abâli ka Situs Sajhârâ'
            },
            'sejarah/situsbabarantrunojoyo.html': {
                h1: 'Situs Pababaran Trunojoyo',
                sub: 'Situs asajhârâ kennengngan lahèrra pahlawan nasional Madhurâ Raden Trunojoyo.',
                h2: 'Parkara Situs Pababaran Trunojoyo',
                p1: 'Bâdâ è Aeng Sareh, Sampang, Situs Pababaran Trunojoyo kaèthè’aghi kalabân kalahèran bân parjuwângan Pangeran Trunojoyo è abad ka-17 ngalawan penjajahan.',
                p2: 'Kalabân bâto-bâto sajhârâ sè èjâgâ, situs ka’dinto dhâddhi lambhâng kabanèyan orèng Madhurâ.',
                metas: ['Kennengngan: Aeng Sareh, Sampang', 'Periode: Abad ka-17', 'Kategori: Sajhârâ, Arkeologi, Pahlawan', 'Tiket Maso’: Gratis'],
                back: 'Abâli ka Situs Sajhârâ'
            },
            'sejarah/wamassampang.html': {
                h1: 'Wamas Sampang (Wisata Arsip)',
                sub: 'Galeri arsip sajhârâ umum sè nyèmpen warisân bhudhâjâ bân dokumèn Sampang.',
                h2: 'Parkara Wamas Sampang',
                p1: 'WAMAS (Wisata Arsip Masyarakat Sampang) nyadiyaaghi galeri arsip digital E-GASS è adâ’na Kantor Arsip Sampang, nampilaghi catetan sajhârâ lokal kalabân cara modèren.',
                p2: 'Pengunjung bisa ngoladhi foto-foto kona bân dokumèn penting sè nyarètaaghi parjhâlânan sosial bân bhudhâjâ Sampang.',
                metas: ['Kennengngan: Pusat Sampang', 'Kategori: Sajhârâ, Bhudhâjâ, Èdukasi', 'Tiket Maso’: Rp 5.000'],
                back: 'Abâli ka Situs Sajhârâ'
            }
        }
    };

    // Simpan teks asli (Bahasa Indonesia) dari kartu di index.html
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

    // Simpan teks asli (Bahasa Indonesia) dari halaman detail saat ini
    let currentDetailPath = '';
    let ORIG_DETAIL = null;
    if (isDetailPage) {
        currentDetailPath = window.location.pathname.split('/').slice(-2).join('/').toLowerCase();
        const h1El = document.querySelector('.detail-header h1');
        const subEl = document.querySelector('.detail-header p');
        const h2El = document.querySelector('.detail-info h2');
        const pEls = document.querySelectorAll('.detail-info p');
        const metaEls = document.querySelectorAll('.detail-meta-item');
        const galH2 = document.querySelector('.detail-gallery h2');
        const backEl = document.querySelector('.back-button');

        ORIG_DETAIL = {
            docTitle: document.title,
            h1: h1El ? h1El.textContent : '',
            sub: subEl ? subEl.textContent : '',
            h2: h2El ? h2El.textContent : '',
            p1: pEls[0] ? pEls[0].textContent : '',
            p2: pEls[1] ? pEls[1].textContent : '',
            metas: Array.from(metaEls).map(el => ({
                iconClass: (el.querySelector('i') && el.querySelector('i').className) || 'fas fa-info-circle',
                text: el.textContent.trim()
            })),
            galH2: galH2 ? galH2.textContent : 'Galeri Foto',
            back: backEl ? backEl.textContent.trim() : 'Kembali'
        };
    }

    let currentLang = 'id';
    let autoLangApplied = false;
    try {
        const savedLang = localStorage.getItem(LANG_KEY);
        if (savedLang && TRANSLATIONS[savedLang]) {
            currentLang = savedLang;
        } else {
            // Kunjungan pertama: ikuti bahasa perangkat bila tersedia (ID / EN / AR / ZH)
            const prefs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'id'];
            const guess = String(prefs[0] || 'id').slice(0, 2).toLowerCase();
            if (TRANSLATIONS[guess] && guess !== 'id') { currentLang = guess; autoLangApplied = true; }
        }
    } catch (e) { /* abaikan */ }

    let currentActivePin = 'camplong';
    let currentDictTab = 'umum';
    let currentGuideTab = 'rute';
    let planView = 'list'; // 'list' | 'itinerary'

    let planCache = null;

    function getSavedPlan() {
        if (planCache === null) {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                const parsed = raw ? JSON.parse(raw) : [];
                planCache = Array.isArray(parsed) ? parsed : [];
            } catch (err) {
                planCache = [];
            }
        }
        return planCache.slice();
    }

    function savePlan(list) {
        planCache = list.slice();
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(planCache)); } catch (err) { /* abaikan */ }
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
        notifyPlanChange(idx < 0, itemData);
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

    // 2. Pastikan header & logo halaman detail identik dengan index.html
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
                <option value="mad">MAD • Madura</option>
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
        if (logoText) {
            logoText.innerHTML = `
                <span class="logo-brand">Wisata <span class="logo-accent">Sampang</span></span>
                <span class="logo-sub" id="logoSubText">Pulau Madura<br>Jawa Timur</span>
            `;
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
    let headerTicking = false;
    window.addEventListener('scroll', () => {
        if (headerTicking) return;
        headerTicking = true;
        requestAnimationFrame(() => {
            headerTicking = false;
            if (header) header.classList.toggle('scrolled', window.scrollY > 30);
            toggleBackToTopButton();
        });
    }, { passive: true });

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
        const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let slideInterval = null;
        const stopSlider = () => { clearInterval(slideInterval); slideInterval = null; };
        const startSlider = () => {
            stopSlider();
            if (!document.hidden && !prefersReduced) slideInterval = setInterval(nextSlide, 5500);
        };
        const resetInterval = startSlider;

        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetInterval(); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetInterval(); });
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => { showSlide(index); resetInterval(); });
        });

        document.addEventListener('visibilitychange', () => { document.hidden ? stopSlider() : startSlider(); });
        const sliderBox = document.querySelector('.hero-slider');
        if (sliderBox) {
            sliderBox.addEventListener('mouseenter', stopSlider);
            sliderBox.addEventListener('mouseleave', startSlider);
        }
        startSlider();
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

        if (imgEl) { imgEl.src = imgSrc(pin.img); imgEl.alt = locData.title; }
        if (tagEl) tagEl.textContent = locData.tag;
        if (titleEl) titleEl.textContent = locData.title;
        if (descEl) descEl.textContent = locData.desc;
        if (distEl) distEl.innerHTML = `<i class="fas fa-road"></i> ${locData.dist}`;
        if (rateEl) rateEl.innerHTML = `<i class="fas fa-star" style="color:#c8961e;"></i> ${pin.rating}`;
        if (linkEl) {
            linkEl.href = pathPrefix + pin.href;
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
        const currentItem = CATALOG.find(item => item.path === currentDetailPath);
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
                                    <img src="${imgSrc(item.img)}" alt="${item.title}" class="item-img">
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

    let searchActiveIndex = -1;

    function renderSearchResults(query) {
        const t = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
        const z = tz();
        const q = normalizeText(query);
        let list;
        let heading = '';

        if (q === '') {
            const viewed = getViewed().map(p => CATALOG.find(i => i.path === p)).filter(Boolean).slice(0, 5);
            list = viewed.length ? viewed : CATALOG.slice(0, 6);
            heading = viewed.length ? z.search.recent : z.search.suggested;
        } else {
            const tokens = q.split(/\s+/).filter(Boolean);
            list = CATALOG.map((item, idx) => {
                const loc = getLocalizedCardText(item);
                const grp = (t.groups && t.groups[item.group]) || item.group;
                const title = normalizeText(`${item.title} ${loc.title}`);
                const hay = normalizeText([item.title, loc.title, item.group, grp, item.tag, loc.cat, item.loc].join(' '));
                if (!tokens.every(tk => hay.includes(tk))) return null;
                let score = 0;
                if (title.startsWith(tokens[0])) score += 3;
                if (tokens.every(tk => title.includes(tk))) score += 2;
                return { item, score, idx };
            }).filter(Boolean).sort((a, b) => b.score - a.score || a.idx - b.idx).map(x => x.item);
        }

        searchActiveIndex = -1;
        if (list.length === 0) {
            globalSearchResults.innerHTML = `<p class="search-empty">${t.emptySearch}</p>`;
            return;
        }

        globalSearchResults.innerHTML = (heading ? `<p class="search-section-label">${escHtml(heading)}</p>` : '') + list.map((item, i) => {
            const locText = getLocalizedCardText(item);
            const grpLabel = (t.groups && t.groups[item.group]) || item.group;
            return `
                <a href="${pathPrefix}${item.path}" class="search-result-item" id="sr-${i}" role="option" aria-selected="false">
                    <div>
                        <span class="search-result-tag">${grpLabel} • ${locText.cat}</span>
                        <h4>${highlightText(locText.title, query)}</h4>
                    </div>
                    <span class="search-result-loc"><i class="fas fa-map-marker-alt"></i> ${item.loc}</span>
                </a>
            `;
        }).join('');
    }

    function openSearchModal() {
        searchModal.classList.add('open');
        if (globalSearchInput) globalSearchInput.value = '';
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
        const savedPaths = new Set(saved.map(i => i.path));
        const badge = document.getElementById('planCount');
        if (badge) badge.textContent = String(saved.length);

        document.querySelectorAll('.card-bookmark-btn').forEach(btn => {
            const savedState = savedPaths.has(btn.getAttribute('data-path'));
            btn.classList.toggle('saved', savedState);
            const icon = btn.querySelector('i');
            if (icon) icon.className = savedState ? 'fas fa-bookmark' : 'far fa-bookmark';
        });

        const detailSaveBtn = document.getElementById('detailSaveBtn');
        if (detailSaveBtn) {
            const savedState = savedPaths.has(detailSaveBtn.getAttribute('data-path'));
            detailSaveBtn.classList.toggle('saved', savedState);
            detailSaveBtn.innerHTML = savedState
                ? `<i class="fas fa-bookmark"></i> <span>${t.detailUI.saved}</span>`
                : `<i class="far fa-bookmark"></i> <span>${t.detailUI.save}</span>`;
        }

        if (planView === 'itinerary' && saved.length > 0) {
            planDrawerBody.innerHTML = renderItineraryHTML(saved, t);
        } else if (saved.length === 0) {
            planDrawerBody.innerHTML = `<div class="plan-empty">${t.planEmpty}</div>`;
        } else {
            planDrawerBody.innerHTML = saved.map(item => {
                const loc = getLocalizedCardText(item);
                const grpLabel = (t.groups && t.groups[item.group]) || item.group;
                return `
                    <div class="plan-item-row">
                        <div>
                            <span class="plan-item-cat">${grpLabel} • ${item.loc}</span>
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

        refreshPlannerFromPlan();
    }

    window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY) { planCache = null; syncPlanUI(); }
    });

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
            const summary = planView === 'itinerary'
                ? buildItineraryText(saved)
                : saved.map((it, i) => `${i + 1}. ${getLocalizedCardText(it).title} (${it.loc})`).join('\n');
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

    // 13. Terapkan Perubahan Bahasa (ID / EN / AR / ZH) di Halaman Utama & Seluruh 24 Halaman Detail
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
        if (logoSub) logoSub.innerHTML = t.logoSubHtml;

        const searchBtnLbl = document.querySelector('#openSearchBtn .action-label');
        if (searchBtnLbl) searchBtnLbl.textContent = t.btnSearch;
        const planBtnLbl = document.querySelector('#openPlanBtn .action-label');
        if (planBtnLbl) planBtnLbl.textContent = t.btnPlan;

        const navLinks = document.querySelectorAll('#nav-menu li a');
        if (!isDetailPage && navLinks.length >= 7) {
            const NAV_INDEX = { '#home': 0, '#wisata': 1, '#kuliner': 2, '#sejarah': 3, '#budaya': 4, '#peta': 5, '#tentang': 6 };
            navLinks.forEach(a => {
                const k = NAV_INDEX[a.getAttribute('href')];
                if (k !== undefined && t.nav[k]) a.textContent = t.nav[k];
            });
        } else if (isDetailPage && navLinks.length >= 5) {
            const detailNavMap = [t.nav[0], t.nav[1], t.nav[2], t.nav[3], t.nav[6]];
            navLinks.forEach((a, i) => { if (detailNavMap[i]) a.textContent = detailNavMap[i]; });
        }

        if (globalSearchInput) globalSearchInput.placeholder = t.searchModalPh;
        const drawerTitle = document.getElementById('planDrawerTitle');
        if (drawerTitle) drawerTitle.textContent = t.planTitle;
        if (copyPlanBtn) copyPlanBtn.innerHTML = `<i class="far fa-copy"></i> <span>${t.planCopy}</span>`;
        if (clearPlanBtn) clearPlanBtn.innerHTML = `<i class="far fa-trash-alt"></i> <span>${t.planClear}</span>`;

        if (!isDetailPage) {
            document.title = t.docTitle;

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

            const bLeft = document.querySelector('.madura-band strong');
            const bQuote = document.querySelector('.madura-band-quote');
            if (bLeft) bLeft.textContent = t.bandLeft;
            if (bQuote) bQuote.textContent = t.bandQuote;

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

            document.querySelectorAll('#wisata .filter-btn').forEach((btn, i) => { if (t.filters.wisata[i]) btn.textContent = t.filters.wisata[i]; });
            document.querySelectorAll('#kulinerFilters .filter-btn').forEach((btn, i) => { if (t.filters.kuliner[i]) btn.textContent = t.filters.kuliner[i]; });
            document.querySelectorAll('#sejarahFilters .filter-btn').forEach((btn, i) => { if (t.filters.sejarah[i]) btn.textContent = t.filters.sejarah[i]; });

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

            // Peta pills & legenda
            document.querySelectorAll('#mapQuickPills .map-pill-btn').forEach((btn, i) => {
                if (t.mapPills[i]) btn.textContent = t.mapPills[i];
            });
            document.querySelectorAll('.madura-map-legend .legend-dot').forEach((dot, i) => {
                const sw = dot.querySelector('.legend-swatch');
                if (sw && t.mapLegend[i]) {
                    dot.innerHTML = `${sw.outerHTML} ${t.mapLegend[i]}`;
                }
            });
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
            // HALAMAN DETAIL: terjemahkan seluruh konten (judul, subjudul, paragraf, meta, galeri, tombol kembali, breadcrumb, baca juga)
            const currentItem = CATALOG.find(item => item.path === currentDetailPath);
            const detTrans = lang !== 'id' && DETAIL_TRANSLATIONS[lang] && DETAIL_TRANSLATIONS[lang][currentDetailPath];

            const h1El = document.querySelector('.detail-header h1');
            const subEl = document.querySelector('.detail-header p');
            const h2El = document.querySelector('.detail-info h2');
            const pEls = document.querySelectorAll('.detail-info p');
            const metaEls = document.querySelectorAll('.detail-meta-item');
            const galH2 = document.querySelector('.detail-gallery h2');
            const backEl = document.querySelector('.back-button');

            if (lang === 'id' && ORIG_DETAIL) {
                document.title = ORIG_DETAIL.docTitle;
                if (h1El) h1El.textContent = ORIG_DETAIL.h1;
                if (subEl) subEl.textContent = ORIG_DETAIL.sub;
                if (h2El) h2El.textContent = ORIG_DETAIL.h2;
                if (pEls[0]) pEls[0].textContent = ORIG_DETAIL.p1;
                if (pEls[1]) pEls[1].textContent = ORIG_DETAIL.p2;
                metaEls.forEach((el, i) => {
                    if (ORIG_DETAIL.metas[i]) {
                        el.innerHTML = `<i class="${ORIG_DETAIL.metas[i].iconClass}"></i> ${ORIG_DETAIL.metas[i].text}`;
                    }
                });
                if (galH2) galH2.textContent = ORIG_DETAIL.galH2;
                if (backEl) backEl.innerHTML = `<i class="fas fa-arrow-left"></i> ${ORIG_DETAIL.back}`;
            } else if (detTrans && ORIG_DETAIL) {
                document.title = `${detTrans.h1} - ${t.footer.brandTitle}`;
                if (h1El) h1El.textContent = detTrans.h1;
                if (subEl) subEl.textContent = detTrans.sub;
                if (h2El) h2El.textContent = detTrans.h2;
                if (pEls[0]) pEls[0].textContent = detTrans.p1;
                if (pEls[1]) pEls[1].textContent = detTrans.p2;
                metaEls.forEach((el, i) => {
                    if (detTrans.metas[i] && ORIG_DETAIL.metas[i]) {
                        el.innerHTML = `<i class="${ORIG_DETAIL.metas[i].iconClass}"></i> ${detTrans.metas[i]}`;
                    }
                });
                if (galH2) galH2.textContent = t.detailUI.gallery;
                const arrowIcon = lang === 'ar' ? 'fa-arrow-right' : 'fa-arrow-left';
                if (backEl) backEl.innerHTML = `<i class="fas ${arrowIcon}"></i> ${detTrans.back}`;
            }

            const bcHome = document.getElementById('bcHome');
            const bcGroup = document.getElementById('bcGroup');
            const bcTitle = document.getElementById('bcTitle');
            if (bcHome) bcHome.textContent = t.detailUI.home;
            if (bcGroup && currentItem) bcGroup.textContent = (t.groups && t.groups[currentItem.group]) || currentItem.group;
            if (bcTitle) {
                if (lang === 'id' && ORIG_DETAIL) bcTitle.textContent = ORIG_DETAIL.h1;
                else if (detTrans) bcTitle.textContent = detTrans.h1;
            }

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

        // Footer (berlaku di index.html & semua halaman detail)
        const fCols = document.querySelectorAll('footer .footer-column');
        if (fCols.length >= 4) {
            const fH1 = fCols[0].querySelector('h3');
            const fDesc = fCols[0].querySelector('p');
            if (fH1) fH1.textContent = t.footer.brandTitle;
            if (fDesc) fDesc.textContent = t.footer.desc;

            const fH2 = fCols[1].querySelector('h3');
            if (fH2) fH2.textContent = t.footer.col2;
            fCols[1].querySelectorAll('ul li a').forEach((a, i) => {
                if (t.footer.col2Links[i]) a.textContent = t.footer.col2Links[i];
            });

            const fH3 = fCols[2].querySelector('h3');
            if (fH3) fH3.textContent = t.footer.col3;

            const fH4 = fCols[3].querySelector('h3');
            if (fH4) fH4.textContent = t.footer.col4;
            fCols[3].querySelectorAll('ul li').forEach((li, i) => {
                if (t.footer.hours[i]) {
                    li.innerHTML = `<i class="far fa-clock"></i> ${t.footer.hours[i]}`;
                }
            });
        }

        syncPlanUI();
        applyExtraLanguage();
        applySuramaduLanguage(lang);
    }

    const SURAMADU_I18N = {
        id: {
            kicker: 'Sejarah & Konektivitas Madura',
            title: 'Jembatan Suramadu: Sebelum & Sesudahnya',
            lead: 'Mengenal perjuangan masyarakat Madura menyeberangi Selat Madura sebelum adanya jembatan, hingga berdirinya Jembatan Suramadu yang menghubungkan Jawa dan Madura.',
            badge: 'Ikon Penghubung Jawa – Madura',
            heroTitle: 'Jembatan Nasional Suramadu (5.438 Meter)',
            heroDesc: 'Membentang megah di atas Selat Madura sejak 2009, memangkas waktu penyeberangan dari berjam-jam menjadi hanya ± 10–15 menit.',
            tabs: ['Sebelum Ada Suramadu', 'Sejarah Jembatan Suramadu', 'Dampak Bagi Madura'],
            panels: {
                sebelum: {
                    h3: 'Era Perahu Layar & Feri Ujung–Kamal',
                    ps: [
                        'Sebelum Jembatan Suramadu diresmikan pada 2009, satu-satunya jalur penghubung utama antara Pulau Madura dan Pulau Jawa (Surabaya) adalah melalui jalur laut di Selat Madura. Pada masa lampau, masyarakat menggunakan perahu tradisional (perahu tambangan dan perahu layar) untuk menyeberang membawa hasil bumi, ternak, dan barang dagangan.',
                        'Memasuki era modern, penyeberangan bertumpu pada Kapal Feri Pelabuhan Ujung (Surabaya) – Pelabuhan Kamal (Bangkalan). Meski menjadi urat nadi ekonomi, perjalanan ini sering kali memakan waktu berjam-jam karena antrean kendaraan yang mengular panjang—terutama saat musim mudik Lebaran atau hari libur.'
                    ],
                    hls: [
                        ['Antrean Panjang', 'Penyeberangan feri memakan waktu 30–45 menit di laut, belum termasuk antrean 1–4 jam saat padat.'],
                        ['Bergantung Cuaca', 'Saat ombak besar atau angin kencang di Selat Madura, pelayaran kerap ditunda demi keselamatan.'],
                        ['Geliat Ekonomi Kamal', 'Pelabuhan Kamal dulunya sangat ramai oleh pedagang asongan, warung makan, dan jasa transportasi lokal.']
                    ],
                    cardTitle: 'Perbandingan Penyeberangan',
                    rows: [
                        ['Moda Utama', 'Perahu & Kapal Feri Ujung–Kamal'],
                        ['Waktu Tempuh', '45 menit – 4 jam (termasuk antre)'],
                        ['Operasional', 'Terjadwal & terpengaruh cuaca'],
                        ['Akses ke Sampang', '± 3 – 4,5 jam dari Surabaya']
                    ]
                },
                sejarah: {
                    h3: 'Dari Gagasan 1960-an hingga Jembatan Terpanjang',
                    ps: [
                        'Gagasan menghubungkan Pulau Jawa dan Madura sudah muncul sejak tahun 1960-an oleh Prof. Dr. Ir. Sedyatmo (tokoh konstruksi Indonesia), dan kembali menguat pada era 1990-an. Setelah sempat tertunda akibat krisis moneter 1997–1998, proyek ini akhirnya resmi dimulai.',
                        'Pembangunan fisik dimulai dengan peletakan batu pertama oleh Presiden Megawati Soekarnoputri pada 20 Agustus 2003. Dengan panjang total 5.438 meter, Jembatan Suramadu (Surabaya–Madura) terdiri dari jalan layang, jembatan penghubung, dan bentang utama bertipe cable-stayed setinggi 140 meter yang memungkinkan kapal besar melintas di bawahnya.'
                    ],
                    hls: [
                        ['10 Juni 2009', 'Resmi dibuka oleh Presiden Susilo Bambang Yudhoyono sebagai jembatan terpanjang di Indonesia saat itu.'],
                        ['Gratis Sejak 2018', 'Pada 27 Oktober 2018, tarif tol Jembatan Suramadu resmi dihapuskan untuk mendorong ekonomi Madura.']
                    ],
                    cardTitle: 'Linimasa Sejarah Suramadu',
                    timeline: [
                        ['1960-an', 'Gagasan awal jembatan Jawa–Madura dicetuskan oleh Prof. Sedyatmo.'],
                        ['2003', 'Peletakan batu pertama pembangunan Jembatan Suramadu (20 Agustus 2003).'],
                        ['2009', 'Peresmian Jembatan Suramadu sepanjang 5,4 km (10 Juni 2009).'],
                        ['2018', 'Pembebasan tarif tol menjadi jembatan non-tol (27 Oktober 2018).']
                    ]
                },
                dampak: {
                    h3: 'Transformasi Ekonomi, Wisata & Mobilitas',
                    ps: [
                        'Hadirnya Jembatan Suramadu mengubah wajah konektivitas Pulau Madura secara drastis. Masyarakat Madura yang bekerja, bersekolah, atau berdagang di Surabaya kini dapat melintas 24 jam penuh hanya dalam waktu sekitar 10–15 menit melewati jembatan.',
                        'Bagi Kabupaten Sampang dan wilayah Madura lainnya, akses yang semakin mudah mendorong pertumbuhan sektor pariwisata, kuliner, dan distribusi hasil bumi seperti garam, tembakau, serta produk UMKM khas Madura ke pasar yang lebih luas.'
                    ],
                    hls: [
                        ['24 Jam Tanpa Antre', 'Mobilitas warga dan logistik tidak lagi terhambat jadwal kapal maupun cuaca laut.'],
                        ['Wisata Sampang Makin Dekat', 'Wisatawan dari Surabaya kini bisa mencapai Pantai Camplong atau Air Terjun Toroan dalam 2–2,5 jam.']
                    ],
                    cardTitle: 'Fakta Singkat Suramadu',
                    rows: [
                        ['Panjang Total', '5.438 Meter (5,4 km)'],
                        ['Lebar Jembatan', '± 30 Meter (4 lajur + jalur motor)'],
                        ['Tinggi Pilon', '140 Meter (Cable-Stayed)'],
                        ['Tarif Melintas', 'Gratis (Non-Tol sejak 2018)']
                    ]
                }
            }
        },
        en: {
            kicker: 'History & Madura Connectivity',
            title: 'Suramadu Bridge: Before & After',
            lead: 'Discover how Madurese people crossed the Madura Strait before the bridge existed, and the history of the Suramadu Bridge linking Java and Madura.',
            badge: 'Java – Madura Landmark',
            heroTitle: 'Suramadu National Bridge (5,438 Meters)',
            heroDesc: 'Spanning across the Madura Strait since 2009, cutting crossing time from hours down to just ± 10–15 minutes.',
            tabs: ['Before Suramadu', 'Suramadu Bridge History', 'Impact on Madura'],
            panels: {
                sebelum: {
                    h3: 'Sailing Boats & Ujung–Kamal Ferry Era',
                    ps: [
                        'Before the Suramadu Bridge opened in 2009, the only main link between Madura Island and Java (Surabaya) was across the Madura Strait by sea. Historically, locals relied on traditional wooden sailboats (perahu tambangan) to carry crops, livestock, and goods.',
                        'Later, crossings depended on the Ujung (Surabaya) – Kamal (Bangkalan) Ferry. While vital to the economy, trips often took hours due to long vehicle queues—especially during holidays and Eid homecomings.'
                    ],
                    hls: [
                        ['Long Queues', 'The ferry crossing took 30–45 minutes at sea, plus 1–4 hours waiting in peak traffic queues.'],
                        ['Weather Dependent', 'Rough waves and strong winds in the Madura Strait frequently delayed sailings for safety.'],
                        ['Bustling Kamal Port', 'Kamal Harbor was once lively with street vendors, food stalls, and local transport services.']
                    ],
                    cardTitle: 'Crossing Comparison',
                    rows: [
                        ['Main Transport', 'Traditional Boats & Ujung–Kamal Ferry'],
                        ['Travel Time', '45 mins – 4 hours (including queue)'],
                        ['Operation', 'Scheduled & weather-dependent'],
                        ['Access to Sampang', '± 3 – 4.5 hours from Surabaya']
                    ]
                },
                sejarah: {
                    h3: 'From a 1960s Idea to Indonesia’s Longest Bridge',
                    ps: [
                        'The idea of linking Java and Madura dates back to the 1960s by Prof. Dr. Ir. Sedyatmo and gained momentum in the 1990s. After delays from the 1997–1998 monetary crisis, construction officially began.',
                        'Groundbreaking was led by President Megawati Soekarnoputri on August 20, 2003. Spanning 5,438 meters, the Suramadu Bridge features approach viaducts and a 140-meter-high cable-stayed main span allowing large ships to pass beneath.'
                    ],
                    hls: [
                        ['June 10, 2009', 'Officially inaugurated by President Susilo Bambang Yudhoyono as Indonesia’s longest bridge at the time.'],
                        ['Toll-Free Since 2018', 'On October 27, 2018, bridge tolls were abolished to boost Madura’s local economy.']
                    ],
                    cardTitle: 'Suramadu Historical Timeline',
                    timeline: [
                        ['1960s', 'Initial concept of a Java–Madura bridge proposed by Prof. Sedyatmo.'],
                        ['2003', 'Groundbreaking ceremony for Suramadu Bridge (August 20, 2003).'],
                        ['2009', 'Official opening of the 5.4 km Suramadu Bridge (June 10, 2009).'],
                        ['2018', 'Bridge made completely toll-free (October 27, 2018).']
                    ]
                },
                dampak: {
                    h3: 'Economic, Tourism & Mobility Transformation',
                    ps: [
                        'The Suramadu Bridge dramatically transformed Madura’s connectivity. Commuters, students, and traders traveling between Madura and Surabaya can now cross 24/7 in just 10–15 minutes.',
                        'For Sampang Regency and neighboring regions, smoother access accelerates tourism, culinary visits, and the distribution of local salt, tobacco, and SME products to wider markets.'
                    ],
                    hls: [
                        ['24/7 Without Queues', 'Daily travel and logistics are no longer restricted by ferry schedules or sea weather.'],
                        ['Sampang Closer Than Ever', 'Visitors from Surabaya can reach Camplong Beach or Toroan Waterfall in 2–2.5 hours.']
                    ],
                    cardTitle: 'Suramadu Quick Facts',
                    rows: [
                        ['Total Length', '5,438 Meters (5.4 km)'],
                        ['Bridge Width', '± 30 Meters (4 car lanes + bike lanes)'],
                        ['Pylon Height', '140 Meters (Cable-Stayed)'],
                        ['Toll Fee', 'Free (Toll-free since 2018)']
                    ]
                }
            }
        },
        ar: {
            kicker: 'تاريخ وربط جزيرة مادورا',
            title: 'جسر سورامادو: قبل وبعد',
            lead: 'تعرّف على معاناة سكان مادورا في عبور مضيق مادورا قبل الجسر، وتاريخ بناء جسر سورامادو الذي يربط جاوة بمادورا.',
            badge: 'معلم يربط جاوة – مادورا',
            heroTitle: 'جسر سورامادو الوطني (5,438 مترًا)',
            heroDesc: 'يمتد فوق مضيق مادورا منذ عام 2009، ليختصر وقت العبور من ساعات إلى ± 10–15 دقيقة فقط.',
            tabs: ['قبل جسر سورامادو', 'تاريخ جسر سورامادو', 'الأثر على مادورا'],
            panels: {
                sebelum: {
                    h3: 'عصر القوارب الشراعية وعبّارات أوجونغ–كامال',
                    ps: [
                        'قبل افتتاح جسر سورامادو عام 2009، كان البحر عبر مضيق مادورا هو الطريق الرئيسي الوحيد بين جزيرة مادورا وجزيرة جاوة (سورابايا). قديمًا، اعتمد السكان على القوارب التقليدية لنقل المحاصيل والمواشي والبضائع.',
                        'في العصر الحديث، اعتمد التنقل على عبّارات ميناء أوجونغ (سورابايا) – ميناء كمال (بانغالان). ورغم أهميتها الاقتصادية، كانت الرحلة تستغرق ساعات طويلة بسبب طوابير المركبات، خاصة في المواسم والأعياد.'
                    ],
                    hls: [
                        ['طوابير طويلة', 'تستغرق رحلة العبّارة 30–45 دقيقة بحرًا، عدا انتظار 1–4 ساعات وقت الذروة.'],
                        ['الاعتماد على الطقس', 'عند ارتفاع الأمواج أو الرياح القوية في مضيق مادورا، تتوقف الرحلات حفاظًا على السلامة.'],
                        ['نشاط ميناء كمال', 'كان ميناء كمال مزدحمًا بالباعة الجائلين والمطاعم ووسائل النقل المحلية.']
                    ],
                    cardTitle: 'مقارنة العبور قديمًا',
                    rows: [
                        ['الوسيلة الرئيسية', 'القوارب وعبّارة أوجونغ–كامال'],
                        ['مدة الرحلة', '45 دقيقة – 4 ساعات (مع الانتظار)'],
                        ['التشغيل', 'مرتبط بجدول الرحلات والطقس'],
                        ['الوصول إلى سامبانغ', '± 3 – 4.5 ساعات من سورابايا']
                    ]
                },
                sejarah: {
                    h3: 'من فكرة في الستينيات إلى أطول جسر في إندونيسيا',
                    ps: [
                        'ظهرت فكرة ربط جاوة بمادورا منذ الستينيات على يد البروفيسور سيدياتمو، وتجددت في التسعينيات قبل أن تتأخر بسبب الأزمة المالية عام 1997–1998.',
                        'بدأ البناء رسميًا بوضع حجر الأساس في 20 أغسطس 2003. يبلغ طول جسر سورامادو 5,438 مترًا ويضم جسرًا معلقًا بالكابلات بارتفاع 140 مترًا لمرور السفن الكبيرة.'
                    ],
                    hls: [
                        ['10 يونيو 2009', 'افتُتح رسميًا كأطول جسر في إندونيسيا آنذاك.'],
                        ['مجاني منذ 2018', 'في 27 أكتوبر 2018 أُلغيت رسوم المرور لدعم اقتصاد مادورا.']
                    ],
                    cardTitle: 'الخط الزمني لجسر سورامادو',
                    timeline: [
                        ['الستينيات', 'طرح البروفيسور سيدياتمو الفكرة الأولى لجسر جاوة–مادورا.'],
                        ['2003', 'وضع حجر الأساس لبناء جسر سورامادو (20 أغسطس 2003).'],
                        ['2009', 'افتتاح جسر سورامادو بطول 5.4 كم رسميًا (10 يونيو 2009).'],
                        ['2018', 'إلغاء رسوم المرور ليصبح مجانيًا بالكامل (27 أكتوبر 2018).']
                    ]
                },
                dampak: {
                    h3: 'تحول اقتصادي وسياحي وحركة تنقل سريعة',
                    ps: [
                        'غيّر جسر سورامادو وجه التواصل في جزيرة مادورا جذريًا؛ فأصبح السكان والطلاب والتجار يعبرون إلى سورابايا على مدار 24 ساعة خلال 10–15 دقيقة فقط.',
                        'بالنسبة لمقاطعة سامبانغ ومادورا عمومًا، ساهم الجسر في إنعاش السياحة والمأكولات وتوزيع منتجات الملح والتبغ والمشاريع الصغيرة.'
                    ],
                    hls: [
                        ['24 ساعة بلا انتظار', 'لم تعد حركة السكان والبضائع مقيدة بمواعيد السفن أو أحوال البحر.'],
                        ['سامبانغ أقرب للسياح', 'يمكن الوصول من سورابايا إلى شاطئ كامبلونغ أو شلال توروآن خلال 2–2.5 ساعة.']
                    ],
                    cardTitle: 'حقائق سريعة عن سورامادو',
                    rows: [
                        ['الطول الإجمالي', '5,438 مترًا (5.4 كم)'],
                        ['عرض الجسر', '± 30 مترًا (4 مسارات + مسار دراجات)'],
                        ['ارتفاع الأبراج', '140 مترًا (معلق بالكابلات)'],
                        ['رسوم العبور', 'مجاني منذ عام 2018']
                    ]
                }
            }
        },
        zh: {
            kicker: '历史与马都拉交通连接',
            title: '马都拉跨海大桥：前世与今生',
            lead: '了解大桥建成前马都拉民众渡海的艰辛历程，以及连接爪哇与马都拉的苏拉马都大桥历史。',
            badge: '爪哇—马都拉地标',
            heroTitle: '苏拉马都跨海大桥（全长 5,438 米）',
            heroDesc: '自 2009 年起横跨马都拉海峡，将原本数小时的渡海时间缩短至约 10–15 分钟。',
            tabs: ['大桥建成前', '苏拉马都大桥历史', '对马都拉的影响'],
            panels: {
                sebelum: {
                    h3: '帆船与乌戎—卡马尔轮渡时代',
                    ps: [
                        '在 2009 年苏拉马都大桥通车之前，马都拉岛与爪哇岛（泗水）之间唯一的交通方式是渡海。早期当地民众依靠传统木帆船运送农产品、牲畜与货物。',
                        '进入现代后，跨海主要依赖乌戎港（泗水）至卡马尔港（邦加兰）的汽车轮渡。每逢节假日和开斋节返乡高峰，车辆排队往往长达数小时。'
                    ],
                    hls: [
                        ['漫长排队', '轮渡航程约 30–45 分钟，高峰期排队候船常需 1–4 小时。'],
                        ['受天气影响', '海峡风浪较大时，轮渡常因安全原因被迫停航或延误。'],
                        ['卡马尔港繁华景象', '当年的卡马尔码头聚集了众多小商贩、食摊与地方客运服务。']
                    ],
                    cardTitle: '渡海方式对比',
                    rows: [
                        ['主要交通', '传统木船与乌戎–卡马尔轮渡'],
                        ['耗时', '45 分钟 – 4 小时（含排队）'],
                        ['运行方式', '受船期与海况天气限制'],
                        ['前往桑邦', '从泗水出发约 3 – 4.5 小时']
                    ]
                },
                sejarah: {
                    h3: '从 1960 年代构想到印尼最长跨海大桥',
                    ps: [
                        '连接爪哇与马都拉的构想早在 1960 年代由工程专家 Sedyatmo 提出，并在 1990 年代重新推进，受金融危机影响一度推迟后于 2003 年正式动工。',
                        '2003 年 8 月 20 日举行奠基仪式。大桥全长 5,438 米，主跨采用高 140 米的斜拉桥设计，可保障大型船只顺利通航。'
                    ],
                    hls: [
                        ['2009 年 6 月 10 日', '正式通车，成为当时印度尼西亚最长的跨海大桥。'],
                        ['2018 年起免费通行', '自 2018 年 10 月 27 日起取消过桥费，进一步促进马都拉经济发展。']
                    ],
                    cardTitle: '苏拉马都大桥历史时间线',
                    timeline: [
                        ['1960 年代', 'Sedyatmo 教授首次提出建设爪哇—马都拉跨海大桥构想。'],
                        ['2003 年', '苏拉马都大桥正式奠基动工（8 月 20 日）。'],
                        ['2009 年', '全长 5.4 公里的苏拉马都大桥正式通车（6 月 10 日）。'],
                        ['2018 年', '正式取消收费，全面实行免费通行（10 月 27 日）。']
                    ]
                },
                dampak: {
                    h3: '经济、旅游与出行的全面跃升',
                    ps: [
                        '苏拉马都大桥彻底改变了马都拉的交通格局。往返泗水工作、求学和经商的民众如今可全天候 24 小时通行，过桥仅需约 10–15 分钟。',
                        '对桑邦县及周边地区而言，便利的公路交通极大带动了海滨旅游、地道美食以及海盐、烟草和本地中小企业产品的流通。'
                    ],
                    hls: [
                        ['24 小时畅行无阻', '居民出行与物流运输不再受船期和海况天气限制。'],
                        ['桑邦旅游更便捷', '从泗水自驾 2–2.5 小时即可直达甘普隆海滩或托罗安瀑布。']
                    ],
                    cardTitle: '大桥速览数据',
                    rows: [
                        ['总长度', '5,438 米（约 5.4 公里）'],
                        ['桥面宽度', '约 30 米（四车道 + 摩托车专用道）'],
                        ['主塔高度', '140 米（斜拉桥结构）'],
                        ['通行费', '免费（2018 年起免收过桥费）']
                    ]
                }
            }
        },
        mad: {
            kicker: 'Sajhârâ & Koneksi Madhurâ',
            title: 'Jembatan Suramadu: Sabellunna & Saellana',
            lead: 'Ngennal parjuwângan masyarakat Madhurâ nyebbrâng Selat Madhurâ sabellunna bâdâ jembatan, kantos manjhengnga Jembatan Suramadu sè nyambhung Jhâbâ bân Madhurâ.',
            badge: 'Ikon Panyambhung Jhâbâ – Madhurâ',
            heroTitle: 'Jembatan Nasional Suramadu (5.438 Mèter)',
            heroDesc: 'Mèntang megah è attas Selat Madhurâ molaè 2009, mangkas bâkto nyebbrâng dâri ajhâm-jhâm dhâddhi pèra’ ± 10–15 mènit.',
            tabs: ['Sabellunna Bâdâ Suramadu', 'Sajhârâ Jembatan Suramadu', 'Dampak Kaangghuy Madhurâ'],
            panels: {
                sebelum: {
                    h3: 'Jhaman Parao Lajâr & Feri Ujung–Kamal',
                    ps: [
                        'Sabellunna Jembatan Suramadu èresmiaghi taon 2009, sèttong-sèttongnga jhâlân otama antara Polo Madhurâ bân Polo Jhâbâ (Sorbhâjâ) lèbât tasè’ Selat Madhurâ. È jhaman lambâ’, masyarakat ngangghuy parao tradisional (parao tambângan bân parao lajâr) kaangghuy ngèbâ hasèl bhumi, terna’, bân dhâghângan.',
                        'Maso’ jhaman modèren, panyebbrângan aghântong ka Kapal Feri Palabbhuwân Ujung (Sorbhâjâ) – Palabbhuwân Kamal (Bhângkalan). Maskè dhâddhi otabâ urat nadhi èkonomi, parjhâlânan serreng abit ajhâm-jhâm polana antrean kendaraan sè lanjhâng—otamana bâkto mudik Lebaran otabâ arè libur.'
                    ],
                    hls: [
                        ['Antrean Lanjhâng', 'Nyebbrâng feri abit 30–45 mènit è tasè’, ghita’ tamaso’ antre 1–4 jhâm bâkto rammè.'],
                        ['Aghântong Cuaca', 'Bilâ ombâ’ rajâ otabâ angèn santa’ è Selat Madhurâ, pelayaran serreng ètunda demi kasalamadhân.'],
                        ['Rammèna Èkonomi Kamal', 'Palabbhuwân Kamal lambâ’ cè’ rammèna sareng dhâghâng asongan, bârung kakanan, bân jasa angkutan lokal.']
                    ],
                    cardTitle: 'Parbhândhingan Panyebbrângan',
                    rows: [
                        ['Angkutan Otama', 'Parao & Kapal Feri Ujung–Kamal'],
                        ['Bâkto Parjhâlânan', '45 mènit – 4 jhâm (tamaso’ antre)'],
                        ['Operasional', 'Ajadwal & aghântong cuaca'],
                        ['Aksès ka Sampang', '± 3 – 4,5 jhâm dâri Sorbhâjâ']
                    ]
                },
                sejarah: {
                    h3: 'Dâri Gagasan 1960-an Kantos Jembatan Palèng Lanjhâng',
                    ps: [
                        'Gagasan nyambhung Polo Jhâbâ bân Madhurâ ampon muncul molaè taon 1960-an sareng Prof. Dr. Ir. Sedyatmo, bân kowat polè è taon 1990-an. Saellana sempat tatunda polana krisis moneter 1997–1998, proyek panèka resmi èmolaè.',
                        'Pambangunan fisik èmolaè kalabân peletakan bâto pertama sareng Presiden Megawati Soekarnoputri tangghâl 20 Agustus 2003. Lanjhâng totalna 5.438 mèter, Jembatan Suramadu andi’ bentang otama cable-stayed tèngghina 140 mèter sopajâ kapal rajâ bisa lèbât è bâbâna.'
                    ],
                    hls: [
                        ['10 Juni 2009', 'Resmi èbukka’ sareng Presiden Susilo Bambang Yudhoyono dhâddhi jembatan palèng lanjhâng è Indonesia bâkto jarèya.'],
                        ['Gratis Molaè 2018', 'Tangghâl 27 Oktober 2018, tarif tol Jembatan Suramadu èbhusak kaangghuy majhuaghi èkonomi Madhurâ.']
                    ],
                    cardTitle: 'Linimasa Sajhârâ Suramadu',
                    timeline: [
                        ['1960-an', 'Gagasan awal jembatan Jhâbâ–Madhurâ ècètosaghi sareng Prof. Sedyatmo.'],
                        ['2003', 'Peletakan bâto pertama pambangunan Jembatan Suramadu (20 Agustus 2003).'],
                        ['2009', 'Peresmian Jembatan Suramadu lanjhângnga 5,4 km (10 Juni 2009).'],
                        ['2018', 'Pembebasan tarif tol dhâddhi jembatan gratis/non-tol (27 Oktober 2018).']
                    ]
                },
                dampak: {
                    h3: 'Kamajuwân Èkonomi, Wisata & Mobilitas',
                    ps: [
                        'Bâdâna Jembatan Suramadu ngobâ koneksi Polo Madhurâ kalabân sanget. Masyarakat Madhurâ sè alako, asakola, otabâ adhâghâng è Sorbhâjâ samangkèn bisa lèbât 24 jhâm pèra’ 10–15 mènit.',
                        'Kaangghuy Kabupatèn Sampang bân wilayah Madhurâ laènna, aksès sè sajân ghâmpang nyurung sektor pariwisata, kulinèr, sarta distribusi bujâ, bhâko, bân produk UMKM Madhurâ.'
                    ],
                    hls: [
                        ['24 Jhâm Ta’ Usa Antre', 'Mobilitas warga bân logistik ta’ polè kahambat jadwal kapal otabâ cuaca tasè’.'],
                        ['Wisata Sampang Sajân Semma’', 'Wisatawan dâri Sorbhâjâ bisa napa’ ka Pantai Camplong otabâ Air Terjun Toroan dâlem 2–2,5 jhâm.']
                    ],
                    cardTitle: 'Fakta Singkat Suramadu',
                    rows: [
                        ['Lanjhâng Total', '5.438 Mèter (5,4 km)'],
                        ['Lèbâr Jembatan', '± 30 Mèter (4 lajur + jhâlân motor)'],
                        ['Tèngghi Pilon', '140 Mèter (Cable-Stayed)'],
                        ['Tarif Lèbât', 'Gratis (Non-Tol molaè 2018)']
                    ]
                }
            }
        }
    };

    function applySuramaduLanguage(lang) {
        const s = SURAMADU_I18N[lang] || SURAMADU_I18N.id;
        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        setTxt('suramaduKicker', s.kicker);
        setTxt('suramaduTitle', s.title);
        setTxt('suramaduLead', s.lead);
        const badge = document.querySelector('.suramadu-hero-badge');
        if (badge) badge.innerHTML = `<i class="fas fa-bridge"></i> ${escHtml(s.badge)}`;
        const h3 = document.querySelector('.suramadu-hero-overlay h3');
        if (h3) h3.textContent = s.heroTitle;
        const p = document.querySelector('.suramadu-hero-overlay p');
        if (p) p.textContent = s.heroDesc;
        document.querySelectorAll('.suramadu-tab span').forEach((sp, i) => {
            if (s.tabs[i]) sp.textContent = s.tabs[i];
        });
        Object.keys(s.panels).forEach(key => {
            const panel = document.querySelector(`[data-suramadu-panel="${key}"]`);
            const pd = s.panels[key];
            if (!panel || !pd) return;
            const ph3 = panel.querySelector('.suramadu-story h3');
            if (ph3) {
                const ic = ph3.querySelector('i');
                ph3.innerHTML = `${ic ? ic.outerHTML + ' ' : ''}${escHtml(pd.h3)}`;
            }
            panel.querySelectorAll('.suramadu-story > p').forEach((el, i) => {
                if (pd.ps[i]) el.textContent = pd.ps[i];
            });
            panel.querySelectorAll('.suramadu-hl-item').forEach((hl, i) => {
                if (!pd.hls[i]) return;
                const st = hl.querySelector('strong');
                const sp = hl.querySelector('span');
                if (st) st.textContent = pd.hls[i][0];
                if (sp) sp.textContent = pd.hls[i][1];
            });
            const ch4 = panel.querySelector('.suramadu-timeline-card h4');
            if (ch4) {
                const ic = ch4.querySelector('i');
                ch4.innerHTML = `${ic ? ic.outerHTML + ' ' : ''}${escHtml(pd.cardTitle)}`;
            }
            if (pd.rows) {
                panel.querySelectorAll('.compare-row').forEach((row, i) => {
                    if (!pd.rows[i]) return;
                    const lbl = row.querySelector('.compare-label');
                    const val = row.querySelector('.compare-old, .compare-new');
                    if (lbl) lbl.textContent = pd.rows[i][0];
                    if (val) val.textContent = pd.rows[i][1];
                });
            }
            if (pd.timeline) {
                panel.querySelectorAll('.suramadu-timeline li').forEach((li, i) => {
                    if (!pd.timeline[i]) return;
                    const yr = li.querySelector('.tl-year');
                    const tp = li.querySelector('p');
                    if (yr) yr.textContent = pd.timeline[i][0];
                    if (tp) tp.textContent = pd.timeline[i][1];
                });
            }
        });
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
        const setActive = (id) => navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
        if ('IntersectionObserver' in window) {
            const navIO = new IntersectionObserver((entries) => {
                entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
            }, { rootMargin: '-120px 0px -60% 0px' });
            sections.forEach(sec => navIO.observe(sec));
        }
    }

    // 16. Lightbox galeri foto -> lihat bagian 29 (Lightbox Pro)

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSearchModal();
            closePlanDrawer();
            const lb = document.querySelector('.lightbox-modal.open');
            if (lb) lb.classList.remove('open');
        }
    });

    // =====================================================================
    // 17–23. FITUR TAMBAHAN
    //   Dark Mode • Progress Bar • Reveal • Statistik Count-up
    //   Cuaca Live • Kuis Rekomendasi • Kalkulator Biaya • Auto-Itinerary
    // =====================================================================
    const THEME_KEY = 'wisatasampang_theme_v1';
    const BUDGET_KEY = 'wisatasampang_budget_v1';
    const WEATHER_KEY = 'wisatasampang_weather_v1';
    const LOCALES = { id: 'id-ID', en: 'en-US', ar: 'ar', zh: 'zh-CN', mad: 'id-ID' };

    // ---- Teks antarmuka fitur tambahan (ID / EN / AR / ZH) ----
    const X = {
        id: {
            themeToLight: 'Ganti ke mode terang', themeToDark: 'Ganti ke mode gelap',
            navPlanner: 'Perencana',
            plannerKicker: 'Rencanakan Perjalanan', plannerTitle: 'Perencana Wisata Sampang',
            plannerSub: 'Cek cuaca terkini, temukan destinasi yang cocok denganmu, dan hitung perkiraan biaya liburan dalam satu tempat.',
            statsLabel: 'Statistik Wisata Sampang',
            stats: { wisata: 'Destinasi Wisata', kuliner: 'Kuliner Khas', sejarah: 'Situs Sejarah', bahasa: 'Pilihan Bahasa' },
            weather: {
                title: 'Cuaca Sampang', loading: 'Memuat cuaca…', retry: 'Coba lagi',
                error: 'Cuaca belum bisa dimuat. Periksa koneksi internet lalu coba lagi.',
                humidity: 'Kelembapan', wind: 'Angin', rain: 'Peluang hujan',
                today: 'Hari ini', tomorrow: 'Besok', source: 'Sumber data: Open-Meteo',
                conds: { clear: 'Cerah', partly: 'Cerah berawan', cloudy: 'Berawan', fog: 'Berkabut', drizzle: 'Gerimis', rain: 'Hujan', storm: 'Badai petir' },
                tipTitle: { good: 'Cuaca mendukung untuk jalan-jalan luar ruang', rainy: 'Berpotensi hujan — pilih tempat yang teduh', mixed: 'Cuaca teduh — enak buat keliling kota' },
                tipText: {
                    good: 'Waktu yang pas menikmati pantai dan bentang alam. Coba:',
                    rainy: 'Siapkan jas hujan, atau pilih tempat berteduh dan kuliner hangat. Coba:',
                    mixed: 'Langit teduh, cocok untuk santai di pusat kota. Coba:'
                }
            },
            quiz: {
                title: 'Kuis: Wisata Mana yang Cocok Buatmu?', intro: 'Jawab 3 pertanyaan singkat, dapatkan 3 rekomendasi destinasi.',
                step: 'Pertanyaan {n} dari {m}',
                qs: [
                    { q: 'Suasana apa yang paling kamu cari?', opts: ['Pantai & laut', 'Alam & petualangan', 'Sejarah & budaya', 'Kuliner khas'] },
                    { q: 'Gaya jalan-jalanmu seperti apa?', opts: ['Santai & menikmati', 'Aktif & penuh aktivitas', 'Belajar hal baru'] },
                    { q: 'Kamu pergi bersama siapa?', opts: ['Keluarga', 'Teman / pasangan', 'Sendirian'] }
                ],
                resultTitle: 'Rekomendasi untukmu', restart: 'Ulangi kuis', add: 'Simpan', added: 'Tersimpan', open: 'Lihat'
            },
            budget: {
                title: 'Kalkulator Biaya Liburan', intro: 'Perkiraan kasar untuk membantu menyusun anggaran. Harga sebenarnya bisa berbeda.',
                people: 'Jumlah orang', days: 'Lama (hari)', transport: 'Transportasi', lodging: 'Penginapan', food: 'Gaya makan',
                transportOpts: { motor: 'Sewa motor', mobil: 'Sewa mobil + BBM', sendiri: 'Kendaraan pribadi (BBM)' },
                lodgingOpts: { none: 'Tanpa menginap', hemat: 'Hemat', standar: 'Standar', nyaman: 'Nyaman' },
                foodOpts: { hemat: 'Hemat', standar: 'Standar', puas: 'Puas kulineran' },
                rows: { transport: 'Transportasi', lodging: 'Penginapan', food: 'Makan & minum', tickets: 'Tiket & parkir ({n} destinasi)' },
                total: 'Total perkiraan', perPerson: 'Per orang',
                note: 'Asumsi: 1 motor per 2 orang, 1 mobil per 4 orang, 1 kamar per 2 orang. Jumlah destinasi mengikuti daftar Rencana-mu (minimal 2 per hari).',
                dec: 'Kurangi', inc: 'Tambah'
            },
            plan: {
                itinerary: 'Susun Itinerary', back: 'Kembali ke Daftar', day: 'Hari {n}', title: 'Itinerary Sampang',
                slots: { morning: 'Pagi', lunch: 'Makan siang', afternoon: 'Sore', dinner: 'Makan malam' },
                note: 'Disusun otomatis: destinasi berdekatan dikelompokkan dan kuliner ditaruh di jam makan. Silakan sesuaikan.'
            }
        },
        en: {
            themeToLight: 'Switch to light mode', themeToDark: 'Switch to dark mode',
            navPlanner: 'Planner',
            plannerKicker: 'Plan Your Trip', plannerTitle: 'Sampang Trip Planner',
            plannerSub: 'Check the latest weather, find destinations that suit you, and estimate your holiday budget in one place.',
            statsLabel: 'Sampang tourism statistics',
            stats: { wisata: 'Destinations', kuliner: 'Local Dishes', sejarah: 'Historic Sites', bahasa: 'Languages' },
            weather: {
                title: 'Sampang Weather', loading: 'Loading weather…', retry: 'Try again',
                error: 'Weather could not be loaded. Check your internet connection and try again.',
                humidity: 'Humidity', wind: 'Wind', rain: 'Chance of rain',
                today: 'Today', tomorrow: 'Tomorrow', source: 'Data source: Open-Meteo',
                conds: { clear: 'Clear', partly: 'Partly cloudy', cloudy: 'Cloudy', fog: 'Foggy', drizzle: 'Drizzle', rain: 'Rain', storm: 'Thunderstorm' },
                tipTitle: { good: 'Great weather for outdoor sightseeing', rainy: 'Rain likely — pick a sheltered spot', mixed: 'Mild skies — a good day to explore town' },
                tipText: {
                    good: 'A perfect time for beaches and scenic landscapes. Try:',
                    rainy: 'Bring a raincoat, or choose covered places and warm local food. Try:',
                    mixed: 'Overcast and calm — ideal for a relaxed day in the city centre. Try:'
                }
            },
            quiz: {
                title: 'Quiz: Which Place Suits You?', intro: 'Answer 3 quick questions and get 3 destination picks.',
                step: 'Question {n} of {m}',
                qs: [
                    { q: 'What kind of atmosphere are you after?', opts: ['Beach & sea', 'Nature & adventure', 'History & culture', 'Local food']},
                    { q: 'What is your travel style?', opts: ['Relaxed & easygoing', 'Active & action-packed', 'Learning something new'] },
                    { q: 'Who are you travelling with?', opts: ['Family', 'Friends / partner', 'Solo'] }
                ],
                resultTitle: 'Picked for you', restart: 'Retake quiz', add: 'Save', added: 'Saved', open: 'View'
            },
            budget: {
                title: 'Trip Budget Calculator', intro: 'A rough estimate to help you plan. Actual prices may differ.',
                people: 'Travellers', days: 'Duration (days)', transport: 'Transport', lodging: 'Lodging', food: 'Food style',
                transportOpts: { motor: 'Rent a motorbike', mobil: 'Rent a car + fuel', sendiri: 'Own vehicle (fuel)' },
                lodgingOpts: { none: 'No overnight stay', hemat: 'Budget', standar: 'Standard', nyaman: 'Comfort' },
                foodOpts: { hemat: 'Budget', standar: 'Standard', puas: 'Foodie feast' },
                rows: { transport: 'Transport', lodging: 'Lodging', food: 'Food & drinks', tickets: 'Tickets & parking ({n} places)' },
                total: 'Estimated total', perPerson: 'Per person',
                note: 'Assumes 1 motorbike per 2 people, 1 car per 4 people, 1 room per 2 people. The number of places follows your Plan list (at least 2 per day).',
                dec: 'Decrease', inc: 'Increase'
            },
            plan: {
                itinerary: 'Build Itinerary', back: 'Back to List', day: 'Day {n}', title: 'Sampang Itinerary',
                slots: { morning: 'Morning', lunch: 'Lunch', afternoon: 'Afternoon', dinner: 'Dinner' },
                note: 'Auto-arranged: nearby places are grouped and food stops are placed at mealtimes. Feel free to adjust.'
            }
        },
        ar: {
            themeToLight: 'التبديل إلى الوضع الفاتح', themeToDark: 'التبديل إلى الوضع الداكن',
            navPlanner: 'المخطِّط',
            plannerKicker: 'خطّط لرحلتك', plannerTitle: 'مخطِّط رحلات سامبانغ',
            plannerSub: 'اطّلع على الطقس الحالي، واكتشف الوجهات المناسبة لك، واحسب التكلفة التقريبية لرحلتك في مكان واحد.',
            statsLabel: 'إحصائيات السياحة في سامبانغ',
            stats: { wisata: 'وجهة سياحية', kuliner: 'طبق محلي', sejarah: 'موقع تاريخي', bahasa: 'لغات متاحة' },
            weather: {
                title: 'طقس سامبانغ', loading: 'جارٍ تحميل الطقس…', retry: 'إعادة المحاولة',
                error: 'تعذّر تحميل الطقس. تحقق من الاتصال بالإنترنت وحاول مجددًا.',
                humidity: 'الرطوبة', wind: 'الرياح', rain: 'احتمال المطر',
                today: 'اليوم', tomorrow: 'غدًا', source: 'مصدر البيانات: Open-Meteo',
                conds: { clear: 'صافٍ', partly: 'غائم جزئيًا', cloudy: 'غائم', fog: 'ضبابي', drizzle: 'رذاذ', rain: 'مطر', storm: 'عاصفة رعدية' },
                tipTitle: { good: 'الطقس مناسب للأنشطة الخارجية', rainy: 'احتمال هطول المطر — اختر مكانًا مسقوفًا', mixed: 'أجواء معتدلة — يوم مناسب لاستكشاف المدينة' },
                tipText: {
                    good: 'وقت مثالي للشواطئ والمناظر الطبيعية. جرّب:',
                    rainy: 'احمل معطفًا واقيًا من المطر أو اختر أماكن مسقوفة وأطباقًا ساخنة. جرّب:',
                    mixed: 'سماء ملبّدة تناسب التجوّل الهادئ في وسط المدينة. جرّب:'
                }
            },
            quiz: {
                title: 'اختبار: أي وجهة تناسبك؟', intro: 'أجب عن ٣ أسئلة قصيرة واحصل على ٣ ترشيحات.',
                step: 'السؤال {n} من {m}',
                qs: [
                    { q: 'ما الأجواء التي تبحث عنها؟', opts: ['الشاطئ والبحر', 'الطبيعة والمغامرة', 'التاريخ والثقافة', 'المأكولات المحلية'] },
                    { q: 'ما أسلوبك في السفر؟', opts: ['هادئ ومريح', 'نشيط ومليء بالأنشطة', 'تعلّم أشياء جديدة'] },
                    { q: 'مع من تسافر؟', opts: ['العائلة', 'الأصدقاء / الشريك', 'بمفردي'] }
                ],
                resultTitle: 'ترشيحاتنا لك', restart: 'أعد الاختبار', add: 'حفظ', added: 'تم الحفظ', open: 'عرض'
            },
            budget: {
                title: 'حاسبة تكلفة الرحلة', intro: 'تقدير تقريبي يساعدك على إعداد الميزانية. الأسعار الفعلية قد تختلف.',
                people: 'عدد الأشخاص', days: 'المدة (أيام)', transport: 'المواصلات', lodging: 'الإقامة', food: 'نمط الطعام',
                transportOpts: { motor: 'استئجار دراجة نارية', mobil: 'استئجار سيارة + وقود', sendiri: 'مركبة خاصة (وقود)' },
                lodgingOpts: { none: 'بدون مبيت', hemat: 'اقتصادي', standar: 'عادي', nyaman: 'مريح' },
                foodOpts: { hemat: 'اقتصادي', standar: 'عادي', puas: 'تجربة طعام كاملة' },
                rows: { transport: 'المواصلات', lodging: 'الإقامة', food: 'الطعام والشراب', tickets: 'التذاكر ومواقف السيارات ({n} وجهات)' },
                total: 'الإجمالي التقريبي', perPerson: 'للشخص الواحد',
                note: 'الافتراضات: دراجة لكل شخصين، وسيارة لكل ٤ أشخاص، وغرفة لكل شخصين. عدد الوجهات يتبع قائمة خطتك (بحد أدنى وجهتان يوميًا).',
                dec: 'إنقاص', inc: 'زيادة'
            },
            plan: {
                itinerary: 'ترتيب البرنامج', back: 'العودة إلى القائمة', day: 'اليوم {n}', title: 'برنامج رحلة سامبانغ',
                slots: { morning: 'صباحًا', lunch: 'الغداء', afternoon: 'بعد الظهر', dinner: 'العشاء' },
                note: 'تم الترتيب تلقائيًا: تُجمع الوجهات القريبة وتوضع المأكولات في أوقات الوجبات. عدّله كما تشاء.'
            }
        },
        zh: {
            themeToLight: '切换到浅色模式', themeToDark: '切换到深色模式',
            navPlanner: '行程规划',
            plannerKicker: '规划旅程', plannerTitle: '三邦行程规划工具',
            plannerSub: '一站查看实时天气、发现适合你的景点，并估算旅行预算。',
            statsLabel: '三邦旅游统计',
            stats: { wisata: '旅游景点', kuliner: '特色美食', sejarah: '历史遗迹', bahasa: '可选语言' },
            weather: {
                title: '三邦天气', loading: '正在加载天气…', retry: '重试',
                error: '暂时无法加载天气，请检查网络后重试。',
                humidity: '湿度', wind: '风速', rain: '降雨概率',
                today: '今天', tomorrow: '明天', source: '数据来源：Open-Meteo',
                conds: { clear: '晴', partly: '多云间晴', cloudy: '多云', fog: '有雾', drizzle: '毛毛雨', rain: '下雨', storm: '雷暴' },
                tipTitle: { good: '天气适合户外游玩', rainy: '可能下雨——建议选择可避雨的地方', mixed: '天气阴凉——适合在市区漫步' },
                tipText: {
                    good: '正是游览海滩和自然风光的好时机。推荐：',
                    rainy: '请备好雨具，或选择可避雨的景点和热腾腾的美食。推荐：',
                    mixed: '天色阴凉，适合在市中心悠闲闲逛。推荐：'
                }
            },
            quiz: {
                title: '测一测：哪个景点最适合你？', intro: '回答3个小问题，获得3个推荐。',
                step: '第 {n} 题 / 共 {m} 题',
                qs: [
                    { q: '你最想要什么氛围？', opts: ['海滩与大海', '自然与探险', '历史与文化', '特色美食'] },
                    { q: '你的旅行风格是？', opts: ['悠闲享受', '活跃充实', '学习新知'] },
                    { q: '和谁一起出发？', opts: ['家人', '朋友 / 伴侣', '独自一人'] }
                ],
                resultTitle: '为你推荐', restart: '重新测试', add: '收藏', added: '已收藏', open: '查看'
            },
            budget: {
                title: '旅行预算计算器', intro: '粗略估算，帮助你规划预算，实际价格可能不同。',
                people: '人数', days: '天数', transport: '交通', lodging: '住宿', food: '餐饮档次',
                transportOpts: { motor: '租摩托车', mobil: '租车 + 油费', sendiri: '自驾（油费）' },
                lodgingOpts: { none: '不住宿', hemat: '经济', standar: '标准', nyaman: '舒适' },
                foodOpts: { hemat: '经济', standar: '标准', puas: '尽情品尝' },
                rows: { transport: '交通', lodging: '住宿', food: '餐饮', tickets: '门票与停车（{n}个景点）' },
                total: '预估总计', perPerson: '人均',
                note: '假设：每2人1辆摩托车，每4人1辆车，每2人1间房。景点数量依据你的行程清单（每天至少2个）。',
                dec: '减少', inc: '增加'
            },
            plan: {
                itinerary: '生成行程', back: '返回清单', day: '第 {n} 天', title: '三邦行程',
                slots: { morning: '上午', lunch: '午餐', afternoon: '下午', dinner: '晚餐' },
                note: '行程为自动生成：相近景点排在一起，美食安排在用餐时间，可自行调整。'
            }
        },
        mad: {
            themeToLight: 'Obâ ka mode tèrang', themeToDark: 'Obâ ka mode petteng',
            navPlanner: 'Parèncana',
            plannerKicker: 'Rèncanaaghi Parjhâlânan', plannerTitle: 'Parèncana Wisata Sampang',
            plannerSub: 'Cèk cuaca samangkèn, temmoaghi wisata sè cocok, bân ètong parkèraan biaya liburân è sèttong kennengngan.',
            statsLabel: 'Statistik Wisata Sampang',
            stats: { wisata: 'Kennengngan Wisata', kuliner: 'Kulinèr Khas', sejarah: 'Situs Sajhârâ', bahasa: 'Pèlèyan Bhâsa' },
            weather: {
                title: 'Cuaca Sampang', loading: 'Ngèmpo’ cuaca…', retry: 'Coba polè',
                error: 'Cuaca ghita’ bisa èmuat. Parèksa koneksi internèt lajhu coba polè.',
                humidity: 'Kalembapan', wind: 'Angèn', rain: 'Peluang ojhân',
                today: 'Arè satèya', tomorrow: 'Lagghu’', source: 'Sombher data: Open-Meteo',
                conds: { clear: 'Cerra', partly: 'Cerra aondhem', cloudy: 'Aondhem', fog: 'Kabut', drizzle: 'Gherimis', rain: 'Ojhân', storm: 'Ojhân bân kèlap' },
                tipTitle: { good: 'Cuaca cocok kaangghuy ajhâlân è lowar', rainy: 'Bâdâ peluang ojhân — pèlè kennengngan sè taddhu', mixed: 'Cuaca taddhu — nyaman kaangghuy kalèlèng kotta' },
                tipText: {
                    good: 'Bâkto sè pas nikmati pasèsèr bân alam. Coba:',
                    rainy: 'Siyapaghi jas ojhân, otabâ pèlè kennengngan sè taddhu bân kulinèr anga’. Coba:',
                    mixed: 'Langngè’ taddhu, cocok kaangghuy santai è pusat kotta. Coba:'
                }
            },
            quiz: {
                title: 'Kuis: Wisata Ka’dimma sè Cocok?', intro: 'Jâwâb 3 partanya’an singkat, ollè 3 rekomendasi.',
                step: 'Partanya’an {n} dâri {m}',
                qs: [
                    { q: 'Suasana apa sè palèng èsarè?', opts: ['Pasèsèr & tasè’', 'Alam & patualangan', 'Sajhârâ & bhudhâjâ', 'Kulinèr khas'] },
                    { q: 'Gaya parjhâlânanna kadhi ponapa?', opts: ['Santai & nikmati', 'Aktif & bânnya’ kegiatan', 'Ajhâr hal anyar'] },
                    { q: 'Èntar sareng pasèra?', opts: ['Kalowarga', 'Kanca / pasangan', 'Kadhibi’'] }
                ],
                resultTitle: 'Rekomendasi kaangghuy panjhennengngan', restart: 'Olang kuis', add: 'Sèmpen', added: 'Tarsèmpen', open: 'Oladhi'
            },
            budget: {
                title: 'Kalkulator Biaya Liburân', intro: 'Parkèraan kasar kaangghuy nyoson anggaran. Arghâ sabhânderra bisa bhidhâ.',
                people: 'Jumlah orèng', days: 'Abit (arè)', transport: 'Transportasi', lodging: 'Panginepan', food: 'Gaya ngakan',
                transportOpts: { motor: 'Sèwa motor', mobil: 'Sèwa mobil + BBM', sendiri: 'Kendaraan pribadi (BBM)' },
                lodgingOpts: { none: 'Ta’ nginep', hemat: 'Hèmat', standar: 'Standar', nyaman: 'Nyaman' },
                foodOpts: { hemat: 'Hèmat', standar: 'Standar', puas: 'Puas kulinèran' },
                rows: { transport: 'Transportasi', lodging: 'Panginepan', food: 'Ngakan & ngènom', tickets: 'Tiket & parkir ({n} kennengngan)' },
                total: 'Total parkèraan', perPerson: 'Per orèng',
                note: 'Asumsi: 1 motor per 2 orèng, 1 mobil per 4 orèng, 1 kamar per 2 orèng. Jumlah destinasi noro’ dhaftar Rencana (minimal 2 per arè).',
                dec: 'Korangi', inc: 'Tambâi'
            },
            plan: {
                itinerary: 'Soson Itinerary', back: 'Abâli ka Dhaftar', day: 'Arè {n}', title: 'Itinerary Sampang',
                slots: { morning: 'Lagghu', lunch: 'Ngakan sèyang', afternoon: 'Sorè', dinner: 'Ngakan malem' },
                note: 'Èsoson otomatis: wisata sè semma’ èkelompokaghi bân kulinèr ètaro è jhâm ngakan.'
            }
        }
    };
    const tx = () => X[currentLang] || X.id;
    const fillTpl = (str, vars) => str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
    const byPath = (path) => CATALOG.find(i => i.path === path);

    // ---------------------------------------------------------------
    // 17. Dark Mode
    // ---------------------------------------------------------------
    function currentTheme() {
        return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function paintThemeButton() {
        const btn = document.getElementById('themeToggleBtn');
        if (!btn) return;
        const dark = currentTheme() === 'dark';
        const label = dark ? tx().themeToLight : tx().themeToDark;
        btn.innerHTML = `<i class="fas ${dark ? 'fa-sun' : 'fa-moon'}"></i>`;
        btn.setAttribute('aria-label', label);
        btn.setAttribute('aria-pressed', String(dark));
        btn.title = label;
    }

    function setTheme(theme, persist) {
        document.documentElement.setAttribute('data-theme', theme);
        if (persist) {
            try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* abaikan */ }
        }
        paintThemeButton();
    }

    (function initTheme() {
        const actions = document.querySelector('.header-actions');
        if (actions && !document.getElementById('themeToggleBtn')) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.id = 'themeToggleBtn';
            btn.className = 'header-action-btn theme-toggle';
            btn.addEventListener('click', () => {
                const root = document.documentElement;
                root.classList.add('theme-anim');
                setTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
                setTimeout(() => root.classList.remove('theme-anim'), 400);
            });
            actions.appendChild(btn);
        }
        paintThemeButton();

        // Ikuti setelan sistem selama pengguna belum memilih manual
        if (window.matchMedia) {
            const mq = window.matchMedia('(prefers-color-scheme: dark)');
            const onChange = (e) => {
                let stored = null;
                try { stored = localStorage.getItem(THEME_KEY); } catch (err) { /* abaikan */ }
                if (!stored) setTheme(e.matches ? 'dark' : 'light', false);
            };
            if (mq.addEventListener) mq.addEventListener('change', onChange);
        }
    })();

    // ---------------------------------------------------------------
    // 18. Scroll progress bar
    // ---------------------------------------------------------------
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progressBar);

    let progressQueued = false;
    function updateProgress() {
        progressQueued = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        progressBar.style.transform = `scaleX(${ratio})`;
    }
    window.addEventListener('scroll', () => {
        if (!progressQueued) { progressQueued = true; requestAnimationFrame(updateProgress); }
    }, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();

    // ---------------------------------------------------------------
    // 19. Reveal saat scroll (kartu muncul halus)
    // ---------------------------------------------------------------
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDetailPage && 'IntersectionObserver' in window && !reduceMotion) {
        const revealTargets = document.querySelectorAll('.grid-item, .agenda-item, .culture-card, .planner-card, .sidebar-item');
        if (revealTargets.length) {
            document.documentElement.classList.add('js-reveal');
            const revealIO = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    const el = entry.target;
                    el.classList.add('is-visible');
                    revealIO.unobserve(el);
                    // Lepas kelas setelah animasi selesai agar efek hover bawaan kartu tidak terganggu
                    setTimeout(() => {
                        el.classList.remove('reveal', 'is-visible');
                        el.style.removeProperty('--reveal-delay');
                    }, 1000);
                });
            }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
            revealTargets.forEach((el, i) => {
                el.classList.add('reveal');
                el.style.setProperty('--reveal-delay', `${(i % 4) * 70}ms`);
                revealIO.observe(el);
            });
        }
    }

    // ---------------------------------------------------------------
    // 20. Statistik (hitung otomatis dari katalog + animasi count-up)
    // ---------------------------------------------------------------
    const statsEl = document.getElementById('statsStrip');
    let statsAnimated = !('IntersectionObserver' in window) || reduceMotion;

    function renderStats() {
        if (!statsEl) return;
        const labels = tx().stats;
        const counts = {
            wisata: CATALOG.filter(i => i.group === 'Wisata').length,
            kuliner: CATALOG.filter(i => i.group === 'Kuliner').length,
            sejarah: CATALOG.filter(i => i.group === 'Sejarah').length,
            bahasa: Object.keys(TRANSLATIONS).length
        };
        statsEl.setAttribute('aria-label', tx().statsLabel);
        statsEl.innerHTML = Object.keys(counts).map(key => `
            <div class="stat-item">
                <span class="stat-num" data-count="${counts[key]}">${statsAnimated ? counts[key] : 0}</span>
                <span class="stat-label">${labels[key]}</span>
            </div>
        `).join('');
    }

    function animateStats() {
        statsAnimated = true;
        statsEl.querySelectorAll('.stat-num').forEach(el => {
            const target = Number(el.getAttribute('data-count')) || 0;
            const start = performance.now();
            const duration = 1100;
            const step = (now) => {
                const p = Math.min(1, (now - start) / duration);
                const eased = 1 - Math.pow(1 - p, 3);
                el.textContent = String(Math.round(target * eased));
                if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        });
    }

    if (statsEl && !statsAnimated) {
        const statsIO = new IntersectionObserver((entries) => {
            if (entries.some(e => e.isIntersecting)) {
                statsIO.disconnect();
                animateStats();
            }
        }, { threshold: 0.4 });
        statsIO.observe(statsEl);
    }

    // ---------------------------------------------------------------
    // 21. Cuaca Live Sampang (Open-Meteo, tanpa API key)
    // ---------------------------------------------------------------
    const weatherCard = document.getElementById('weatherCard');
    const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast?latitude=-7.19&longitude=113.25'
        + '&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m'
        + '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max'
        + '&timezone=Asia%2FJakarta&forecast_days=4';
    const WEATHER_ICONS = { clear: 'fa-sun', partly: 'fa-cloud-sun', cloudy: 'fa-cloud', fog: 'fa-smog', drizzle: 'fa-cloud-rain', rain: 'fa-cloud-showers-heavy', storm: 'fa-bolt' };
    const WEATHER_TIPS = {
        good: ['wisata/pantaicamplong.html', 'wisata/airterjuntoroan.html', 'wisata/bukitjaddih.html'],
        rainy: ['sejarah/wamassampang.html', 'sejarah/masjidjamisampang.html', 'kuliner/sotomadura.html'],
        mixed: ['wisata/aluntrunjoyo.html', 'sejarah/monumenperjuangan.html', 'kuliner/lontongcampur.html']
    };
    let weatherState = { status: 'idle', data: null };
    let weatherRequested = false;

    function weatherCategory(code) {
        if (code === 0) return 'clear';
        if (code === 1 || code === 2) return 'partly';
        if (code === 3) return 'cloudy';
        if (code === 45 || code === 48) return 'fog';
        if (code >= 51 && code <= 57) return 'drizzle';
        if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
        if (code >= 95) return 'storm';
        return 'cloudy';
    }

    function weatherMood(cat, rainProb) {
        if (['rain', 'drizzle', 'storm'].includes(cat) || rainProb >= 60) return 'rainy';
        if (['clear', 'partly'].includes(cat) && rainProb < 40) return 'good';
        return 'mixed';
    }

    function renderWeather() {
        if (!weatherCard) return;
        const w = tx().weather;
        const head = `
            <div class="weather-head">
                <h3><i class="fas fa-cloud-sun"></i> ${w.title}</h3>
                <span class="weather-source">${w.source}</span>
            </div>`;

        if (weatherState.status === 'idle' || weatherState.status === 'loading') {
            weatherCard.innerHTML = `${head}
                <div class="weather-state" role="status">${w.loading}</div>
                <div class="skeleton-line" aria-hidden="true"></div>`;
            return;
        }
        if (weatherState.status === 'error') {
            weatherCard.innerHTML = `${head}
                <div class="weather-state">
                    <span><i class="fas fa-triangle-exclamation"></i> ${w.error}</span>
                    <button type="button" class="mini-btn primary" id="weatherRetryBtn"><i class="fas fa-rotate-right"></i> ${w.retry}</button>
                </div>`;
            const retry = document.getElementById('weatherRetryBtn');
            if (retry) retry.addEventListener('click', () => loadWeather(true));
            return;
        }

        const d = weatherState.data;
        const cat = weatherCategory(d.current.weather_code);
        const rainToday = (d.daily.precipitation_probability_max && d.daily.precipitation_probability_max[0]) || 0;
        const mood = weatherMood(cat, rainToday);
        const dayFmt = new Intl.DateTimeFormat(LOCALES[currentLang] || 'id-ID', { weekday: 'short', timeZone: 'Asia/Jakarta' });

        const days = d.daily.time.map((iso, i) => {
            const dc = weatherCategory(d.daily.weather_code[i]);
            const name = i === 0 ? w.today : (i === 1 ? w.tomorrow : dayFmt.format(new Date(`${iso}T12:00:00+07:00`)));
            return `
                <div class="weather-day">
                    <span class="wd-name">${name}</span>
                    <i class="fas ${WEATHER_ICONS[dc]}" title="${w.conds[dc]}"></i>
                    <span class="wd-temp">${Math.round(d.daily.temperature_2m_max[i])}° / ${Math.round(d.daily.temperature_2m_min[i])}°</span>
                    <span class="wd-rain"><i class="fas fa-droplet"></i> ${d.daily.precipitation_probability_max[i] ?? 0}%</span>
                </div>`;
        }).join('');

        const tipLinks = WEATHER_TIPS[mood].map(byPath).filter(Boolean).map(item =>
            `<a class="mini-btn" href="${pathPrefix}${item.path}">${getLocalizedCardText(item).title}</a>`
        ).join('');

        weatherCard.innerHTML = `${head}
            <div class="weather-now">
                <i class="fas ${WEATHER_ICONS[cat]} weather-icon-big" aria-hidden="true"></i>
                <div>
                    <span class="weather-temp">${Math.round(d.current.temperature_2m)}°C</span>
                    <span class="weather-cond">${w.conds[cat]}</span>
                </div>
                <div class="weather-chips">
                    <span class="weather-chip"><i class="fas fa-droplet"></i> ${w.humidity} ${Math.round(d.current.relative_humidity_2m)}%</span>
                    <span class="weather-chip"><i class="fas fa-wind"></i> ${w.wind} ${Math.round(d.current.wind_speed_10m)} km/h</span>
                    <span class="weather-chip"><i class="fas fa-umbrella"></i> ${w.rain} ${rainToday}%</span>
                </div>
            </div>
            <div class="weather-days">${days}</div>
            <div class="weather-tip">
                <strong>${w.tipTitle[mood]}</strong>
                <p>${w.tipText[mood]}</p>
                <div class="tip-links">${tipLinks}</div>
            </div>`;
    }

    async function loadWeather(force) {
        weatherRequested = true;
        if (!force) {
            try {
                const cached = JSON.parse(sessionStorage.getItem(WEATHER_KEY) || 'null');
                if (cached && cached.data && Date.now() - cached.ts < 30 * 60 * 1000) {
                    weatherState = { status: 'ok', data: cached.data };
                    renderWeather();
                    return;
                }
            } catch (e) { /* abaikan cache rusak */ }
        }
        weatherState = { status: 'loading', data: null };
        renderWeather();
        try {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 10000);
            const res = await fetch(WEATHER_URL, { signal: ctrl.signal });
            clearTimeout(timer);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            if (!data.current || !data.daily || !data.daily.time) throw new Error('Format data tidak dikenali');
            try { sessionStorage.setItem(WEATHER_KEY, JSON.stringify({ ts: Date.now(), data })); } catch (e) { /* abaikan */ }
            weatherState = { status: 'ok', data };
        } catch (err) {
            weatherState = { status: 'error', data: null };
        }
        renderWeather();
    }

    // Muat cuaca hanya ketika pengunjung mendekati bagian Perencana (hemat kuota)
    if (weatherCard) {
        if ('IntersectionObserver' in window) {
            const weatherIO = new IntersectionObserver((entries) => {
                if (entries.some(e => e.isIntersecting)) {
                    weatherIO.disconnect();
                    loadWeather(false);
                }
            }, { rootMargin: '400px 0px' });
            weatherIO.observe(weatherCard);
        } else {
            loadWeather(false);
        }
    }

    // ---------------------------------------------------------------
    // 22. Kuis Rekomendasi Destinasi
    // ---------------------------------------------------------------
    const quizCard = document.getElementById('quizCard');
    // Pilihan tiap pertanyaan dipetakan ke "tag" karakter tempat
    const QUIZ_TAGS = [
        ['pantai', 'alam', 'sejarah', 'kuliner'],
        ['santai', 'aktif', 'edukatif'],
        ['keluarga', 'foto', 'tenang']
    ];
    const QUIZ_WEIGHTS = [3, 2, 1];
    const QUIZ_ICONS = [
        ['fa-umbrella-beach', 'fa-mountain-sun', 'fa-landmark', 'fa-utensils'],
        ['fa-couch', 'fa-person-hiking', 'fa-book-open'],
        ['fa-people-roof', 'fa-camera', 'fa-user']
    ];
    const PLACE_TAGS = Object.fromEntries(CATALOG.map(i => [i.path, i.quizTags || []]));
    let quizState = { step: 0, answers: [] };

    function quizPicks() {
        const chosen = quizState.answers.map((a, qi) => QUIZ_TAGS[qi][a]);
        return CATALOG
            .map((item, idx) => {
                const tags = PLACE_TAGS[item.path] || [];
                const score = chosen.reduce((sum, tag, qi) => sum + (tags.includes(tag) ? QUIZ_WEIGHTS[qi] : 0), 0);
                return { item, score, idx };
            })
            .sort((a, b) => b.score - a.score || a.idx - b.idx)
            .slice(0, 3)
            .map(x => x.item);
    }

    function renderQuiz() {
        if (!quizCard) return;
        const q = tx().quiz;
        const total = q.qs.length;

        if (quizState.step < total) {
            const cur = q.qs[quizState.step];
            const pct = Math.round((quizState.step / total) * 100);
            quizCard.innerHTML = `
                <h3><i class="fas fa-compass"></i> ${q.title}</h3>
                <p class="planner-intro">${q.intro}</p>
                <div class="quiz-progress" aria-hidden="true"><span style="width:${pct}%"></span></div>
                <span class="quiz-step">${fillTpl(q.step, { n: quizState.step + 1, m: total })}</span>
                <p class="quiz-q">${cur.q}</p>
                <div class="quiz-opts">
                    ${cur.opts.map((label, i) => `
                        <button type="button" class="quiz-opt" data-opt="${i}">
                            <i class="fas ${QUIZ_ICONS[quizState.step][i]}"></i> <span>${label}</span>
                        </button>`).join('')}
                </div>`;
            quizCard.querySelectorAll('.quiz-opt').forEach(btn => {
                btn.addEventListener('click', () => {
                    quizState.answers[quizState.step] = Number(btn.getAttribute('data-opt'));
                    quizState.step += 1;
                    renderQuiz();
                });
            });
            return;
        }

        const picks = quizPicks();
        quizCard.innerHTML = `
            <h3><i class="fas fa-award"></i> ${q.resultTitle}</h3>
            <div class="quiz-progress" aria-hidden="true"><span style="width:100%"></span></div>
            ${picks.map((item, i) => {
                const loc = getLocalizedCardText(item);
                const saved = isSaved(item.path);
                return `
                    <div class="quiz-result-item">
                        <span class="quiz-result-rank">${i + 1}</span>
                        <img src="${imgSrc(item.img)}" alt="${loc.title}" loading="lazy" referrerpolicy="no-referrer">
                        <div class="quiz-result-body">
                            <span>${loc.cat}</span>
                            <h4>${loc.title}</h4>
                            <div class="quiz-result-actions">
                                <a class="mini-btn" href="${pathPrefix}${item.path}"><i class="fas fa-arrow-right"></i> ${q.open}</a>
                                <button type="button" class="mini-btn quiz-save-btn ${saved ? 'saved' : ''}" data-path="${item.path}">
                                    <i class="${saved ? 'fas' : 'far'} fa-bookmark"></i> ${saved ? q.added : q.add}
                                </button>
                            </div>
                        </div>
                    </div>`;
            }).join('')}
            <div class="quiz-footer">
                <button type="button" class="mini-btn" id="quizRestartBtn"><i class="fas fa-rotate-left"></i> ${q.restart}</button>
            </div>`;
        quizCard.querySelectorAll('.quiz-save-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = byPath(btn.getAttribute('data-path'));
                if (item) togglePlanItem(item); // syncPlanUI -> refreshPlannerFromPlan akan menggambar ulang tombol
            });
        });
        const restart = document.getElementById('quizRestartBtn');
        if (restart) restart.addEventListener('click', () => { quizState = { step: 0, answers: [] }; renderQuiz(); });
    }

    // ---------------------------------------------------------------
    // 23. Kalkulator Biaya Liburan
    // ---------------------------------------------------------------
    const budgetCard = document.getElementById('budgetCard');
    // Tarif perkiraan (Rupiah) — ubah angka di sini bila ingin menyesuaikan
    const BUDGET_RATES = {
        motor: 90000,    // sewa motor per unit per hari
        mobil: 550000,   // sewa mobil + BBM per unit per hari
        sendiri: 150000, // BBM kendaraan pribadi per unit per hari
        room: { none: 0, hemat: 200000, standar: 350000, nyaman: 600000 }, // per kamar per malam
        food: { hemat: 50000, standar: 90000, puas: 150000 },              // per orang per hari
        ticket: 10000    // rata-rata tiket + parkir per orang per destinasi
    };

    function loadBudgetState() {
        const state = { people: 2, days: 2, transport: 'motor', lodging: 'hemat', food: 'standar' };
        try {
            const raw = JSON.parse(localStorage.getItem(BUDGET_KEY) || 'null');
            if (raw && typeof raw === 'object') {
                if (Number.isFinite(raw.people)) state.people = Math.min(30, Math.max(1, Math.round(raw.people)));
                if (Number.isFinite(raw.days)) state.days = Math.min(14, Math.max(1, Math.round(raw.days)));
                if (['motor', 'mobil', 'sendiri'].includes(raw.transport)) state.transport = raw.transport;
                if (['none', 'hemat', 'standar', 'nyaman'].includes(raw.lodging)) state.lodging = raw.lodging;
                if (['hemat', 'standar', 'puas'].includes(raw.food)) state.food = raw.food;
            }
        } catch (e) { /* pakai bawaan */ }
        return state;
    }
    let budgetState = loadBudgetState();

    function calcBudget(s) {
        const vehicles = Math.ceil(s.people / (s.transport === 'motor' ? 2 : 4));
        const transport = vehicles * BUDGET_RATES[s.transport] * s.days;
        const rooms = Math.ceil(s.people / 2);
        const nights = Math.max(s.days - 1, 0);
        const lodging = rooms * BUDGET_RATES.room[s.lodging] * nights;
        const food = s.people * s.days * BUDGET_RATES.food[s.food];
        const planPlaces = getSavedPlan().filter(i => i.group !== 'Kuliner').length;
        const destinations = Math.max(planPlaces, s.days * 2);
        const tickets = s.people * destinations * BUDGET_RATES.ticket;
        const total = transport + lodging + food + tickets;
        return { transport, lodging, food, tickets, destinations, total, perPerson: Math.round(total / s.people) };
    }

    function formatRupiah(n) {
        try {
            return new Intl.NumberFormat(LOCALES[currentLang] || 'id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);
        } catch (e) {
            return `Rp ${Math.round(n).toLocaleString('id-ID')}`;
        }
    }

    function updateBudgetResult() {
        const box = document.getElementById('budgetResult');
        if (!box) return;
        const b = tx().budget;
        const r = calcBudget(budgetState);
        box.innerHTML = `
            <div class="budget-row"><span>${b.rows.transport}</span><strong>${formatRupiah(r.transport)}</strong></div>
            <div class="budget-row"><span>${b.rows.lodging}</span><strong>${formatRupiah(r.lodging)}</strong></div>
            <div class="budget-row"><span>${b.rows.food}</span><strong>${formatRupiah(r.food)}</strong></div>
            <div class="budget-row"><span>${fillTpl(b.rows.tickets, { n: r.destinations })}</span><strong>${formatRupiah(r.tickets)}</strong></div>
            <div class="budget-total">
                <span class="bt-label">${b.total}</span>
                <span class="bt-value">${formatRupiah(r.total)}</span>
                <span class="bt-per">${b.perPerson}: ${formatRupiah(r.perPerson)}</span>
            </div>
            <p class="budget-note">${b.note}</p>`;
    }

    function saveBudgetState() {
        try { localStorage.setItem(BUDGET_KEY, JSON.stringify(budgetState)); } catch (e) { /* abaikan */ }
    }

    function renderBudget() {
        if (!budgetCard) return;
        const b = tx().budget;
        const opts = (map, current) => Object.keys(map).map(k => `<option value="${k}" ${k === current ? 'selected' : ''}>${map[k]}</option>`).join('');
        const stepper = (id, label, min, max, val) => `
            <div class="field">
                <label for="${id}">${label}</label>
                <div class="stepper">
                    <button type="button" data-step="${id}" data-delta="-1" aria-label="${b.dec}: ${label}">−</button>
                    <input type="number" id="${id}" min="${min}" max="${max}" inputmode="numeric" value="${val}">
                    <button type="button" data-step="${id}" data-delta="1" aria-label="${b.inc}: ${label}">+</button>
                </div>
            </div>`;

        budgetCard.innerHTML = `
            <h3><i class="fas fa-calculator"></i> ${b.title}</h3>
            <p class="planner-intro">${b.intro}</p>
            <div class="budget-form">
                ${stepper('budgetPeople', b.people, 1, 30, budgetState.people)}
                ${stepper('budgetDays', b.days, 1, 14, budgetState.days)}
                <div class="field full">
                    <label for="budgetTransport">${b.transport}</label>
                    <select id="budgetTransport">${opts(b.transportOpts, budgetState.transport)}</select>
                </div>
                <div class="field">
                    <label for="budgetLodging">${b.lodging}</label>
                    <select id="budgetLodging">${opts(b.lodgingOpts, budgetState.lodging)}</select>
                </div>
                <div class="field">
                    <label for="budgetFood">${b.food}</label>
                    <select id="budgetFood">${opts(b.foodOpts, budgetState.food)}</select>
                </div>
            </div>
            <div class="budget-result" id="budgetResult" aria-live="polite"></div>`;

        const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, Number.isFinite(v) ? Math.round(v) : lo));
        const bind = (id, key, lo, hi) => {
            const el = document.getElementById(id);
            el.addEventListener('input', () => {
                const v = parseInt(el.value, 10);
                if (Number.isFinite(v)) { budgetState[key] = clamp(v, lo, hi); saveBudgetState(); updateBudgetResult(); }
            });
            el.addEventListener('change', () => { el.value = budgetState[key]; });
        };
        bind('budgetPeople', 'people', 1, 30);
        bind('budgetDays', 'days', 1, 14);

        budgetCard.querySelectorAll('.stepper button').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-step');
                const key = id === 'budgetPeople' ? 'people' : 'days';
                const [lo, hi] = key === 'people' ? [1, 30] : [1, 14];
                budgetState[key] = clamp(budgetState[key] + Number(btn.getAttribute('data-delta')), lo, hi);
                document.getElementById(id).value = budgetState[key];
                saveBudgetState();
                updateBudgetResult();
            });
        });
        [['budgetTransport', 'transport'], ['budgetLodging', 'lodging'], ['budgetFood', 'food']].forEach(([id, key]) => {
            document.getElementById(id).addEventListener('change', (e) => {
                budgetState[key] = e.target.value;
                saveBudgetState();
                updateBudgetResult();
            });
        });
        updateBudgetResult();
    }

    // ---------------------------------------------------------------
    // 24. Auto-Itinerary di drawer Rencana
    // ---------------------------------------------------------------
    // Hanya dipakai untuk mengurutkan agar lokasi yang berdekatan berurutan (tidak ditampilkan ke pengunjung)
    const PLACE_ZONE = Object.fromEntries(CATALOG.filter(i => i.zone).map(i => [i.path, i.zone]));
    const SLOT_ORDER = ['morning', 'lunch', 'afternoon', 'dinner'];

    function buildItinerary(saved) {
        const places = saved.filter(i => i.group !== 'Kuliner')
            .map((item, idx) => ({ item, idx, zone: PLACE_ZONE[item.path] || 0 }))
            .sort((a, b) => a.zone - b.zone || a.idx - b.idx)
            .map(x => x.item);
        const foods = saved.filter(i => i.group === 'Kuliner');
        const dayCount = Math.max(1, Math.ceil((places.length || foods.length) / 2));
        const days = Array.from({ length: dayCount }, () => ({ slots: [] }));

        const perDay = Math.ceil(places.length / dayCount) || 0;
        places.forEach((item, i) => {
            const d = Math.min(dayCount - 1, Math.floor(i / perDay));
            const used = days[d].slots.filter(s => s.slot === 'morning' || s.slot === 'afternoon').length;
            days[d].slots.push({ slot: used === 0 ? 'morning' : 'afternoon', item });
        });
        foods.forEach((item, i) => {
            const d = i % dayCount;
            const usedFood = days[d].slots.filter(s => s.slot === 'lunch' || s.slot === 'dinner').length;
            days[d].slots.push({ slot: usedFood === 0 ? 'lunch' : 'dinner', item });
        });
        days.forEach(day => day.slots.sort((a, b) => SLOT_ORDER.indexOf(a.slot) - SLOT_ORDER.indexOf(b.slot)));
        return days.filter(day => day.slots.length > 0);
    }

    function renderItineraryHTML(saved, t) {
        const p = tx().plan;
        const days = buildItinerary(saved);
        return `
            <p class="itin-note">${p.note}</p>
            ${days.map((day, i) => `
                <div class="itin-day">
                    <h4>${fillTpl(p.day, { n: i + 1 })}</h4>
                    ${day.slots.map(s => {
                        const loc = getLocalizedCardText(s.item);
                        return `
                            <div class="itin-slot">
                                <span class="itin-time">${p.slots[s.slot]}</span>
                                <div><a href="${pathPrefix}${s.item.path}">${loc.title}</a><small>${s.item.loc}</small></div>
                            </div>`;
                    }).join('')}
                </div>`).join('')}`;
    }

    function buildItineraryText(saved) {
        const p = tx().plan;
        const lines = [p.title, ''];
        buildItinerary(saved).forEach((day, i) => {
            lines.push(fillTpl(p.day, { n: i + 1 }));
            day.slots.forEach(s => lines.push(`  • ${p.slots[s.slot]}: ${getLocalizedCardText(s.item).title} (${s.item.loc})`));
            lines.push('');
        });
        return lines.join('\n').trim();
    }

    const itineraryBtn = document.createElement('button');
    itineraryBtn.type = 'button';
    itineraryBtn.className = 'btn btn-itinerary';
    itineraryBtn.id = 'itineraryBtn';
    (function mountItineraryBtn() {
        const footer = planDrawer.querySelector('.plan-drawer-footer');
        if (footer) footer.insertBefore(itineraryBtn, footer.firstChild);
    })();
    itineraryBtn.addEventListener('click', () => {
        planView = planView === 'itinerary' ? 'list' : 'itinerary';
        syncPlanUI();
    });

    function paintItineraryBtn() {
        const p = tx().plan;
        const hasItems = getSavedPlan().length > 0;
        if (!hasItems) planView = 'list';
        itineraryBtn.style.display = hasItems ? '' : 'none';
        itineraryBtn.innerHTML = planView === 'itinerary'
            ? `<i class="fas fa-list-ul"></i> <span>${p.back}</span>`
            : `<i class="fas fa-route"></i> <span>${p.itinerary}</span>`;
    }

    // Dipanggil setiap kali daftar Rencana berubah (dari syncPlanUI)
    function refreshPlannerFromPlan() {
        paintItineraryBtn();
        paintShareRow();
        if (budgetCard && document.getElementById('budgetResult')) updateBudgetResult();
        if (quizCard && quizState.step >= QUIZ_TAGS.length) renderQuiz();
    }

    // Dipanggil setiap kali bahasa berganti (dari applyLanguage)
    function applyExtraLanguage() {
        const t = tx();
        paintThemeButton();
        paintItineraryBtn();
        if (geoPaintLang) geoPaintLang();

        const navPlanner = document.querySelector('#nav-menu a[href="#perencana"]');
        if (navPlanner) navPlanner.textContent = t.navPlanner;
        const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
        setText('plannerKicker', t.plannerKicker);
        setText('plannerTitle', t.plannerTitle);
        setText('plannerSubtitle', t.plannerSub);

        applyWave2Language();
        renderStats();
        if (statsEl && statsAnimated) statsEl.querySelectorAll('.stat-num').forEach(el => { el.textContent = el.getAttribute('data-count'); });
        renderWeather();
        renderQuiz();
        renderBudget();
    }

    // =====================================================================
    // 25–36. GELOMBANG 2
    //   Toast • Gambar tangguh • Pencarian 2.0 • Aksesibilitas • Lightbox Pro
    //   Rute & Pager Detail • Bagikan/Cetak Rencana • Urutkan • PWA & Offline
    // =====================================================================
    const VIEWED_KEY = 'wisatasampang_viewed_v1';
    const INSTALL_DISMISS_KEY = 'wisatasampang_install_dismissed_v1';

    const Z = {
        id: {
            skip: 'Lewati ke konten utama',
            toast: {
                added: '{name} ditambahkan ke Rencana', removed: '{name} dihapus dari Rencana', view: 'Lihat', undo: 'Urungkan',
                linkCopied: 'Tautan rencana disalin',
                offline: 'Kamu sedang offline. Halaman yang pernah dibuka tetap bisa diakses.', online: 'Kembali online',
                updateAvail: 'Versi baru tersedia', reload: 'Muat ulang',
                autoLang: 'Bahasa diatur otomatis sesuai perangkatmu. Ubah lewat menu bahasa di atas.'
            },
            search: { recent: 'Terakhir dilihat', suggested: 'Disarankan', hint: '↑ ↓ pilih · Enter buka · Esc tutup', open: 'Cari (/)' },
            detail: { directions: 'Petunjuk Arah', findFood: 'Cari Tempat Makan', prev: 'Sebelumnya', next: 'Berikutnya', pagerLabel: 'Navigasi antar destinasi' },
            lightbox: { close: 'Tutup galeri', prev: 'Foto sebelumnya', next: 'Foto berikutnya', zoom: 'Perbesar foto' },
            plan: {
                share: 'Bagikan', whatsapp: 'WhatsApp', print: 'Cetak / PDF', shareTitle: 'Rencana Wisata Sampang',
                importTitle: 'Rencana kunjungan dibagikan', importBody: 'Seseorang membagikan rencana berisi {n} tempat. Simpan ke Rencana-mu?',
                importAccept: 'Simpan & Lihat', importDismiss: 'Abaikan', imported: '{n} tempat ditambahkan ke Rencana', printHead: 'Itinerary Wisata Sampang'
            },
            sort: { label: 'Urutkan', def: 'Rekomendasi', rating: 'Rating tertinggi', az: 'Nama A–Z' },
            install: { title: 'Pasang Wisata Sampang', body: 'Akses cepat dan bisa dibuka offline langsung dari layar utama.', install: 'Pasang', later: 'Nanti', installed: 'Aplikasi terpasang. Selamat menjelajah!' }
        },
        en: {
            skip: 'Skip to main content',
            toast: {
                added: '{name} added to your Plan', removed: '{name} removed from your Plan', view: 'View', undo: 'Undo',
                linkCopied: 'Plan link copied',
                offline: 'You are offline. Pages you have opened before are still available.', online: 'Back online',
                updateAvail: 'A new version is available', reload: 'Reload',
                autoLang: 'Language was set automatically from your device. Change it from the language menu above.'
            },
            search: { recent: 'Recently viewed', suggested: 'Suggested', hint: '↑ ↓ select · Enter open · Esc close', open: 'Search (/)' },
            detail: { directions: 'Get Directions', findFood: 'Find Where to Eat', prev: 'Previous', next: 'Next', pagerLabel: 'Browse destinations' },
            lightbox: { close: 'Close gallery', prev: 'Previous photo', next: 'Next photo', zoom: 'Enlarge photo' },
            plan: {
                share: 'Share', whatsapp: 'WhatsApp', print: 'Print / PDF', shareTitle: 'Sampang Trip Plan',
                importTitle: 'A trip plan was shared with you', importBody: 'Someone shared a plan with {n} places. Save it to your Plan?',
                importAccept: 'Save & View', importDismiss: 'Dismiss', imported: '{n} places added to your Plan', printHead: 'Sampang Trip Itinerary'
            },
            sort: { label: 'Sort', def: 'Recommended', rating: 'Top rated', az: 'Name A–Z' },
            install: { title: 'Install Wisata Sampang', body: 'Faster access and offline use straight from your home screen.', install: 'Install', later: 'Not now', installed: 'App installed. Happy exploring!' }
        },
        ar: {
            skip: 'تخطَّ إلى المحتوى الرئيسي',
            toast: {
                added: 'تمت إضافة {name} إلى خطتك', removed: 'تمت إزالة {name} من خطتك', view: 'عرض', undo: 'تراجع',
                linkCopied: 'تم نسخ رابط الخطة',
                offline: 'أنت غير متصل بالإنترنت. الصفحات التي زرتها سابقًا ما زالت متاحة.', online: 'عاد الاتصال بالإنترنت',
                updateAvail: 'يتوفر إصدار جديد', reload: 'تحديث',
                autoLang: 'تم ضبط اللغة تلقائيًا حسب جهازك. يمكنك تغييرها من قائمة اللغة أعلاه.'
            },
            search: { recent: 'شوهد مؤخرًا', suggested: 'مقترحات', hint: '↑ ↓ للاختيار · Enter للفتح · Esc للإغلاق', open: 'بحث (/)' },
            detail: { directions: 'الاتجاهات', findFood: 'ابحث عن مكان لتناول الطعام', prev: 'السابق', next: 'التالي', pagerLabel: 'التنقل بين الوجهات' },
            lightbox: { close: 'إغلاق المعرض', prev: 'الصورة السابقة', next: 'الصورة التالية', zoom: 'تكبير الصورة' },
            plan: {
                share: 'مشاركة', whatsapp: 'واتساب', print: 'طباعة / PDF', shareTitle: 'خطة رحلة سامبانغ',
                importTitle: 'تمت مشاركة خطة رحلة معك', importBody: 'شارك أحدهم خطة تضم {n} أماكن. هل تريد حفظها في خطتك؟',
                importAccept: 'حفظ وعرض', importDismiss: 'تجاهل', imported: 'تمت إضافة {n} أماكن إلى خطتك', printHead: 'برنامج رحلة سامبانغ'
            },
            sort: { label: 'ترتيب', def: 'المقترح', rating: 'الأعلى تقييمًا', az: 'الاسم (أ–ي)' },
            install: { title: 'ثبّت تطبيق ويساتا سامبانغ', body: 'وصول أسرع ويعمل دون إنترنت من الشاشة الرئيسية.', install: 'تثبيت', later: 'لاحقًا', installed: 'تم تثبيت التطبيق. رحلة سعيدة!' }
        },
        zh: {
            skip: '跳到主要内容',
            toast: {
                added: '已将“{name}”加入行程', removed: '已从行程移除“{name}”', view: '查看', undo: '撤销',
                linkCopied: '行程链接已复制',
                offline: '你当前处于离线状态，已访问过的页面仍可打开。', online: '网络已恢复',
                updateAvail: '有新版本可用', reload: '刷新',
                autoLang: '已根据你的设备自动设置语言，可在上方语言菜单中更改。'
            },
            search: { recent: '最近浏览', suggested: '推荐', hint: '↑ ↓ 选择 · Enter 打开 · Esc 关闭', open: '搜索 (/)' },
            detail: { directions: '路线导航', findFood: '查找用餐地点', prev: '上一个', next: '下一个', pagerLabel: '景点导航' },
            lightbox: { close: '关闭相册', prev: '上一张', next: '下一张', zoom: '放大图片' },
            plan: {
                share: '分享', whatsapp: 'WhatsApp', print: '打印 / PDF', shareTitle: '三邦旅行行程',
                importTitle: '收到分享的行程', importBody: '有人分享了包含 {n} 个地点的行程，要保存到你的行程中吗？',
                importAccept: '保存并查看', importDismiss: '忽略', imported: '已添加 {n} 个地点到行程', printHead: '三邦旅行行程'
            },
            sort: { label: '排序', def: '推荐', rating: '评分最高', az: '名称 A–Z' },
            install: { title: '安装三邦旅游应用', body: '从主屏幕快速打开，离线也能使用。', install: '安装', later: '以后再说', installed: '应用已安装，旅途愉快！' }
        },
        mad: {
            skip: 'Loncèng ka èssè otama',
            toast: {
                added: '{name} ètambâi ka Rencana', removed: '{name} èbhusak dâri Rencana', view: 'Oladhi', undo: 'Bâliaghi',
                linkCopied: 'Tautan rencana èsalin',
                offline: 'Samangkèn offline. Halaman sè perna èbukka’ pagghun bisa èbukka’.', online: 'Online polè',
                updateAvail: 'Versi anyar bâdâ', reload: 'Muat olang',
                autoLang: 'Bhâsa èator otomatis noro’ perangkat. Obâ lèbât menu bhâsa è attas.'
            },
            search: { recent: 'Sè palèng anyar èoladhi', suggested: 'Èsaranaghi', hint: '↑ ↓ pèlè · Enter bukka’ · Esc totop', open: 'Sarè (/)' },
            detail: { directions: 'Pètodhu Jhâlân', findFood: 'Sarè Kennengngan Ngakan', prev: 'Sabellunna', next: 'Saterrossa', pagerLabel: 'Navigasi antar-destinasi' },
            lightbox: { close: 'Totop galeri', prev: 'Foto sabellunna', next: 'Foto saterrossa', zoom: 'Pabhâjheng foto' },
            plan: {
                share: 'Bâgi', whatsapp: 'WhatsApp', print: 'Cèta’ / PDF', shareTitle: 'Rencana Wisata Sampang',
                importTitle: 'Rencana kunjungan èbâgi', importBody: 'Bâdâ orèng mâgi rencana sè aèssè {n} kennengngan. Sèmpen ka Rencana?',
                importAccept: 'Sèmpen & Oladhi', importDismiss: 'Abâiaghi', imported: '{n} kennengngan ètambâi ka Rencana', printHead: 'Itinerary Wisata Sampang'
            },
            sort: { label: 'Orot', def: 'Rekomendasi', rating: 'Rating palèng tèngghi', az: 'Nyama A–Z' },
            install: { title: 'Pasang Wisata Sampang', body: 'Aksès lekkas bân bisa èbukka’ offline dâri layar otama.', install: 'Pasang', later: 'Sabbhân', installed: 'Aplikasi ampon tapasan. Sèlamat ajhâlân!' }
        }
    };
    const tz = () => Z[currentLang] || Z.id;
    const escHtml = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const normalizeText = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’'`]/g, '').trim();

    function highlightText(text, query) {
        const raw = String(text);
        const nq = normalizeText(query);
        const nt = normalizeText(raw);
        if (!nq || nt.length !== raw.length) return escHtml(raw);
        const i = nt.indexOf(nq.split(/\s+/)[0]);
        const len = nq.split(/\s+/)[0].length;
        if (i < 0 || !len) return escHtml(raw);
        return `${escHtml(raw.slice(0, i))}<mark>${escHtml(raw.slice(i, i + len))}</mark>${escHtml(raw.slice(i + len))}`;
    }

    // ---------------------------------------------------------------
    // 25. Toast
    // ---------------------------------------------------------------
    const toastHost = document.createElement('div');
    toastHost.className = 'toast-host';
    toastHost.setAttribute('role', 'status');
    toastHost.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastHost);

    function showToast(message, opts) {
        const o = opts || {};
        const el = document.createElement('div');
        el.className = 'toast';
        el.innerHTML = `<i class="fas ${o.icon || 'fa-circle-check'}" aria-hidden="true"></i><span class="toast-msg"></span>`;
        el.querySelector('.toast-msg').textContent = message;
        let timer = null;
        const dismiss = () => {
            clearTimeout(timer);
            el.classList.remove('show');
            setTimeout(() => el.remove(), 260);
        };
        if (o.actionLabel) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'toast-action';
            btn.textContent = o.actionLabel;
            btn.addEventListener('click', () => { if (o.onAction) o.onAction(); dismiss(); });
            el.appendChild(btn);
        }
        toastHost.appendChild(el);
        while (toastHost.children.length > 3) toastHost.firstElementChild.remove();
        requestAnimationFrame(() => el.classList.add('show'));
        timer = setTimeout(dismiss, o.duration || 4200);
        return dismiss;
    }

    let suppressPlanToast = false;
    function notifyPlanChange(added, item) {
        if (suppressPlanToast) return;
        const z = tz().toast;
        const name = getLocalizedCardText(item).title;
        if (added) {
            showToast(fillTpl(z.added, { name }), { icon: 'fa-bookmark', actionLabel: z.view, onAction: openPlanDrawer });
        } else {
            showToast(fillTpl(z.removed, { name }), {
                icon: 'fa-trash-can', actionLabel: z.undo,
                onAction: () => { suppressPlanToast = true; togglePlanItem(item); suppressPlanToast = false; }
            });
        }
    }

    // ---------------------------------------------------------------
    // 26. Gambar tangguh: lazy-load + placeholder bila gambar gagal dimuat
    // ---------------------------------------------------------------
    function fallbackImageSrc(label) {
        const text = escHtml(String(label || 'Wisata Sampang').slice(0, 38));
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice">`
            + `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f1414"/><stop offset="1" stop-color="#1a1716"/></linearGradient></defs>`
            + `<rect width="640" height="400" fill="url(#g)"/>`
            + `<g stroke="#c8961e" stroke-width="3"><path d="M215 190c5-26 33-42 68-44l40 4 40-3c30-1 54 10 62 28l-8 28-44 8-40-6-44 12-52-10c-14-4-24-10-22-17z" fill="#ffffff22"/><circle cx="325" cy="178" r="9" fill="#ffffff"/></g>`
            + `<text x="320" y="288" text-anchor="middle" font-family="Georgia,serif" font-size="25" fill="#ffffff">${text}</text>`
            + `<text x="320" y="322" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" letter-spacing="4" fill="#c8961e">WISATA SAMPANG</text></svg>`;
        return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    }

    function applyImageFallback(img) {
        if (!img || img.dataset.fallback) return;
        img.dataset.fallback = '1';
        img.removeAttribute('srcset');
        img.src = fallbackImageSrc(img.alt);
        img.classList.add('img-fallback');
    }

    document.addEventListener('error', (e) => {
        const el = e.target;
        if (el && el.tagName === 'IMG' && el.getAttribute('src')) applyImageFallback(el);
    }, true);

    document.querySelectorAll('img').forEach(img => {
        if (!img.hasAttribute('loading') && !img.closest('.hero-editorial, header, .detail-image')) img.loading = 'lazy';
        img.decoding = 'async';
        if (img.getAttribute('src') && img.complete && img.naturalWidth === 0) applyImageFallback(img);
    });

    // ---------------------------------------------------------------
    // 27. Aksesibilitas: skip-link, fokus dialog, jebakan Tab
    // ---------------------------------------------------------------
    const mainTarget = document.querySelector('.detail-page') || document.querySelector('.hero-editorial');
    const skipLink = document.createElement('a');
    skipLink.className = 'skip-link';
    skipLink.href = '#main-content';
    if (mainTarget) {
        mainTarget.id = mainTarget.id === 'home' ? 'home' : 'main-content';
        mainTarget.setAttribute('tabindex', '-1');
        skipLink.setAttribute('href', `#${mainTarget.id}`);
        skipLink.addEventListener('click', (e) => {
            e.preventDefault();
            mainTarget.focus({ preventScroll: true });
            window.scrollTo({ top: Math.max(0, mainTarget.offsetTop - 74), behavior: reduceMotion ? 'auto' : 'smooth' });
        });
        document.body.insertBefore(skipLink, document.body.firstChild);
    }

    function focusableIn(root) {
        return Array.from(root.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
            .filter(el => el.offsetParent !== null || el === document.activeElement);
    }

    // Menjaga fokus tetap di dalam dialog yang terbuka & mengembalikannya saat ditutup
    function manageDialog(el, getInitialFocus) {
        let lastFocused = null;
        let wasOpen = el.classList.contains('open');
        new MutationObserver(() => {
            const open = el.classList.contains('open');
            if (open && !wasOpen) {
                lastFocused = document.activeElement;
                setTimeout(() => {
                    const target = (getInitialFocus && getInitialFocus()) || focusableIn(el)[0] || el;
                    if (target && target.focus) target.focus();
                }, 70);
            } else if (!open && wasOpen && lastFocused && lastFocused.focus) {
                lastFocused.focus();
            }
            wasOpen = open;
        }).observe(el, { attributes: true, attributeFilter: ['class'] });

        el.addEventListener('keydown', (e) => {
            if (e.key !== 'Tab' || !el.classList.contains('open')) return;
            const items = focusableIn(el);
            if (!items.length) return;
            const first = items[0];
            const last = items[items.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        });
    }

    const searchBoxEl = searchModal.querySelector('.search-modal-box');
    if (searchBoxEl) searchBoxEl.setAttribute('aria-modal', 'true');
    planDrawer.setAttribute('role', 'dialog');
    planDrawer.setAttribute('aria-modal', 'true');
    planDrawer.setAttribute('aria-labelledby', 'planDrawerTitle');
    manageDialog(searchModal, () => globalSearchInput);
    manageDialog(planDrawer, () => closePlanBtn);

    // ---------------------------------------------------------------
    // 28. Pencarian 2.0: pintasan keyboard, navigasi panah, terakhir dilihat
    // ---------------------------------------------------------------
    function getViewed() {
        try { const v = JSON.parse(localStorage.getItem(VIEWED_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; }
    }
    function pushViewed(path) {
        try {
            const list = [path].concat(getViewed().filter(p => p !== path)).slice(0, 8);
            localStorage.setItem(VIEWED_KEY, JSON.stringify(list));
        } catch (e) { /* abaikan */ }
    }
    if (isDetailPage && CATALOG.some(i => i.path === currentDetailPath)) pushViewed(currentDetailPath);

    const searchHint = document.createElement('div');
    searchHint.className = 'search-hint';
    if (searchBoxEl) searchBoxEl.appendChild(searchHint);

    if (globalSearchInput) {
        globalSearchInput.addEventListener('keydown', (e) => {
            const items = Array.from(globalSearchResults.querySelectorAll('.search-result-item'));
            if (!items.length) return;
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                let next = searchActiveIndex + (e.key === 'ArrowDown' ? 1 : -1);
                if (next >= items.length) next = 0;
                if (next < 0) next = items.length - 1;
                searchActiveIndex = next;
                items.forEach((el, i) => {
                    el.classList.toggle('active', i === next);
                    el.setAttribute('aria-selected', String(i === next));
                });
                items[next].scrollIntoView({ block: 'nearest' });
            } else if (e.key === 'Enter') {
                const target = items[searchActiveIndex >= 0 ? searchActiveIndex : 0];
                if (target) { e.preventDefault(); window.location.href = target.getAttribute('href'); }
            }
        });
    }

    document.addEventListener('keydown', (e) => {
        const tag = (e.target && e.target.tagName) || '';
        const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (e.target && e.target.isContentEditable);
        const combo = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
        const slash = e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey;
        if (combo || slash) {
            e.preventDefault();
            if (!searchModal.classList.contains('open')) openSearchModal();
        }
    });

    // ---------------------------------------------------------------
    // 29. Lightbox Pro: navigasi foto, keyboard, swipe, penghitung
    // ---------------------------------------------------------------
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item img'));
    const lightbox = { modal: null, idx: 0 };
    if (galleryItems.length > 0) {
        const modal = document.createElement('div');
        modal.className = 'lightbox-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.innerHTML = `
            <button type="button" class="lightbox-close" data-lb="close"><i class="fas fa-times"></i></button>
            <button type="button" class="lightbox-nav prev" data-lb="prev"><i class="fas fa-chevron-left"></i></button>
            <figure class="lightbox-figure">
                <img alt="">
                <figcaption><span class="lb-caption"></span><span class="lb-counter"></span></figcaption>
            </figure>
            <button type="button" class="lightbox-nav next" data-lb="next"><i class="fas fa-chevron-right"></i></button>
        `;
        document.body.appendChild(modal);
        lightbox.modal = modal;
        const lbImg = modal.querySelector('img');
        const lbCaption = modal.querySelector('.lb-caption');
        const lbCounter = modal.querySelector('.lb-counter');
        const multi = galleryItems.length > 1;
        modal.classList.toggle('single', !multi);

        function showPhoto(i) {
            lightbox.idx = (i + galleryItems.length) % galleryItems.length;
            const src = galleryItems[lightbox.idx];
            delete lbImg.dataset.fallback;
            lbImg.classList.remove('img-fallback');
            lbImg.src = src.dataset.fallback ? src.src : (src.currentSrc || src.src);
            lbImg.alt = src.alt || 'Galeri Wisata Sampang';
            lbCaption.textContent = src.alt || '';
            lbCounter.textContent = `${lightbox.idx + 1} / ${galleryItems.length}`;
        }
        const openPhoto = (i) => { showPhoto(i); modal.classList.add('open'); };
        const closePhoto = () => modal.classList.remove('open');

        galleryItems.forEach((img, i) => {
            img.setAttribute('tabindex', '0');
            img.setAttribute('role', 'button');
            img.addEventListener('click', () => openPhoto(i));
            img.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openPhoto(i); }
            });
        });

        modal.addEventListener('click', (e) => {
            const act = e.target.closest('[data-lb]');
            if (act) {
                const k = act.getAttribute('data-lb');
                if (k === 'close') closePhoto();
                else showPhoto(lightbox.idx + (k === 'next' ? 1 : -1));
            } else if (e.target === modal || e.target.classList.contains('lightbox-figure')) closePhoto();
        });

        document.addEventListener('keydown', (e) => {
            if (!modal.classList.contains('open')) return;
            const rtl = document.documentElement.dir === 'rtl';
            if (e.key === 'ArrowRight') showPhoto(lightbox.idx + (rtl ? -1 : 1));
            if (e.key === 'ArrowLeft') showPhoto(lightbox.idx + (rtl ? 1 : -1));
        });

        let touchX = null;
        modal.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
        modal.addEventListener('touchend', (e) => {
            if (touchX === null) return;
            const dx = e.changedTouches[0].clientX - touchX;
            touchX = null;
            if (Math.abs(dx) > 50) showPhoto(lightbox.idx + (dx < 0 ? 1 : -1));
        }, { passive: true });

        manageDialog(modal, () => modal.querySelector('.lightbox-close'));
    }

    // ---------------------------------------------------------------
    // 30. Halaman detail: petunjuk arah + navigasi antar-destinasi
    // ---------------------------------------------------------------
    const detailItem = isDetailPage ? CATALOG.find(i => i.path === currentDetailPath) : null;
    let directionsBtn = null;
    let pagerEl = null;
    if (detailItem) {
        const actionsBar = document.querySelector('.detail-actions');
        if (actionsBar) {
            const isFood = detailItem.group === 'Kuliner';
            const q = encodeURIComponent(`${detailItem.title} Sampang Madura`);
            directionsBtn = document.createElement('a');
            directionsBtn.className = 'detail-action-btn';
            directionsBtn.target = '_blank';
            directionsBtn.rel = 'noopener';
            directionsBtn.href = isFood
                ? `https://www.google.com/maps/search/?api=1&query=${q}`
                : `https://www.google.com/maps/dir/?api=1&destination=${q}`;
            directionsBtn.innerHTML = `<i class="fas ${isFood ? 'fa-utensils' : 'fa-diamond-turn-right'}"></i> <span></span>`;
            actionsBar.appendChild(directionsBtn);
        }

        const siblings = CATALOG.filter(i => i.group === detailItem.group);
        const pos = siblings.findIndex(i => i.path === detailItem.path);
        if (siblings.length > 1 && pos >= 0) {
            const prev = siblings[(pos - 1 + siblings.length) % siblings.length];
            const next = siblings[(pos + 1) % siblings.length];
            pagerEl = document.createElement('nav');
            pagerEl.className = 'detail-pager';
            pagerEl.innerHTML = `
                <a class="pager-link prev" href="../${prev.path}" rel="prev">
                    <span class="pager-dir"><i class="fas fa-arrow-left"></i> <em data-pager="prev"></em></span>
                    <strong data-pager-title="${prev.path}"></strong>
                </a>
                <a class="pager-link next" href="../${next.path}" rel="next">
                    <span class="pager-dir"><em data-pager="next"></em> <i class="fas fa-arrow-right"></i></span>
                    <strong data-pager-title="${next.path}"></strong>
                </a>`;
            const related = document.getElementById('relatedSection');
            const container = document.querySelector('.detail-page .container');
            if (related) related.parentNode.insertBefore(pagerEl, related);
            else if (container) container.appendChild(pagerEl);
        }
    }

    // ---------------------------------------------------------------
    // 31. Bagikan, WhatsApp, Cetak & Impor Rencana
    // ---------------------------------------------------------------
    const slugOf = (p) => p.split('/').pop().replace('.html', '');
    function planShareUrl(saved) {
        const base = new URL(`${pathPrefix}index.html`, window.location.href);
        base.hash = '';
        base.search = '';
        return `${base.toString()}?rencana=${saved.map(i => slugOf(i.path)).join(',')}`;
    }

    const shareRow = document.createElement('div');
    shareRow.className = 'plan-share-row';
    shareRow.innerHTML = `
        <button type="button" class="mini-btn" id="planShareBtn"><i class="fas fa-share-nodes"></i> <span></span></button>
        <a class="mini-btn" id="planWaBtn" target="_blank" rel="noopener" href="#"><i class="fab fa-whatsapp"></i> <span></span></a>
        <button type="button" class="mini-btn" id="planPrintBtn"><i class="fas fa-print"></i> <span></span></button>`;
    (function mountShareRow() {
        const footer = planDrawer.querySelector('.plan-drawer-footer');
        if (footer) footer.insertBefore(shareRow, footer.firstChild);
    })();

    const printHead = document.createElement('div');
    printHead.className = 'print-head print-only';
    planDrawer.insertBefore(printHead, planDrawer.firstChild);

    function paintShareRow() {
        const saved = getSavedPlan();
        shareRow.style.display = saved.length ? '' : 'none';
        if (!saved.length) return;
        const wa = document.getElementById('planWaBtn');
        const text = `${buildItineraryText(saved)}\n\n${planShareUrl(saved)}`;
        if (wa) wa.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
    }

    document.getElementById('planShareBtn').addEventListener('click', async () => {
        const saved = getSavedPlan();
        if (!saved.length) return;
        const url = planShareUrl(saved);
        const p = tz().plan;
        if (navigator.share) {
            try { await navigator.share({ title: p.shareTitle, text: buildItineraryText(saved), url }); return; } catch (err) { if (err && err.name === 'AbortError') return; }
        }
        try { await navigator.clipboard.writeText(url); showToast(tz().toast.linkCopied, { icon: 'fa-link' }); }
        catch (err) { window.prompt(p.shareTitle, url); }
    });

    document.getElementById('planPrintBtn').addEventListener('click', () => {
        const saved = getSavedPlan();
        if (!saved.length) return;
        planView = 'itinerary';
        syncPlanUI();
        printHead.innerHTML = `<strong>${escHtml(tz().plan.printHead)}</strong><span>${escHtml(new Date().toLocaleDateString(LOCALES[currentLang] || 'id-ID', { dateStyle: 'long' }))} · ${escHtml(planShareUrl(saved))}</span>`;
        document.body.classList.add('print-plan');
        setTimeout(() => window.print(), 150);
    });
    window.addEventListener('afterprint', () => document.body.classList.remove('print-plan'));

    // Impor rencana dari tautan (?rencana=slug1,slug2)
    let importSheet = null;
    (function setupImport() {
        if (isDetailPage) return;
        let param = null;
        try { param = new URLSearchParams(window.location.search).get('rencana'); } catch (e) { /* abaikan */ }
        if (!param) return;
        const items = [];
        param.split(',').slice(0, 30).forEach(slug => {
            const found = CATALOG.find(i => slugOf(i.path) === slug.trim().toLowerCase());
            if (found && !items.includes(found)) items.push(found);
        });
        try { window.history.replaceState(null, '', window.location.pathname + window.location.hash); } catch (e) { /* abaikan */ }
        if (!items.length) return;

        importSheet = document.createElement('div');
        importSheet.className = 'import-sheet';
        importSheet.setAttribute('role', 'dialog');
        importSheet.setAttribute('aria-live', 'polite');
        document.body.appendChild(importSheet);
        const render = () => {
            const p = tz().plan;
            importSheet.innerHTML = `
                <i class="fas fa-route import-icon" aria-hidden="true"></i>
                <div class="import-body">
                    <strong>${escHtml(p.importTitle)}</strong>
                    <p>${escHtml(fillTpl(p.importBody, { n: items.length }))}</p>
                    <small>${items.slice(0, 4).map(i => escHtml(getLocalizedCardText(i).title)).join(' • ')}${items.length > 4 ? ' …' : ''}</small>
                    <div class="import-actions">
                        <button type="button" class="mini-btn primary" data-imp="ok">${escHtml(p.importAccept)}</button>
                        <button type="button" class="mini-btn" data-imp="no">${escHtml(p.importDismiss)}</button>
                    </div>
                </div>`;
        };
        render();
        importSheet._render = render;
        requestAnimationFrame(() => importSheet.classList.add('show'));
        importSheet.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-imp]');
            if (!btn) return;
            if (btn.getAttribute('data-imp') === 'ok') {
                const merged = getSavedPlan();
                items.forEach(it => { if (!merged.some(m => m.path === it.path)) merged.push(it); });
                savePlan(merged);
                planView = 'itinerary';
                syncPlanUI();
                openPlanDrawer();
                showToast(fillTpl(tz().plan.imported, { n: items.length }), { icon: 'fa-circle-check' });
            }
            importSheet.classList.remove('show');
            setTimeout(() => { importSheet.remove(); importSheet = null; }, 300);
        });
    })();

    // ---------------------------------------------------------------
    // 32. Urutkan kartu (rekomendasi / rating / A–Z)
    // ---------------------------------------------------------------
    const sortControls = [];
    function setupSort(sectionId) {
        const section = document.getElementById(sectionId);
        if (!section) return;
        const cards = Array.from(section.querySelectorAll('.grid-item'));
        const host = section.querySelector('.filter-buttons');
        if (!host || cards.length < 2) return;
        const ratingOf = (card) => {
            const el = card.querySelector('.rating');
            const m = el && el.textContent.match(/[0-9]+(?:[.,][0-9]+)?/);
            return m ? parseFloat(m[0].replace(',', '.')) : null;
        };
        const hasRatings = cards.filter(c => ratingOf(c) !== null).length >= cards.length / 2;
        const wrap = document.createElement('label');
        wrap.className = 'sort-wrap';
        wrap.innerHTML = `<span class="sort-label"></span><select class="sort-select"></select>`;
        host.appendChild(wrap);
        const select = wrap.querySelector('select');
        const ctrl = { select, label: wrap.querySelector('.sort-label'), hasRatings };
        sortControls.push(ctrl);

        select.addEventListener('change', () => {
            const mode = select.value;
            if (mode === 'default') { cards.forEach(c => { c.style.order = ''; }); return; }
            const sorted = cards.slice().sort((a, b) => {
                if (mode === 'rating') return (ratingOf(b) ?? -1) - (ratingOf(a) ?? -1);
                const ta = (a.querySelector('h3') || a).textContent.trim();
                const tb = (b.querySelector('h3') || b).textContent.trim();
                return ta.localeCompare(tb, LOCALES[currentLang] || 'id');
            });
            sorted.forEach((c, i) => { c.style.order = String(i); });
        });
    }
    ['wisata', 'kuliner', 'sejarah'].forEach(setupSort);

    // ---------------------------------------------------------------
    // 33. PWA: service worker, status offline, banner pasang aplikasi
    // ---------------------------------------------------------------
    let deferredInstall = null;
    let installBanner = null;

    function installDismissedRecently() {
        try { const t = Number(localStorage.getItem(INSTALL_DISMISS_KEY) || 0); return t && Date.now() - t < 14 * 24 * 3600 * 1000; } catch (e) { return false; }
    }

    function removeInstallBanner() {
        if (!installBanner) return;
        installBanner.classList.remove('show');
        const el = installBanner;
        installBanner = null;
        setTimeout(() => el.remove(), 300);
    }

    function renderInstallBanner() {
        if (!installBanner) return;
        const z = tz().install;
        installBanner.innerHTML = `
            <img src="${pathPrefix}assets/icons/icon-192.png" alt="" width="44" height="44">
            <div class="install-text"><strong>${escHtml(z.title)}</strong><span>${escHtml(z.body)}</span></div>
            <div class="install-actions">
                <button type="button" class="mini-btn primary" data-inst="yes">${escHtml(z.install)}</button>
                <button type="button" class="mini-btn" data-inst="no">${escHtml(z.later)}</button>
            </div>`;
    }

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstall = e;
        if (installDismissedRecently() || installBanner) return;
        setTimeout(() => {
            if (!deferredInstall || installBanner) return;
            installBanner = document.createElement('div');
            installBanner.className = 'install-banner';
            installBanner.setAttribute('role', 'dialog');
            installBanner.setAttribute('aria-label', tz().install.title);
            document.body.appendChild(installBanner);
            renderInstallBanner();
            installBanner.addEventListener('click', async (ev) => {
                const btn = ev.target.closest('[data-inst]');
                if (!btn) return;
                if (btn.getAttribute('data-inst') === 'yes' && deferredInstall) {
                    deferredInstall.prompt();
                    try { await deferredInstall.userChoice; } catch (err) { /* abaikan */ }
                    deferredInstall = null;
                } else {
                    try { localStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now())); } catch (err) { /* abaikan */ }
                }
                removeInstallBanner();
            });
            requestAnimationFrame(() => installBanner && installBanner.classList.add('show'));
        }, 6000);
    });

    window.addEventListener('appinstalled', () => {
        deferredInstall = null;
        removeInstallBanner();
        showToast(tz().install.installed, { icon: 'fa-mobile-screen-button' });
    });

    window.addEventListener('offline', () => showToast(tz().toast.offline, { icon: 'fa-wifi', duration: 6000 }));
    window.addEventListener('online', () => {
        showToast(tz().toast.online, { icon: 'fa-wifi' });
        if (weatherCard && weatherState.status === 'error') loadWeather(true);
    });

    if ('serviceWorker' in navigator && /^https?:$/.test(window.location.protocol)) {
        const hadController = Boolean(navigator.serviceWorker.controller);
        window.addEventListener('load', () => {
            navigator.serviceWorker.register(`${pathPrefix}sw.js`).then(reg => {
                reg.addEventListener('updatefound', () => {
                    const worker = reg.installing;
                    if (!worker) return;
                    worker.addEventListener('statechange', () => {
                        if (worker.state === 'installed' && navigator.serviceWorker.controller) {
                            showToast(tz().toast.updateAvail, {
                                icon: 'fa-rotate', duration: 15000, actionLabel: tz().toast.reload,
                                onAction: () => worker.postMessage('SKIP_WAITING')
                            });
                        }
                    });
                });
            }).catch(() => { /* SW opsional */ });
        });
        let reloading = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
            if (!hadController || reloading) return;
            reloading = true;
            window.location.reload();
        });
    }

    // ---------------------------------------------------------------
    // 34. Terapkan bahasa untuk elemen gelombang 2 (dipanggil dari applyExtraLanguage)
    // ---------------------------------------------------------------
    function applyWave2Language() {
        const z = tz();
        skipLink.textContent = z.skip;
        searchHint.textContent = z.search.hint;
        if (openSearchBtn) { openSearchBtn.title = z.search.open; }

        if (lightbox.modal) {
            const q = (sel, label) => { const el = lightbox.modal.querySelector(sel); if (el) el.setAttribute('aria-label', label); };
            q('[data-lb="close"]', z.lightbox.close);
            q('[data-lb="prev"]', z.lightbox.prev);
            q('[data-lb="next"]', z.lightbox.next);
            lightbox.modal.setAttribute('aria-label', z.lightbox.zoom);
        }
        galleryItems.forEach(img => img.setAttribute('aria-label', `${z.lightbox.zoom}: ${img.alt || ''}`));

        if (detailItem) {
            if (directionsBtn) directionsBtn.querySelector('span').textContent = detailItem.group === 'Kuliner' ? z.detail.findFood : z.detail.directions;
            if (pagerEl) {
                pagerEl.setAttribute('aria-label', z.detail.pagerLabel);
                pagerEl.querySelector('[data-pager="prev"]').textContent = z.detail.prev;
                pagerEl.querySelector('[data-pager="next"]').textContent = z.detail.next;
                pagerEl.querySelectorAll('[data-pager-title]').forEach(el => {
                    const item = byPath(el.getAttribute('data-pager-title'));
                    if (item) el.textContent = getLocalizedCardText(item).title;
                });
            }
        }

        const setShare = (id, label) => { const s = document.querySelector(`#${id} span`); if (s) s.textContent = label; };
        setShare('planShareBtn', z.plan.share);
        setShare('planWaBtn', z.plan.whatsapp);
        setShare('planPrintBtn', z.plan.print);
        paintShareRow();

        sortControls.forEach(c => {
            c.label.textContent = z.sort.label;
            const current = c.select.value || 'default';
            c.select.innerHTML = `<option value="default">${z.sort.def}</option>`
                + (c.hasRatings ? `<option value="rating">${z.sort.rating}</option>` : '')
                + `<option value="az">${z.sort.az}</option>`;
            c.select.value = Array.from(c.select.options).some(o => o.value === current) ? current : 'default';
        });

        if (installBanner) renderInstallBanner();
        if (importSheet && importSheet._render) importSheet._render();
        applyDetailProLanguage();
    }

    // ---------------------------------------------------------------
    // 37. DETAIL PRO: hero sinematik, kartu info, dengarkan (TTS),
    //     tips berkunjung, peta, galeri bento, reveal, bar aksi mobile
    // ---------------------------------------------------------------
    var DP = null;
    (function initDetailPro() {
        if (!isDetailPage || !detailItem) return;
        const section = document.querySelector('.detail-page');
        const container = section && section.querySelector('.container');
        const header = document.querySelector('.detail-header');
        const breadcrumb = document.getElementById('detailBreadcrumb');
        const content = document.querySelector('.detail-content');
        const info = document.querySelector('.detail-info');
        const meta = document.querySelector('.detail-meta');
        const mainImg = document.querySelector('.detail-image img');
        const gallery = document.querySelector('.detail-gallery');
        if (!section || !container || !header || !content || !info) return;

        const I18N = {
            id: {
                scroll: 'Gulir', read: (n) => `${n} menit baca`, listen: 'Dengarkan', stop: 'Berhenti',
                facts: 'Info Singkat', map: 'Lokasi di Peta', openMap: 'Buka di Google Maps',
                ratingLabel: 'Rating Pengunjung', of5: 'dari 5', tipsEyebrow: 'Sebelum Berangkat', share: 'Bagikan',
                copied: 'Tautan disalin', photos: (n) => `${n} foto`, save: 'Simpan', saved: 'Tersimpan', dir: 'Rute', food: 'Cari',
                tipsTitle: { Wisata: 'Tips Berkunjung', Kuliner: 'Tips Menikmati', Sejarah: 'Etika Berkunjung' },
                tips: {
                    Wisata: [['Waktu Terbaik', 'Datang pagi (07.00–10.00) atau sore menjelang senja untuk cuaca sejuk dan cahaya foto terbaik.'], ['Pakaian Nyaman', 'Kenakan pakaian ringan, alas kaki anti-selip, topi, dan tabir surya.'], ['Siapkan Tunai', 'Tiket, parkir, dan warung sekitar umumnya lebih mudah dibayar tunai.'], ['Jaga Kebersihan', 'Bawa pulang sampahmu dan hormati warga serta aturan setempat.']],
                    Kuliner: [['Hindari Jam Ramai', 'Datang sebelum jam makan siang (11.00) atau sore agar tidak antre panjang.'], ['Level Pedas', 'Sambal khas Madura cukup pedas; minta dipisah bila kurang suka pedas.'], ['Pilih yang Lokal', 'Warung lokal yang ramai pembeli biasanya pertanda rasa yang otentik.'], ['Untuk Oleh-Oleh', 'Tanyakan versi bungkus atau kemasan untuk dibawa pulang.']],
                    Sejarah: [['Pakaian Sopan', 'Kenakan pakaian tertutup dan sopan, terutama di area makam dan masjid.'], ['Jaga Ketenangan', 'Hormati peziarah dengan menjaga suara dan tidak mengganggu ibadah.'], ['Izin Memotret', 'Tanyakan juru kunci atau pengelola sebelum memotret area tertentu.'], ['Dengar Kisahnya', 'Juru kunci atau pemandu lokal bisa menceritakan sejarah yang tak tertulis.']]
                }
            },
            en: {
                scroll: 'Scroll', read: (n) => `${n} min read`, listen: 'Listen', stop: 'Stop',
                facts: 'Quick Facts', map: 'On the Map', openMap: 'Open in Google Maps',
                ratingLabel: 'Visitor Rating', of5: 'out of 5', tipsEyebrow: 'Before You Go', share: 'Share',
                copied: 'Link copied', photos: (n) => `${n} photos`, save: 'Save', saved: 'Saved', dir: 'Route', food: 'Find',
                tipsTitle: { Wisata: 'Visiting Tips', Kuliner: 'Tasting Tips', Sejarah: 'Visitor Etiquette' },
                tips: {
                    Wisata: [['Best Time', 'Come in the morning (7–10 AM) or late afternoon for cooler weather and the best light.'], ['Dress Comfortably', 'Wear light clothes, non-slip footwear, a hat, and sunscreen.'], ['Bring Cash', 'Tickets, parking, and nearby stalls are usually easier to pay in cash.'], ['Keep It Clean', 'Take your trash home and respect locals and local rules.']],
                    Kuliner: [['Avoid Peak Hours', 'Arrive before lunch (11 AM) or in the afternoon to skip long queues.'], ['Spice Level', 'Madurese sambal is quite hot; ask for it on the side if you prefer mild.'], ['Go Local', 'A busy local stall is usually a sign of authentic flavor.'], ['Take Some Home', 'Ask for a packed or boxed version to bring home as a souvenir.']],
                    Sejarah: [['Dress Modestly', 'Wear modest, covered clothing, especially at tombs and mosques.'], ['Keep Quiet', 'Respect pilgrims by keeping your voice down and not disturbing prayers.'], ['Ask Before Photos', 'Check with the caretaker before photographing certain areas.'], ['Hear the Stories', 'Caretakers and local guides share history you won’t find in books.']]
                }
            },
            ar: {
                scroll: 'مرّر', read: (n) => `${n} دقائق قراءة`, listen: 'استمع', stop: 'إيقاف',
                facts: 'معلومات سريعة', map: 'على الخريطة', openMap: 'افتح في خرائط جوجل',
                ratingLabel: 'تقييم الزوار', of5: 'من 5', tipsEyebrow: 'قبل أن تذهب', share: 'مشاركة',
                copied: 'تم نسخ الرابط', photos: (n) => `${n} صور`, save: 'حفظ', saved: 'محفوظ', dir: 'الطريق', food: 'بحث',
                tipsTitle: { Wisata: 'نصائح الزيارة', Kuliner: 'نصائح التذوق', Sejarah: 'آداب الزيارة' },
                tips: {
                    Wisata: [['أفضل وقت', 'تعال صباحًا (7–10) أو قبيل الغروب لطقس ألطف وأجمل إضاءة للصور.'], ['ملابس مريحة', 'ارتدِ ملابس خفيفة وحذاءً مانعًا للانزلاق وقبعة وواقي شمس.'], ['احمل نقودًا', 'التذاكر والمواقف والأكشاك القريبة تُدفع غالبًا نقدًا.'], ['حافظ على النظافة', 'خذ نفاياتك معك واحترم السكان والقواعد المحلية.']],
                    Kuliner: [['تجنّب الزحام', 'تعال قبل الغداء (11) أو بعد الظهر لتجنب الطوابير الطويلة.'], ['درجة الحرارة', 'السامبال المادوري حار؛ اطلبه منفصلًا إن كنت لا تحب الحار.'], ['اختر المحلي', 'الكشك المحلي المزدحم علامة غالبًا على الطعم الأصيل.'], ['هدية للأهل', 'اسأل عن نسخة مغلّفة لتأخذها معك.']],
                    Sejarah: [['لباس محتشم', 'ارتدِ ملابس محتشمة خاصة في المقابر والمساجد.'], ['الهدوء', 'احترم الزوار بخفض صوتك وعدم إزعاج المصلين.'], ['استأذن للتصوير', 'اسأل القائم على المكان قبل تصوير بعض المناطق.'], ['استمع للحكايات', 'القائمون والمرشدون المحليون يروون تاريخًا غير مكتوب.']]
                }
            },
            zh: {
                scroll: '向下', read: (n) => `阅读约 ${n} 分钟`, listen: '朗读', stop: '停止',
                facts: '速览信息', map: '地图位置', openMap: '在 Google 地图中打开',
                ratingLabel: '游客评分', of5: '满分 5', tipsEyebrow: '出发之前', share: '分享',
                copied: '链接已复制', photos: (n) => `${n} 张照片`, save: '收藏', saved: '已收藏', dir: '路线', food: '查找',
                tipsTitle: { Wisata: '游览贴士', Kuliner: '品尝贴士', Sejarah: '参观礼仪' },
                tips: {
                    Wisata: [['最佳时间', '早上（7–10点）或傍晚前往，天气凉爽，光线最适合拍照。'], ['穿着舒适', '穿轻便衣物和防滑鞋，戴帽子并涂防晒霜。'], ['备好现金', '门票、停车和周边小摊通常使用现金更方便。'], ['保持清洁', '带走垃圾，尊重当地居民和规定。']],
                    Kuliner: [['避开高峰', '午饭前（11点）或下午前往，避免长时间排队。'], ['辣度提醒', '马都拉辣酱较辣，不吃辣可要求分开放。'], ['选择本地店', '顾客多的本地小店通常味道更地道。'], ['打包带走', '可询问打包或盒装，作为伴手礼。']],
                    Sejarah: [['衣着得体', '请穿着端庄，尤其是在陵墓和清真寺区域。'], ['保持安静', '尊重朝拜者，轻声细语，不打扰礼拜。'], ['拍照先问', '在某些区域拍照前请先征得管理人同意。'], ['聆听故事', '守墓人和当地向导会讲述书本之外的历史。']]
                }
            },
            mad: {
                scroll: 'Gulir', read: (n) => `${n} mènit bâca`, listen: 'Dhingngaghi', stop: 'Ambu',
                facts: 'Info Singkat', map: 'Kennengngan è Pèta', openMap: 'Bukka’ è Google Maps',
                ratingLabel: 'Rating Pengunjung', of5: 'dâri 5', tipsEyebrow: 'Sabellunna Mangkat', share: 'Bâgi',
                copied: 'Tautan èsalin', photos: (n) => `${n} foto`, save: 'Sèmpen', saved: 'Tarsèmpen', dir: 'Jhâlân', food: 'Sarè',
                tipsTitle: { Wisata: 'Tips Èntar', Kuliner: 'Tips Nyicipi', Sejarah: 'Etika Èntar' },
                tips: {
                    Wisata: [['Bâkto Palèng Bhâghus', 'Dâteng lagghu (07.00–10.00) otabâ sorè kaangghuy hawa sejjuk bân cahya foto palèng bhâghus.'], ['Kalambhi Nyaman', 'Angghuy kalambhi tèpès, sandhal sè ta’ lècèn, topi, bân tabir surya.'], ['Siyapaghi Pèssè Tunai', 'Tiket, parkir, bân bârung sakètar lebbi ghâmpang èbâjâr tunai.'], ['Jâgâ Kabersèyan', 'Ghibâ molè sampana bân hormati atoran warga setempat.']],
                    Kuliner: [['Èndhâri Jhâm Rammè', 'Dâteng sabellunna jhâm ngakan sèyang (11.00) sopajâ ta’ antre lanjhâng.'], ['Tingkat Peddhis', 'Sambhâl khas Madhurâ cokop peddhis; mènta èpèsa bilâ ta’ kowat peddhis.'], ['Pèlè Bârung Lokal', 'Bârung lokal sè rammè biasana tandhâ rassa otèntik.'], ['Kaangghuy Olè-Olè', 'Tanyaaghi versi bhungkos kaangghuy èghibâ molè.']],
                    Sejarah: [['Kalambhi Sopan', 'Angghuy kalambhi sè totop bân sopan, otamana è makam bân masjid.'], ['Jâgâ Katenangan', 'Hormati peziarah kalabân ajâgâ sowara.'], ['Èdhi Mèlo Foto', 'Tanyaaghi ka juru konci sabellunna motrèt kennengngan tertentu.'], ['Dhingngaghi Caretana', 'Juru konci bisa nyarètaaghi sajhârâ sè ta’ tatolès è buku.']]
                }
            }
        };
        const TIP_ICONS = {
            Wisata: ['fa-sun', 'fa-shirt', 'fa-wallet', 'fa-leaf'],
            Kuliner: ['fa-clock', 'fa-pepper-hot', 'fa-store', 'fa-bag-shopping'],
            Sejarah: ['fa-user-shield', 'fa-volume-xmark', 'fa-camera', 'fa-book-open']
        };
        const GROUP_ICON = { Wisata: 'fa-umbrella-beach', Kuliner: 'fa-utensils', Sejarah: 'fa-landmark' };
        const group = detailItem.group;
        const heroSrc = (mainImg && (mainImg.getAttribute('src') || mainImg.src)) || imgSrc(detailItem.img);

        section.classList.add('dp-pro');
        if (!container.id) container.id = 'dpMain';

        // ---- Hero sinematik ----
        const hero = document.createElement('div');
        hero.className = 'dp-hero';
        hero.innerHTML = `
            <div class="dp-hero-bg" aria-hidden="true"><div class="dp-hero-img"></div></div>
            <div class="dp-hero-shade" aria-hidden="true"></div>
            <div class="container dp-hero-inner">
                <div class="dp-hero-badges">
                    <span class="dp-badge dp-badge-group"><i class="fas ${GROUP_ICON[group] || 'fa-map'}"></i> <span data-dp="group"></span></span>
                    <span class="dp-badge dp-badge-tag" data-dp="tag"></span>
                </div>
            </div>
            <a href="#${container.id}" class="dp-scroll-cue"><span data-dp="scroll"></span><i class="fas fa-chevron-down"></i></a>`;
        const heroImgEl = hero.querySelector('.dp-hero-img');
        heroImgEl.style.backgroundImage = `url("${String(heroSrc).replace(/"/g, '%22')}")`;
        const probe = new Image();
        probe.onerror = () => hero.classList.add('dp-hero--noimg');
        probe.src = heroSrc;

        const heroInner = hero.querySelector('.dp-hero-inner');
        if (breadcrumb) heroInner.insertBefore(breadcrumb, heroInner.firstChild);
        heroInner.appendChild(header);
        const chips = document.createElement('div');
        chips.className = 'dp-chips';
        const actionsBar = header.querySelector('.detail-actions');
        if (actionsBar) header.insertBefore(chips, actionsBar); else header.appendChild(chips);
        section.insertBefore(hero, container);

        // Parallax halus
        const heroBg = hero.querySelector('.dp-hero-bg');
        if (!reduceMotion) {
            let ticking = false;
            const onScroll = () => {
                ticking = false;
                const y = window.scrollY;
                if (y > hero.offsetHeight + 100) return;
                heroBg.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
                heroInner.style.opacity = String(Math.max(0, 1 - y / (hero.offsetHeight * 0.9)));
            };
            window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
        }

        // ---- Artikel: waktu baca + dengarkan ----
        info.classList.add('dp-article');
        const h2 = info.querySelector('h2');
        const bar = document.createElement('div');
        bar.className = 'dp-article-bar';
        bar.innerHTML = `
            <span class="dp-readtime"><i class="far fa-clock"></i> <span data-dp="readtime"></span></span>
            <button type="button" class="dp-listen-btn" data-dp-listen><i class="fas fa-volume-high"></i> <span data-dp="listen"></span><span class="dp-eq" aria-hidden="true"><i></i><i></i><i></i></span></button>`;
        if (h2) h2.insertAdjacentElement('afterend', bar); else info.insertBefore(bar, info.firstChild);

        const synth = window.speechSynthesis;
        const listenBtn = bar.querySelector('[data-dp-listen]');
        let speaking = false;
        function stopSpeech() {
            if (synth) synth.cancel();
            speaking = false;
            paintListen();
        }
        function paintListen() {
            const L = I18N[currentLang] || I18N.id;
            listenBtn.classList.toggle('is-playing', speaking);
            listenBtn.querySelector('i').className = speaking ? 'fas fa-stop' : 'fas fa-volume-high';
            listenBtn.querySelector('[data-dp="listen"]').textContent = speaking ? L.stop : L.listen;
            info.classList.toggle('dp-reading', speaking);
        }
        if (!synth || typeof SpeechSynthesisUtterance === 'undefined') {
            listenBtn.hidden = true;
        } else {
            listenBtn.addEventListener('click', () => {
                if (speaking) { stopSpeech(); return; }
                const h1 = header.querySelector('h1');
                const sub = header.querySelector('p');
                const parts = [h1 && h1.textContent, sub && sub.textContent]
                    .concat(Array.from(info.querySelectorAll('p')).map(p => p.textContent))
                    .filter(Boolean).join('. ');
                const chunks = parts.match(/[^.!?。！？]+[.!?。！？]*/g) || [parts];
                const langCode = { id: 'id-ID', en: 'en-US', ar: 'ar-SA', zh: 'zh-CN' }[currentLang] || 'id-ID';
                const voice = (synth.getVoices() || []).find(v => v.lang && v.lang.toLowerCase().startsWith(langCode.slice(0, 2)));
                synth.cancel();
                chunks.forEach((txt, i) => {
                    const u = new SpeechSynthesisUtterance(txt.trim());
                    u.lang = langCode;
                    if (voice) u.voice = voice;
                    u.rate = 1;
                    if (i === chunks.length - 1) u.onend = () => { speaking = false; paintListen(); };
                    u.onerror = () => { speaking = false; paintListen(); };
                    synth.speak(u);
                });
                speaking = true;
                paintListen();
            });
            window.addEventListener('pagehide', () => synth.cancel());
        }

        // ---- Sidebar: skor, info singkat, peta ----
        const aside = document.createElement('aside');
        aside.className = 'dp-aside';
        const mapQuery = encodeURIComponent(`${detailItem.title}, Sampang, Madura`);
        const mapHref = directionsBtn ? directionsBtn.href : `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
        aside.innerHTML = `
            <div class="dp-card dp-score" data-dp="score"></div>
            <div class="dp-card dp-facts"><h3 class="dp-card-title"><i class="fas fa-circle-info"></i> <span data-dp="facts"></span></h3></div>
            <div class="dp-card dp-map">
                <h3 class="dp-card-title"><i class="fas fa-map-location-dot"></i> <span data-dp="map"></span></h3>
                <div class="dp-map-frame"><iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="${escHtml(detailItem.title)}" src="https://maps.google.com/maps?q=${mapQuery}&z=13&output=embed"></iframe></div>
                <a class="dp-map-link" href="${mapHref}" target="_blank" rel="noopener"><span data-dp="openMap"></span> <i class="fas fa-arrow-up-right-from-square"></i></a>
            </div>`;
        if (meta) aside.querySelector('.dp-facts').appendChild(meta);
        content.appendChild(aside);

        // ---- Tips berkunjung ----
        const tips = document.createElement('div');
        tips.className = 'dp-tips';
        tips.innerHTML = `
            <div class="dp-section-head"><span class="dp-eyebrow" data-dp="tipsEyebrow"></span><h2 data-dp="tipsTitle"></h2></div>
            <div class="dp-tips-grid">
                ${(TIP_ICONS[group] || TIP_ICONS.Wisata).map((ic, i) => `
                    <div class="dp-tip">
                        <span class="dp-tip-num">0${i + 1}</span>
                        <span class="dp-tip-icon"><i class="fas ${ic}"></i></span>
                        <h3 data-dp-tip-title="${i}"></h3>
                        <div class="dp-tip-text" data-dp-tip-text="${i}"></div>
                    </div>`).join('')}
            </div>`;
        content.insertAdjacentElement('afterend', tips);

        // ---- Galeri bento ----
        let galCount = null;
        if (gallery) {
            const items = gallery.querySelectorAll('.gallery-item');
            items.forEach(it => {
                const z = document.createElement('span');
                z.className = 'dp-gal-zoom';
                z.setAttribute('aria-hidden', 'true');
                z.innerHTML = '<i class="fas fa-expand"></i>';
                it.appendChild(z);
            });
            const gh2 = gallery.querySelector('h2');
            if (gh2) {
                const head = document.createElement('div');
                head.className = 'dp-gallery-head';
                gh2.parentNode.insertBefore(head, gh2);
                head.appendChild(gh2);
                galCount = document.createElement('span');
                galCount.className = 'dp-gal-count';
                galCount.dataset.n = String(items.length);
                head.appendChild(galCount);
            }
        }

        // ---- Reveal saat scroll ----
        if ('IntersectionObserver' in window && !reduceMotion) {
            const targets = Array.from(document.querySelectorAll('.dp-article, .dp-aside .dp-card, .dp-tips .dp-section-head, .dp-tip, .detail-gallery .dp-gallery-head, .detail-gallery .gallery-item, .detail-pager, .related-section'));
            const io = new IntersectionObserver((entries) => {
                entries.forEach(en => {
                    if (en.isIntersecting) { en.target.classList.add('dp-in'); io.unobserve(en.target); }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
            targets.forEach(el => {
                const sibs = el.parentNode ? Array.from(el.parentNode.children) : [];
                el.classList.add('dp-reveal');
                el.style.setProperty('--dp-delay', `${Math.max(0, sibs.indexOf(el)) % 4 * 90}ms`);
                io.observe(el);
            });
        }

        // ---- Bar aksi mobile ----
        const mbar = document.createElement('div');
        mbar.className = 'dp-mobile-bar';
        mbar.innerHTML = `
            <button type="button" data-dpm="save"><i class="far fa-bookmark"></i><span></span></button>
            <a data-dpm="dir" href="${mapHref}" target="_blank" rel="noopener"><i class="fas ${group === 'Kuliner' ? 'fa-utensils' : 'fa-diamond-turn-right'}"></i><span></span></a>
            <button type="button" data-dpm="share"><i class="fas fa-share-nodes"></i><span></span></button>`;
        document.body.appendChild(mbar);
        const mSave = mbar.querySelector('[data-dpm="save"]');
        const paintMobileSave = () => {
            const L = I18N[currentLang] || I18N.id;
            const s = isSaved(detailItem.path);
            mSave.classList.toggle('saved', s);
            mSave.querySelector('i').className = s ? 'fas fa-bookmark' : 'far fa-bookmark';
            mSave.querySelector('span').textContent = s ? L.saved : L.save;
        };
        mSave.addEventListener('click', () => { togglePlanItem(detailItem); paintMobileSave(); });
        const deskSave = document.getElementById('detailSaveBtn');
        if (deskSave && 'MutationObserver' in window) new MutationObserver(paintMobileSave).observe(deskSave, { attributes: true, attributeFilter: ['class'] });
        mbar.querySelector('[data-dpm="share"]').addEventListener('click', async () => {
            const L = I18N[currentLang] || I18N.id;
            const h1 = header.querySelector('h1');
            const title = `${h1 ? h1.textContent : detailItem.title} - Wisata Sampang`;
            if (navigator.share) {
                try { await navigator.share({ title, url: window.location.href }); return; } catch (err) { if (err && err.name === 'AbortError') return; }
            }
            try { if (navigator.clipboard) await navigator.clipboard.writeText(window.location.href); } catch (e) { /* abaikan */ }
            showToast(L.copied, { icon: 'fa-link' });
        });
        const toggleBar = () => {
            const on = window.scrollY > hero.offsetHeight * 0.75;
            mbar.classList.toggle('show', on);
            document.body.classList.toggle('dp-bar-on', on);
        };
        window.addEventListener('scroll', toggleBar, { passive: true });
        toggleBar();

        DP = { I18N, group, hero, header, info, chips, aside, tips, galCount, mbar, paintMobileSave, stopSpeech, isSpeaking: () => speaking, paintListen };
    })();

    function starsHTML(v) {
        let html = '';
        for (let i = 1; i <= 5; i++) {
            if (v >= i - 0.25) html += '<i class="fas fa-star"></i>';
            else if (v >= i - 0.75) html += '<i class="fas fa-star-half-stroke"></i>';
            else html += '<i class="far fa-star"></i>';
        }
        return html;
    }

    function splitMeta(text) {
        const m = String(text).match(/^([^:：]+)[:：]\s*(.+)$/);
        return m ? { label: m[1].trim(), value: m[2].trim() } : { label: '', value: String(text).trim() };
    }

    function applyDetailProLanguage() {
        if (!DP) return;
        const L = DP.I18N[currentLang] || DP.I18N.id;
        const t = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
        const set = (key, val) => document.querySelectorAll(`[data-dp="${key}"]`).forEach(el => { el.textContent = val; });
        if (DP.isSpeaking()) DP.stopSpeech(); else DP.paintListen();

        const loc = getLocalizedCardText(detailItem);
        set('group', (t.groups && t.groups[DP.group]) || DP.group);
        set('tag', loc.cat || detailItem.tag);
        set('scroll', L.scroll);
        set('facts', L.facts);
        set('map', L.map);
        set('openMap', L.openMap);
        set('tipsEyebrow', L.tipsEyebrow);
        set('tipsTitle', L.tipsTitle[DP.group] || L.tipsTitle.Wisata);
        (L.tips[DP.group] || L.tips.Wisata).forEach((tip, i) => {
            const h = DP.tips.querySelector(`[data-dp-tip-title="${i}"]`);
            const p = DP.tips.querySelector(`[data-dp-tip-text="${i}"]`);
            if (h) h.textContent = tip[0];
            if (p) p.textContent = tip[1];
        });
        if (DP.galCount) DP.galCount.textContent = L.photos(DP.galCount.dataset.n);

        // Waktu baca
        const txt = Array.from(DP.info.querySelectorAll('p')).map(p => p.textContent).join(' ');
        const mins = currentLang === 'zh'
            ? Math.max(1, Math.round(txt.replace(/\s/g, '').length / 400))
            : Math.max(1, Math.round(txt.split(/\s+/).filter(Boolean).length / 200));
        set('readtime', L.read(mins));

        // Info singkat: pecah label / nilai + chip hero
        const chipHTML = [];
        let historyMeta = null;
        document.querySelectorAll('.detail-meta-item').forEach(el => {
            const icon = el.querySelector('i');
            const iconClass = icon ? icon.className : 'fas fa-info-circle';
            let parts;
            if (el.querySelector('.dp-meta-txt')) {
                parts = { label: el.querySelector('small').textContent, value: el.querySelector('strong').textContent };
            } else {
                parts = splitMeta(el.textContent);
                el.innerHTML = `<i class="${iconClass}"></i><span class="dp-meta-txt"><small>${escHtml(parts.label)}</small><strong>${escHtml(parts.value)}</strong></span>`;
            }
            if (/fa-history|fa-clock-rotate-left/.test(iconClass)) historyMeta = { iconClass, ...parts };
            if (!/fa-tag/.test(iconClass)) chipHTML.push(`<span class="dp-chip"><i class="${iconClass}"></i>${escHtml(parts.value)}</span>`);
        });
        DP.chips.innerHTML = chipHTML.join('');

        // Kartu skor
        const scoreEl = DP.aside.querySelector('[data-dp="score"]');
        const ratingMeta = ORIG_DETAIL && ORIG_DETAIL.metas.find(m => /fa-star/.test(m.iconClass));
        const rv = ratingMeta && ratingMeta.text.match(/(\d+(?:[.,]\d+)?)\s*\/\s*5/);
        if (rv) {
            const v = parseFloat(rv[1].replace(',', '.'));
            scoreEl.className = 'dp-card dp-score';
            scoreEl.innerHTML = `
                <div class="dp-score-num">${v.toFixed(1)}</div>
                <div class="dp-score-side">
                    <div class="dp-stars" aria-hidden="true">${starsHTML(v)}</div>
                    <div class="dp-score-label">${escHtml(L.ratingLabel)} · ${escHtml(L.of5)}</div>
                </div>
                <div class="dp-score-bar"><span style="width:${(v / 5) * 100}%"></span></div>`;
        } else {
            scoreEl.className = 'dp-card dp-score dp-score--alt';
            const hm = historyMeta || { iconClass: `fas ${DP.group === 'Sejarah' ? 'fa-landmark' : 'fa-map'}`, label: (t.groups && t.groups[DP.group]) || DP.group, value: loc.cat || detailItem.tag };
            scoreEl.innerHTML = `
                <span class="dp-score-icon"><i class="${hm.iconClass}"></i></span>
                <div class="dp-score-side">
                    <div class="dp-score-label">${escHtml(hm.label)}</div>
                    <div class="dp-score-value">${escHtml(hm.value)}</div>
                </div>`;
        }

        // Bar mobile
        const dirSpan = DP.mbar.querySelector('[data-dpm="dir"] span');
        if (dirSpan) dirSpan.textContent = DP.group === 'Kuliner' ? L.food : L.dir;
        const shareSpan = DP.mbar.querySelector('[data-dpm="share"] span');
        if (shareSpan) shareSpan.textContent = L.share;
        DP.paintMobileSave();
    }

    if (autoLangApplied) {
        setTimeout(() => showToast(tz().toast.autoLang, { icon: 'fa-language', duration: 6500 }), 1200);
    }

    // 38. Tab interaktif Sejarah Jembatan Suramadu & Sebelumnya
    const suramaduTabs = document.querySelectorAll('.suramadu-tab');
    const suramaduPanels = document.querySelectorAll('.suramadu-panel');
    if (suramaduTabs.length && suramaduPanels.length) {
        suramaduTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.getAttribute('data-suramadu-tab');
                suramaduTabs.forEach(t => {
                    const active = t === tab;
                    t.classList.toggle('active', active);
                    t.setAttribute('aria-selected', String(active));
                });
                suramaduPanels.forEach(p => {
                    p.classList.toggle('active', p.getAttribute('data-suramadu-panel') === target);
                });
            });
        });
    }

    // ---------------------------------------------------------------
    // 36. Peta lokasi nyata (Leaflet + OpenStreetMap) & "Terdekat dari saya"
    // ---------------------------------------------------------------
    var geoPaintLang = null;
    (function setupGeoMap() {
        const block = document.getElementById('geoMapBlock');
        const mapEl = document.getElementById('geoMap');
        if (!block || !mapEl) return;

        const points = CATALOG.filter(i => PLACE_COORDS[i.path])
            .map(i => ({ item: i, lat: PLACE_COORDS[i.path][0], lng: PLACE_COORDS[i.path][1] }));
        if (!points.length) { block.hidden = true; return; }

        // Bahasa Madura memakai teks Indonesia (belum ada terjemahan khusus)
        const GEO_I18N = {
            id: { title: 'Peta Lokasi Nyata', sub: 'Titik lokasi destinasi di peta OpenStreetMap. Klik pin untuk melihat detail.', near: 'Terdekat dari saya', busy: 'Mencari lokasi…', nearTitle: 'Destinasi terdekat', straight: 'jarak garis lurus', km: 'km', you: 'Lokasi kamu', open: 'Buka halaman detail', note: 'Lokasimu hanya diproses di browser ini dan tidak dikirim ke server mana pun.', aria: 'Peta lokasi destinasi wisata Sampang', mapFail: 'Peta gagal dimuat. Periksa koneksi internet lalu muat ulang.', denied: 'Izin lokasi ditolak. Aktifkan izin lokasi di browser untuk memakai fitur ini.', unavailable: 'Lokasi tidak tersedia saat ini. Coba lagi.', unsupported: 'Browser ini tidak mendukung layanan lokasi.' },
            en: { title: 'Real Location Map', sub: 'Destination pins on an OpenStreetMap map. Click a pin for details.', near: 'Nearest to me', busy: 'Finding your location…', nearTitle: 'Nearest destinations', straight: 'straight-line distance', km: 'km', you: 'Your location', open: 'Open detail page', note: 'Your location is processed only in this browser and is never sent to any server.', aria: 'Map of Sampang tourist destinations', mapFail: 'The map failed to load. Check your connection and reload.', denied: 'Location permission denied. Enable location access in your browser to use this feature.', unavailable: 'Location is unavailable right now. Please try again.', unsupported: 'This browser does not support location services.' },
            ar: { title: 'خريطة المواقع الحقيقية', sub: 'مواقع الوجهات على خريطة OpenStreetMap. اضغط على الدبوس لعرض التفاصيل.', near: 'الأقرب إليّ', busy: 'جارٍ تحديد موقعك…', nearTitle: 'أقرب الوجهات', straight: 'المسافة المباشرة', km: 'كم', you: 'موقعك', open: 'فتح صفحة التفاصيل', note: 'تتم معالجة موقعك داخل هذا المتصفح فقط ولا يُرسل إلى أي خادم.', aria: 'خريطة الوجهات السياحية في سامبانغ', mapFail: 'تعذّر تحميل الخريطة. تحقق من الاتصال ثم أعد التحميل.', denied: 'تم رفض إذن الموقع. فعّل إذن الموقع في المتصفح لاستخدام هذه الميزة.', unavailable: 'الموقع غير متاح حاليًا. حاول مرة أخرى.', unsupported: 'هذا المتصفح لا يدعم خدمات الموقع.' },
            zh: { title: '实景位置地图', sub: '基于 OpenStreetMap 的景点位置。点击图钉查看详情。', near: '离我最近', busy: '正在定位…', nearTitle: '最近的景点', straight: '直线距离', km: '公里', you: '你的位置', open: '打开详情页', note: '你的位置仅在本浏览器中处理，不会发送到任何服务器。', aria: '桑邦旅游景点地图', mapFail: '地图加载失败，请检查网络后刷新。', denied: '位置权限被拒绝。请在浏览器中允许定位后再使用此功能。', unavailable: '暂时无法获取位置，请重试。', unsupported: '此浏览器不支持定位服务。' }
        };
        const G = () => GEO_I18N[currentLang] || GEO_I18N.id;
        const LEAFLET_CSS = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css';
        const LEAFLET_JS = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js';

        const nearBtn = document.getElementById('geoNearBtn');
        const nearLabel = document.getElementById('geoNearLabel');
        const nearList = document.getElementById('geoNearList');
        let map = null;
        let userPos = null;
        let userMarker = null;
        let busy = false;
        let leafletPromise = null;
        let leafletCssAdded = false;

        function loadLeaflet() {
            if (window.L && window.L.map) return Promise.resolve(window.L);
            if (leafletPromise) return leafletPromise;
            leafletPromise = new Promise((resolve, reject) => {
                if (!leafletCssAdded) {
                    const css = document.createElement('link');
                    css.rel = 'stylesheet';
                    css.href = LEAFLET_CSS;
                    document.head.appendChild(css);
                    leafletCssAdded = true;
                }
                const js = document.createElement('script');
                js.src = LEAFLET_JS;
                js.async = true;
                js.onload = () => resolve(window.L);
                js.onerror = () => { leafletPromise = null; js.remove(); reject(new Error('leaflet')); };
                document.head.appendChild(js);
            });
            return leafletPromise;
        }

        function popupFor(p) {
            const wrap = document.createElement('div');
            wrap.className = 'geo-popup';
            const title = document.createElement('strong');
            title.textContent = getLocalizedCardText(p.item).title;
            const loc = document.createElement('small');
            loc.textContent = p.item.loc;
            const link = document.createElement('a');
            link.href = pathPrefix + p.item.path;
            link.textContent = G().open;
            wrap.append(title, loc, link);
            return wrap;
        }

        async function initMap() {
            if (map) return map;
            try { await loadLeaflet(); } catch (err) {
                mapEl.classList.add('geo-map-failed');
                mapEl.textContent = G().mapFail;
                return null;
            }
            const Lf = window.L;
            mapEl.classList.remove('geo-map-failed');
            mapEl.textContent = '';
            map = Lf.map(mapEl, { scrollWheelZoom: false });
            Lf.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 18,
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
            }).addTo(map);
            points.forEach(p => {
                const icon = Lf.divIcon({
                    className: 'geo-pin-wrap',
                    html: '<span class="geo-pin"><i class="fas fa-location-dot" aria-hidden="true"></i></span>',
                    iconSize: [34, 34], iconAnchor: [17, 32], popupAnchor: [0, -28]
                });
                Lf.marker([p.lat, p.lng], { icon, title: getLocalizedCardText(p.item).title, keyboard: true })
                    .addTo(map)
                    .bindPopup(() => popupFor(p));
            });
            map.fitBounds(Lf.latLngBounds(points.map(p => [p.lat, p.lng])), { padding: [36, 36], maxZoom: 11 });
            return map;
        }

        const toRad = (d) => d * Math.PI / 180;
        function distKm(aLat, aLng, bLat, bLng) {
            const dLat = toRad(bLat - aLat);
            const dLng = toRad(bLng - aLng);
            const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(aLat)) * Math.cos(toRad(bLat)) * Math.sin(dLng / 2) ** 2;
            return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)));
        }

        function fmtKm(km) {
            const loc = currentLang === 'mad' ? 'id' : currentLang;
            try { return new Intl.NumberFormat(loc, { maximumFractionDigits: km < 10 ? 1 : 0 }).format(km); }
            catch (err) { return String(Math.round(km * 10) / 10); }
        }

        function sortedByDistance() {
            return points
                .map(p => ({ p, km: distKm(userPos.lat, userPos.lng, p.lat, p.lng) }))
                .sort((a, b) => a.km - b.km);
        }

        function renderNear() {
            if (!userPos) { nearList.hidden = true; nearList.textContent = ''; return; }
            const Lx = G();
            nearList.textContent = '';
            sortedByDistance().slice(0, 5).forEach(({ p, km }) => {
                const li = document.createElement('li');
                const left = document.createElement('div');
                const a = document.createElement('a');
                a.href = pathPrefix + p.item.path;
                a.textContent = getLocalizedCardText(p.item).title;
                const small = document.createElement('small');
                small.textContent = `${p.item.loc} • ${Lx.straight}`;
                left.append(a, small);
                const dist = document.createElement('span');
                dist.className = 'geo-near-dist';
                dist.textContent = `${fmtKm(km)} ${Lx.km}`;
                li.append(left, dist);
                nearList.appendChild(li);
            });
            nearList.setAttribute('aria-label', Lx.nearTitle);
            nearList.hidden = false;
        }

        function showUserOnMap() {
            if (!map || !userPos || !window.L) return;
            const Lf = window.L;
            if (userMarker) userMarker.remove();
            userMarker = Lf.circleMarker([userPos.lat, userPos.lng], { radius: 9, weight: 3, color: '#ffffff', fillColor: '#2563eb', fillOpacity: 1 })
                .addTo(map)
                .bindTooltip(G().you);
            const nearest = sortedByDistance()[0].p;
            map.fitBounds([[userPos.lat, userPos.lng], [nearest.lat, nearest.lng]], { padding: [48, 48], maxZoom: 13 });
        }

        function paintLang() {
            const Lx = G();
            const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
            set('geoMapTitle', Lx.title);
            set('geoMapSub', Lx.sub);
            set('geoMapNote', Lx.note);
            if (nearLabel) nearLabel.textContent = busy ? Lx.busy : Lx.near;
            mapEl.setAttribute('aria-label', Lx.aria);
            if (mapEl.classList.contains('geo-map-failed')) mapEl.textContent = Lx.mapFail;
            renderNear();
        }
        geoPaintLang = paintLang;

        function setBusy(v) {
            busy = v;
            nearBtn.disabled = v;
            nearBtn.setAttribute('aria-busy', String(v));
            nearLabel.textContent = v ? G().busy : G().near;
        }

        nearBtn.addEventListener('click', () => {
            if (!navigator.geolocation) { showToast(G().unsupported, { icon: 'fa-location-crosshairs' }); return; }
            setBusy(true);
            navigator.geolocation.getCurrentPosition(async (pos) => {
                userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
                renderNear();
                const m = await initMap();
                if (m) showUserOnMap();
                setBusy(false);
            }, (err) => {
                setBusy(false);
                showToast(err && err.code === 1 ? G().denied : G().unavailable, { icon: 'fa-location-crosshairs', duration: 6000 });
            }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
        });

        // Muat Leaflet hanya saat blok peta mendekati layar (hemat kuota)
        if ('IntersectionObserver' in window) {
            const geoIO = new IntersectionObserver((entries) => {
                if (entries.some(e => e.isIntersecting)) { geoIO.disconnect(); initMap(); }
            }, { rootMargin: '300px 0px' });
            geoIO.observe(block);
        } else {
            initMap();
        }
        paintLang();
    })();

    applyLanguage(currentLang);
    toggleBackToTopButton();
});