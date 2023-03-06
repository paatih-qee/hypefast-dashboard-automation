const topicIndex = async ()  => {
    var topicMapsIndex = new Map();
    topicMapsIndex.set(1, 'Riset Produk Untuk Dijual');
    topicMapsIndex.set(2, 'Ide Skrip Video Untuk Promosi Produk di TikTok');
    topicMapsIndex.set(3, 'Ide Skrip Video Untuk Promosi Produk di Instagram Story');
    topicMapsIndex.set(4, 'Ide Skrip Video Untuk Promosi Produk di Instagram Reels');
    topicMapsIndex.set(5, 'Ide Teknik Videografi Untuk Promosi Produk di Tiktok');
    topicMapsIndex.set(6, 'Ide Teknik Videografi Untuk Promosi Produk di Instagram Story');
    topicMapsIndex.set(7, 'Ide Teknik Videografi Untuk Promosi Produk di Instagram Reels');
    topicMapsIndex.set(8, 'Inspirasi Caption & Hashtag Untuk Tiktok Video');
    topicMapsIndex.set(9, 'Inspirasi Caption & Hashtag Untuk Instagram Reels');
    topicMapsIndex.set(10, 'Inspirasi Caption & Hashtag Untuk Instagram Feeds');
    topicMapsIndex.set(11, 'Ide Teknik Fotografi Untuk Katalog Produk di Tiktok Shop');
    topicMapsIndex.set(12, 'Ide Teknik Fotografi Untuk Katalog Produk di Shopee');
    topicMapsIndex.set(13, 'Ide Teknik Fotografi Untuk Katalog Produk di Tokopedia');
    topicMapsIndex.set(14, 'Ide Konten Email Marketing Campaigns');
    topicMapsIndex.set(15, 'Ide Konten Whatsapp Marketing Campaigns');
    return topicMapsIndex
}

const placeholderIndex = async ()  => {
    var placeholderMapsIndex = new Map();
    var copywriting = ['Baju dengan merek Roughneck untuk pria atletis bergaya casual',
    'Baju dengan merek Uniqlo untuk anak muda yang modis',
    'Mainan Lego berbentuk Pesawat Luar Angkasa berbentuk Millenium Falcon'];
    var fotografi = ['Skincare dengan merk Luxcrime, dengan bahan Alami dan cocok buat mereka yang berkulit berminyak',
    'Parfum Pria dengan wangi maskulin cocok untuk mereka yang suka berolahraga',
    'Mainan Squishy original berbentuk buah-buahan yang aman buat anak kecil'];
    var videografi = ['Baju H&M keluaran terbaru dengan berbagai ukuran',
    'Handphone Samsung merek A45 terbaru spek dewa free tampered glass',
    'Jam tangan fossil Tillie Three-Hand Gold-Tone diskon 20% selama februari'];
    var scriptwriting = ['Diskon 50% Celana Jeans merek Volcom design terbaru berbahan cinos nyaman dan stretch',
    'Diskon hingga 50 ribu Baju distro home industri di Bandung yang nyaman dan berkualitas',
    'Baju cowok anak muda berbahan katun cocok untuk sehari-hari beragam warna dan ukuran'];
    var marketing = ['Baju daster bahan katun berbagai motif slim fit all size untuk dirumah. Harga reseller 167 ribu',
    'Gamis wanita slim fit modis berbagai style dan warna keluaran terbaru'];
    var research = ['Baju pria kantoran yang unik dan tidak mahal berbahan adem',
    'Aksesoris untuk mempercantik diri saat jalan-jalan ke mall',
    'Make up dan alat kecantikan yang murah dan bersertifikat BPOM'];

    placeholderMapsIndex.set(1, research);
    placeholderMapsIndex.set(2, scriptwriting);
    placeholderMapsIndex.set(3, scriptwriting);
    placeholderMapsIndex.set(4, scriptwriting);
    placeholderMapsIndex.set(5, videografi);
    placeholderMapsIndex.set(6, videografi);
    placeholderMapsIndex.set(7, videografi);
    placeholderMapsIndex.set(8, copywriting);
    placeholderMapsIndex.set(9, copywriting);
    placeholderMapsIndex.set(10, copywriting);
    placeholderMapsIndex.set(11, fotografi);
    placeholderMapsIndex.set(12, fotografi);
    placeholderMapsIndex.set(13, fotografi);
    placeholderMapsIndex.set(14, marketing);
    placeholderMapsIndex.set(15, marketing);
    return placeholderMapsIndex
}

