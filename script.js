/* ==========================================================================
   LISTE DES ACTIVITÉS & CAMPS (à modifier librement)
   Ajoutez, supprimez ou modifiez des objets ci-dessous pour publier vos
   propres camps, sorties, actions solidaires et ateliers.
   ========================================================================== */
const DEFAULT_ACTIVITIES = [
  {
    id: "camp-exemple",
    category: "camp",
    date: "Modèle · Saison",
    location: { fr: "Région de Mahdia", ar: "جهة المهدية" },
    title: {
      fr: "Camp de plein air (exemple à modifier)",
      ar: "مخيم في الهواء الطلق (نموذج قابل للتعديل)"
    },
    description: {
      fr: "Espace réservé pour présenter un camp : installation des tentes, vie de patrouille, veillées, photos de groupe et souvenirs marquants.",
      ar: "مساحة مخصّصة لتقديم المخيم: نصب الخيام، حياة الطليعة، السهرات الكشفية، الصور الجماعية وأبرز الذكريات."
    },
    photos: ["photo-1.jpg", "photo-3.jpg"]
  },
  {
    id: "veillee-exemple",
    category: "sortie",
    date: "Modèle · Sortie",
    location: { fr: "Rejiche, Mahdia", ar: "رجيش، المهدية" },
    title: {
      fr: "Sortie & veillée scoute (exemple)",
      ar: "خرجة وسمر كشفي (نموذج)"
    },
    description: {
      fr: "Décrivez ici une sortie d’une journée ou une veillée autour du feu, les jeux organisés et les unités qui y ont participé.",
      ar: "اذكر هنا تفاصيل خرجة يوم واحد أو سمر حول نار المخيم، والألعاب والأنشطة والوحدات المشاركة."
    },
    photos: ["photo-2.jpg"]
  },
  {
    id: "action-exemple",
    category: "action",
    date: "Modèle · Action",
    location: { fr: "Rue Sidi Massoud, Rejiche", ar: "نهج سيدي مسعود، رجيش" },
    title: {
      fr: "Action solidaire ou atelier local (exemple)",
      ar: "مبادرة تضامنية أو ورشة محلية (نموذج)"
    },
    description: {
      fr: "Présentez les campagnes de propreté, actions citoyennes, formations internes ou journées portes ouvertes organisées par le groupe.",
      ar: "اعرض هنا حملات النظافة والمبادرات التطوعية والورشات التكوينية والأيام المفتوحة التي ينظّمها الفوج."
    },
    photos: ["photo-3.jpg"]
  }
];

const STORAGE_KEY = "scouts_rejiche_custom_activities_v1";

