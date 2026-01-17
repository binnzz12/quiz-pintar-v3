const SUBJECTS = [
    { 
        id: 'math', 
        name: 'Matematika', 
        description: 'Berhitung, Aljabar & Logika', 
        icon: 'icon-calculator', 
        color: 'bg-indigo-500', 
        lightColor: 'bg-indigo-100',
        textColor: 'text-indigo-600'
    },
    { 
        id: 'science', 
        name: 'Sains (IPA)', 
        description: 'Alam, Biologi & Fisika', 
        icon: 'icon-flask-conical', 
        color: 'bg-emerald-500', 
        lightColor: 'bg-emerald-100',
        textColor: 'text-emerald-600'
    },
    { 
        id: 'indonesian', 
        name: 'Bahasa Indonesia', 
        description: 'Ejaan, Sastra & Tata Bahasa', 
        icon: 'icon-book-a', 
        color: 'bg-red-500', 
        lightColor: 'bg-red-100',
        textColor: 'text-red-600'
    },
    { 
        id: 'english', 
        name: 'Bahasa Inggris', 
        description: 'Vocabulary & Grammar', 
        icon: 'icon-languages', 
        color: 'bg-sky-500', 
        lightColor: 'bg-sky-100',
        textColor: 'text-sky-600'
    },
    { 
        id: 'history', 
        name: 'Sejarah (IPS)', 
        description: 'Pahlawan & Peristiwa', 
        icon: 'icon-landmark', 
        color: 'bg-amber-500', 
        lightColor: 'bg-amber-100',
        textColor: 'text-amber-600'
    },
    { 
        id: 'civics', 
        name: 'PKn', 
        description: 'Pancasila & Kewarganegaraan', 
        icon: 'icon-flag', 
        color: 'bg-orange-500', 
        lightColor: 'bg-orange-100',
        textColor: 'text-orange-600'
    },
    { 
        id: 'ict', 
        name: 'TIK (Komputer)', 
        description: 'Teknologi & Digital', 
        icon: 'icon-monitor', 
        color: 'bg-violet-500', 
        lightColor: 'bg-violet-100',
        textColor: 'text-violet-600'
    }
];

// Helper to shuffle array (Fisher-Yates)
const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
};