const categoriesIndex = async ()  => {
    var catMapsIndex = new Map();
    catMapsIndex.set(1, 'Riset Produk');
    catMapsIndex.set(2, 'Skrip Video');
    catMapsIndex.set(3, 'Videografi');
    catMapsIndex.set(4, 'Copywriting');
    catMapsIndex.set(5, 'Fotografi');
    catMapsIndex.set(6, 'Konten Marketing');
    return catMapsIndex
}

const topicCategoriesIndex = async ()  => {
    var catMapsIndex = new Map();
    catMapsIndex.set(1, 'Riset Produk');
    catMapsIndex.set(2, 'Skrip Video');
    catMapsIndex.set(3, 'Skrip Video');
    catMapsIndex.set(4, 'Skrip Video');
    catMapsIndex.set(5, 'Videografi');
    catMapsIndex.set(6, 'Videografi');
    catMapsIndex.set(7, 'Videografi');
    catMapsIndex.set(8, 'Copywriting');
    catMapsIndex.set(9, 'Copywriting');
    catMapsIndex.set(10, 'Copywriting');
    catMapsIndex.set(11, 'Fotografi');
    catMapsIndex.set(12, 'Fotografi');
    catMapsIndex.set(13, 'Fotografi');
    catMapsIndex.set(14, 'Konten Marketing');
    catMapsIndex.set(15, 'Konten Marketing');
    return catMapsIndex
}

const fieldTitleIndex = async () => {
    var fieldIndex = new Map();
    fieldIndex.set(1, 'Jelasin informasi produk  yang mau kamu jual:');
    fieldIndex.set(2, 'Jelasin vidio kamu:');
    fieldIndex.set(3, 'Jelasin vidio kamu:');
    fieldIndex.set(4, 'Jelasin vidio kamu:');
    fieldIndex.set(5, 'Jelasin tujuan video kamu:');
    fieldIndex.set(6, 'Jelasin tujuan video kamu:');
    fieldIndex.set(7, 'Jelasin tujuan video kamu:');
    fieldIndex.set(8, 'Jelaskan secara singkat konten kamu:');
    fieldIndex.set(9, 'Jelaskan secara singkat konten kamu:');
    fieldIndex.set(10, 'Jelaskan secara singkat konten kamu:');
    fieldIndex.set(11, 'Jelasin produk kamu:');
    fieldIndex.set(12, 'Jelasin produk kamu:');
    fieldIndex.set(13, 'Jelasin produk kamu:');
    fieldIndex.set(14, 'Jelasin informasi campaign kamu:');
    fieldIndex.set(15, 'Jelasin informasi campaign kamu:');
    return fieldIndex
}

const loadingTextIndex = async ()  => {
    var loadTextIndex = new Map();
    loadTextIndex.set('Terobosan Terbaru: 10 Fakta Unik tentang AI yang Harus Kamu Tahu!',1);
    loadTextIndex.set('Mampu Prediksi Kesuksesan Film hingga Mendiagnosis Penyakit: AI Mengubah Dunia Teknologi!',2);
    loadTextIndex.set('Menakjubkan! Teknologi AI yang Mampu Menghasilkan Gambar Baru dengan Cara yang Mencengangkan!',3);
    loadTextIndex.set('AI Meningkatkan Efisiensi dan Produktivitas Berbagai Industri, Bisnismu Berikutnya?',4);
    loadTextIndex.set('AI & Seni: Teknologi Baru yang Memvisualisasikan Karya Seni dalam Waktu Singkat!',5);
    loadTextIndex.set('Sushi Sempurna di Jepang? Ya, Berkat Robot Pembuat Sushi yang Canggih!',6);
    loadTextIndex.set('AI vs Manusia: Siapa Lebih Unggul dalam Menyelesaikan Tugas?',7);
    loadTextIndex.set('Teknologi AI Baru yang Mampu Memprediksi Perilaku Konsumen dengan Tingkat Akurasi Tinggi!',8);
    loadTextIndex.set('AI Masa Depan: Belum Tahu? Ini Dia Teknologi yang Mengubah Berbagai Industri!',9);
    loadTextIndex.set('Jangan Lewatkan! 10 Fakta Seru tentang AI yang Bakal Bikin Kamu Kagum!',10);
    return loadTextIndex
}


module.exports = {topicIndex, categoriesIndex, placeholderIndex, topicCategoriesIndex, fieldTitleIndex, loadingTextIndex}