const TRANSLATIONS = {
  fr: {
    dir: "ltr",
    lang: "fr",
    brandTitle: "Scouts de Rejiche",
    brandSub: "Mahdia · 1948",
    menuBtn: "Menu",
    navAbout: "Présentation",
    navUnits: "Unités",
    navActivities: "Activités & Camps",
    navGallery: "Galerie",
    navContact: "Contact",
    heroEyebrow: "Rejiche, Mahdia · Depuis 1948",
    heroTitle: "Scouts de Rejiche",
    heroArSub: "الكشافة التونسية · فوج رجيش",
    heroLead: "Groupe scout local engagé dans l’éducation des jeunes, la vie en plein air, la solidarité et le service de la ville de Rejiche.",
    heroCtaPrimary: "Nous contacter",
    heroCtaSecondary: "Voir les photos",
    stripFounded: "Année de fondation",
    stripUnits: "Unités par âge",
    stripTownNum: "Rejiche",
    stripTown: "Gouvernorat de Mahdia",
    stripLocalNum: "Rue Sidi Massoud",
    stripLocal: "Local du groupe",
    aboutKicker: "Le groupe",
    aboutTitle: "Un ancrage local à Rejiche depuis 1948",
    aboutP1: "Rattaché aux <strong>Scouts Tunisiens (الكشافة التونسية)</strong>, le groupe <strong>فوج رجيش</strong> accompagne les enfants et les jeunes de la région à travers des sorties de plein air, des camps, des ateliers pratiques et des actions citoyennes.",
    aboutP2: "Fidèle à la méthode scoute, notre local de la rue Sidi Massoud reste un lieu ouvert aux familles, aux anciens scouts et à tous ceux qui souhaitent participer à la vie du groupe.",
    dtFounded: "Fondation",
    ddFounded: "1948",
    dtRegion: "Gouvernorat",
    ddRegion: "Mahdia, Tunisie",
    dtAddress: "Adresse",
    ddAddress: "Rue Sidi Massoud, Rejiche",
    dtPhone: "Téléphone",
    dtEmail: "E-mail",
    copy: "Copier",
    copied: "Copié",
    toastCopied: "Copié dans le presse-papiers",
    toastSaved: "Activité enregistrée dans la page",
    toastDeleted: "Fiche supprimée",
    unitsKicker: "Parcours",
    unitsTitle: "Les unités du groupe",
    unitsNote: "Une progression éducative adaptée à chaque tranche d’âge, encadrée par des chefs bénévoles.",
    u1Title: "Louveteaux & Fleurettes",
    u1Desc: "Jeux collectifs, découverte de la nature et premiers pas dans la vie d’équipe pour les plus jeunes.",
    u2Title: "Éclaireurs & Guides",
    u2Desc: "Campisme, orientation, techniques scoutes, autonomie et entraide sur le terrain.",
    u3Title: "Routiers & Guides Aînées",
    u3Desc: "Service communautaire, actions solidaires à Rejiche et prise de responsabilité.",
    u4Title: "Chefs & Cadres",
    u4Desc: "Animation, formation continue et transmission des valeurs scoutes entre générations.",
    actKicker: "Carnet de route",
    actTitle: "Activités & Camps",
    actNote: "Retrouvez ici les camps, sorties, actions et ateliers du groupe. Vous pouvez ajouter une nouvelle fiche ou modifier la liste dans script.js.",
    fltAll: "Tout",
    fltCamp: "Camps",
    fltSortie: "Sorties",
    fltAction: "Actions",
    fltAtelier: "Ateliers",
    catLabel: { camp: "Camp", sortie: "Sortie", action: "Action", atelier: "Atelier" },
    photoWord: "photos",
    actAddBtn: "+ Ajouter une activité",
    actOpen: "Voir détails →",
    actNoPhoto: "Aucune photo",
    actEmpty: "Aucune activité dans cette catégorie pour le moment.",
    actDelete: "Supprimer cette fiche",
    addKicker: "Nouvelle fiche",
    addTitle: "Ajouter une activité ou un camp",
    addLblTitle: "Titre",
    addPhTitle: "Ex. Camp d’été à Mahdia",
    addLblCat: "Catégorie",
    addLblDate: "Date / Saison",
    addPhDate: "Ex. Juillet 2027",
    addLblLoc: "Lieu",
    addPhLoc: "Ex. Rejiche, Mahdia",
    addLblDesc: "Description",
    addPhDesc: "Programme, souvenirs, participants…",
    addLblPhotos: "Photos (optionnel)",
    addPhUrl: "Ou collez le lien d’une photo (https://…)",
    addUrlBtn: "Ajouter",
    toastStorageFallback: "Enregistré pour cette session (stockage local plein)",
    toastPhotoAdded: "Photo ajoutée",
    addSaveBtn: "Enregistrer dans la page",
    addExportBtn: "Copier JSON",
    addExportDone: "JSON copié",
    addHint: "Les fiches ajoutées ici sont sauvegardées dans ce navigateur (localStorage). Utilisez « Copier JSON » pour les coller dans script.js afin de les publier définitivement.",
    galleryKicker: "En images",
    galleryTitle: "Vie de camp & sorties",
    galleryNote: "Cliquez sur une photo pour l’agrandir. Remplacez photo-1.jpg à photo-3.jpg par vos photos officielles.",
    cap1: "Camp d’été sous les oliviers, côte de Mahdia",
    cap2: "Veillée au feu de camp au crépuscule",
    cap3: "Installation des tentes et vie de patrouille",
    contactKicker: "Écrire ou appeler",
    contactTitle: "Prendre contact",
    contactIntro: "Pour une inscription, un partenariat ou toute information pratique, joignez directement le groupe par téléphone ou par e-mail.",
    lblAddress: "Local du groupe",
    lblPhone: "Téléphone",
    lblEmail: "E-mail",
    lblFb: "Facebook",
    fbLinkText: "Page Facebook du groupe →",
    formName: "Nom complet",
    formNamePh: "Votre nom",
    formSubject: "Objet",
    formSubjectPh: "Inscription, renseignement, activité…",
    formMsg: "Message",
    formMsgPh: "Écrivez votre message ici…",
    formSubmit: "Préparer l’e-mail",
    formHint: "Ce bouton ouvre votre messagerie avec un brouillon prérempli vers scoutrajiche1948@gmail.com.",
    footerAddress: "Rue Sidi Massoud, Rejiche · Mahdia, Tunisie",
    backTop: "Haut de page ↑"
  },
  ar: {
    dir: "rtl",
    lang: "ar",
    brandTitle: "فوج رجيش",
    brandSub: "المهدية · 1948",
    menuBtn: "القائمة",
    navAbout: "تعريف",
    navUnits: "الوحدات",
    navActivities: "الأنشطة والمخيمات",
    navGallery: "الصور",
    navContact: "تواصل معنا",
    heroEyebrow: "رجيش، المهدية · منذ 1948",
    heroTitle: "الكشافة التونسية — فوج رجيش",
    heroArSub: "Scouts de Rejiche · Mahdia",
    heroLead: "فوج كشفي محلي يعمل على تربية الناشئة والشباب، والحياة في الطبيعة، والتضامن وخدمة المجتمع بمدينة رجيش.",
    heroCtaPrimary: "تواصل معنا",
    heroCtaSecondary: "شاهد الصور",
    stripFounded: "سنة التأسيس",
    stripUnits: "وحدات حسب العمر",
    stripTownNum: "رجيش",
    stripTown: "ولاية المهدية",
    stripLocalNum: "نهج سيدي مسعود",
    stripLocal: "مقر الفوج",
    aboutKicker: "عن الفوج",
    aboutTitle: "حضور كشفي متواصل في رجيش منذ 1948",
    aboutP1: "ينضوي <strong>فوج رجيش</strong> تحت لواء <strong>الكشافة التونسية</strong>، ويرافق الأطفال والشباب بالجهة من خلال الخرجات والمخيمات والورشات التطبيقية والمبادرات التطوعية.",
    aboutP2: "يبقى مقر الفوج بنهج سيدي مسعود فضاءً مفتوحاً للعائلات وقدماء الكشافة ولكل من يرغب في دعم أنشطة الفوج والمشاركة فيها.",
    dtFounded: "التأسيس",
    ddFounded: "1948",
    dtRegion: "الولاية",
    ddRegion: "المهدية، تونس",
    dtAddress: "العنوان",
    ddAddress: "نهج سيدي مسعود، رجيش",
    dtPhone: "الهاتف",
    dtEmail: "البريد الإلكتروني",
    copy: "نسخ",
    copied: "تم النسخ",
    toastCopied: "تم النسخ إلى الحافظة",
    toastSaved: "تم حفظ النشاط في الصفحة",
    toastDeleted: "تم حذف البطاقة",
    unitsKicker: "المسار",
    unitsTitle: "وحدات الفوج",
    unitsNote: "تدرّج تربوي يناسب كل فئة عمرية تحت إشراف قادة متطوعين.",
    u1Title: "الأشبال والزهرات",
    u1Desc: "ألعاب جماعية واكتشاف الطبيعة وتعلّم روح الفريق للناشئين.",
    u2Title: "الكشافة والمرشدات",
    u2Desc: "التخييم والتوجيه والتقاليد الكشفية والاعتماد على النفس في الميدان.",
    u3Title: "الجوالة والدليلات",
    u3Desc: "خدمة المجتمع والمبادرات التضامنية في رجيش وتحمّل المسؤولية.",
    u4Title: "القادة والإطارات",
    u4Desc: "التأطير والتكوين المستمر ونقل القيم الكشفية بين الأجيال.",
    actKicker: "دفتر الأنشطة",
    actTitle: "الأنشطة والمخيمات",
    actNote: "مكان خاص لإضافة المخيمات والخرجات والمبادرات والورشات والصور. يمكنك الإضافة مباشرة أو تعديل القائمة في ملف script.js.",
    fltAll: "الكل",
    fltCamp: "المخيمات",
    fltSortie: "الخرجات",
    fltAction: "المبادرات",
    fltAtelier: "الورشات",
    catLabel: { camp: "مخيم", sortie: "خرجة", action: "مبادرة", atelier: "ورشة" },
    photoWord: "صور",
    actAddBtn: "+ إضافة نشاط",
    actOpen: "عرض التفاصيل ←",
    actNoPhoto: "دون صور",
    actEmpty: "لا توجد أنشطة في هذا القسم حالياً.",
    actDelete: "حذف هذه البطاقة",
    addKicker: "بطاقة جديدة",
    addTitle: "إضافة نشاط أو مخيم",
    addLblTitle: "العنوان",
    addPhTitle: "مثال: مخيم صيفي بالمهدية",
    addLblCat: "الصنف",
    addLblDate: "التاريخ / الموسم",
    addPhDate: "مثال: جويلية 2027",
    addLblLoc: "المكان",
    addPhLoc: "مثال: رجيش، المهدية",
    addLblDesc: "الوصف",
    addPhDesc: "البرنامج، الذكريات، الوحدات المشاركة…",
    addLblPhotos: "الصور (اختياري)",
    addPhUrl: "أو الصق رابط صورة (https://…)",
    addUrlBtn: "إضافة",
    toastStorageFallback: "تم الحفظ لهذه الجلسة (مساحة المتصفح ممتلئة)",
    toastPhotoAdded: "تمت إضافة الصورة",
    addSaveBtn: "حفظ في الصفحة",
    addExportBtn: "نسخ JSON",
    addExportDone: "تم نسخ JSON",
    addHint: "تُحفظ البطاقات المضافة هنا داخل هذا المتصفح (localStorage). استعمل « نسخ JSON » للصقها في ملف script.js لنشرها بشكل دائم.",
    galleryKicker: "من الأنشطة",
    galleryTitle: "حياة المخيم والخرجات",
    galleryNote: "اضغط على أي صورة لتكبيرها. يمكن استبدال ملفات الصور بصور الفوج الرسمية.",
    cap1: "مخيم صيفي بين أشجار الزيتون بسواحل المهدية",
    cap2: "سمر حول نار المخيم عند الغروب",
    cap3: "نصب الخيام وتنظيم حياة الطليعة",
    contactKicker: "الاتصال المباشر",
    contactTitle: "تواصل مع الفوج",
    contactIntro: "للتسجيل أو الاستفسار أو التنسيق حول الأنشطة، يمكنكم الاتصال بالفوج مباشرة عبر الهاتف أو البريد الإلكتروني.",
    lblAddress: "مقر الفوج",
    lblPhone: "الهاتف",
    lblEmail: "البريد الإلكتروني",
    lblFb: "فيسبوك",
    fbLinkText: "الصفحة الرسمية على فيسبوك ←",
    formName: "الاسم الكامل",
    formNamePh: "اسمك الكامل",
    formSubject: "الموضوع",
    formSubjectPh: "تسجيل، استفسار، نشاط…",
    formMsg: "الرسالة",
    formMsgPh: "اكتب رسالتك هنا…",
    formSubmit: "تجهيز رسالة بريد إلكتروني",
    formHint: "يفتح هذا الزر تطبيق البريد لديك برسالة جاهزة إلى scoutrajiche1948@gmail.com.",
    footerAddress: "نهج سيدي مسعود، رجيش · المهدية، تونس",
    backTop: "العودة للأعلى ↑"
  }
};

