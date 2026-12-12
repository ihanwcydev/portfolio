(function () {
  "use strict";

  const PROFILE = {
    whatsapp: "6281334535073",
    email: "muhammadroihannn@gmail.com"
  };

  const HERO_PERSONAS = {
    executive: {
      src: "assets/images/opt/roihan-editorial-blazer.webp",
      alt: "Muhammad Roihan Wicahyo mengenakan blazer formal",
      title: "Muhammad Roihan Wicahyo",
      sub: "Kediri & Malang · Teknik Sipil FT-UB × hanvisuals"
    },
    engineering: {
      src: "assets/images/opt/roihan-site-grade.webp",
      alt: "Muhammad Roihan Wicahyo mengenakan helm proyek dan kemeja HMS FT-UB di pabrik precast WIKA Beton",
      title: "Teknik Sipil FT Universitas Brawijaya",
      sub: "Kunjungan Lapangan Precast · HMS FT-UB"
    },
    creative: {
      src: "assets/images/opt/roihan-editorial-grade.webp",
      alt: "Muhammad Roihan Wicahyo dalam potret editorial kasual bernuansa hangat",
      title: "Founder hanvisuals Studio",
      sub: "Video Sinematik · Color Grading · Desain Grafis"
    }
  };

  const PROJECTS_DATA = [
    {
      id: "han-01",
      title: "Showreel Video Sinematik & Reels Kampus",
      category: "visual",
      categoryLabel: "Visual & Media",
      date: "2026 · hanvisuals",
      tools: ["CapCut", "Adobe Lightroom", "Cinematic Reels"],
      thumbnail: "https://img.youtube.com/vi/PsygIflVrgU/hqdefault.jpg",
      fallbackThumbnail: "assets/images/opt/roihan-outdoor-grade.webp",
      width: 480,
      height: 360,
      mediaType: "youtube",
      videoEmbedUrl: "https://www.youtube.com/embed/PsygIflVrgU?autoplay=1&rel=0",
      externalUrl: "https://youtu.be/PsygIflVrgU",
      externalLabel: "Tonton di YouTube",
      description: "Kompilasi video sinematik dan vertical reels produksi hanvisuals dengan transisi ritmis, penataan audio atmosferik, dan koreksi warna editorial."
    },
    {
      id: "civ-01",
      title: "Pemodelan Struktur BIM 3D & Analisis Gedung Bertingkat",
      category: "civil",
      categoryLabel: "Teknik Sipil",
      date: "Semester 5 · FT-UB",
      tools: ["Autodesk Revit", "SAP2000", "AutoCAD"],
      thumbnail: "assets/images/opt/gedung-revit-bim.webp",
      fallbackThumbnail: "assets/images/opt/roihan-site-grade.webp",
      fullImage: "assets/images/gedung-revit-bim.png",
      width: 1917,
      height: 1017,
      mediaType: "image",
      externalUrl: "assets/images/gedung-revit-bim.png",
      externalLabel: "Lihat Gambar HD",
      description: "Pemodelan struktural 3D terintegrasi (kolom, balok lantai 2 sampai 5, rangka atap rooftop, tie beam, dan pondasi tiang pancang) di Autodesk Revit 2025 yang terhubung dengan analisis pembebanan SAP2000."
    },
    {
      id: "vibe-01",
      title: "SiteReport: Aplikasi PWA Laporan Harian Konstruksi",
      category: "vibecoding",
      categoryLabel: "Vibecoding",
      date: "2026 · Next.js + Supabase",
      tools: ["Next.js", "Supabase", "TypeScript", "PWA"],
      thumbnail: "assets/images/opt/sitereport-preview.webp",
      fallbackThumbnail: "assets/images/opt/gedung-revit-bim.webp",
      fullImage: "assets/images/opt/sitereport-preview.webp",
      width: 1603,
      height: 915,
      mediaType: "app",
      externalUrl: "https://sitereportid.vercel.app",
      externalLabel: "Buka SiteReport",
      description: "Aplikasi web (PWA) laporan harian proyek konstruksi dengan alur maker-checker: pelaksana menginput progres, cuaca, tenaga kerja, alat, dan foto dari HP, lalu pengawas memverifikasi atau meminta revisi lengkap dengan BOQ, Kurva S, dan pelacakan termin."
    },
    {
      id: "vibe-02",
      title: "Koleksi Demo Website Kafe Interaktif (hanvisuals)",
      category: "vibecoding",
      categoryLabel: "Vibecoding",
      date: "2026 · GitHub Pages",
      tools: ["HTML5 & CSS3", "Vanilla JS", "GitHub Pages"],
      thumbnail: "assets/images/opt/cafe-demo-preview.webp",
      fallbackThumbnail: "assets/images/opt/mockup-laptop.webp",
      fullImage: "assets/images/opt/cafe-demo-preview.webp",
      width: 1602,
      height: 915,
      mediaType: "image",
      externalUrl: "https://hanvisuals-co.github.io/cafe-demos/",
      externalLabel: "Buka Direktori Demo",
      description: "Katalog 9 prototipe website interaktif untuk kafe dan bakery di Malang (termasuk OURA Coffee & Dining, Labore Coffee Eatery, Roketto Coffee, dan Padaswatu) yang dirancang sebagai demo pitching Show, Don't Tell oleh hanvisuals."
    }
  ];

  const STORY_CHAPTERS = [
    {
      id: "field",
      label: "Lapangan FT-UB",
      title: "Presisi numerik di kelas dan lapangan konstruksi",
      desc: "Sebagai mahasiswa Semester 5 S1 Teknik Sipil Fakultas Teknik Universitas Brawijaya, saya terbiasa memodelkan struktur gedung di Revit dan mengecek perilaku gaya dalam dengan SAP2000 serta spreadsheet teknis.",
      img: "assets/images/opt/roihan-site-grade.webp",
      alt: "Muhammad Roihan Wicahyo di fasilitas beton pracetak WIKA Beton bersama HMS FT-UB",
      caption: "Kunjungan Lapangan Precast · HMS FT-UB"
    },
    {
      id: "studio",
      label: "Studio hanvisuals",
      title: "Narasi visual yang rapi dan berkarakter",
      desc: "Melalui hanvisuals, saya menangani pengambilan gambar, penyuntingan ritmis di CapCut, color grading di Adobe Lightroom, serta penyusunan materi grafis di Photoshop dan Canva untuk personal brand maupun organisasi.",
      img: "assets/images/opt/roihan-outdoor-grade.webp",
      alt: "Potret outdoor hasil color grading hanvisuals",
      caption: "Color Grading & Visual Direction · hanvisuals"
    },
    {
      id: "code",
      label: "Vibecoding",
      title: "Mengubah logika teknik menjadi alat web nyata",
      desc: "Dengan pendekatan Vibecoding, saya menyusun spesifikasi produk (PRD), merancang antarmuka interaktif, dan membangun aplikasi nyata seperti PWA laporan konstruksi SiteReport serta katalog website demo kafe.",
      img: "assets/images/opt/roihan-editorial-blazer.webp",
      alt: "Potret profesional Muhammad Roihan Wicahyo",
      caption: "Product Spec & Client-Side Web Builder"
    }
  ];

  const SCOPE_OPTIONS = {
    "Visual & Video (hanvisuals)": ["Video Reels & Event", "Take Konten Lapangan", "Color Grading Foto", "Desain Feed & Deck"],
    "Civil Engineering (BIM & CAD)": ["Pemodelan 3D Revit", "Drafting 2D AutoCAD", "Analisis SAP2000", "Spreadsheet Kalkulasi"],
    "Vibecoding & Web Interaktif": ["Website Portofolio / Brand", "Landing Page Animasi", "Kalkulator / Tool Web", "Automasi Alur Kerja"]
  };

  let lastFocusedEl = null;
  let activeModalId = null;

  function setupHeaderScroll() {
    const header = document.getElementById("siteHeader");
    if (!header) return;
    const sync = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 36);
    };
    window.addEventListener("scroll", sync, { passive: true });
    sync();
  }

  function setupStudioMenu() {
    const menu = document.getElementById("studioMenu");
    const openBtn = document.getElementById("menuOpenBtn");
    const closeBtn = document.getElementById("menuCloseBtn");
    if (!menu || !openBtn || !closeBtn) return;

    const getFocusable = () => Array.from(menu.querySelectorAll('a[href], button:not([disabled])'));

    function openMenu() {
      lastFocusedEl = document.activeElement;
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeMenu() {
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    openBtn.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", closeMenu);

    menu.querySelectorAll(".studio-menu__link").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (!menu.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key === "Tab") {
        const items = getFocusable();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function setupHeroPersona() {
    const buttons = document.querySelectorAll(".persona-btn");
    const img = document.getElementById("heroPortraitImg");
    const title = document.getElementById("heroCaptionTitle");
    const sub = document.getElementById("heroCaptionSub");
    if (!buttons.length || !img || !title || !sub) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-persona");
        const data = HERO_PERSONAS[key];
        if (!data) return;

        buttons.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        img.style.opacity = "0.35";
        setTimeout(() => {
          img.src = data.src;
          img.alt = data.alt;
          title.textContent = data.title;
          sub.textContent = data.sub;
          img.style.opacity = "1";
        }, 120);
      });
    });
  }

  function setupMarqueeToggle() {
    const band = document.getElementById("marqueeBand");
    const btn = document.getElementById("marqueeToggle");
    if (!band || !btn) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      band.classList.add("is-paused");
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = "Putar";
    }

    btn.addEventListener("click", () => {
      const paused = band.classList.toggle("is-paused");
      btn.setAttribute("aria-pressed", paused ? "true" : "false");
      btn.textContent = paused ? "Putar" : "Jeda";
    });
  }

  function renderProjects(category) {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    const list = category === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === category);

    if (!list.length) {
      grid.innerHTML = `
        <div class="works-empty">
          <p class="section-sub" style="margin-inline:auto">Belum ada karya pada kategori ini. Pilih tab Semua Karya untuk melihat seluruh proyek.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = list.map((p, index) => {
      const isLead = index === 0 && list.length > 1;
      const isReverseLead = list.length === 4 && index === 3;
      const isDark = index % 2 === 1;
      const classes = [
        "work-card",
        isLead ? "work-card--lead" : "",
        isReverseLead ? "work-card--lead-reverse" : "",
        isDark ? "work-card--dark" : ""
      ].filter(Boolean).join(" ");

      const catClass = p.category === "civil"
        ? "work-card__cat--civil"
        : p.category === "visual"
          ? "work-card__cat--visual"
          : "work-card__cat--vibecoding";

      const actionText = p.mediaType === "youtube" ? "Putar Showreel" : p.mediaType === "app" ? "Buka Detail App" : "Pratinjau Karya";
      const btnStyle = isDark ? "btn-liquid--butter" : "btn-liquid--dark";

      return `
        <article class="${classes}" data-sc-reveal="${index % 2 === 0 ? "up" : "left"}" data-sc-reveal-at="0.05 0.35">
          <div class="work-card__media">
            <img
              src="${p.thumbnail}"
              width="${p.width}"
              height="${p.height}"
              loading="lazy"
              alt="${p.title}"
              data-fallback="${p.fallbackThumbnail || ""}"
            />
          </div>
          <div class="work-card__body">
            <div>
              <div class="work-card__meta">
                <span class="work-card__cat ${catClass}">${p.categoryLabel}</span>
                <span class="work-card__date">${p.date}</span>
              </div>
              <h3 class="work-card__title">${p.title}</h3>
              <p class="work-card__desc">${p.description}</p>
            </div>
            <div>
              <div class="work-card__tools" aria-label="Perangkat lunak yang digunakan">
                ${p.tools.map((t) => `<span class="work-card__tool">${t}</span>`).join("")}
              </div>
              <div class="work-card__actions" style="margin-top:0.9rem">
                <button type="button" class="btn-liquid ${btnStyle}" data-open-modal="${p.id}">
                  <span class="btn-liquid__fill" aria-hidden="true"></span>
                  <span>${actionText}</span>
                </button>
                ${p.externalUrl ? `
                  <a class="work-card__ext" href="${p.externalUrl}" target="_blank" rel="noopener">
                    <span>${p.externalLabel}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ` : ""}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("img[data-fallback]").forEach((img) => {
      img.addEventListener("error", function handleErr() {
        const fb = img.getAttribute("data-fallback");
        if (fb && img.src !== fb) {
          img.removeEventListener("error", handleErr);
          img.src = fb;
        }
      });
    });

    if (window.ScrollCraft && window.ScrollCraft.instances.length) {
      window.ScrollCraft.instances[0].layout();
    }
  }

  function setupWorksFilterAndModal() {
    const tablist = document.getElementById("worksTablist");
    const grid = document.getElementById("projectsGrid");
    const modal = document.getElementById("projectModal");
    const closeBtn = document.getElementById("modalCloseBtn");
    const mediaBox = document.getElementById("modalMedia");
    if (!tablist || !grid || !modal || !closeBtn || !mediaBox) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.setAttribute("aria-selected", t === tab ? "true" : "false"));
        renderProjects(tab.getAttribute("data-filter") || "all");
      });
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          tabs[(idx + 1) % tabs.length].focus();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          tabs[(idx - 1 + tabs.length) % tabs.length].focus();
        }
      });
    });

    function openModal(id, triggerEl) {
      const p = PROJECTS_DATA.find((item) => item.id === id);
      if (!p) return;

      lastFocusedEl = triggerEl || document.activeElement;
      activeModalId = id;

      document.getElementById("modalCategory").textContent = p.categoryLabel;
      document.getElementById("modalDate").textContent = p.date;
      document.getElementById("modalTitle").textContent = p.title;
      document.getElementById("modalDesc").textContent = p.description;
      document.getElementById("modalTools").innerHTML = p.tools
        .map((t) => `<span class="work-card__tool" style="background:rgba(255,255,255,0.09);color:#f5f3ee;border-color:rgba(255,255,255,0.14)">${t}</span>`)
        .join("");

      const extLink = document.getElementById("modalExtLink");
      if (p.externalUrl) {
        extLink.href = p.externalUrl;
        extLink.textContent = `${p.externalLabel} ↗`;
        extLink.hidden = false;
      } else {
        extLink.hidden = true;
      }

      if (p.mediaType === "youtube" && p.videoEmbedUrl) {
        mediaBox.innerHTML = `<iframe src="${p.videoEmbedUrl}" title="${p.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
      } else {
        const src = p.fullImage || p.thumbnail;
        mediaBox.innerHTML = `<img src="${src}" alt="${p.title}">`;
      }

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeModal() {
      if (modal.hidden) return;
      modal.hidden = true;
      mediaBox.innerHTML = "";
      document.body.style.overflow = "";
      activeModalId = null;
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-modal]");
      if (!btn) return;
      openModal(btn.getAttribute("data-open-modal"), btn);
    });

    closeBtn.addEventListener("click", closeModal);
    document.getElementById("modalCloseFooterBtn").addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
      } else if (e.key === "Tab") {
        const focusables = Array.from(modal.querySelectorAll('a[href]:not([hidden]), button:not([disabled])'));
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    renderProjects("all");
  }

  function setupProcessTimeline() {
    const section = document.getElementById("process");
    const steps = Array.from(document.querySelectorAll(".timeline-step"));
    const panels = Array.from(document.querySelectorAll(".proof-panel"));
    if (!section || !steps.length || !panels.length) return;

    let currentStep = 0;

    function setActiveStep(idx) {
      if (idx === currentStep && steps[idx].classList.contains("is-active")) return;
      currentStep = idx;
      steps.forEach((s, i) => {
        const active = i === idx;
        s.classList.toggle("is-active", active);
        s.setAttribute("aria-pressed", active ? "true" : "false");
      });
      panels.forEach((p, i) => p.classList.toggle("is-active", i === idx));
    }

    function syncFromProgress() {
      const rawP = parseFloat(section.style.getPropertyValue("--sc-p")) || 0;
      const idx = rawP < 0.34 ? 0 : rawP < 0.68 ? 1 : 2;
      setActiveStep(idx);
    }

    window.addEventListener("scroll", () => requestAnimationFrame(syncFromProgress), { passive: true });
    setActiveStep(0);

    // Clicking a step scrolls the pinned act directly to that step's window so scroll and state stay matched
    steps.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        const targets = [0.15, 0.5, 0.85];
        const top = section.getBoundingClientRect().top + window.scrollY;
        const travel = Math.max(section.offsetHeight - window.innerHeight, 1);
        const y = top + travel * targets[idx];
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
        setActiveStep(idx);
      });
    });

    // Interactive Engineering Bending Moment toggle
    const beamPath = document.getElementById("beamMomentPath");
    const beamMeta = document.getElementById("beamLoadMeta");
    const loadBtns = document.querySelectorAll("[data-load-case]");
    loadBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-load-case");
        loadBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        if (mode === "point") {
          beamPath.setAttribute("d", "M 40 120 L 200 185 L 360 120");
          beamMeta.textContent = "Momen Maksimum Tengah Bentang: PL / 4 (Beban Terpusat)";
        } else {
          beamPath.setAttribute("d", "M 40 120 Q 200 205 360 120");
          beamMeta.textContent = "Momen Maksimum Tengah Bentang: qL^2 / 8 (Beban Merata)";
        }
      });
    });

    // Interactive Raw vs Lightroom Graded photo comparator
    const compareBox = document.getElementById("gradeCompare");
    const rangeInput = document.getElementById("gradeRange");
    if (compareBox && rangeInput) {
      const updateWipe = (val) => {
        const clamped = Math.max(0, Math.min(100, Number(val)));
        compareBox.style.setProperty("--wipe", clamped + "%");
        rangeInput.value = String(clamped);
      };

      rangeInput.addEventListener("input", () => updateWipe(rangeInput.value));

      let dragging = false;
      const movePointer = (clientX) => {
        const rect = compareBox.getBoundingClientRect();
        if (!rect.width) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        updateWipe(pct);
      };

      compareBox.addEventListener("pointerdown", (e) => {
        dragging = true;
        movePointer(e.clientX);
      });
      window.addEventListener("pointermove", (e) => {
        if (dragging) movePointer(e.clientX);
      });
      window.addEventListener("pointerup", () => {
        dragging = false;
      });
    }
  }

  function setupStackKeyboardFocus() {
    const stackSection = document.getElementById("stack");
    const rail = document.getElementById("stackRail");
    if (!stackSection || !rail) return;

    const cards = Array.from(rail.children);
    stackSection.addEventListener("focusin", (e) => {
      const card = e.target.closest(".stack-card");
      if (!card) return;
      const idx = cards.indexOf(card);
      if (idx < 0) return;
      const frac = idx / Math.max(cards.length - 1, 1);
      const top = stackSection.getBoundingClientRect().top + window.scrollY;
      const travel = Math.max(stackSection.offsetHeight - window.innerHeight, 1);
      window.scrollTo({ top: top + travel * frac, behavior: "instant" });
    });
  }

  function setupStoryTabs() {
    const btns = Array.from(document.querySelectorAll("[data-story-id]"));
    const titleEl = document.getElementById("storyTitle");
    const descEl = document.getElementById("storyDesc");
    const imgEl = document.getElementById("storyImg");
    const capEl = document.getElementById("storyCaption");
    if (!btns.length || !titleEl || !descEl || !imgEl || !capEl) return;

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = STORY_CHAPTERS.find((c) => c.id === btn.getAttribute("data-story-id"));
        if (!ch) return;
        btns.forEach((b) => b.setAttribute("aria-selected", b === btn ? "true" : "false"));
        titleEl.textContent = ch.title;
        descEl.textContent = ch.desc;
        imgEl.src = ch.img;
        imgEl.alt = ch.alt;
        capEl.textContent = ch.caption;
      });
    });
  }

  function setupScopeConfigurator() {
    const discBtns = Array.from(document.querySelectorAll("[data-scope-disc]"));
    const delivContainer = document.getElementById("scopeDeliverables");
    const timeBtns = Array.from(document.querySelectorAll("[data-scope-time]"));
    const previewEl = document.getElementById("scopePreview");
    const form = document.getElementById("inquiryForm");
    const nameInput = document.getElementById("inquiryName");
    const msgInput = document.getElementById("inquiryMessage");
    const feedbackEl = document.getElementById("inquiryFeedback");
    const waBtn = document.getElementById("sendWaBtn");
    const mailBtn = document.getElementById("sendMailBtn");
    if (!discBtns.length || !delivContainer || !previewEl || !form) return;

    let selectedDisc = "Visual & Video (hanvisuals)";
    let selectedDelivs = new Set(["Video Reels & Event"]);
    let selectedTime = "1 sampai 2 Minggu";

    function renderDeliverables() {
      const items = SCOPE_OPTIONS[selectedDisc] || [];
      delivContainer.innerHTML = items.map((item) => {
        const active = selectedDelivs.has(item);
        return `<button type="button" class="chip-btn" data-deliv="${item}" aria-pressed="${active ? "true" : "false"}">${item}</button>`;
      }).join("");
    }

    function updatePreview() {
      const delivText = selectedDelivs.size ? Array.from(selectedDelivs).join(", ") : "Belum dipilih";
      previewEl.innerHTML = `<strong>Ringkasan Brief:</strong> ${selectedDisc} | Output: ${delivText} | Target: ${selectedTime}`;
    }

    discBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedDisc = btn.getAttribute("data-scope-disc");
        discBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        const firstDefault = (SCOPE_OPTIONS[selectedDisc] || [])[0];
        selectedDelivs = firstDefault ? new Set([firstDefault]) : new Set();
        renderDeliverables();
        updatePreview();
      });
    });

    delivContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-deliv]");
      if (!btn) return;
      const val = btn.getAttribute("data-deliv");
      if (selectedDelivs.has(val)) {
        if (selectedDelivs.size > 1) selectedDelivs.delete(val);
      } else {
        selectedDelivs.add(val);
      }
      renderDeliverables();
      updatePreview();
    });

    timeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedTime = btn.getAttribute("data-scope-time");
        timeBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        updatePreview();
      });
    });

    function validateInputs() {
      const name = nameInput.value.trim();
      const msg = msgInput.value.trim();
      nameInput.setAttribute("aria-invalid", name ? "false" : "true");
      msgInput.setAttribute("aria-invalid", msg ? "false" : "true");

      if (!name || !msg) {
        feedbackEl.className = "form-feedback is-error";
        feedbackEl.textContent = !name
          ? "Perhatian: isi Nama Anda terlebih dahulu sebelum mengirim brief."
          : "Perhatian: tulis ringkasan kebutuhan proyek agar pesan jelas.";
        (!name ? nameInput : msgInput).focus();
        return null;
      }
      const delivText = Array.from(selectedDelivs).join(", ");
      const fullText = `Halo Roihan, saya ${name}.\n\nDisiplin: ${selectedDisc}\nKebutuhan: ${delivText}\nTarget Waktu: ${selectedTime}\nCatatan: ${msg}`;
      return { name, fullText };
    }

    waBtn.addEventListener("click", () => {
      const res = validateInputs();
      if (!res) return;
      feedbackEl.className = "form-feedback is-success";
      feedbackEl.textContent = "Brief siap. Membuka WhatsApp di tab baru...";
      const url = `https://wa.me/${PROFILE.whatsapp}?text=${encodeURIComponent(res.fullText)}`;
      window.open(url, "_blank", "noopener");
    });

    mailBtn.addEventListener("click", () => {
      const res = validateInputs();
      if (!res) return;
      feedbackEl.className = "form-feedback is-success";
      feedbackEl.textContent = "Brief siap. Membuka aplikasi email...";
      const subject = `Kolaborasi ${selectedDisc} dari ${res.name}`;
      const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(res.fullText)}`;
      window.location.href = mailto;
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      waBtn.click();
    });

    renderDeliverables();
    updatePreview();
  }

  function setupHeroMotionCanvas() {
    const hero = document.getElementById("home");
    const canvas = document.getElementById("heroMotionCanvas");
    const toggleBtn = document.getElementById("heroMotionToggle");
    if (!hero || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let rafId = 0;
    let inView = true;
    let userPaused = reduceMotion;
    let pointerX = 0.5;
    let pointerY = 0.45;
    let targetX = 0.5;
    let targetY = 0.45;

    const orbs = [
      { bx: 0.16, by: 0.28, r: 0.22, sx: 0.22, sy: 0.17, ph: 0.4 },
      { bx: 0.78, by: 0.24, r: 0.28, sx: 0.18, sy: 0.24, ph: 2.1 },
      { bx: 0.52, by: 0.82, r: 0.25, sx: 0.15, sy: 0.19, ph: 4.0 }
    ];

    const nodes = Array.from({ length: 24 }, (_, i) => ({
      bx: (i % 6) / 5,
      by: Math.floor(i / 6) / 3,
      ax: 16 + (i % 5) * 6,
      ay: 14 + (i % 4) * 7,
      sp: 0.45 + (i % 7) * 0.11,
      ph: i * 0.85
    }));

    function resize() {
      const rect = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(rect.width, 320);
      h = Math.max(rect.height, 420);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(timeMs) {
      const t = timeMs * 0.001;
      pointerX += (targetX - pointerX) * 0.06;
      pointerY += (targetY - pointerY) * 0.06;

      ctx.clearRect(0, 0, w, h);

      // Ambient dark lit spheres inspired by studio motion depth
      orbs.forEach((orb, idx) => {
        const cx = orb.bx * w + Math.sin(t * orb.sx + orb.ph) * 44 + (pointerX - 0.5) * (idx === 1 ? -46 : 32);
        const cy = orb.by * h + Math.cos(t * orb.sy + orb.ph) * 34 + (pointerY - 0.5) * (idx === 1 ? -34 : 24);
        const rad = Math.min(w, h) * orb.r;

        const grad = ctx.createRadialGradient(cx - rad * 0.32, cy - rad * 0.32, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0, "rgba(242, 205, 104, 0.14)");
        grad.addColorStop(0.38, "rgba(38, 43, 40, 0.62)");
        grad.addColorStop(0.88, "rgba(21, 24, 22, 0.88)");
        grad.addColorStop(1, "rgba(17, 19, 18, 0)");

        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Thin rotating arc ring around each sphere
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(t * (idx % 2 === 0 ? 0.18 : -0.14) + orb.ph);
        ctx.beginPath();
        ctx.arc(0, 0, rad * 0.88, 0, Math.PI * 0.72);
        ctx.strokeStyle = "rgba(242, 205, 104, 0.22)";
        ctx.lineWidth = 1.25;
        ctx.stroke();
        ctx.restore();
      });

      // Moving structural frame mesh responding to pointer
      const pts = nodes.map((n) => {
        const x = (0.08 + n.bx * 0.84) * w + Math.sin(t * n.sp + n.ph) * n.ax + (pointerX - 0.5) * 26;
        const y = (0.1 + n.by * 0.8) * h + Math.cos(t * n.sp * 0.9 + n.ph) * n.ay + (pointerY - 0.5) * 20;
        return { x, y };
      });

      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < Math.min(w * 0.24, 250)) {
            const alpha = (1 - dist / Math.min(w * 0.24, 250)) * 0.22;
            ctx.strokeStyle = `rgba(242, 205, 104, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      const mx = pointerX * w;
      const my = pointerY * h;
      pts.forEach((p) => {
        const near = Math.hypot(p.x - mx, p.y - my) < 170;
        ctx.beginPath();
        ctx.arc(p.x, p.y, near ? 3.2 : 2, 0, Math.PI * 2);
        ctx.fillStyle = near ? "rgba(242, 205, 104, 0.75)" : "rgba(245, 243, 238, 0.26)";
        ctx.fill();
      });
    }

    function loop(now) {
      if (userPaused || !inView) {
        rafId = 0;
        return;
      }
      drawFrame(now);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (!rafId && !userPaused && inView) {
        rafId = requestAnimationFrame(loop);
      }
    }

    if (finePointer) {
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        targetX = (e.clientX - r.left) / Math.max(r.width, 1);
        targetY = (e.clientY - r.top) / Math.max(r.height, 1);
      }, { passive: true });
    }

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
        if (inView && !userPaused) start();
      }, { threshold: 0.05 });
      obs.observe(hero);
    }

    if (toggleBtn) {
      const syncBtn = () => {
        toggleBtn.setAttribute("aria-pressed", userPaused ? "true" : "false");
        toggleBtn.textContent = userPaused ? "Putar Latar" : "Jeda Latar";
      };
      syncBtn();
      toggleBtn.addEventListener("click", () => {
        userPaused = !userPaused;
        syncBtn();
        if (userPaused) {
          drawFrame(performance.now());
        } else {
          start();
        }
      });
    }

    window.addEventListener("resize", () => {
      resize();
      if (userPaused) drawFrame(0);
    }, { passive: true });

    resize();
    drawFrame(0);
    if (!userPaused) start();
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (window.ScrollCraft) {
      window.ScrollCraft.mount(document.body);
    }
    setupHeaderScroll();
    setupHeroMotionCanvas();
    setupStudioMenu();
    setupHeroPersona();
    setupMarqueeToggle();
    setupWorksFilterAndModal();
    setupProcessTimeline();
    setupStackKeyboardFocus();
    setupStoryTabs();
    setupScopeConfigurator();
  });
})();
