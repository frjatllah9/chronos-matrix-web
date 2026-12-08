(() => {
  const THEME_KEY = "dashboard-theme";
  const BG_KEY = "dashboard-background";
  const LANG_KEY = "dashboard-language";
  const BOOKMARKS_KEY = "chronosmatrix-saved-urls";

  const BG_OPTIONS = new Set([
    "tema1.jpg",
    "tema2.jpg",
    "tema3.jpeg",
    "tema4.avif",
    "tema5.jpg",
    "tema6.jpg"
  ]);

  const I18N = {
    "nav.home": ["Beranda", "Home"],
    "nav.bookmarks": ["Disimpan", "Bookmarks"],
    "nav.schedule": ["Jadwal", "Schedule"],
    "nav.project": ["Proyek", "Projects"],
    "nav.settings": ["Pengaturan", "Settings"],
    "nav.logout": ["Keluar", "Log out"],
    "home.greeting": ["Hai Firja,", "Hey Firja,"],
    "home.weather": ["Hari ini hujan!", "It's rainy today!"],
    "home.search": ["Cari pelajaran, tutor...", "Search lessons, tutors..."],
    "summary.completedLessons": ["Pelajaran selesai", "Completed lessons"],
    "summary.curriculumDone": ["Kurikulum selesai", "Curriculum done"],
    "summary.storage": ["Penyimpanan", "Storage"],
    "summary.virtualServer": ["Server privat virtual", "Virtual private server"],
    "summary.cloudStorage": ["Penyimpanan cloud", "Cloud storage"],
    "activity.title": ["Aktivitas terbaru", "Recent activity"],
    "activity.all": ["Semua", "All"],
    "activity.newTask": ["Tugas baru", "New task"],
    "activity.dueTomorrow": ["Jatuh tempo besok", "Due tomorrow"],
    "activity.exams": ["Ujian", "Exams"],
    "activity.graded": ["Dinilai", "Graded"],
    "blocking.title": ["Catatan hambatan", "Blocking log"],
    "blocking.default": ["Default", "Default"],
    "blocking.highestProgress": ["Progres tertinggi", "Highest progress"],
    "blocking.needsFocus": ["Perlu perhatian", "Needs focus"],
    "bookmarks.title": ["Tautan Favorit", "Favorite Links"],
    "bookmarks.subtitle": ["Kumpulkan situs web dan tautan penting Anda.", "Keep your favorite websites and useful links in one place."],
    "bookmarks.saved": ["URL tersimpan", "Saved URLs"],
    "bookmarks.description": ["Simpan tautan dengan nama dan keterangan agar mudah ditemukan kembali.", "Save links with a name and description so they are easy to find again."],
    "bookmarks.addUrl": ["Tambah URL", "Add URL"],
    "schedule.title": ["Jadwal", "Schedule"],
    "schedule.subtitle": ["Atur jadwal belajar dan kegiatan Anda.", "Organize your study schedule and activities."],
    "schedule.activities": ["Jadwal kegiatan", "Activity schedule"],
    "schedule.description": ["Ruang untuk melihat dan mengelola jadwal belajar Anda.", "View and manage your study schedule here."],
    "project.title": ["Proyek", "Projects"],
    "project.subtitle": ["Pantau pekerjaan dan proyek yang sedang Anda kerjakan.", "Track your current work and projects."],
    "project.list": ["Daftar proyek", "Project list"],
    "project.description": ["Ruang kerja untuk menyimpan rencana dan progres proyek Anda.", "A workspace for your project plans and progress."],
    "settings.title": ["Pengaturan", "Settings"],
    "settings.subtitle": ["Atur preferensi tampilan ChronosMatrix.", "Manage your ChronosMatrix display preferences."],
    "settings.appearance": ["Tampilan", "Appearance"],
    "settings.appearanceDescription": ["Pilih tampilan yang nyaman digunakan. Preferensi disimpan di browser ini.", "Choose your preferred appearance. Your choice is saved in this browser."],
    "settings.theme": ["Tema aplikasi", "App theme"],
    "settings.themeDescription": ["Ubah antara tampilan terang dan gelap.", "Switch between light and dark appearance."],
    "settings.language": ["Bahasa", "Language"],
    "settings.background": ["Latar belakang", "Background"],
    "settings.backgroundDescription": ["Pilih gambar tema dari folder ./assets/.", "Choose a theme image from ./assets/."],
    "sidebar.sync": ["Sinkronkan dengan Google", "Sync with Google"],
    "calendar.lesson": ["Pelajaran", "Lesson"],
    "calendar.exam": ["Ujian", "Exam"],
    "calendar.club": ["Klub", "Club"],
    "calendar.todayTimeline": ["LINIMASA HARI INI", "TODAY'S TIMELINE"]
  };

  const ACTIVITIES = [
    { name: "Rina Kusuma", initials: "RK", color: "#2563eb", topic: "Struktur Data • Tree & Graph", status: "New task", time: "10m ago" },
    { name: "Dimas Pratama", initials: "DP", color: "#059669", topic: "Linux Server • Nginx Reverse Proxy", status: "Due tomorrow", time: "1h ago" },
    { name: "Nadia Putri", initials: "NP", color: "#db2777", topic: "Jaringan Komputer • Subnetting", status: "Exam schedule", time: "3h ago" },
    { name: "Bima Saputra", initials: "BS", color: "#d97706", topic: "Basis Data • Query Optimization", status: "Lab graded", time: "Yesterday" }
  ];

  const BLOCKING_ITEMS = [
    { title: "SSL Renewal Automation", tutor: "VPS 1 • Certbot Cron", progress: 82, color: "#10b981", members: ["FK", "AL"] },
    { title: "Backup Snapshot Sync", tutor: "Google Drive • Rclone", progress: 47, color: "#3b82f6", members: ["FK", "DP", "RN"] },
    { title: "Disk Quota Alert Rule", tutor: "Server Storage • Monitoring", progress: 25, color: "#f59e0b", members: ["FK", "BS"] }
  ];

  const CALENDAR_EVENTS = {
    "2026-10-14": [
      { time: "09:00", title: "Distributed Systems", meta: "Ruang A2 • Lesson", type: "purple" },
      { time: "13:00", title: "Midterm Lab Quiz", meta: "Lab 3 • Exam", type: "pink" },
      { time: "16:00", title: "Cloud Study Club", meta: "Online • Club", type: "amber" }
    ],
    "2026-10-15": [
      { time: "10:30", title: "Container Networking", meta: "Lab 1 • Lesson", type: "purple" }
    ]
  };

  let currentLang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "id";
  let activeActivityFilter = "all";
  let activeCourseSort = "default";
  let calYear = 2026;
  let calMonth = 9; // October (0-indexed)
  let selectedDate = "2026-10-14";
  let editingBookmarkId = null;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function t(key) {
    const row = I18N[key];
    if (!row) return key;
    return row[currentLang === "id" ? 0 : 1];
  }

  function showToast(msg) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function openDetailModal(title, htmlContent) {
    $("#modalTitle").textContent = title;
    $("#modalBody").innerHTML = htmlContent;
    $("#detailModal").classList.add("open");
  }

  function closeDetailModal() {
    $("#detailModal").classList.remove("open");
  }

  // Theme & Background
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.dataset.theme = isDark ? "dark" : "light";
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
    $$("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(isDark));
      const lbl = btn.querySelector("[data-theme-toggle-label]");
      if (lbl) {
        lbl.textContent = currentLang === "en"
          ? (isDark ? "Light Mode" : "Dark Mode")
          : (isDark ? "Mode Terang" : "Mode Gelap");
      }
    });
  }

  function applyBackground(bg) {
    const chosen = BG_OPTIONS.has(bg) ? bg : "tema1.jpg";
    document.body.style.setProperty("--page-background-image", `url("./assets/${chosen}")`);
    localStorage.setItem(BG_KEY, chosen);
    $$("[data-background-option]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.backgroundOption === chosen));
    });
    const status = $("[data-background-status]");
    if (status) {
      const num = chosen.replace(/\.[^.]+$/, "").replace("tema", "");
      status.textContent = currentLang === "en" ? `Theme ${num} selected` : `Tema ${num} dipilih`;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "id";
    localStorage.setItem(LANG_KEY, currentLang);
    document.documentElement.lang = currentLang;

    $$("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });

    const langCurrent = $("#languageCurrent");
    const langTarget = $("#languageTarget");
    if (langCurrent && langTarget) {
      langCurrent.textContent = currentLang === "id" ? "Bahasa Indonesia" : "English";
      langTarget.textContent = currentLang === "id" ? "English" : "Bahasa Indonesia";
    }

    applyTheme(document.body.dataset.theme || "light");
    applyBackground(localStorage.getItem(BG_KEY) || "tema1.jpg");
    renderActivities();
    renderCourses();
    renderBookmarks();
  }

  // Auth & Intro
  function enterDashboard() {
    document.body.classList.remove("mode-auth");
    $("#authWrapper").hidden = true;
    $("#appShell").hidden = false;
    switchView("home");
    renderCalendar();
    renderTimeline(selectedDate);
    renderActivities();
    renderCourses();
    renderBookmarks();
  }

  function exitToAuth() {
    $("#appShell").hidden = true;
    $("#authWrapper").hidden = false;
    document.body.classList.add("mode-auth");
  }

  // Navigation
  function switchView(viewName) {
    $$(".nav-btn[data-view]").forEach((btn) => {
      const active = btn.dataset.view === viewName;
      btn.classList.toggle("active", active);
      if (active) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    $$(".app-view").forEach((panel) => {
      const isMatch = panel.dataset.viewPanel === viewName;
      panel.hidden = !isMatch;
      panel.classList.toggle("is-active", isMatch);
    });

    const isHome = viewName === "home";
    $("#rightSchedulePanel").hidden = !isHome;
    $("#appShell").classList.toggle("is-workspace-view", !isHome);
  }

  // Home Lists
  function renderActivities() {
    const q = ($("#searchInput")?.value || "").trim().toLowerCase();
    const list = $("#activityList");
    if (!list) return;

    const filtered = ACTIVITIES.filter((item) => {
      const matchesFilter = activeActivityFilter === "all" || item.status === activeActivityFilter;
      const matchesQuery = !q || item.name.toLowerCase().includes(q) || item.topic.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });

    if (!filtered.length) {
      list.innerHTML = `<p class="activity-topic">${currentLang === "en" ? "No matching activity." : "Tidak ada aktivitas yang cocok."}</p>`;
      return;
    }

    list.innerHTML = filtered.map((item) => `
      <div class="activity-item" data-act-name="${item.name}" data-act-topic="${item.topic}" data-act-status="${item.status}">
        <div class="activity-left">
          <div class="avatar" style="background:${item.color}">${item.initials}</div>
          <div>
            <div class="activity-name">${item.name}</div>
            <div class="activity-topic">${item.topic}</div>
          </div>
        </div>
        <div>
          <span class="status-badge">${item.status}</span>
          <div class="activity-topic" style="text-align:right;margin-top:2px;">${item.time}</div>
        </div>
      </div>
    `).join("");

    $$("#activityList .activity-item").forEach((el) => {
      el.addEventListener("click", () => {
        openDetailModal(el.dataset.actName, `<p><strong>Topik:</strong> ${el.dataset.actTopic}</p><p><strong>Status:</strong> ${el.dataset.actStatus}</p>`);
      });
    });
  }

  function renderCourses() {
    const q = ($("#searchInput")?.value || "").trim().toLowerCase();
    const list = $("#coursesList");
    if (!list) return;

    let items = BLOCKING_ITEMS.filter((c) => !q || c.title.toLowerCase().includes(q) || c.tutor.toLowerCase().includes(q));
    if (activeCourseSort === "high") items = [...items].sort((a, b) => b.progress - a.progress);
    if (activeCourseSort === "low") items = [...items].sort((a, b) => a.progress - b.progress);

    if (!items.length) {
      list.innerHTML = `<p class="course-tutor">${currentLang === "en" ? "No matching entries." : "Tidak ada data yang cocok."}</p>`;
      return;
    }

    list.innerHTML = items.map((c) => `
      <div class="course-item" data-c-title="${c.title}" data-c-tutor="${c.tutor}" data-c-prog="${c.progress}">
        <div class="course-left">
          <div class="course-thumb" style="background:${c.color}">${c.progress}%</div>
          <div style="flex:1;min-width:0;">
            <div class="course-title">${c.title}</div>
            <div class="course-tutor">${c.tutor}</div>
            <div class="course-track"><div class="course-fill" style="width:${c.progress}%;background:${c.color}"></div></div>
          </div>
        </div>
      </div>
    `).join("");

    $$("#coursesList .course-item").forEach((el) => {
      el.addEventListener("click", () => {
        openDetailModal(el.dataset.cTitle, `<p><strong>Layanan:</strong> ${el.dataset.cTutor}</p><p><strong>Progres:</strong> ${el.dataset.cProg}%</p>`);
      });
    });
  }

  // Calendar & Timeline
  function renderCalendar() {
    const grid = $("#calGrid");
    const label = $("#scheduleMonthLabel");
    if (!grid || !label) return;

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    label.textContent = `${monthNames[calMonth]} ${calYear}`;
    $("#calWeekLabel").textContent = `${monthNames[calMonth]} ${calYear}`;

    const dows = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

    let html = dows.map((d) => `<div class="cal-dow">${d}</div>`).join("");
    for (let i = 0; i < firstDay; i++) {
      html += `<button type="button" class="cal-day muted" disabled></button>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const isSelected = iso === selectedDate;
      const evs = CALENDAR_EVENTS[iso] || [];
      const dotColor = evs[0]?.type === "pink" ? "#ec4899" : evs[0]?.type === "amber" ? "#f59e0b" : "#3b82f6";
      html += `
        <button type="button" class="cal-day ${isSelected ? "selected" : ""}" data-date="${iso}">
          ${day}
          ${evs.length ? `<span class="cal-dot" style="background:${dotColor}"></span>` : ""}
        </button>
      `;
    }

    grid.innerHTML = html;
    const dayEvents = CALENDAR_EVENTS[selectedDate] || [];
    $("#calEventsBadge").textContent = `${dayEvents.length} ${currentLang === "en" ? (dayEvents.length === 1 ? "Event" : "Events") : "Acara"}`;

    $$("#calGrid .cal-day[data-date]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedDate = btn.dataset.date;
        renderCalendar();
        renderTimeline(selectedDate);
      });
    });
  }

  function renderTimeline(isoDate) {
    const list = $("#timelineList");
    const dayEl = $("#timelineDayName");
    if (!list || !dayEl) return;

    const dt = new Date(`${isoDate}T00:00:00`);
    dayEl.textContent = dt.toLocaleDateString(currentLang === "id" ? "id-ID" : "en-US", { weekday: "long" });

    const events = CALENDAR_EVENTS[isoDate] || [];
    if (!events.length) {
      list.innerHTML = `<p class="event-meta">${currentLang === "en" ? "No scheduled items for this day." : "Tidak ada jadwal pada tanggal ini."}</p>`;
      return;
    }

    list.innerHTML = events.map((ev) => `
      <div class="timeline-row">
        <span class="timeline-hour">${ev.time}</span>
        <div class="event-card" data-ev-title="${ev.title}" data-ev-meta="${ev.meta}">
          <div class="event-title">${ev.title}</div>
          <div class="event-meta">${ev.meta}</div>
        </div>
      </div>
    `).join("");

    $$("#timelineList .event-card").forEach((card) => {
      card.addEventListener("click", () => {
        openDetailModal(card.dataset.evTitle, `<p>${card.dataset.evMeta}</p><p>Tanggal: ${isoDate}</p>`);
      });
    });
  }

  // Bookmarks (localStorage)
  function getBookmarks() {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveBookmarks(items) {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(items));
  }

  function normalizeHttpUrl(raw) {
    const trimmed = String(raw || "").trim();
    if (!trimmed) return null;
    const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
      const u = new URL(withProto);
      if (u.protocol === "http:" || u.protocol === "https:") return u.href;
      return null;
    } catch {
      return null;
    }
  }

  function renderBookmarks() {
    const grid = $("#bookmarkUrlList");
    const countEl = $("#bookmarkCount");
    if (!grid || !countEl) return;

    const items = getBookmarks();
    countEl.textContent = currentLang === "en" ? `${items.length} links` : `${items.length} tautan`;

    if (!items.length) {
      grid.innerHTML = `<p class="bookmark-empty">${currentLang === "en" ? "No URLs saved yet." : "Belum ada URL tersimpan."}</p>`;
      return;
    }

    grid.innerHTML = items.map((b) => `
      <article class="bookmark-url-card">
        <button type="button" class="bookmark-edit-button" data-edit-id="${b.id}">Edit</button>
        <a class="bookmark-url-link" href="${b.url}" target="_blank" rel="noopener noreferrer">
          <h3>${b.name}</h3>
          <span>${b.url}</span>
        </a>
        ${b.description ? `<p class="course-tutor" style="margin-top:8px;">${b.description}</p>` : ""}
      </article>
    `).join("");

    $$("[data-edit-id]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openBookmarkModal(btn.dataset.editId);
      });
    });
  }

  function openBookmarkModal(editId = null) {
    editingBookmarkId = editId;
    const feedback = $("#urlBookmarkFeedback");
    feedback.hidden = true;
    feedback.textContent = "";

    if (editId) {
      const found = getBookmarks().find((x) => x.id === editId);
      if (!found) return;
      $("#urlBookmarkTitle").textContent = currentLang === "en" ? "Edit URL" : "Edit URL";
      $("#websiteName").value = found.name;
      $("#websiteUrl").value = found.url;
      $("#websiteDescription").value = found.description || "";
      $("#deleteUrlBookmark").hidden = false;
    } else {
      $("#urlBookmarkTitle").textContent = currentLang === "en" ? "Add URL" : "Tambah URL";
      $("#urlBookmarkForm").reset();
      $("#deleteUrlBookmark").hidden = true;
    }

    $("#urlBookmarkModal").classList.add("open");
    $("#websiteName").focus();
  }

  function closeBookmarkModal() {
    $("#urlBookmarkModal").classList.remove("open");
    editingBookmarkId = null;
  }

  // Event Bindings
  document.addEventListener("DOMContentLoaded", () => {
    const intro = $("#welcomeIntro");
    setTimeout(() => {
      intro.classList.add("is-leaving");
      setTimeout(() => { intro.hidden = true; }, 350);
    }, 1200);

    $$("[data-toggle-pass]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.togglePass);
        if (!input) return;
        const isPwd = input.type === "password";
        input.type = isPwd ? "text" : "password";
        btn.textContent = isPwd ? "Sembunyi" : "Lihat";
      });
    });

    $("#showLoginTab").addEventListener("click", () => {
      $("#showLoginTab").classList.add("is-active");
      $("#showRegisterTab").classList.remove("is-active");
      $("#loginPanel").hidden = false;
      $("#registerPanel").hidden = true;
    });

    $("#showRegisterTab").addEventListener("click", () => {
      $("#showRegisterTab").classList.add("is-active");
      $("#showLoginTab").classList.remove("is-active");
      $("#registerPanel").hidden = false;
      $("#loginPanel").hidden = true;
    });

    $("#loginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      enterDashboard();
      showToast(currentLang === "en" ? "Welcome back!" : "Selamat datang kembali!");
    });

    $("#registerForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = $("#registerMessage");
      msg.textContent = currentLang === "en"
        ? "Demo mode: registration is not connected to a backend. Opening dashboard..."
        : "Mode demo: pendaftaran belum terhubung ke server. Membuka dasbor...";
      msg.hidden = false;
      setTimeout(enterDashboard, 700);
    });

    $("#forgotPasswordLink").addEventListener("click", (e) => {
      e.preventDefault();
      const msg = $("#loginMessage");
      msg.textContent = currentLang === "en" ? "Password reset is not configured in this preview." : "Fitur reset password belum tersedia di mode pratinjau.";
      msg.hidden = false;
    });

    $$(".social-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        showToast(`${btn.dataset.provider} login preview`);
        enterDashboard();
      });
    });

    $$(".nav-btn[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    $("#logoutBtn").addEventListener("click", exitToAuth);

    $$("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark");
      });
    });

    $("#languageToggleBtn").addEventListener("click", () => {
      applyLanguage(currentLang === "id" ? "en" : "id");
    });

    $$("[data-background-option]").forEach((btn) => {
      btn.addEventListener("click", () => applyBackground(btn.dataset.backgroundOption));
    });

    $("#searchInput").addEventListener("input", () => {
      renderActivities();
      renderCourses();
    });

    $("#activityFilterBtn").addEventListener("click", () => {
      $("#activityFilterBar").classList.toggle("open");
    });

    $$("#activityFilterBar .filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        $$("#activityFilterBar .filter-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activeActivityFilter = chip.dataset.filter;
        renderActivities();
      });
    });

    $("#courseFilterBtn").addEventListener("click", () => {
      $("#courseSortBar").classList.toggle("open");
    });

    $$("#courseSortBar .filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        $$("#courseSortBar .filter-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activeCourseSort = chip.dataset.sort;
        renderCourses();
      });
    });

    $$(".progress-card").forEach((card) => {
      card.addEventListener("click", () => {
        const subject = card.dataset.subject || "Overall Curriculum";
        openDetailModal(subject, `<p>Informasi ringkasan untuk <strong>${subject}</strong>.</p>`);
      });
    });

    $("#prevMonthBtn").addEventListener("click", () => {
      calMonth--;
      if (calMonth < 0) { calMonth = 11; calYear--; }
      renderCalendar();
    });

    $("#nextMonthBtn").addEventListener("click", () => {
      calMonth++;
      if (calMonth > 11) { calMonth = 0; calYear++; }
      renderCalendar();
    });

    $("#syncGoogleBtn").addEventListener("click", () => {
      showToast(currentLang === "en" ? "Google Calendar synced" : "Google Kalender disinkronkan");
    });

    $("#bellBtn").addEventListener("click", () => {
      showToast(currentLang === "en" ? "No unread alerts" : "Tidak ada pemberitahuan baru");
    });

    $("#helpBtn").addEventListener("click", () => {
      openDetailModal(
        currentLang === "en" ? "Dashboard Help" : "Bantuan Dasbor",
        "<p>Klik tanggal di kalender untuk melihat linimasa, gunakan pencarian untuk menyaring aktivitas, atau buka menu Disimpan untuk mengelola URL.</p>"
      );
    });

    $("#openUrlBookmarkModal").addEventListener("click", () => openBookmarkModal(null));
    $("#closeUrlBookmarkModal").addEventListener("click", closeBookmarkModal);
    $("#cancelUrlBookmark").addEventListener("click", closeBookmarkModal);

    $("#urlBookmarkForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#websiteName").value.trim();
      const normalizedUrl = normalizeHttpUrl($("#websiteUrl").value);
      const description = $("#websiteDescription").value.trim();
      const feedback = $("#urlBookmarkFeedback");

      if (!name || !normalizedUrl) {
        feedback.textContent = currentLang === "en" ? "Enter a valid name and HTTP/HTTPS URL." : "Masukkan nama web dan URL HTTP/HTTPS yang valid.";
        feedback.hidden = false;
        return;
      }

      const items = getBookmarks();
      if (editingBookmarkId) {
        const idx = items.findIndex((x) => x.id === editingBookmarkId);
        if (idx !== -1) {
          items[idx] = { ...items[idx], name, url: normalizedUrl, description };
        }
        showToast(currentLang === "en" ? "URL updated" : "URL diperbarui");
      } else {
        items.unshift({
          id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
          name,
          url: normalizedUrl,
          description
        });
        showToast(currentLang === "en" ? "URL saved" : "URL tersimpan");
      }

      saveBookmarks(items);
      renderBookmarks();
      closeBookmarkModal();
    });

    $("#deleteUrlBookmark").addEventListener("click", () => {
      if (!editingBookmarkId) return;
      const remaining = getBookmarks().filter((x) => x.id !== editingBookmarkId);
      saveBookmarks(remaining);
      renderBookmarks();
      closeBookmarkModal();
      showToast(currentLang === "en" ? "URL removed" : "URL dihapus");
    });

    $("#closeModalBtn").addEventListener("click", closeDetailModal);
    $("#detailModal").addEventListener("click", (e) => {
      if (e.target === $("#detailModal")) closeDetailModal();
    });

    applyTheme(localStorage.getItem(THEME_KEY) || "light");
    applyBackground(localStorage.getItem(BG_KEY) || "tema1.jpg");
    applyLanguage(currentLang);
  });
})();