let currentLang = "fr";
let activeFilter = "all";
let uploadedPhotos = [];
let toastTimer = null;
let lbSlides = [];
let lbIndex = 0;

function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-open");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.classList.remove("is-open");
  }, 2200);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function localizedField(val) {
  if (!val) return "";
  if (typeof val === "string") return val;
  return val[currentLang] || val.fr || val.ar || "";
}

let customActivitiesMemory = null;

function loadCustomActivities() {
  if (Array.isArray(customActivitiesMemory)) return customActivitiesMemory;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      customActivitiesMemory = [];
      return customActivitiesMemory;
    }
    const parsed = JSON.parse(raw);
    customActivitiesMemory = Array.isArray(parsed) ? parsed : [];
    return customActivitiesMemory;
  } catch {
    customActivitiesMemory = [];
    return customActivitiesMemory;
  }
}

function saveCustomActivities(list) {
  customActivitiesMemory = list;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

function getAllActivities() {
  const custom = loadCustomActivities().map((a) => ({ ...a, isCustom: true }));
  return [...custom, ...DEFAULT_ACTIVITIES];
}

function openLightboxWithSlides(slides, startIdx = 0) {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox || !slides.length) return;
  lbSlides = slides;
  lbIndex = (startIdx + lbSlides.length) % lbSlides.length;
  updateLightboxView();
  lightbox.classList.add("is-open");
  document.body.style.overflow = "hidden";
}

