# Product Requirements Document (PRD)

**Nama Proyek:** Personal Portfolio & Creative Studio (Civil Engineering × hanvisuals × Vibecoding)  
**Tipe Produk:** Single-Page Static Web Portfolio  
**Target Deployment:** GitHub Pages (Client-side only, Zero-backend)  
**Dokumen:** PRD.md (v1.0.0)  
**Status:** Approved for Scaffolding & Design Specification  

---

## 1. Ringkasan Eksekutif & Tujuan Produk
Website portofolio ini dirancang sebagai halaman web personal statis (*single page portfolio*) yang modern, bersih, dan responsif penuh di perangkat ponsel maupun desktop. 

Tujuan utamanya adalah menyajikan positioning hibrida yang unik dan bernilai tinggi:
1. **Latar Belakang Keteknikan:** Mahasiswa Teknik Sipil dengan kemampuan komputasi teknis dan permodelan struktural (Autodesk Revit, AutoCAD, SAP2000, Ms. Excel, Ms. Word).
2. **Identitas Kreatif Visual (`hanvisuals`):** Creative brand & studio mandiri yang melayani jasa video editing, cinematic videos, take content media sosial, dan graphic design menggunakan software standar industri (CapCut, Canva, Adobe Photoshop, Adobe Lightroom).
3. **Keahlian Modern (Vibecoding):** Pengembang aplikasi modern berbasis AI-assisted programming (Vibecoding), automasi alur kerja, dan eksplorasi teknologi digital.

---

## 2. Ketentuan Teknis & Batasan Arsitektur
1. **Zero-Backend Architecture:** Seluruh interaksi, filter, dan modal berjalan murni di sisi browser pengguna (*client-side JavaScript*).
2. **Deployment Ready:** Kompatibel penuh dan dioptimalkan langsung untuk hosting gratis di **GitHub Pages**.
3. **Format Berkas:**
   - Seluruh kode utama dikemas dalam satu file mandiri (`index.html`) yang menyatukan struktur HTML5 semantik, CSS (Tailwind CDN + variabel CSS untuk memudahkan injeksi warna/font), dan Vanilla JavaScript murni.
   - Alternatif: Dapat dipisah rapi ke dalam tiga berkas relatif (`index.html`, `style.css`, `script.js`).
4. **Mobile-First & Responsif 100%:** Penyesuaian layout otomatis pada layar smartphone, tablet, dan desktop tanpa elemen yang terpotong (*overflow*).
5. **Manajemen Data Karya:** Data proyek dikelola melalui struktur array objek JavaScript internal yang modular, sehingga penambahan proyek baru tidak memerlukan perombakan struktur HTML/CSS.

---

## 3. Struktur & Spesifikasi Halaman (Sections)

### 3.1 Navigasi (Sticky Header)
* Logo / Nama: Menampilkan nama personal & branding identitas (`hanvisuals`).
* Menu Pintas: Tautan anchor halus (*smooth scroll*) menuju: *Home, Works, Skills, About, Contact*.

### 3.2 Hero Section
* **Headline & Sub-headline:** Perkenalan tajam yang memadukan logika rekayasa sipil, estetika visual sinematik, dan eksplorasi koding.
* **Perkenalan Brand:** Penegasan peran sebagai *Civil Engineering Student*, Founder *hanvisuals* (Creative Video & Content Production), dan *Vibecoder*.
* **Call to Action (CTA):** Tombol aksi cepat langsung mengarah ke:
  * WhatsApp Direct Chat
  * Email (mailto:)
  * Instagram (`hanvisuals` / personal)

### 3.3 Featured Works / Showcase Section
* **Filter Tab Interaktif (Client-side):**
  * `All Works`
  * `Visual & Media (hanvisuals)` (Video editing, cinematic reels, social media content)
  * `Civil Engineering` (Pemodelan struktur Revit, CAD drafting, analisis SAP2000, spreadsheet kalkulasi)
  * `Vibecoding & Tech` (Aplikasi personal, tools, automasi)
* **Project Card Grid:**
  * Gambar thumbnail proyek / placeholder visual berkualitas tinggi.
  * Tag keahlian / badge kategori (misal: *CapCut*, *Revit*, *Vibecoding*).
  * Judul karya dan deskripsi singkat hasil kerja.
* **Video Embed Modal / Lightbox (Placeholder Ready):**
  * Setiap kartu video dilengkapi pemicu pop-up modal.
  * **Spesifikasi Teknis:** Sistem menyediakan kerangka dan *spaceholder* wadah pemutar video (`iframe / container video embed`), di mana tautan URL video (YouTube / Vimeo / Google Drive / MP4) dapat langsung dimasukkan menyusul tanpa merusak tata letak pop-up.
  * Dilengkapi tombol tutup (*close* / klik luar area modal).

### 3.4 About & Skills Section
Menampilkan profil singkat perjalanan, etos kerja, dan pengelompokan software kerja ke dalam 3 kartu pilar visual:
1. **Engineering & Structure (Teknik Sipil):**
   * Autodesk Revit
   * AutoCAD
   * SAP2000
   * Microsoft Excel (Engineering Calculation & Spreadsheets)
   * Microsoft Word (Technical Documentation & Reporting)
2. **Visual & Post-Production (`hanvisuals`):**
   * CapCut
   * Canva
   * Adobe Photoshop
   * Adobe Lightroom
3. **Tech & Vibecoding:**
   * AI-Assisted Development (Vibecoding)
   * Prompt Architecture & Tooling
   * Web Scaffolding & Git / GitHub Pages

### 3.5 Contact & Social Links (Footer)
* Tautan akses langsung dan ikon media sosial:
  * LinkedIn
  * Instagram (`hanvisuals` & akun personal)
  * WhatsApp
  * Email
* Catatan hak cipta (*copyright*) dan penanda status ketersediaan jasa (*Available for freelance projects / collaboration*).

---

## 4. Rencana Tahap Lanjutan (Next Step)
* **Tahap 1:** Menunggu aset referensi visual/desain web yang akan diunggah oleh pengguna.
* **Tahap 2:** Ekstraksi token palet warna, tipografi font, dan layout hierarchy menjadi dokumen spesifikasi visual **`DESIGN.md`**.
* **Tahap 3:** Pembuatan kode lengkap `index.html` siap salin/unduh untuk deploy ke GitHub Pages.