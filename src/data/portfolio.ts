// src/data/portfolio.ts

export const personalInfo = {
  name: "Ferhan",
  fullName: "Muhamad Ferhan",
  title: "Full Stack Developer",
  tagline: "Crafting digital experiences with clean code and elegant design",
  description:
    "Saya adalah seorang web developer yang passionate dalam membangun aplikasi web modern yang elegant, performant, dan user-friendly. Dengan pengalaman dalam berbagai teknologi frontend dan backend, saya selalu berusaha menghadirkan solusi terbaik untuk setiap project.",
  email: "ferhan142009@gmail.com",
  phone: "+62 851-1990-2576",
  location: "Bandung, Indonesia",
  github: "https://github.com/ehann14",
  instagram: "https://www.instagram.com/ehann.31",
  whatsapp: "https://wa.me/6285119902576",
  cvUrl: "/cv-ehan.pdf",
  avatar: "images/I'm.jpeg",
};

export const skills = [
  { name: "HTML", level:87, category: "Frontend" },
  { name: "CSS", level: 82, category: "Frontend" },
  { name: "JavaScript", level: 82, category: "Frontend" },
  { name: "Tailwind CSS", level: 80, category: "Frontend" },
  { name: "Next.js", level: 75, category: "Frontend" },
  { name: "PHP", level: 85, category: "Backend" },
  { name: "Laravel", level: 85, category: "Backend" },
  { name: "Python", level: 87, category: "Backend" },
  { name: "MySQL", level: 85, category: "Database" },
];

export const projects = [
  {
    id: 1,
    title: "Virtual Tour SMKN 11 Bandung 360°",
    description:
      "Aplikasi virtual tour berbasis web menggunakan teknologi 360° panorama untuk menjelajahi lingkungan sekolah secara interaktif. Dilengkapi dengan hotspot navigasi dan informasi detail setiap area.",
    image: "/images/vitour11.png",
    tags: ["JavaScript", "Tailwind CSS", "HTML/CSS", "PHP", "Laravel"],
    liveUrl: "https://vitour11.ehangg.my.id/",
    githubUrl: "https://github.com/ehann14/vitour11",
    featured: true,
  },
  {
    id: 2,
    title: "ehanzstore.id – Marketplace Akun COC",
    description:
      "Marketplace jual beli akun Clash of Clans dengan katalog yang bisa difilter berdasarkan Town Hall, fitur bandingkan akun, sistem garansi dan cek garansi, booking DP, serta titip jual akun. Transaksi diarahkan aman lewat WhatsApp, dilengkapi testimoni pembeli terverifikasi.",
    image: "/images/ehanstore.png",
    tags: ["Laravel", "PHP", "MySQL", "JavaScript"],
    liveUrl: "https://ehangg.my.id/",
    githubUrl: "https://github.com/ehann14",
    featured: false,
  },
  {
    id: 5,
    title: "FleetFlow – Company Profile Ekspor Impor",
    description:
      "Website company profile untuk perusahaan jasa logistik ekspor-impor. Menampilkan hero slider, halaman layanan (ekspor, impor, customs clearance, logistik global), fitur tracking pengiriman, berita terbaru, testimoni klien, kontak via WhatsApp, serta pilihan bahasa Indonesia dan Inggris.",
    image: "/images/fleetflow.png",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://company-export.vercel.app/",
    githubUrl: "https://github.com/ehann14",
    featured: false,
  },
  {
    id: 6,
    title: "Fourloop – Thrift Terkurasi",
    description:
      "Website toko thrift preloved asal Bandung dengan landing page bercerita: kisah brand, alur kurasi empat tahap, halaman koleksi mingguan, dan testimoni pembeli. Pemesanan dilakukan lewat chat WhatsApp, dengan desain yang santai dan khas anak muda.",
    image: "/images/fourloop.png",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://thrift-fourloop-y4z1.vercel.app/",
    githubUrl: "https://github.com/ehann14",
    featured: false,
  },
  {
    id: 4,
    title: "Company Profile",
    description:
      "Website company profile PT Ehan ini bertujuan membangun kredibilitas digital perusahaan ekspor-impor dan memudahkan koneksi dengan mitra bisnis global. Desainnya mengusung nuansa premium minimalis dengan kombinasi warna krem-emas, tipografi elegan, serta tata letak responsif yang halus dan profesional di semua perangkat.",
    image: "/images/PTEhan.png",
    tags: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://pt-ehan.vercel.app/",
    githubUrl: "https://github.com/ehann14/PT-Ehan",
    featured: false,
  },
];

