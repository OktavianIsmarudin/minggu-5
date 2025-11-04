# Panduan Push ke GitHub

## Langkah-langkah Upload ke GitHub Repository OktavianIsmarudin

### 1. Buat Repository Baru di GitHub

1. Buka browser dan pergi ke: https://github.com/OktavianIsmarudin
2. Login ke akun GitHub Anda
3. Klik tombol **"New"** atau **"+"** di pojok kanan atas, pilih **"New repository"**
4. Isi form:
   - **Repository name**: `news-app-minggu5` (atau nama lain yang Anda inginkan)
   - **Description**: `React Native News App dengan Navigation - Praktikum Minggu 5`
   - **Visibility**: Pilih **Public** (agar bisa diakses untuk submission)
   - **JANGAN** centang "Add a README file" (sudah ada di project)
   - **JANGAN** pilih .gitignore (sudah ada)
5. Klik **"Create repository"**

### 2. Hubungkan Local Repository dengan GitHub

Setelah repository dibuat, GitHub akan menampilkan instruksi. Copy URL repository Anda.
URL akan berbentuk: `https://github.com/OktavianIsmarudin/news-app-minggu5.git`

Jalankan command berikut di PowerShell:

```powershell
# Masuk ke folder project
cd 'c:\Pongs\semester 7\Pemrorgaraman Aplikasi Bergerak\praktikum\minggu 5'

# Tambahkan remote repository
git remote add origin https://github.com/OktavianIsmarudin/news-app-minggu5.git

# Rename branch ke main (optional, tergantung preferensi)
git branch -M main

# Push ke GitHub
git push -u origin main
```

### 3. Verifikasi Upload

1. Refresh halaman repository di GitHub
2. Anda akan melihat semua file sudah ter-upload
3. File README.md akan otomatis ditampilkan di halaman repository

### 4. Dapatkan Link Repository

Setelah push berhasil, copy URL repository Anda:
```
https://github.com/OktavianIsmarudin/news-app-minggu5
```

Link ini yang akan Anda masukkan ke Laporan Praktikum.

---

## Jika Ada Error "Authentication Failed"

Jika muncul error saat push karena authentication, gunakan Personal Access Token:

### Cara Membuat Personal Access Token:

1. Pergi ke: https://github.com/settings/tokens
2. Klik **"Generate new token"** → **"Generate new token (classic)"**
3. Isi:
   - **Note**: `Token for News App`
   - **Expiration**: 90 days (atau sesuai kebutuhan)
   - **Select scopes**: Centang **"repo"** (full control)
4. Klik **"Generate token"**
5. **COPY TOKEN** yang muncul (hanya tampil 1 kali!)

### Gunakan Token saat Push:

```powershell
# Format URL dengan token:
git remote set-url origin https://[USERNAME]:[TOKEN]@github.com/OktavianIsmarudin/news-app-minggu5.git

# Contoh (ganti [TOKEN] dengan token Anda):
git remote set-url origin https://OktavianIsmarudin:ghp_xxxxxxxxxxxx@github.com/OktavianIsmarudin/news-app-minggu5.git

# Push
git push -u origin main
```

---

## Update File di Repository (Jika Ada Perubahan)

Jika Anda melakukan perubahan dan ingin update GitHub:

```powershell
cd 'c:\Pongs\semester 7\Pemrorgaraman Aplikasi Bergerak\praktikum\minggu 5'

# Tambahkan perubahan
git add .

# Commit dengan message
git commit -m "Update: [deskripsi perubahan]"

# Push ke GitHub
git push
```

---

## Checklist Sebelum Submit

- [ ] Repository sudah dibuat di GitHub
- [ ] Semua file sudah ter-push
- [ ] README.md tampil dengan baik di GitHub
- [ ] LAPORAN_PRAKTIKUM.md bisa dibuka di GitHub
- [ ] File `screens/news-detail.js` menunjukkan implementasi yang benar
- [ ] Link repository sudah dicopy untuk submission

---

## Link Repository Anda

Setelah push berhasil, update link ini di Laporan Praktikum:

**Repository:** `https://github.com/OktavianIsmarudin/[nama-repo-anda]`

Ganti `[nama-repo-anda]` dengan nama repository yang Anda buat (misal: `news-app-minggu5`)

---

## Troubleshooting

### Error: "remote origin already exists"
```powershell
git remote remove origin
git remote add origin https://github.com/OktavianIsmarudin/news-app-minggu5.git
```

### Error: "failed to push some refs"
```powershell
# Pull dulu jika ada conflict
git pull origin main --allow-unrelated-histories

# Lalu push lagi
git push -u origin main
```

### Ingin Reset dan Mulai Lagi
```powershell
# Hapus folder .git
Remove-Item -Recurse -Force .git

# Mulai dari awal (ikuti panduan dari langkah 2)
```

---

**Status Saat Ini:**
✅ Git repository sudah diinisialisasi
✅ Initial commit sudah dibuat (34 files)
✅ README.md dan LAPORAN_PRAKTIKUM.md sudah dibuat
🔄 **Selanjutnya**: Buat repository di GitHub dan push

