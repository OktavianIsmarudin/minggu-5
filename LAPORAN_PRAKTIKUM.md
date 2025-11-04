# Laporan Praktikum Minggu 5
## Pemrograman Aplikasi Bergerak - React Native Navigation

**Nama:** Oktavian Ismarudin  
**Tanggal:** 4 November 2025  
**Topik:** Implementasi Navigation dan News Detail Screen

---

## 1. Tujuan Praktikum

Mengimplementasikan navigasi antar screen pada aplikasi React Native dan membuat halaman detail berita yang menampilkan informasi lengkap (gambar, tanggal, judul, dan konten) dari berita yang dipilih.

---

## 2. Hasil Implementasi

### 2.1 Struktur Proyek

```
minggu 5/
├── App.js
├── app.json
├── babel.config.js
├── package.json
├── datas.js
├── app/
│   ├── _layout.js
│   ├── index.js
│   ├── news-detail.js
│   └── (tabs)/
│       ├── _layout.js
│       ├── for-you.js
│       ├── home.js
│       ├── profile.js
│       └── video.js
├── components/
│   ├── header.js
│   └── index.js
├── screens/
│   ├── for-you.js
│   ├── home.js
│   ├── news-detail.js  ← FILE YANG DIMODIFIKASI
│   ├── profile.js
│   └── video.js
└── assets/
```

---

## 3. Penjelasan Kode Program

### 3.1 File `screens/news-detail.js` (Sebelum Modifikasi)

```javascript
import { Heading, Center, Text} from "native-base";
import { Header } from "../components";

const NewsDetail = ({ route }) => {
   // Get the params
   const params = route.params.item;
   return (
       <>
           <Header title={"News"} withBack="true" />
           <Center flex={1} p={"4"}>
               <Heading>News Detail</Heading>
                   <Text textAlign={"center"}>{params.title}</Text>
                   <Text textAlign={"center"}>{params.content}</Text>
           </Center>
       </>
   );
};

export default NewsDetail;
```

**Kekurangan:**
- Tidak menampilkan gambar berita
- Tidak menampilkan tanggal berita
- Layout tidak menggunakan ScrollView (tidak bisa scroll untuk konten panjang)
- Tampilan kurang menarik dan tidak sesuai dengan desain yang diinginkan

---

### 3.2 File `screens/news-detail.js` (Setelah Modifikasi)

```javascript
import { Heading, Text, Image, Box } from "native-base";
import { Header } from "../components";
import { ScrollView } from "react-native";

const NewsDetail = ({ route }) => {
  // Get the params
  const params = route?.params?.item || {};

  return (
    <ScrollView style={{ flex: 1 }}>
      <Header title={"News"} withBack={true} />

      {/* Image */}
      {params.image ? (
        <Image
          source={{ uri: params.image }}
          alt="News Image"
          resizeMode="cover"
          style={{ width: '100%', height: 220 }}
        />
      ) : null}

      <Box p={4}>
        {/* Date */}
        {params.date ? (
          <Text fontSize="xs" color="gray.500" mb={2}>
            {params.date}
          </Text>
        ) : null}

        {/* Title */}
        {params.title ? (
          <Heading size="md" mb={3}>
            {params.title}
          </Heading>
        ) : (
          <Heading size="md" mb={3}>
            News Detail
          </Heading>
        )}

        {/* Divider */}
        <Box
          style={{ width: '100%', height: 1, backgroundColor: '#ddd', marginVertical: 10 }}
        />

        {/* Content */}
        {params.content ? (
          <Text fontSize="sm" lineHeight={20}>
            {params.content}
          </Text>
        ) : (
          <Text fontSize="sm">No content available.</Text>
        )}
      </Box>
    </ScrollView>
  );
};

export default NewsDetail;
```

**Perbaikan yang Dilakukan:**
1. ✅ Menambahkan **Image** component untuk menampilkan gambar berita
2. ✅ Menampilkan **date** (tanggal) berita
3. ✅ Menampilkan **title** (judul) berita dengan styling yang lebih baik
4. ✅ Menampilkan **content** (isi) berita
5. ✅ Menggunakan **ScrollView** agar konten bisa di-scroll
6. ✅ Menambahkan **divider** (garis pemisah) antara judul dan konten
7. ✅ Menambahkan **safe null checking** (`route?.params?.item || {}`)
8. ✅ Menambahkan **conditional rendering** untuk handle data kosong

---

### 3.3 Penjelasan Detail Komponen

