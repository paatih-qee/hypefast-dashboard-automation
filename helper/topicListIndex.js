const topicIndex = async ()  => {
    var topicMapsIndex = new Map();
    topicMapsIndex.set(1, 'Riset produk untuk dijual');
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
    placeholderMapsIndex.set(1, 'Fashion pria untuk anak muda, range harga 300 ribuan, ngehits di tiktok');
    placeholderMapsIndex.set(2, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(3, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(4, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(5, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(6, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(7, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(8, 'Menampilkan baju dengan merek xxx pria berbagai ukuran dengan 3 pilihan warna. Brand H&M');
    placeholderMapsIndex.set(9, 'Menampilkan baju dengan merek xxx pria berbagai ukuran dengan 3 pilihan warna. Brand H&M');
    placeholderMapsIndex.set(10, 'Menampilkan baju dengan merek xxx pria berbagai ukuran dengan 3 pilihan warna. Brand H&M');
    placeholderMapsIndex.set(11, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(12, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(13, 'Baju pria murah dengan 3 pilihan warna bahan lembut dan awet');
    placeholderMapsIndex.set(14, 'Baju pria murah 3 pilihan warna bahan lembut dan awet Merek h&m');
    placeholderMapsIndex.set(15, 'Baju pria murah 3 pilihan warna bahan lembut dan awet Merek h&m');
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

module.exports = {topicIndex, categoriesIndex, placeholderIndex, topicCategoriesIndex}