function updateLightboxView() {
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-cap");
  const slide = lbSlides[lbIndex];
  if (!slide) return;
  if (lbImg) {
    lbImg.src = slide.src;
    lbImg.alt = slide.caption || "";
  }
  if (lbCap) {
    lbCap.textContent = slide.caption || "";
  }
  const prev = document.getElementById("lightbox-prev");
  const next = document.getElementById("lightbox-next");
  const showNav = lbSlides.length > 1;
  if (prev) prev.style.display = showNav ? "" : "none";
  if (next) next.style.display = showNav ? "" : "none";
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  lightbox.classList.remove("is-open");
  const actModal = document.getElementById("activity-modal");
  if (!actModal?.classList.contains("is-open")) {
    document.body.style.overflow = "";
  }
}

function renderActivities() {
  const grid = document.getElementById("activities-grid");
  if (!grid) return;
  const dict = TRANSLATIONS[currentLang];
  const all = getAllActivities();
  const filtered = activeFilter === "all"
    ? all
    : all.filter((a) => a.category === activeFilter);

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="activities-empty">${escapeHtml(dict.actEmpty)}</div>`;
    return;
  }

  grid.innerHTML = filtered.map((act, idx) => {
    const photos = Array.isArray(act.photos) ? act.photos : [];
    const title = localizedField(act.title);
    const desc = localizedField(act.description);
    const loc = localizedField(act.location);
    const catText = dict.catLabel[act.category] || act.category;
    const isFeatured = activeFilter === "all" && filtered.length >= 2 && idx === 0;
    const countLabel = photos.length > 1
      ? `<span class="activity-photo-count">${photos.length} ${escapeHtml(dict.photoWord)}</span>`
      : "";
    const thumbHtml = photos.length > 0
      ? `<img src="${escapeHtml(photos[0])}" alt="${escapeHtml(title)}" loading="lazy">${countLabel}`
      : `<div class="activity-thumb-empty">${escapeHtml(dict.actNoPhoto)}</div>`;

    return `
      <article class="activity-card${isFeatured ? " is-featured" : ""}">
        <button type="button" class="activity-thumb" data-open-act="${escapeHtml(act.id)}" aria-label="${escapeHtml(title)}">
          ${thumbHtml}
        </button>
        <div class="activity-body">
          <div class="activity-meta">
            <span class="activity-cat">${escapeHtml(catText)}</span>
            ${act.date ? `<span>· ${escapeHtml(act.date)}</span>` : ""}
          </div>
          <h3>${escapeHtml(title)}</h3>
          <p class="activity-desc">${escapeHtml(desc)}</p>
          <div class="activity-footer">
            <span class="activity-loc">${escapeHtml(loc)}</span>
            <button type="button" class="activity-open-btn" data-open-act="${escapeHtml(act.id)}">${escapeHtml(dict.actOpen)}</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-open-act]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openActivityDetail(btn.getAttribute("data-open-act"));
    });
  });
}