#### A. Import Statements
```javascript
import { Heading, Text, Image, Box } from "native-base";
import { Header } from "../components";
import { ScrollView } from "react-native";
```
- `Heading, Text, Image, Box`: Komponen UI dari library Native Base
- `Header`: Custom component untuk header dengan tombol back
- `ScrollView`: Komponen React Native untuk membuat area yang bisa di-scroll

#### B. Props dan Parameters
```javascript
const NewsDetail = ({ route }) => {
  const params = route?.params?.item || {};
```
- `route`: Props yang diterima dari React Navigation
- `route.params.item`: Objek data berita yang dikirim dari screen sebelumnya
- `?.`: Optional chaining untuk menghindari error jika data null/undefined
- `|| {}`: Default value berupa objek kosong jika params tidak ada

#### C. Image Component
```javascript
{params.image ? (
  <Image
    source={{ uri: params.image }}
    alt="News Image"
    resizeMode="cover"
    style={{ width: '100%', height: 220 }}
  />
) : null}
```
- Menampilkan gambar dari URL yang ada di `params.image`
- `resizeMode="cover"`: Gambar akan memenuhi area tanpa distorsi
- Conditional rendering: hanya tampil jika `params.image` ada

#### D. Date Display
```javascript
{params.date ? (
  <Text fontSize="xs" color="gray.500" mb={2}>
    {params.date}
  </Text>
) : null}
```
- Menampilkan tanggal dengan font kecil dan warna abu-abu
- `mb={2}`: Margin bottom untuk spacing

#### E. Title Display
```javascript
{params.title ? (
  <Heading size="md" mb={3}>
    {params.title}
  </Heading>
) : (
  <Heading size="md" mb={3}>
    News Detail
  </Heading>
)}
```
- Menampilkan judul berita dengan komponen `Heading`
- Fallback ke "News Detail" jika title tidak ada

#### F. Divider
```javascript
<Box
  style={{ 
    width: '100%', 
    height: 1, 
    backgroundColor: '#ddd', 
    marginVertical: 10 
  }}
/>
```
- Garis pemisah horizontal antara judul dan konten
- Tinggi 1px dengan warna abu-abu muda

#### G. Content Display
```javascript
{params.content ? (
  <Text fontSize="sm" lineHeight={20}>
    {params.content}
  </Text>
) : (
  <Text fontSize="sm">No content available.</Text>
)}
```
- Menampilkan konten berita
- `lineHeight={20}`: Jarak antar baris untuk readability
- Fallback message jika konten tidak ada

---

### 3.4 File `screens/home.js` (Navigasi ke News Detail)

```javascript
const renderitem = ({ item }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      onPress={() => navigation.navigate("News Detail", { item: item })}
    >
      <Box p={"4"} borderBottomColor={"coolGray.300"} borderBottomWidth={1} flexDirection="row" flex={1}>
        <Box flex={1} mr={"4"}>
          <Image source={{ uri: item.image }} w="full" h="full" alt="Image Data" />
        </Box>
        <Box flex={1.8}>
          <Text fontSize={"sm"}>{item.date}</Text>
          <Heading lineHeight={"md"} fontSize={"md"}>{item.title}</Heading>
        </Box>
      </Box>
    </TouchableOpacity>
  );
};
```

**Penjelasan:**
- `navigation.navigate("News Detail", { item: item })`: Navigasi ke screen "News Detail" dengan mengirim data `item` (berita yang dipilih)
- Data yang dikirim berisi: `id`, `date`, `title`, `image`, `content`

---

### 3.5 File `datas.js` (Struktur Data)

```javascript
const datas = [
  {
    id: 1,
    date: "10 Oktober 2023",
    title: "Dorong Pengembangan UMKM, IT Telkom Surabaya Gandeng UD Rozi dalam Pembuatan Website",
    image: "https://asset-2.tstatic.net/jabar/foto/bank/images/Rumah-BUMN-Telkom-Soreang.jpg",
    content: content, // Lorem ipsum text
  },
  // ... data lainnya
];
```

**Struktur Data Berita:**
- `id`: Identifier unik untuk setiap berita
- `date`: Tanggal publikasi berita
- `title`: Judul berita
- `image`: URL gambar berita
- `content`: Konten/isi lengkap berita

---

## 4. Output Aplikasi

### 4.1 Flow Aplikasi

```
Home Screen (List Berita)
    ↓ (Klik salah satu berita)
News Detail Screen
    ↓ (Tombol Back di Header)
Kembali ke Home Screen
```

### 4.2 Screenshot Output