// Expanded Database with many more questions per subject to support 25-question sessions
const RAW_QUESTIONS = {
    'math': [
        // SD Level
        { question: "5 x 6 = ...", options: ["30", "25", "35", "40"], correctAnswer: 0 },
        { question: "100 - 25 = ...", options: ["65", "70", "75", "80"], correctAnswer: 2 },
        { question: "Bangun datar dengan 3 sudut disebut...", options: ["Persegi", "Lingkaran", "Segitiga", "Trapesium"], correctAnswer: 2 },
        { question: "Sudut siku-siku besarnya...", options: ["45°", "90°", "180°", "360°"], correctAnswer: 1 },
        { question: "KPK dari 3 dan 4 adalah...", options: ["7", "12", "15", "24"], correctAnswer: 1 },
        { question: "FPB dari 12 dan 18 adalah...", options: ["3", "6", "9", "12"], correctAnswer: 1 },
        { question: "1/2 + 1/4 = ...", options: ["3/4", "2/4", "1/6", "1/8"], correctAnswer: 0 },
        { question: "Luas persegi dengan sisi 5 cm...", options: ["20 cm²", "25 cm²", "10 cm²", "15 cm²"], correctAnswer: 1 },
        { question: "Keliling persegi panjang (p=10, l=5)...", options: ["15", "30", "50", "25"], correctAnswer: 1 },
        { question: "Bentuk desimal dari 1/2 adalah...", options: ["0.2", "0.5", "0.25", "0.75"], correctAnswer: 1 },
        
        // SMP Level
        { question: "Rumus luas lingkaran adalah...", options: ["π x r", "π x r²", "2 x π x r", "π x d"], correctAnswer: 1 },
        { question: "(-5) x (-6) = ...", options: ["-30", "30", "11", "-11"], correctAnswer: 1 },
        { question: "Akar kuadrat dari 144 adalah...", options: ["10", "11", "12", "14"], correctAnswer: 2 },
        { question: "Jika 2x = 10, maka x = ...", options: ["2", "5", "8", "20"], correctAnswer: 1 },
        { question: "Peluang muncul angka dadu ganjil adalah...", options: ["1/2", "1/3", "1/4", "1/6"], correctAnswer: 0 },
        { question: "Gradien garis y = 3x + 2 adalah...", options: ["2", "3", "-3", "1/3"], correctAnswer: 1 },
        { question: "Sudut pelurus dari 60° adalah...", options: ["30°", "120°", "90°", "180°"], correctAnswer: 1 },
        { question: "Volume tabung rumusnya...", options: ["πr²t", "πrt", "2πr", "πr²"], correctAnswer: 0 },
        { question: "Hasil dari 2³ + 3² = ...", options: ["15", "17", "18", "20"], correctAnswer: 1 },
        { question: "Bilangan bulat antara -2 dan 2 ada...", options: ["2", "3", "4", "5"], correctAnswer: 1 },

        // SMK/SMA Level & Umum
        { question: "Nilai dari sin 90° adalah...", options: ["0", "1/2", "1", "∞"], correctAnswer: 2 },
        { question: "Logaritma basis 10 dari 100 adalah...", options: ["1", "2", "10", "100"], correctAnswer: 1 },
        { question: "Turunan dari 2x² adalah...", options: ["2x", "4x", "x²", "4"], correctAnswer: 1 },
        { question: "Matriks identitas ordo 2x2 memiliki elemen diagonal...", options: ["0 dan 0", "1 dan 1", "1 dan 0", "0 dan 1"], correctAnswer: 1 },
        { question: "Integral dari 2x dx adalah...", options: ["x² + C", "2x² + C", "x + C", "2 + C"], correctAnswer: 0 },
        { question: "75% dalam bentuk pecahan adalah...", options: ["1/2", "3/4", "2/3", "4/5"], correctAnswer: 1 },
        { question: "Volume kubus dengan sisi 5 cm adalah...", options: ["25 cm³", "100 cm³", "125 cm³", "150 cm³"], correctAnswer: 2 },
        { question: "Bilangan prima terkecil adalah...", options: ["1", "2", "3", "0"], correctAnswer: 1 },
        { question: "3 pangkat 3 adalah...", options: ["9", "18", "27", "81"], correctAnswer: 2 },
        { question: "Rumus Phytagoras adalah...", options: ["a² + b² = c²", "a + b = c", "a x b = c", "a - b = c"], correctAnswer: 0 },
        { question: "1 gross berapa buah?", options: ["12", "20", "100", "144"], correctAnswer: 3 },
        { question: "1 lusin + 1 kodi = ... buah", options: ["24", "32", "30", "40"], correctAnswer: 1 },
        { question: "Sudut satu putaran penuh adalah...", options: ["90°", "180°", "270°", "360°"], correctAnswer: 3 },
        { question: "Alat ukur sudut adalah...", options: ["Jangka", "Busur", "Penggaris", "Meteran"], correctAnswer: 1 },
        { question: "Simbol π (phi) bernilai kira-kira...", options: ["3.14", "2.14", "4.14", "3.41"], correctAnswer: 0 }
    ],
    'science': [
        // SD Level
        { question: "Hewan pemakan tumbuhan disebut...", options: ["Karnivora", "Herbivora", "Omnivora", "Insektivora"], correctAnswer: 1 },
        { question: "Planet terdekat dengan matahari adalah...", options: ["Venus", "Bumi", "Merkurius", "Mars"], correctAnswer: 2 },
        { question: "Benda cair jika dipanaskan akan...", options: ["Membeku", "Menguap", "Menyublim", "Mengkristal"], correctAnswer: 1 },
        { question: "Bagian tumbuhan tempat fotosintesis adalah...", options: ["Akar", "Batang", "Daun", "Bunga"], correctAnswer: 2 },
        { question: "Magnet menarik benda yang terbuat dari...", options: ["Kayu", "Plastik", "Besi", "Karet"], correctAnswer: 2 },
        { question: "Arah mata angin tempat terbit matahari...", options: ["Barat", "Timur", "Utara", "Selatan"], correctAnswer: 1 },
        { question: "Hewan amfibi hidup di...", options: ["Darat saja", "Air saja", "Darat dan Air", "Udara"], correctAnswer: 2 },
        { question: "Pusat tata surya kita adalah...", options: ["Bumi", "Bulan", "Matahari", "Bintang"], correctAnswer: 2 },
        { question: "Alat pernapasan ikan adalah...", options: ["Paru-paru", "Insang", "Trakea", "Kulit"], correctAnswer: 1 },
        { question: "Tulang yang melindungi otak adalah...", options: ["Tengkorak", "Rusuk", "Panggul", "Belakang"], correctAnswer: 0 },

        // SMP Level
        { question: "Satuan kuat arus listrik adalah...", options: ["Volt", "Ampere", "Watt", "Ohm"], correctAnswer: 1 },
        { question: "Zat yang mempercepat reaksi kimia disebut...", options: ["Katalis", "Enzim", "Reaktan", "Produk"], correctAnswer: 0 },
        { question: "Lambang unsur Oksigen adalah...", options: ["H", "O", "C", "N"], correctAnswer: 1 },
        { question: "Perubahan wujud padat ke gas disebut...", options: ["Mencair", "Menyublim", "Menguap", "Membeku"], correctAnswer: 1 },
        { question: "Organ penyaring darah pada manusia...", options: ["Jantung", "Hati", "Ginjal", "Paru-paru"], correctAnswer: 2 },
        { question: "Bunyi tidak dapat merambat di...", options: ["Air", "Udara", "Besi", "Ruang Hampa"], correctAnswer: 3 },
        { question: "Sifat bayangan pada cermin datar...", options: ["Maya, tegak", "Nyata, terbalik", "Nyata, tegak", "Maya, terbalik"], correctAnswer: 0 },
        { question: "Zat hijau daun disebut...", options: ["Klorofil", "Stomata", "Xilem", "Floem"], correctAnswer: 0 },
        { question: "Bagian atom yang bermuatan negatif...", options: ["Proton", "Neutron", "Elektron", "Nukleus"], correctAnswer: 2 },
        { question: "Rumus kimia air adalah...", options: ["CO2", "H2O", "O2", "NaCl"], correctAnswer: 1 },

        // SMK/SMA Level & Umum
        { question: "Hukum Newton I dikenal sebagai hukum...", options: ["Aksi-Reaksi", "Kekekalan Energi", "Inersia", "Gravitasi"], correctAnswer: 2 },
        { question: "Rumus kimia Asam Sulfat adalah...", options: ["HCl", "H2SO4", "NaCl", "H2O"], correctAnswer: 1 },
        { question: "Partikel penyusun inti atom adalah...", options: ["Proton & Elektron", "Proton & Neutron", "Neutron & Elektron", "Elektron Saja"], correctAnswer: 1 },
        { question: "Besaran vektor memiliki...", options: ["Nilai saja", "Arah saja", "Nilai dan Arah", "Tidak keduanya"], correctAnswer: 2 },
        { question: "Energi kinetik dipengaruhi oleh...", options: ["Massa & Tinggi", "Massa & Kecepatan", "Gaya & Jarak", "Daya & Waktu"], correctAnswer: 1 },
        { question: "PH air netral adalah...", options: ["0", "7", "14", "10"], correctAnswer: 1 },
        { question: "Lapisan ozon melindungi bumi dari...", options: ["Sinar UV", "Meteor", "Hujan Asam", "Angin"], correctAnswer: 0 },
        { question: "Hewan berdarah dingin disebut...", options: ["Homoioterm", "Poikiloterm", "Mamalia", "Aves"], correctAnswer: 1 },
        { question: "Alat pengukur gempa bumi adalah...", options: ["Barometer", "Termometer", "Seismograf", "Anemometer"], correctAnswer: 2 },
        { question: "Penyakit kekurangan darah merah...", options: ["Leukimia", "Anemia", "Hipertensi", "Stroke"], correctAnswer: 1 },
        { question: "Planet bercincin indah adalah...", options: ["Jupiter", "Saturnus", "Uranus", "Neptunus"], correctAnswer: 1 },
        { question: "Gas yang kita hirup saat bernapas...", options: ["Karbondioksida", "Nitrogen", "Oksigen", "Hidrogen"], correctAnswer: 2 },
        { question: "Reptil yang bisa mengubah warna kulit...", options: ["Cicak", "Bunglon", "Tokek", "Komodo"], correctAnswer: 1 },
        { question: "Satuan daya listrik...", options: ["Watt", "Joule", "Newton", "Pascal"], correctAnswer: 0 },
        { question: "Bintang fajar adalah sebutan planet...", options: ["Mars", "Venus", "Merkurius", "Jupiter"], correctAnswer: 1 }
    ],
    'history': [
        // SD Level
        { question: "Presiden pertama RI adalah...", options: ["Soeharto", "Soekarno", "Habibie", "Jokowi"], correctAnswer: 1 },
        { question: "Tanggal kemerdekaan Indonesia...", options: ["17 Agustus 1945", "28 Oktober 1928", "21 April 1879", "10 November 1945"], correctAnswer: 0 },
        { question: "Ibukota Jawa Timur adalah...", options: ["Bandung", "Semarang", "Surabaya", "Malang"], correctAnswer: 2 },
        { question: "Lagu Indonesia Raya diciptakan oleh...", options: ["W.R. Supratman", "Ismail Marzuki", "Ibu Sud", "C. Simanjuntak"], correctAnswer: 0 },
        { question: "Lambang negara Indonesia...", options: ["Bintang", "Garuda Pancasila", "Pohon Beringin", "Banteng"], correctAnswer: 1 },
        { question: "Pahlawan wanita dari Jepara...", options: ["Cut Nyak Dien", "R.A. Kartini", "Dewi Sartika", "Martha Tiahahu"], correctAnswer: 1 },
        { question: "Kerajaan Islam pertama di Indonesia...", options: ["Demak", "Samudera Pasai", "Aceh", "Ternate"], correctAnswer: 1 },
        { question: "Bapak Pendidikan Nasional adalah...", options: ["Ki Hajar Dewantara", "Soekarno", "Hatta", "Yamin"], correctAnswer: 0 },
        { question: "Perang Surabaya diperingati sebagai hari...", options: ["Pahlawan", "Pendidikan", "Kebangkitan", "Kemerdekaan"], correctAnswer: 0 },
        { question: "Penjahit bendera pusaka adalah...", options: ["Fatmawati", "Kartini", "Megawati", "Cut Meutia"], correctAnswer: 0 },

        // SMP Level
        { question: "Kerajaan Hindu tertua di Indonesia...", options: ["Majapahit", "Kutai", "Tarumanegara", "Sriwijaya"], correctAnswer: 1 },
        { question: "Organisasi Budi Utomo berdiri tahun...", options: ["1908", "1928", "1945", "1966"], correctAnswer: 0 },
        { question: "Perang Diponegoro terjadi di...", options: ["Sumatera", "Jawa", "Sulawesi", "Kalimantan"], correctAnswer: 1 },
        { question: "Benua terluas di dunia adalah...", options: ["Afrika", "Amerika", "Asia", "Eropa"], correctAnswer: 2 },
        { question: "Negara yang pernah menjajah Indonesia 3,5 abad...", options: ["Jepang", "Inggris", "Belanda", "Portugis"], correctAnswer: 2 },
        { question: "Raja terkenal dari Majapahit...", options: ["Hayam Wuruk", "Gajah Mada", "Kertanegara", "Mulawarman"], correctAnswer: 0 },
        { question: "Patih Gajah Mada terkenal dengan sumpah...", options: ["Pemuda", "Palapa", "Serapah", "Setia"], correctAnswer: 1 },
        { question: "Candi Prambanan bercorak agama...", options: ["Buddha", "Hindu", "Islam", "Kristen"], correctAnswer: 1 },
        { question: "Kota tempat bom atom di Jepang...", options: ["Tokyo & Kyoto", "Hiroshima & Nagasaki", "Osaka & Kobe", "Sapporo"], correctAnswer: 1 },
        { question: "Konferensi Asia Afrika (KAA) di kota...", options: ["Jakarta", "Surabaya", "Bandung", "Bogor"], correctAnswer: 2 },

        // SMK/SMA Level & Umum
        { question: "Peristiwa Rengasdengklok bertujuan...", options: ["Mendesak Proklamasi", "Melawan Jepang", "Menyusun UUD", "Memilih Presiden"], correctAnswer: 0 },
        { question: "Supersemar dikeluarkan pada tahun...", options: ["1965", "1966", "1967", "1998"], correctAnswer: 1 },
        { question: "Revolusi Perancis meletus tahun...", options: ["1789", "1889", "1945", "1914"], correctAnswer: 0 },
        { question: "Organisasi PBB didirikan setelah...", options: ["Perang Dunia I", "Perang Dunia II", "Perang Dingin", "Perang Teluk"], correctAnswer: 1 },
        { question: "Tokoh proklamator Indonesia...", options: ["Soekarno-Hatta", "Soekarno-Syahrir", "Hatta-Syahrir", "Soeharto-Nasution"], correctAnswer: 0 },
        { question: "Candi Borobudur bercorak agama...", options: ["Hindu", "Buddha", "Islam", "Konghucu"], correctAnswer: 1 },
        { question: "Sumpah Pemuda diikrarkan tanggal...", options: ["1 Juni", "17 Agustus", "28 Oktober", "10 November"], correctAnswer: 2 },
        { question: "Mata uang negara Jepang...", options: ["Won", "Yuan", "Yen", "Baht"], correctAnswer: 2 },
        { question: "Gunung tertinggi di Indonesia...", options: ["Semeru", "Rinjani", "Kerinci", "Jaya Wijaya"], correctAnswer: 3 },
        { question: "G30S/PKI terjadi pada tahun...", options: ["1945", "1955", "1965", "1975"], correctAnswer: 2 },
        { question: "Organisasi negara Asia Tenggara...", options: ["NATO", "ASEAN", "PBB", "WHO"], correctAnswer: 1 },
        { question: "Tembok Besar berada di negara...", options: ["Jepang", "Korea", "China", "Vietnam"], correctAnswer: 2 },
        { question: "Makam Ir. Soekarno berada di...", options: ["Jakarta", "Bogor", "Blitar", "Surabaya"], correctAnswer: 2 },
        { question: "Perjanjian Linggarjati melibatkan...", options: ["Indonesia-Belanda", "Indonesia-Jepang", "Indonesia-Inggris", "Belanda-Jepang"], correctAnswer: 0 },
        { question: "Presiden RI ke-3 adalah...", options: ["Soeharto", "Habibie", "Gus Dur", "Megawati"], correctAnswer: 1 }
    ],
    'english': [
        // SD Level
        { question: "'Cat' artinya...", options: ["Anjing", "Kucing", "Burung", "Ikan"], correctAnswer: 1 },
        { question: "Bahasa Inggris 'Merah'...", options: ["Blue", "Red", "Green", "Yellow"], correctAnswer: 1 },
        { question: "One, Two, Three, ...", options: ["Five", "Four", "Six", "Ten"], correctAnswer: 1 },
        { question: "Selamat Pagi in English...", options: ["Good Night", "Good Morning", "Good Bye", "Good Afternoon"], correctAnswer: 1 },
        { question: "My mother's sister is my...", options: ["Uncle", "Aunt", "Grandma", "Sister"], correctAnswer: 1 },
        { question: "The color of banana is...", options: ["Red", "Blue", "Yellow", "Purple"], correctAnswer: 2 },
        { question: "We eat with...", options: ["Mouth", "Nose", "Ear", "Eye"], correctAnswer: 0 },
        { question: "Book means...", options: ["Tas", "Buku", "Pensil", "Meja"], correctAnswer: 1 },
        { question: "I ... a student.", options: ["Is", "Am", "Are", "Were"], correctAnswer: 1 },
        { question: "Cow eats...", options: ["Meat", "Grass", "Rice", "Fish"], correctAnswer: 1 },

        // SMP Level
        { question: "Past tense of 'Go' is...", options: ["Goes", "Gone", "Went", "Going"], correctAnswer: 2 },
        { question: "She ... a beautiful song.", options: ["Sing", "Sings", "Singing", "Sang"], correctAnswer: 1 },
        { question: "The book is ... the table.", options: ["In", "On", "At", "To"], correctAnswer: 1 },
        { question: "Synonym of 'Big' is...", options: ["Small", "Large", "Tiny", "Short"], correctAnswer: 1 },
        { question: "We ... to school yesterday.", options: ["Walk", "Walks", "Walked", "Walking"], correctAnswer: 2 },
        { question: "They ... playing football.", options: ["Is", "Am", "Are", "Was"], correctAnswer: 2 },
        { question: "My father ... coffee every morning.", options: ["Drink", "Drinks", "Drinking", "Drank"], correctAnswer: 1 },
        { question: "Opposite of 'Hot' is...", options: ["Cold", "Warm", "Cool", "Dry"], correctAnswer: 0 },
        { question: "I can ... a bicycle.", options: ["Drive", "Ride", "Run", "Walk"], correctAnswer: 1 },
        { question: "We watch movies in the...", options: ["Library", "Cinema", "Hospital", "Bank"], correctAnswer: 1 },

        // SMK/SMA Level & Umum
        { question: "If I ... rich, I would buy a car.", options: ["Am", "Was", "Were", "Been"], correctAnswer: 2 },
        { question: "He is interested ... learning coding.", options: ["On", "In", "At", "Of"], correctAnswer: 1 },
        { question: "The letter ... by him yesterday.", options: ["Writes", "Wrote", "Was written", "Is written"], correctAnswer: 2 },
        { question: "You better ... a doctor.", options: ["See", "To see", "Seeing", "Saw"], correctAnswer: 0 },
        { question: "Despite ... tired, he kept working.", options: ["He is", "Being", "Be", "Is"], correctAnswer: 1 },
        { question: "Antonym of 'Happy'...", options: ["Sad", "Glad", "Joy", "Fun"], correctAnswer: 0 },
        { question: "I have ... waiting for 2 hours.", options: ["Be", "Been", "Being", "Am"], correctAnswer: 1 },
        { question: "Which one is a vegetable?", options: ["Apple", "Spinach", "Grape", "Mango"], correctAnswer: 1 },
        { question: "She has lived here ... 2010.", options: ["For", "Since", "In", "At"], correctAnswer: 1 },
        { question: "The man ... car was stolen called police.", options: ["Who", "Whom", "Whose", "Which"], correctAnswer: 2 },
        { question: "Please turn ... the light.", options: ["On", "In", "At", "Of"], correctAnswer: 0 },
        { question: "He is good ... math.", options: ["In", "At", "On", "With"], correctAnswer: 1 },
        { question: "I wish I ... fly.", options: ["Can", "Could", "Will", "Shall"], correctAnswer: 1 },
        { question: "Look! It is ...", options: ["Rain", "Rains", "Raining", "Rained"], correctAnswer: 2 },
        { question: "Would you mind ... the door?", options: ["Open", "Opening", "To open", "Opened"], correctAnswer: 1 }
    ],
    'indonesian': [
        // SD
        { question: "Lawan kata (antonim) dari 'Besar' adalah...", options: ["Luas", "Kecil", "Raksasa", "Tinggi"], correctAnswer: 1 },
        { question: "Persamaan kata (sinonim) dari 'Pintar' adalah...", options: ["Bodoh", "Malas", "Pandai", "Rajin"], correctAnswer: 2 },
        { question: "Ibu memasak di...", options: ["Kamar", "Dapur", "Teras", "Garasi"], correctAnswer: 1 },
        { question: "Huruf kapital digunakan untuk...", options: ["Nama Orang", "Nama Buah", "Nama Benda", "Kata Kerja"], correctAnswer: 0 },
        { question: "'Rajin pangkal...'", options: ["Kaya", "Pandai", "Sehat", "Bahagia"], correctAnswer: 1 },
        { question: "Ayah membeli obat di...", options: ["Pasar", "Apotek", "Bengkel", "Toko Buku"], correctAnswer: 1 },
        { question: "Anak yang tidak punya orang tua disebut...", options: ["Yatim Piatu", "Miskin", "Terlantar", "Adopsi"], correctAnswer: 0 },
        { question: "Tempat pemberhentian kereta api...", options: ["Terminal", "Bandara", "Stasiun", "Pelabuhan"], correctAnswer: 2 },
        { question: "Lagu 'Balonku' ciptaan...", options: ["Ibu Sud", "Pak Kasur", "A.T. Mahmud", "Daljono"], correctAnswer: 2 },
        { question: "Gudang ilmu adalah...", options: ["Buku", "Guru", "Sekolah", "Internet"], correctAnswer: 0 },

        // SMP
        { question: "Cerita fiksi tentang asal-usul tempat disebut...", options: ["Fabel", "Legenda", "Mite", "Sage"], correctAnswer: 1 },
        { question: "Kalimat yang subjeknya melakukan pekerjaan disebut...", options: ["Kalimat Pasif", "Kalimat Aktif", "Kalimat Majemuk", "Kalimat Tanya"], correctAnswer: 1 },
        { question: "Gaya bahasa yang melebih-lebihkan disebut...", options: ["Hiperbola", "Metafora", "Personifikasi", "Litotes"], correctAnswer: 0 },
        { question: "Puisi lama yang bersajak a-b-a-b adalah...", options: ["Gurindam", "Syair", "Pantun", "Talibun"], correctAnswer: 2 },
        { question: "Imbuhan 'me-' pada kata 'tulis' menjadi...", options: ["Metulis", "Mentulis", "Menulis", "Mengtulis"], correctAnswer: 2 },
        { question: "Cerita tokoh hewan disebut...", options: ["Mite", "Fabel", "Legenda", "Sage"], correctAnswer: 1 },
        { question: "Tokoh jahat dalam drama disebut...", options: ["Protagonis", "Antagonis", "Tritagonis", "Figuran"], correctAnswer: 1 },
        { question: "Pesan moral dalam cerita disebut...", options: ["Tema", "Alur", "Amanat", "Latar"], correctAnswer: 2 },
        { question: "Sinonim kata 'Laris' adalah...", options: ["Laku", "Sepi", "Mahal", "Murah"], correctAnswer: 0 },
        { question: "Kata baku dari 'Apotik' adalah...", options: ["Apotek", "Apotic", "Aphotek", "Apotik"], correctAnswer: 0 },

        // SMA/SMK
        { question: "Teks yang berisi ulasan atau penilaian karya disebut...", options: ["Eksplanasi", "Resensi", "Narasi", "Deskripsi"], correctAnswer: 1 },
        { question: "Penulisan gelar yang benar adalah...", options: ["Ir, Soekarno", "Ir. Soekarno", "Ir Soekarno", "ir. soekarno"], correctAnswer: 1 },
        { question: "Inti dari sebuah paragraf terdapat pada...", options: ["Kalimat Penjelas", "Kalimat Utama", "Kesimpulan", "Judul"], correctAnswer: 1 },
        { question: "Majas yang membandingkan benda mati seolah hidup...", options: ["Metafora", "Personifikasi", "Asosiasi", "Simile"], correctAnswer: 1 },
        { question: "Daftar pustaka biasanya terletak di...", options: ["Awal buku", "Tengah buku", "Akhir karya tulis", "Kata pengantar"], correctAnswer: 2 },
        { question: "Kata penghubung antarkalimat disebut...", options: ["Konjungsi", "Preposisi", "Interjeksi", "Pronomina"], correctAnswer: 0 },
        { question: "Karya sastra berbentuk dialog disebut...", options: ["Puisi", "Novel", "Drama", "Cerpen"], correctAnswer: 2 },
        { question: "Penulisan 'Di' yang dipisah adalah...", options: ["Dimakan", "Dibuang", "Di pasar", "Ditolong"], correctAnswer: 2 },
        { question: "Ungkapan 'Kambing Hitam' artinya...", options: ["Kambing warna hitam", "Orang yang disalahkan", "Orang jahat", "Hewan kurban"], correctAnswer: 1 },
        { question: "Antonim 'Abadi'...", options: ["Kekal", "Sementara", "Lama", "Tetap"], correctAnswer: 1 },
        { question: "Peribahasa 'Besar pasak daripada tiang'...", options: ["Boros", "Hemat", "Kuat", "Lemah"], correctAnswer: 0 },
        { question: "Tulisan tentang riwayat hidup seseorang...", options: ["Biografi", "Geografi", "Bibliografi", "Monografi"], correctAnswer: 0 },
        { question: "Makna konotasi adalah makna...", options: ["Sebenarnya", "Kiasan", "Ganda", "Lugas"], correctAnswer: 1 },
        { question: "Kata ganti orang pertama tunggal...", options: ["Kami", "Kita", "Saya", "Kamu"], correctAnswer: 2 },
        { question: "Imbuhan 'Pe-an' menyatakan...", options: ["Proses", "Alat", "Orang", "Sifat"], correctAnswer: 0 }
    ],
    'civics': [
        // SD
        { question: "Dasar negara Indonesia adalah...", options: ["UUD 1945", "Pancasila", "Burung Garuda", "Bhinneka Tunggal Ika"], correctAnswer: 1 },
        { question: "Sila pertama Pancasila berlambang...", options: ["Bintang", "Rantai", "Pohon Beringin", "Kepala Banteng"], correctAnswer: 0 },
        { question: "Warna bendera Indonesia adalah...", options: ["Merah Biru", "Merah Putih", "Putih Merah", "Merah Kuning"], correctAnswer: 1 },
        { question: "Presiden dibantu oleh...", options: ["Rakyat", "DPR", "Menteri", "Polisi"], correctAnswer: 2 },
        { question: "Gotong royong artinya...", options: ["Bekerja sendiri", "Bekerja bersama", "Malas bekerja", "Menyuruh orang"], correctAnswer: 1 },
        { question: "Sikap menghargai perbedaan agama disebut...", options: ["Toleransi", "Egois", "Individualis", "Komunis"], correctAnswer: 0 },
        { question: "Pemimpin desa adalah...", options: ["Camat", "Lurah/Kades", "Bupati", "Gubernur"], correctAnswer: 1 },
        { question: "Ibukota provinsi Jawa Barat...", options: ["Semarang", "Surabaya", "Bandung", "Jakarta"], correctAnswer: 2 },
        { question: "Hari Lahir Pancasila...", options: ["1 Juni", "17 Agustus", "1 Oktober", "28 Oktober"], correctAnswer: 0 },
        { question: "Semboyan negara kita...", options: ["Garuda Pancasila", "Bhinneka Tunggal Ika", "Tut Wuri Handayani", "Merdeka"], correctAnswer: 1 },

        // SMP
        { question: "UUD 1945 disahkan pada tanggal...", options: ["17 Agustus 1945", "18 Agustus 1945", "1 Juni 1945", "20 Mei 1908"], correctAnswer: 1 },
        { question: "Lembaga pembuat undang-undang disebut...", options: ["Eksekutif", "Legislatif", "Yudikatif", "Federatif"], correctAnswer: 1 },
        { question: "Semboyan Bhinneka Tunggal Ika artinya...", options: ["Berbeda-beda tetapi satu jua", "Bersatu kita teguh", "Maju tak gentar", "Sekali merdeka tetap merdeka"], correctAnswer: 0 },
        { question: "Hak untuk memilih dalam pemilu disebut hak...", options: ["Pasif", "Aktif", "Angket", "Prerogatif"], correctAnswer: 1 },
        { question: "Ibukota baru Indonesia bernama...", options: ["Jakarta", "Nusantara", "Kutai", "Borneo"], correctAnswer: 1 },
        { question: "Lembaga yudikatif tertinggi...", options: ["MA", "DPR", "MPR", "Presiden"], correctAnswer: 0 },
        { question: "Anggota DPR dipilih melalui...", options: ["Tunjuk Presiden", "Pemilu", "Undian", "Warisan"], correctAnswer: 1 },
        { question: "Provinsi termuda di Indonesia (Papua)...", options: ["Papua Barat", "Papua Tengah", "Papua Daya", "Semua Benar"], correctAnswer: 3 },
        { question: "Organisasi PBB bidang kesehatan...", options: ["UNESCO", "UNICEF", "WHO", "FAO"], correctAnswer: 2 },
        { question: "Asas hubungan internasional Indonesia...", options: ["Bebas Aktif", "Blok Barat", "Blok Timur", "Netral"], correctAnswer: 0 },

        // SMA/SMK
        { question: "Kekuasaan tertinggi ada di tangan rakyat, disebut...", options: ["Otoriter", "Monarki", "Demokrasi", "Oligarki"], correctAnswer: 2 },
        { question: "Hak Asasi Manusia (HAM) bersifat...", options: ["Sementara", "Universal", "Lokal", "Terbatas"], correctAnswer: 1 },
        { question: "Mahkamah Konstitusi (MK) bertugas...", options: ["Mengadili Presiden", "Menguji Undang-Undang", "Membuat UU", "Menangkap Koruptor"], correctAnswer: 1 },
        { question: "Hubungan antar negara disebut hubungan...", options: ["Internasional", "Regional", "Bilateral", "Multilateral"], correctAnswer: 0 },
        { question: "Asas pemilu di Indonesia adalah...", options: ["Jurdil", "Luber Jurdil", "Terbuka", "Rahasia"], correctAnswer: 1 },
        { question: "Amandemen UUD 1945 dilakukan oleh...", options: ["DPR", "MPR", "Presiden", "MK"], correctAnswer: 1 },
        { question: "KPK adalah singkatan dari...", options: ["Komisi Pemberantas Korupsi", "Komite Penjaga Keamanan", "Komisi Pemilihan Kota", "Kelompok Peduli Kemanusiaan"], correctAnswer: 0 },
        { question: "Trias Politika membagi kekuasaan menjadi...", options: ["3", "4", "5", "2"], correctAnswer: 0 },
        { question: "Warga negara asing yang menjadi WNI melalui proses...", options: ["Naturalisasi", "Transmigrasi", "Imigrasi", "Deportasi"], correctAnswer: 0 },
        { question: "Batas laut teritorial Indonesia...", options: ["12 mil", "200 mil", "3 mil", "24 mil"], correctAnswer: 0 },
        { question: "Sikap cinta tanah air berlebihan...", options: ["Patriotisme", "Nasionalisme", "Chauvinisme", "Sukuisme"], correctAnswer: 2 },
        { question: "Hukum dasar tertulis Indonesia...", options: ["Pancasila", "UUD 1945", "Tap MPR", "Perpres"], correctAnswer: 1 },
        { question: "Menteri diangkat dan diberhentikan oleh...", options: ["DPR", "MPR", "Presiden", "Rakyat"], correctAnswer: 2 },
        { question: "Partai politik peserta pemilu disebut...", options: ["Parpol", "Ormas", "LSM", "Komunitas"], correctAnswer: 0 },
        { question: "Hak DPR untuk bertanya...", options: ["Interpelasi", "Angket", "Budget", "Imunitas"], correctAnswer: 0 }
    ],
    'ict': [
        // Umum / Campuran
        { question: "Otak dari komputer disebut...", options: ["Monitor", "CPU", "Mouse", "Keyboard"], correctAnswer: 1 },
        { question: "Alat untuk mengetik di komputer...", options: ["Mouse", "Speaker", "Keyboard", "Printer"], correctAnswer: 2 },
        { question: "Program untuk mengetik dokumen adalah...", options: ["MS Excel", "MS Word", "MS PowerPoint", "Photoshop"], correctAnswer: 1 },
        { question: "Tombol untuk menyalin (copy) adalah...", options: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + P"], correctAnswer: 0 },
        { question: "Internet singkatan dari...", options: ["Internal Network", "Interconnected Network", "International Net", "Inter Net"], correctAnswer: 1 },
        { question: "Alat untuk mencetak dokumen ke kertas...", options: ["Scanner", "Printer", "Monitor", "Speaker"], correctAnswer: 1 },
        { question: "Google adalah contoh mesin...", options: ["Cuci", "Tik", "Pencari (Search Engine)", "Pendingin"], correctAnswer: 2 },
        { question: "Sistem operasi HP yang populer...", options: ["Windows", "Android", "Linux", "MacOS"], correctAnswer: 1 },
        { question: "Media sosial untuk berbagi foto...", options: ["WhatsApp", "Instagram", "Email", "SMS"], correctAnswer: 1 },
        { question: "Virus komputer dapat dibersihkan dengan...", options: ["Sabun", "Antivirus", "Sapu", "Air"], correctAnswer: 1 },
        
        // Lanjutan
        { question: "Ekstensi file gambar adalah...", options: [".docx", ".mp3", ".jpg", ".exe"], correctAnswer: 2 },
        { question: "RAM berfungsi sebagai...", options: ["Penyimpanan Permanen", "Penyimpanan Sementara", "Pemroses Grafis", "Suara"], correctAnswer: 1 },
        { question: "Jaringan komputer tanpa kabel disebut...", options: ["LAN", "Wireless/WiFi", "Kabel", "Fiber"], correctAnswer: 1 },
        { question: "HTML adalah bahasa untuk membuat...", options: ["Aplikasi Android", "Game", "Website", "Logo"], correctAnswer: 2 },
        { question: "Tombol 'Save' biasanya bergambar...", options: ["Gunting", "Disket", "Folder", "Kaca Pembesar"], correctAnswer: 1 },
        { question: "Aplikasi pengolah angka...", options: ["Word", "Excel", "PowerPoint", "Paint"], correctAnswer: 1 },
        { question: "Browser untuk internetan...", options: ["Chrome", "Photoshop", "Winamp", "VLC"], correctAnswer: 0 },
        { question: "Perangkat keras disebut...", options: ["Software", "Hardware", "Brainware", "Malware"], correctAnswer: 1 },
        { question: "Menghapus file secara permanen...", options: ["Delete", "Shift + Delete", "Ctrl + Delete", "Alt + Delete"], correctAnswer: 1 },
        { question: "PDF adalah format file...", options: ["Dokumen", "Musik", "Video", "Program"], correctAnswer: 0 },
        { question: "Kirim pesan elektronik disebut...", options: ["E-mail", "E-book", "E-commerce", "E-money"], correctAnswer: 0 },
        { question: "Modem berfungsi untuk...", options: ["Mencetak", "Koneksi Internet", "Mengetik", "Mendengar Musik"], correctAnswer: 1 },
        { question: "Sistem operasi buatan Apple...", options: ["Windows", "Linux", "MacOS", "Android"], correctAnswer: 2 },
        { question: "Aplikasi presentasi...", options: ["Excel", "Word", "PowerPoint", "Access"], correctAnswer: 2 },
        { question: "Tempat penyimpanan online...", options: ["Harddisk", "Flashdisk", "Cloud Storage", "RAM"], correctAnswer: 2 },
        { question: "Tombol untuk membatalkan perintah...", options: ["Ctrl + Z", "Ctrl + Y", "Ctrl + S", "Ctrl + P"], correctAnswer: 0 },
        { question: "USB singkatan dari...", options: ["Universal Serial Bus", "Unit Serial Bus", "United State Bus", "Under Sea Bus"], correctAnswer: 0 },
        { question: "WWW singkatan dari...", options: ["World Wide Web", "World Web Wide", "Web World Wide", "Wide World Web"], correctAnswer: 0 },
        { question: "Layar sentuh disebut...", options: ["Touchpad", "Touchscreen", "Keypad", "Mousepad"], correctAnswer: 1 },
        { question: "Restart artinya...", options: ["Matikan", "Hidupkan Ulang", "Tidur", "Kunci"], correctAnswer: 1 }
    ]
};

// Function to get shuffled questions
// Updated default count to 25 as requested
const getQuestions = (subjectId, count = 25) => {
    if (!RAW_QUESTIONS[subjectId]) return [];
    
    // Deep copy to avoid modifying original array
    const questions = JSON.parse(JSON.stringify(RAW_QUESTIONS[subjectId]));
    
    // Shuffle and slice
    return shuffleArray(questions).slice(0, count).map((q, idx) => ({
        ...q,
        id: idx + 1 // Re-index for UI consistency
    }));
};