function openActivityDetail(id) {
  const act = getAllActivities().find((a) => a.id === id);
  const modal = document.getElementById("activity-modal");
  const body = document.getElementById("act-modal-body");
  if (!act || !modal || !body) return;

  const dict = TRANSLATIONS[currentLang];
  const title = localizedField(act.title);
  const desc = localizedField(act.description);
  const loc = localizedField(act.location);
  const catText = dict.catLabel[act.category] || act.category;
  const photos = Array.isArray(act.photos) ? act.photos : [];

  const photosHtml = photos.length > 0
    ? `<div class="detail-photos">${photos.map((src, i) => `<img src="${escapeHtml(src)}" alt="${escapeHtml(title)}" data-detail-idx="${i}">`).join("")}</div>`
    : "";

  const deleteHtml = act.isCustom
    ? `<div class="detail-delete-row"><button type="button" class="btn-danger-link" id="detail-delete-btn">${escapeHtml(dict.actDelete)}</button></div>`
    : "";

  body.innerHTML = `
    <p class="section-kicker">${escapeHtml(catText)}</p>
    <h3 class="modal-heading" id="act-modal-title">${escapeHtml(title)}</h3>
    <div class="detail-meta-line">
      ${act.date ? `<span>${escapeHtml(act.date)}</span>` : ""}
      ${loc ? `<span>${escapeHtml(loc)}</span>` : ""}
    </div>
    ${photosHtml}
    <p style="margin:0;white-space:pre-line;color:#2c312c;">${escapeHtml(desc)}</p>
    ${deleteHtml}
  `;

  modal.classList.add("is-open");
  document.body.style.overflow = "hidden";

  body.querySelectorAll("[data-detail-idx]").forEach((img) => {
    img.addEventListener("click", () => {
      const idx = Number(img.getAttribute("data-detail-idx")) || 0;
      const slides = photos.map((src) => ({ src, caption: title }));
      openLightboxWithSlides(slides, idx);
    });
  });

  document.getElementById("detail-delete-btn")?.addEventListener("click", () => {
    const remaining = loadCustomActivities().filter((a) => a.id !== act.id);
    saveCustomActivities(remaining);
    closeModal(modal);
    renderActivities();
    showToast(dict.toastDeleted);
  });
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove("is-open");
  document.body.style.overflow = "";
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang];
  if (!dict) return;
  currentLang = lang;
  document.documentElement.lang = dict.lang;
  document.documentElement.dir = dict.dir;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const key = el.getAttribute("data-i18n-ph");
    if (dict[key] !== undefined) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
  });

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    if (!btn.classList.contains("is-copied")) {
      btn.textContent = dict.copy;
    }
  });

  renderActivities();
}