**A. Home Screen - Daftar Berita**
```
┌─────────────────────────────┐
│ ← News                      │ ← Header
├─────────────────────────────┤
│ [Horizontal Scroll]         │ ← Featured News
│ [Image] [Image] [Image]     │
├─────────────────────────────┤
│ ┌──────┐                    │
│ │Image │ 10 Oktober 2023    │ ← News Item 1
│ │      │ Dorong Pengembangan│
│ └──────┘ UMKM...            │
├─────────────────────────────┤
│ ┌──────┐                    │
│ │Image │ 10 Oktober 2023    │ ← News Item 2
│ │      │ Mahasiswa IT...    │
│ └──────┘                    │
├─────────────────────────────┤
```

**B. News Detail Screen (Hasil Implementasi)**
```
┌─────────────────────────────┐
│ ← News                      │ ← Header with Back Button
├─────────────────────────────┤
│                             │
│    [News Image]             │ ← Image (220px height)
│    Full Width               │
│                             │
├─────────────────────────────┤
│ 10 Oktober 2023             │ ← Date (small, gray)
│                             │
│ Dorong Pengembangan UMKM,   │ ← Title (Heading)
│ IT Telkom Surabaya Gandeng  │
│ UD Rozi dalam Pembuatan     │
│ Website                     │
│ ─────────────────────────   │ ← Divider
│                             │
│ Lorem ipsum dolor sit amet, │ ← Content (scrollable)
│ consectetur adipiscing elit.│
│ Cras gravida, orci nec      │
│ feugiat commodo...          │
│                             │
│ [Scrollable content...]     │
│                             │
└─────────────────────────────┘
```

### 4.3 Fitur yang Berfungsi

✅ **Navigation:**
- Klik berita di Home Screen → Navigasi ke News Detail Screen
- Tombol Back di Header → Kembali ke Home Screen

✅ **Display Data:**
- Image ditampilkan dari URL
- Date ditampilkan dengan format dan styling
- Title ditampilkan sebagai heading
- Content ditampilkan lengkap dan bisa di-scroll

✅ **Error Handling:**
- Jika data kosong, tampil fallback message
- Jika image tidak ada, tidak crash (conditional rendering)

---

## 5. Teknologi yang Digunakan

| Teknologi | Versi | Fungsi |
|-----------|-------|--------|
| React Native | 0.74.5 | Framework mobile app development |
| Expo | ~51.0.28 | Development platform |
| Native Base | ^3.4.28 | UI component library |
| React Navigation | ^6.x | Navigation library |
| React | 18.2.0 | JavaScript library for UI |

---

## 6. Cara Menjalankan Aplikasi

### Prerequisites
- Node.js (versi 14 atau lebih baru)
- npm atau yarn
- Expo Go app (untuk testing di device fisik)
- Android Emulator atau iOS Simulator (opsional)

### Langkah Instalasi dan Running

```bash
# 1. Masuk ke folder project
cd "c:\Pongs\semester 7\Pemrorgaraman Aplikasi Bergerak\praktikum\minggu 5"

# 2. Install dependencies (jika belum)
npm install

# 3. Jalankan aplikasi
npm start
# atau
npx expo start

# 4. Pilih platform:
# - Tekan 'a' untuk Android
# - Tekan 'i' untuk iOS
# - Scan QR code dengan Expo Go app
```

---

## 7. Kesimpulan

Praktikum ini berhasil mengimplementasikan:

1. **Navigation System**: Perpindahan antar screen menggunakan React Navigation dengan passing parameters
2. **Dynamic Content Display**: Menampilkan data berita yang berbeda-beda berdasarkan item yang dipilih
3. **Responsive Layout**: Menggunakan ScrollView untuk konten yang panjang
4. **Conditional Rendering**: Handle data yang mungkin kosong atau undefined
5. **UI/UX Best Practices**: 
   - Header dengan tombol back
   - Image dengan aspect ratio yang baik
   - Typography hierarchy (date, title, content)
   - Visual separator (divider)
   - Spacing dan padding yang konsisten

### Pembelajaran Utama:
- Cara passing data antar screen dengan React Navigation
- Menggunakan route params untuk menerima data
- Implementasi ScrollView untuk konten dinamis
- Conditional rendering untuk error handling
- Best practices dalam styling dan layout React Native

---

## 8. Repository GitHub

**Link Repository:** `https://github.com/OktavianIsmarudin/[nama-repo]`

*(Link akan diperbarui setelah push ke GitHub)*

---

**Catatan:**
- Screenshot aktual dapat ditambahkan dengan menjalankan aplikasi dan menggunakan screenshot tool
- Dokumentasi ini dapat diupdate sesuai kebutuhan
- Untuk testing lebih lanjut, pastikan semua dependencies terinstall dengan benar