export const certificates = [
  {
    id: 1,
    title: "Guinness World Record: Partisipasi dalam Pembuatan Program Aplikasi Terbanyak dari Amazon",
    issuer: "Prestasi Junior Indonesia",
    date: "2025",
    image: "/images/AWS.jpg",
    url: "#",
  },
  {
    id: 2,
    title: "AI Ready ASEAN Certification",
    issuer: "Amazon & Prestasi Junior Indonesia",
    date: "2025",
    image: "/images/AI Ready ASEAN_page-0001.jpg",
    url: "#",
  },
  {
    id: 3,
    title: "Sertifikat Web Hosting",
    issuer: "NamaHosting",
    date: "2025",
    image: "/images/namahosting.png",
    url: "#",
  },
];

export const experiences = [
  {
    id: 5,
    type: "project",
    title: "Membangun EHANZSTORE.ID – Marketplace Akun Clash of Clans",
    company: "Proyek Pribadi",
    period: "12 Oktober 2026 – Sekarang",
    description:
      "Merancang dan membangun marketplace jual beli akun Clash of Clans dari nol, dimulai 12 Oktober 2026. Fiturnya mencakup katalog akun dengan filter Town Hall, bandingkan akun, sistem garansi dan cek garansi, booking DP, titip jual akun, serta testimoni pembeli, dengan transaksi yang diarahkan aman lewat WhatsApp.",
    tags: ["Full Stack", "Laravel", "MySQL", "E-Commerce", "UI/UX"],
  },
  {
    id: 6,
    type: "project",
    title: "Membuat Website Kelurahan Sukaraja",
    company: "Kelurahan Sukaraja, Kota Bandung",
    period: "2026",
    description:
      "Membangun website resmi Kelurahan Sukaraja dengan Laravel dan MySQL. Halaman publiknya mencakup profil kelurahan, informasi dan pengumuman, data kependudukan, peta wilayah RW, serta katalog layanan administrasi. Dilengkapi panel admin untuk mengelola konten, pengurus RT/RW, FAQ, dan kinerja, plus statistik pengunjung, log aktivitas, dan pemblokiran IP.",
    tags: ["Full Stack", "Laravel", "MySQL", "Admin Panel", "UI/UX"],
  },
  {
    id: 2,
    type: "education",
    title: "Membuat Projek Website Virtual Tour SMKN 11 Bandung",
    company: "SMK Negeri 11 Bandung",
    period: "2025 – 2026",
    description:
      "Membuat website virtual tour SMK Negeri 11 Bandung (Vitour11) sebagai media pengenalan lingkungan sekolah secara online. Dibangun menggunakan Laravel dan MySQL sebagai proyek kelompok di sekolah.",
    tags: ["Laravel", "MySQL", "Virtual Tour", "Web Dev"],
  },
  {
    id: 3,
    type: "education",
    title: "Membuat Projek Website Berita",
    company: "SMK Negeri 11 Bandung",
    period: "2025 – 2026",
    description: "Merancang dan mengembangkan website berita responsif dengan fitur kategori, pencarian, dan manajemen konten sederhana. Proyek ini mengimplementasikan Laravel serta Git/GitHub untuk version control dan deployment, sebagai bagian dari praktikum pengembangan web sekolah.",
    tags: ["Frontend Dev", "Responsive Design", "HTML/CSS/JS", "Git & GitHub", "UI/UX"]
  },
  {
    id: 4,
    type: "education",
    title: "Siswa SMK Jurusan RPL",
    company: "SMK Negeri 11 Bandung",
    period: "2024 – 2027",
    description: "Menempuh pendidikan di jurusan Rekayasa Perangkat Lunak dengan fokus pada penguatan logika melalui dasar pemrograman dan algoritma. Materi juga mencakup pengenalan basis data, jaringan komputer, serta praktik terbaik dalam pengembangan perangkat lunak sebagai fondasi menuju kompetensi teknis yang lebih mendalam.",
    tags: ["Dasar Pemrograman", "Algoritma & Logika", "Database Dasar", "Jaringan Komputer", "RPL Fundamentals"]
  },
];