function buildActivityFromForm() {
  const titleVal = document.getElementById("act-title-input").value.trim();
  const catVal = document.getElementById("act-cat-input").value;
  const dateVal = document.getElementById("act-date-input").value.trim();
  const locVal = document.getElementById("act-loc-input").value.trim();
  const descVal = document.getElementById("act-desc-input").value.trim();
  return {
    id: "custom-" + Date.now(),
    category: catVal,
    date: dateVal,
    location: locVal,
    title: titleVal,
    description: descVal,
    photos: [...uploadedPhotos]
  };
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read_error"));
    reader.onload = () => {
      const dataUrl = String(reader.result);
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        try {
          const maxW = 900;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", 0.72));
        } catch {
          resolve(dataUrl);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

function renderUploadPreview() {
  const preview = document.getElementById("upload-preview");
  if (!preview) return;
  preview.innerHTML = uploadedPhotos.map((src, idx) => `
    <div class="upload-preview-item">
      <img src="${escapeHtml(src)}" alt="Photo ${idx + 1}">
      <button type="button" data-remove-photo="${idx}" aria-label="Retirer">×</button>
    </div>
  `).join("");
  preview.querySelectorAll("[data-remove-photo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-remove-photo"));
      uploadedPhotos.splice(idx, 1);
      renderUploadPreview();
    });
  });
}

