# Design System Specification (DESIGN.md)

**Brand Identity:** Personal Brand (Civil Engineering Student & Vibecoder) × `hanvisuals` (Cinematic Video & Creative Studio)  
**Design Reference:** Editorial Minimalist, Modern Warm Canvas, High-Contrast Typography, Pill Elements  
**File Version:** 1.0.0  
**Target Environment:** Single-Page Static Web (GitHub Pages / Tailwind CSS Ready)  

---

## 1. Visual Theme & Philosophy
Gaya visual mengadopsi estetika **Modern Editorial Portfolio** yang memadukan dua karakter:
1. **Presisi Struktural (Teknik Sipil & Vibecoding):** Garis layout tegas, tata letak grid modular, dan keterbacaan data teknis yang bersih.
2. **Kepekaan Sinematik (`hanvisuals`):** Ruang negatif luas (*breathing room*), aksen tipografi serif italic artistik, fotografi portrait vertikal, dan kontras gelap-terang yang elegan.

---

## 2. Color Palette & Design Tokens

### 2.1 Core Neutral & Backgrounds
* **Base Light Canvas (Warm Alabaster):** `#F8F7F4`  
  *Latar belakang utama website; memberikan kesan hangat, tenang, dan premium (bukan putih polos #FFFFFF).*
* **Secondary Surface (Cream Card):** `#EFECE6`  
  *Digunakan untuk kontainer section sekunder dan kartu proyek versi terang.*
* **Deep Contrast Surface (Obsidian / Dark Charcoal):** `#111312`  
  *Digunakan untuk kartu proyek visual, hero banner gelap, modal video preview, dan footer.*
* **Pure Light Surface:** `#FFFFFF`  
  *Untuk kartu kerja, dialog modal, dan dropdown.*

### 2.2 Brand & Interactive Accents
* **Primary Accent (Warm Golden Butter):** `#F2CD68`  
  *Warna tombol CTA utama (`Get in Touch`, `Contact Us`), badge highlight status, dan hover efek.*
* **Primary Accent Hover:** `#E2BD54`
* **Subtle Accent Yellow (Muted Cream):** `#FDF5DF`  
  *Latar belakang tag kategori atau pill badge berbobot ringan.*
* **Engineering Slate:** `#2C3E50`  
  *Warna sekunder untuk membedakan badge kategori teknik sipil / software teknis.*

### 2.3 Typography & Border Colors
* **Text Primary (Dark):** `#181A18` (Heading & body pada background terang)
* **Text Primary (Light):** `#F7F7F7` (Heading & body pada kartu gelap)
* **Text Secondary / Muted:** `#6E726E` (Sub-teks, tanggal, deskripsi proyek)
* **Text Secondary on Dark:** `#A5A9A5`
* **Subtle Border:** `rgba(0, 0, 0, 0.08)` (Pada mode terang) / `rgba(255, 255, 255, 0.12)` (Pada kartu gelap)

---

## 3. Typography Hierarchy

### 3.1 Font Pairing
* **Primary Sans Font (Structure & Clean Modernism):** `Plus Jakarta Sans` atau `Inter` (Google Fonts)  
  *Digunakan untuk navigasi, paragraf, body text, label tombol, dan badge keahlian.*
* **Editorial Accent Font (Elegance & Cinematic Touch):** `Playfair Display` atau `Newsreader` (Italic, Serif)  
  *Digunakan khusus secara selektif pada 1-2 kata penting dalam headline utama (H1/H2) untuk menciptakan gaya editorial majalah.*

### 3.2 Scale & Weights
* **Display / Hero H1:** `text-4xl md:text-6xl font-medium tracking-tight text-primary`  
  *Pola:* `Engineering precision meets <span class="font-serif italic font-normal text-muted">cinematic vision.</span>`
* **Section Heading H2:** `text-2xl md:text-4xl font-medium tracking-tight`
* **Card Title H3:** `text-lg md:text-xl font-semibold`
* **Body / Paragraf:** `text-sm md:text-base leading-relaxed text-secondary`
* **Small Labels & Metadata:** `text-xs uppercase tracking-widest font-semibold`

---

## 4. UI Components & Layout Structure

### 4.1 Header & Sticky Navigation
* **Container:** Minimal pill navbar melayang (*floating navigation*) atau fixed header dengan latar `backdrop-blur-md bg-[#F8F7F4]/80`.
* **Left:** Brand Mark: `hanvisuals` (Semi-bold Sans) berjejer dengan titik indikator ketersediaan proyek (🟢 *Available*).
* **Center (Desktop):** Tautan minimalis (*Home, Works, About & Skills, Contact*) dengan teks kecil bernuansa abu netral.
* **Right:** Tombol CTA Kapsul (`rounded-full px-5 py-2.5 bg-[#F2CD68] text-black font-semibold text-xs hover:bg-[#E2BD54] transition`).

### 4.2 Hero Section (Asymmetrical Editorial Split)
* **Left Column (Content & Storytelling):**
  * Sub-label kapsul kecil: `• CIVIL ENGINEERING × CREATIVE STUDIO`
  * Large Headline: Memadukan Sans-Serif tegas dengan Serif Italic.
  * Deskripsi ringkas: Peran

## 6. Motion & Micro-interactions (Smooth & Tactile Experience)

Agar antarmuka terasa hidup, responsif, dan premium layaknya website studio kreatif modern, terapkan aturan interaksi berikut:

### 6.1 Card & Interactive Element States
* **Hover Lift (Elevation):**
  * Setiap kartu proyek, pill filter, dan kartu pilar keahlian harus memiliki transisi halus.
  * Kelas Tailwind: `transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-lg`
* **Click / Press Feedback (Micro-Bounce):**
  * Memberikan sensasi taktil saat diklik atau di-tap pada layar HP.
  * Kelas Tailwind: `active:scale-[0.98] active:translate-y-0`

### 6.2 Button Interactions
* **Primary Button (Warm Gold):**
  * State default: `bg-[#F2CD68] text-black shadow-sm`
  * State hover: `hover:bg-[#E2BD54] hover:shadow-md hover:-translate-y-0.5`
  * State active: `active:scale-95 transition-all duration-200`
* **Filter Pills:**
  * Pergantian status aktif tab menggunakan transisi warna dan transformasi skala lembut (`transition-colors duration-200`).

### 6.3 Modal & Dialog Transitions (Video Lightbox)
* **Backdrop Fade:** Transisi opacity dari `0%` ke `100%` dalam 200ms (`transition-opacity duration-200 ease-out`).
* **Modal Scale Pop-up:**
  * Muncul: Dari `scale-95 opacity-0` menjadi `scale-100 opacity-100` dengan kurva `cubic-bezier(0.16, 1, 0.3, 1)`.
  * Menutup: Transisi kembali ke `scale-95 opacity-0` dalam 150ms.

### 6.4 Page Smoothness
* **Smooth Navigation:** Tambahkan `html { scroll-behavior: smooth; }` agar saat menu navbar diklik, perpindahan ke bagian bawah meluncur mulus.
