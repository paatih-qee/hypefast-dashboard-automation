const topicIndex = async ()  => {
    var topicMapsIndex = new Map();
    topicMapsIndex.set(1, 'Inspirasi Caption & Hashtag Untuk Tiktok Video');
    topicMapsIndex.set(2, 'Inspirasi Caption & Hashtag Untuk Instagram Reels');
    topicMapsIndex.set(3, 'Inspirasi Caption & Hashtag Untuk Instagram Feeds');
    topicMapsIndex.set(4, 'Ide Teknik Fotografi Untuk Katalog Produk di Shopee');
    topicMapsIndex.set(5, 'Ide Teknik Fotografi Untuk Katalog Produk di Tokopedia');
    topicMapsIndex.set(6, 'Ide Teknik Fotografi Untuk Katalog Produk di Tiktok Shop');
    topicMapsIndex.set(7, 'Ide Teknik Videografi Untuk Promosi Produk di Instagram Story');
    topicMapsIndex.set(8, 'Ide Teknik Videografi Untuk Promosi Produk di Instagram Reels');
    topicMapsIndex.set(9, 'Ide Teknik Videografi Untuk Promosi Produk di Tiktok');
    topicMapsIndex.set(10, 'Ide Skrip Video Untuk Promosi Produk di Instagram Story');
    topicMapsIndex.set(11, 'Ide Skrip Video Untuk Promosi Produk di Instagram Reels');
    topicMapsIndex.set(12, 'Ide Skrip Video Untuk Promosi Produk di TikTok');
    topicMapsIndex.set(13, 'Ide Konten Email Marketing Campaigns');
    topicMapsIndex.set(14, 'Ide Konten Whatsapp Marketing Campaigns');
    topicMapsIndex.set(15, 'Ide Produk Untuk Dijual');
    return topicMapsIndex
}

const placeholderIndex = async ()  => {
    var placeholderMapsIndex = new Map();
    placeholderMapsIndex.set(1, 'Menampilkan baju dengan merek xxx pria berbagai ukuran dengan 3 pilihan warna. Brand H&M');
    placeholderMapsIndex.set(2, 'Menampilkan baju dengan merek xxx pria berbagai ukuran dengan 3 pilihan warna');
    placeholderMapsIndex.set(3, 'Menampilkan baju dengan merek xxx pria berbagai ukuran dengan 3 pilihan warna');
    placeholderMapsIndex.set(4, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(5, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(6, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(7, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(8, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(9, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(10, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(11, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(12, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(13, 'Baju pria murah 3 pilihan warna bahan lembut dan awet Merek h&m');
    placeholderMapsIndex.set(14, 'Baju pria murah 3 pilihan warna bahan lembut dan awet Merek h&m');
    placeholderMapsIndex.set(15, 'Fashion pria untuk anak muda, range harga 300 ribuan, ngehits di tiktok');
    return placeholderMapsIndex
}

const categoriesIndex = async ()  => {
    var catMapsIndex = new Map();
    catMapsIndex.set(1, 'Copywriting');
    catMapsIndex.set(2, 'Ide Konten');
    catMapsIndex.set(3, 'Konten Marketing');
    catMapsIndex.set(4, 'Riset Produk');

    return catMapsIndex
}

module.exports = {topicIndex, categoriesIndex, placeholderIndex}