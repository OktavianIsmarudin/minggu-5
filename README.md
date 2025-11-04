# News App - React Native dengan Navigation

Aplikasi berita mobile menggunakan React Native dan Expo dengan fitur navigasi dan detail berita.

## 📱 Fitur Aplikasi

- ✅ **Home Screen**: Daftar berita dengan thumbnail dan preview
- ✅ **News Detail Screen**: Tampilan lengkap berita dengan gambar, tanggal, judul, dan konten
- ✅ **Navigation**: Navigasi smooth antar halaman
- ✅ **Responsive Design**: Layout yang responsif dan user-friendly
- ✅ **Scroll Support**: Support untuk konten panjang dengan ScrollView

## 🚀 Teknologi

- **React Native** 0.74.5
- **Expo** ~51.0.28
- **Native Base** ^3.4.28 (UI Components)
- **React Navigation** ^6.x
- **React** 18.2.0

## 📦 Instalasi

```bash
# Clone repository
git clone https://github.com/OktavianIsmarudin/[nama-repo].git

# Masuk ke folder project
cd minggu-5

# Install dependencies
npm install

# Jalankan aplikasi
npm start
```

## 🎯 Cara Menjalankan

```bash
# Start Expo development server
npx expo start

# Pilih platform:
# - Tekan 'a' untuk Android emulator
# - Tekan 'i' untuk iOS simulator  
# - Scan QR code dengan Expo Go app di smartphone
```

## 📂 Struktur Project

```
minggu 5/
├── App.js                 # Entry point aplikasi
├── app/                   # App router (expo-router)
│   ├── _layout.js
│   ├── index.js
│   ├── news-detail.js
│   └── (tabs)/           # Tab navigation
├── screens/              # Screen components
│   ├── home.js          # Home screen dengan list berita
│   ├── news-detail.js   # Detail screen berita (UPDATED)
│   ├── profile.js
│   ├── video.js
│   └── for-you.js
├── components/           # Reusable components
│   ├── header.js        # Custom header dengan back button
│   └── index.js
├── datas.js             # Mock data berita
└── assets/              # Images dan assets
```

## 🎨 Screenshots

### Home Screen
Menampilkan daftar berita dengan:
- Featured news (horizontal scroll)
- List berita dengan thumbnail dan preview

### News Detail Screen  
Menampilkan detail berita lengkap:
- Gambar berita (full width)
- Tanggal publikasi
- Judul berita
- Konten lengkap (scrollable)

## 💡 Implementasi Utama

### Navigation dengan Params
```javascript
// Di Home Screen
navigation.navigate("News Detail", { item: item })

// Di News Detail Screen
const params = route?.params?.item || {};
```

### News Detail Component
```javascript
<ScrollView>
  <Header title="News" withBack={true} />
  <Image source={{ uri: params.image }} />
  <Box p={4}>
    <Text>{params.date}</Text>
    <Heading>{params.title}</Heading>
    <Text>{params.content}</Text>
  </Box>
</ScrollView>
```

## 📝 Praktikum

Proyek ini merupakan hasil praktikum Pemrograman Aplikasi Bergerak Minggu 5:
- **Topik**: Navigation dan Detail Screen
- **Tugas**: Implementasi News Detail Screen dengan image, date, title, dan content
- **Dokumentasi Lengkap**: Lihat file `LAPORAN_PRAKTIKUM.md`

## 👨‍💻 Developer

**Oktavian Ismarudin**
- GitHub: [@OktavianIsmarudin](https://github.com/OktavianIsmarudin)
- Praktikum: Pemrograman Aplikasi Bergerak Semester 7

## 📄 License

Project ini dibuat untuk keperluan pembelajaran dan praktikum.

---

**Catatan**: Pastikan semua dependencies terinstall dengan benar sebelum menjalankan aplikasi.