function initApp() {
  // Dynamic year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Initial activities render
  renderActivities();

  // Language toggle
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  // Mobile menu
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Activity filter tabs
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.getAttribute("data-filter") || "all";
      document.querySelectorAll(".filter-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderActivities();
    });
  });

  // Copy buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const tmp = document.createElement("textarea");
        tmp.value = value;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      btn.classList.add("is-copied");
      btn.textContent = TRANSLATIONS[currentLang].copied;
      showToast(TRANSLATIONS[currentLang].toastCopied);
      window.setTimeout(() => {
        btn.classList.remove("is-copied");
        btn.textContent = TRANSLATIONS[currentLang].copy;
      }, 1600);
    });
  });

  // Activity detail modal
  const actModal = document.getElementById("activity-modal");
  document.getElementById("act-modal-close")?.addEventListener("click", () => closeModal(actModal));
  actModal?.addEventListener("click", (e) => {
    if (e.target === actModal) closeModal(actModal);
  });

  // Add activity modal
  const addModal = document.getElementById("add-activity-modal");
  const addForm = document.getElementById("add-activity-form");
  const photosInput = document.getElementById("act-photos-input");
  const photoUrlInput = document.getElementById("act-photo-url-input");
  const addUrlBtn = document.getElementById("act-add-url-btn");
  const exportBtn = document.getElementById("act-export-btn");

  document.getElementById("open-add-activity")?.addEventListener("click", () => {
    uploadedPhotos = [];
    renderUploadPreview();
    addForm?.reset();
    addModal?.classList.add("is-open");
    document.body.style.overflow = "hidden";
  });

  document.getElementById("add-act-close")?.addEventListener("click", () => closeModal(addModal));
  addModal?.addEventListener("click", (e) => {
    if (e.target === addModal) closeModal(addModal);
  });

  photosInput?.addEventListener("change", async () => {
    const files = Array.from(photosInput.files || []).slice(0, 6);
    for (const file of files) {
      if (uploadedPhotos.length >= 6) break;
      try {
        const compressed = await compressImageFile(file);
        uploadedPhotos.push(compressed);
      } catch {
        // skip unreadable file
      }
    }
    photosInput.value = "";
    renderUploadPreview();
    if (files.length > 0) showToast(TRANSLATIONS[currentLang].toastPhotoAdded);
  });

  addUrlBtn?.addEventListener("click", () => {
    const url = (photoUrlInput?.value || "").trim();
    if (!url || !/^https?:\/\//i.test(url)) return;
    if (uploadedPhotos.length >= 6) return;
    uploadedPhotos.push(url);
    photoUrlInput.value = "";
    renderUploadPreview();
    showToast(TRANSLATIONS[currentLang].toastPhotoAdded);
  });

  addForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const entry = buildActivityFromForm();
    const custom = loadCustomActivities();
    custom.unshift(entry);
    const persisted = saveCustomActivities(custom);
    closeModal(addModal);
    activeFilter = "all";
    document.querySelectorAll(".filter-btn").forEach((b) => {
      const active = b.getAttribute("data-filter") === "all";
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderActivities();
    showToast(persisted ? TRANSLATIONS[currentLang].toastSaved : TRANSLATIONS[currentLang].toastStorageFallback);
  });

  exportBtn?.addEventListener("click", async () => {
    const entry = buildActivityFromForm();
    const snippet = JSON.stringify({
      ...entry,
      photos: entry.photos.map((p, i) => (p.startsWith("http") ? p : `photo-activite-${i + 1}.jpg`))
    }, null, 2);
    try {
      await navigator.clipboard.writeText(snippet);
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = snippet;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      tmp.remove();
    }
    const orig = TRANSLATIONS[currentLang].addExportBtn;
    exportBtn.textContent = TRANSLATIONS[currentLang].addExportDone;
    showToast(TRANSLATIONS[currentLang].addExportDone);
    window.setTimeout(() => { exportBtn.textContent = orig; }, 1800);
  });

  // Gallery lightbox
  const lightbox = document.getElementById("lightbox");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  galleryItems.forEach((item, idx) => {
    const btn = item.querySelector(".gallery-btn");
    if (btn) {
      btn.addEventListener("click", () => {
        const slides = galleryItems.map((gi) => ({
          src: gi.querySelector("img")?.src || "",
          caption: gi.querySelector("figcaption")?.textContent?.trim() || ""
        }));
        openLightboxWithSlides(slides, idx);
      });
    }
  });

  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev")?.addEventListener("click", () => {
    lbIndex = (lbIndex - 1 + lbSlides.length) % lbSlides.length;
    updateLightboxView();
  });
  document.getElementById("lightbox-next")?.addEventListener("click", () => {
    lbIndex = (lbIndex + 1) % lbSlides.length;
    updateLightboxView();
  });

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("is-open")) {
        closeLightbox();
      } else if (actModal?.classList.contains("is-open")) {
        closeModal(actModal);
      } else if (addModal?.classList.contains("is-open")) {
        closeModal(addModal);
      }
      return;
    }
    if (!lightbox?.classList.contains("is-open") || lbSlides.length < 2) return;
    if (e.key === "ArrowLeft") {
      lbIndex = (lbIndex - 1 + lbSlides.length) % lbSlides.length;
      updateLightboxView();
    }
    if (e.key === "ArrowRight") {
      lbIndex = (lbIndex + 1) % lbSlides.length;
      updateLightboxView();
    }
  });

  // Scroll-spy for sticky navigation
  const navAnchors = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sections = navAnchors
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = "#" + entry.target.id;
        navAnchors.forEach((a) => {
          a.classList.toggle("is-current", a.getAttribute("href") === id);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((sec) => spy.observe(sec));
  }

  // Honest mailto draft form
  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("field-name").value.trim();
    const subject = document.getElementById("field-subject").value.trim() || "Contact — Scouts de Rejiche";
    const message = document.getElementById("field-message").value.trim();
    const body = `${message}\n\n—\n${name}`;
    const url = `mailto:scoutrajiche1948@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = url;
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
