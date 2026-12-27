/* ==========================================================================
   מניפת הסיעוד — Clinical Subcategories & Interactive Open-Fan Controller
   All 6 subgroups and 23 nursing projects consolidated from the Cohort 2 portal.
   ========================================================================== */

const CATEGORIES = [
  {
    id: "pediatrics",
    name: "ילדים ויילודים",
    tagline: "פגים, חיסונים ובטיחות",
    description: "כלים קליניים, פרוטוקולים ולומדות לטיפול ביילודים, פגים, ילדים והדרכת הורים.",
    color: "#0284c7",
    lightBg: "#eef8ff",
    border: "rgba(2, 132, 199, 0.28)",
    angle: 67.5,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="8.5"/>
      <path d="M9.2 10.5h.01M14.8 10.5h.01"/>
      <path d="M9.5 14.5c.8 1 1.7 1.5 2.5 1.5s1.7-.5 2.5-1.5"/>
      <path d="M12 3.5c1.1 0 1.8.8 1.8 1.6 0 .8-.7 1.4-1.6 1.4"/>
    </svg>`,
    projects: [
      {
        id: "olga-vaccines",
        title: "לומדים חיסונים בסיעוד",
        creator: "אולגה אברבוך",
        type: "לומדה קלינית",
        description: "לומדה מקצועית לתרגול ולימוד מערך החיסונים והיבטים סיעודיים בילדים.",
        url: "https://olgaaverbuh1-ops.github.io/learning-immunization-pediatric-course/",
        keywords: ["חיסונים", "ילדים", "סיעוד", "לומדה", "אולגה"]
      },
      {
        id: "olga-safepad",
        title: "בטיחות ומניעת היפגעות בילדים: SAFE PAD",
        creator: "אולגה אברבוך",
        type: "למידה אינטראקטיבית",
        description: "משחק ולמידה אינטראקטיבית להדרכה, בטיחות ומניעת היפגעות בקרב ילדים.",
        url: "https://learning-games-olga-pediatrics.vercel.app/",
        keywords: ["בטיחות", "היפגעות", "ילדים", "SAFE PAD", "אולגה"]
      },
      {
        id: "batami-glucose",
        title: "מעקב סוכר ביילודים ופגים",
        creator: "בת עמי ישראל",
        type: "פרוטוקול קליני",
        description: "כלי פרוטוקול מובנה לניטור, הערכה ומעקב רמות סוכר ביילודים ובפגים.",
        url: "https://neonatal-glucose-protocol.imaginesites.app/",
        keywords: ["סוכר", "גלוקוז", "יילודים", "פגים", "פרוטוקול", "בת עמי"]
      },
      {
        id: "sapir-numi",
        title: "נומי: ייעוץ שינה והדרכת הורים",
        creator: "ספיר קמפלר",
        type: "הדרכת הורים",
        description: "מרחב תומך לייעוץ שינה והדרכת הורים לתינוקות ולילדים בגיל הרך.",
        url: "https://nursing-ai-projects.vercel.app/sapir/index.html",
        keywords: ["שינה", "נומי", "הורים", "תינוקות", "ספיר"]
      }
    ]
  },
  {
    id: "midwifery",
    name: "מיילדות",
    tagline: "לידה, הנקה וליווי",
    description: "משאבים מקצועיים לצוותי מיילדות, הכנה ללידה, הדרכת הנקה וליווי במצבי אובדן הריון.",
    color: "#be185d",
    lightBg: "#fff1f6",
    border: "rgba(190, 24, 93, 0.26)",
    angle: 40.5,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 20.5s-7-4.5-8.5-9.2C2.3 7.8 4.8 4.5 8.1 4.5c1.8 0 3.2 1 3.9 2.3.7-1.3 2.1-2.3 3.9-2.3 3.3 0 5.8 3.3 4.6 6.8-1.5 4.7-8.5 9.2-8.5 9.2z"/>
      <path d="M12 9.5v4M10 11.5h4"/>
    </svg>`,
    projects: [
      {
        id: "gili-moshit-loss",
        title: "אובדן הריון: פורטל לצוות האחיות",
        creator: "גילי קוראוקר ומושית שקד",
        type: "פורטל לצוות",
        description: "פורטל ייעודי לצוות האחיות המעניק ידע, כלים ורגישות לליווי במצבי אובדן הריון.",
        url: "https://pregnancy-loss-phi.vercel.app/",
        keywords: ["אובדן הריון", "מיילדות", "פורטל", "גילי", "מושית"]
      },
      {
        id: "vera-breastfeeding",
        title: "סדנת הכשרה ועדכון מקצועי בהנקה",
        creator: "ורה טורגנסקי",
        type: "הכשרה מקצועית",
        description: "סדנה ומאגר עדכון קליני מקצועי לצוותי סיעוד בנושא הנקה וייעוץ הנקה.",
        url: "https://breastfeeding-theta.vercel.app/",
        keywords: ["הנקה", "סדנה", "הכשרה", "יולדות", "ורה"]
      },
      {
        id: "sabine-labour",
        title: "הכנה ללידה: המרחב האינטראקטיבי",
        creator: "סבין גלייכר",
        type: "מרחב אינטראקטיבי",
        description: "מרחב אינטראקטיבי להכנה ללידה והתמודדות עם כאב במהלך הלידה.",
        url: "https://coping-with-pain-during-labour.vercel.app/",
        keywords: ["לידה", "הכנה ללידה", "כאב", "מיילדות", "סבין"]
      }
    ]
  },
  {
    id: "management",
    name: "ניהול ונהלים",
    tagline: "פרוטוקולים וצ׳קליסטים",
    description: "מרכזי נהלים רפואיים, רשימות תיוג לטיפול נמרץ ושיתוף הצלחות וידע ארגוני באגפי הסיעוד.",
    color: "#4338ca",
    lightBg: "#f1f2ff",
    border: "rgba(67, 56, 202, 0.26)",
    angle: 13.5,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <rect x="5" y="4" width="14" height="17" rx="2.5"/>
      <path d="M9 4.5h6v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2z"/>
      <path d="M9 12l2 2 4-4"/>
      <path d="M9 17h6"/>
    </svg>`,
    projects: [
      {
        id: "smadar-mivzak",
        title: "מבזק הצלחות: סיפורי הצלחה באגף",
        creator: "סמדר אוקמפו",
        type: "שיתוף ידע וניהול",
        description: "במה מקצועית לתיעוד והפצת סיפורי הצלחה, יוזמות איכות והישגים באגף הסיעוד.",
        url: "https://mivzak-hatzlachot.vercel.app/guide",
        keywords: ["הצלחות", "ניהול", "אגף", "איכות", "סמדר"]
      },
      {
        id: "batchen-icu",
        title: "פורטל פרוטוקולים ורשימות תיוג בטיפול נמרץ",
        creator: "בת חן קפליצר",
        type: "פרוטוקולים וצ׳קליסטים",
        description: "פורטל פרוטוקולים קליניים ורשימות תיוג מעשיות לתמיכה בבטיחות המטופל בטיפול נמרץ.",
        url: "https://protocolsbatchen.vercel.app/",
        keywords: ["פרוטוקולים", "טיפול נמרץ", "רשימות תיוג", "צקליסט", "בת חן"]
      },
      {
        id: "hila-nehalim",
        title: "מרכז הנהלים הרפואיים, כפר נהר הירדן",
        creator: "הילה המאירי",
        type: "מרכז נהלים",
        description: "מאגר דיגיטלי מסודר ונגיש לנהלים הרפואיים והסיעודיים של כפר נהר הירדן.",
        url: "https://nehalim-mediclub.vercel.app/",
        keywords: ["נהלים", "כפר נהר הירדן", "רפואיים", "הילה"]
      }
    ]
  },
  {
    id: "community",
    name: "קהילה",
    tagline: "טריאז׳, פצעים וסוכרת",
    description: "התחום הרחב ביותר במניפה: חיסונים בקהילה, טריאז׳, טיפול בפצעים, סוכרת, גיהות תעסוקתית וסימולציות VR.",
    color: "#0f766e",
    lightBg: "#edfbf8",
    border: "rgba(15, 118, 110, 0.28)",
    angle: -13.5,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 12h3l2-5 4 10 2-5h3"/>
      <circle cx="12" cy="12" r="9"/>
    </svg>`,
    projects: [
      {
        id: "veronika-vaxxinet",
        title: "VaxxiNet: פורטל תדריך החיסונים",
        creator: "ורוניקה מילחוב",
        type: "פורטל חיסונים",
        description: "פורטל מרכז ונגיש להנחיות ותדריך החיסונים עבור אחיות ואחים בקהילה.",
        url: "https://vaxxinet.vercel.app/",
        keywords: ["חיסונים", "VaxxiNet", "קהילה", "תדריך", "ורוניקה"]
      },
      {
        id: "hala-nursecall",
        title: "NurseCall AI: סימולטור שיחות טריאז׳",
        creator: "חלא דהנה",
        type: "סימולטור AI",
        description: "סימולטור אינטראקטיבי מבוסס בינה מלאכותית לתרגול שיחות טריאז׳ ומיון טלפוני.",
        url: "https://share.gemini.google/E2TSnuph9wNh",
        keywords: ["טריאז", "טריאז׳", "NurseCall", "סימולטור", "שיחות", "חלא"]
      },
      {
        id: "hala-travel",
        title: "Around the World with Hala: מתכנן טיולים",
        creator: "חלא דהנה",
        type: "עוזר דיגיטלי",
        description: "כלי חכם ומותאם אישית לתכנון טיולים ומסלולים ברחבי העולם.",
        url: "https://share.gemini.google/RNWeeJnHfGHq",
        keywords: ["טיולים", "מתכנן", "Around the World", "חלא"]
      },
      {
        id: "kamel-medverse",
        title: "MedVerse VR: המרכז הקליני במציאות מדומה",
        creator: "כאמל עאזם",
        type: "מציאות מדומה (VR)",
        description: "מרכז קליני חדשני ללמידה והתנסות בסביבת מציאות מדומה לצוותי בריאות.",
        url: "https://medverse-vr-hub.vercel.app/",
        keywords: ["VR", "מציאות מדומה", "MedVerse", "סימולציה", "כאמל"]
      },
      {
        id: "lama-wounds",
        title: "חדר הפצעים: סימולטור ולומדה לאחיות",
        creator: "למא קטאווי מסארווה",
        type: "סימולטור ולומדה",
        description: "סימולטור ולומדה מקצועית לאחיות להערכה, אבחון וטיפול מתקדם בפצעים.",
        url: "https://wound-room-simulator.vercel.app/",
        keywords: ["פצעים", "חדר הפצעים", "סימולטור", "לומדה", "למא"]
      },
      {
        id: "michal-occupational",
        title: "תקנות הפיקוח הרפואי בגיהות תעסוקתית",
        creator: "מיכל קליין",
        type: "רגולציה ובריאות תעסוקתית",
        description: "מדריך מקוון ונוח לתקנות והנחיות הפיקוח הרפואי בתחום הגיהות התעסוקתית.",
        url: "https://pikuchim-rofim.vercel.app/",
        keywords: ["גיהות", "תעסוקתית", "תקנות", "פיקוח רפואי", "מיכל"]
      },
      {
        id: "svetlana-diabetes",
        title: "מרכז הדרכה לסוכרת למטופלים ולצוותים",
        creator: "סבטלנה ליטבין",
        type: "מרכז הדרכה",
        description: "פורטל הדרכה מקיף לאיזון, מעקב והדרכת סוכרת למטופלים ולצוותים המטפלים.",
        url: "https://hadraha-5ix4.vercel.app/",
        keywords: ["סוכרת", "הדרכה", "פחמימות", "אינסולין", "סבטלנה"]
      }
    ]
  },
  {
    id: "oncology",
    name: "אונקולוגיה ופליאטיבי",
    tagline: "טיפול תומך ואימונותרפיה",
    description: "ידע קליני מתקדם לטיפול פליאטיבי, הקלת תסמינים וניהול רעילות ותופעות לוואי מאימונותרפיה.",
    color: "#6d28d9",
    lightBg: "#f5f1ff",
    border: "rgba(109, 40, 217, 0.26)",
    angle: -40.5,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3c4.2 3 6.5 6.3 6.5 10.2A6.5 6.5 0 0 1 12 20a6.5 6.5 0 0 1-6.5-6.8C5.5 9.3 7.8 6 12 3z"/>
      <path d="M12 10v7M9.5 14.5L12 12l2.5 2.5"/>
    </svg>`,
    projects: [
      {
        id: "david-palliacare",
        title: "PalliaCare: ידע וכלים לטיפול פליאטיבי",
        creator: "דוד ליפשיץ",
        type: "ידע וכלים קליניים",
        description: "מרכז ידע, מחשבונים ומדריכים מעשיים לצוותי סיעוד ורפואה בטיפול פליאטיבי ותומך.",
        url: "https://palliativetools.vercel.app/",
        keywords: ["פליאטיבי", "PalliaCare", "טיפול תומך", "כאב", "דוד ליפשיץ"]
      },
      {
        id: "hani-esmo",
        title: "פורטל ESMO לניהול רעילות מאימונותרפיה",
        creator: "חני גלקופ",
        type: "הנחיות אונקולוגיות",
        description: "פורטל מבוסס הנחיות ESMO לזיהוי, דירוג וניהול רעילות ותופעות לוואי מאימונותרפיה.",
        url: "https://esmo-guidelines-immunothrapy.vercel.app/",
        keywords: ["אונקולוגיה", "ESMO", "אימונותרפיה", "רעילות", "חני"]
      }
    ]
  },
  {
    id: "mental",
    name: "נפש ואיכות חיים",
    tagline: "CBT, דמנציה ורווחה",
    description: "כלים טיפוליים ב-CBT, תומך החלטות במצבי BPSD, אימון לבריאות וקידום איכות חיים ורווחה נפשית.",
    color: "#047857",
    lightBg: "#ecfdf5",
    border: "rgba(4, 120, 87, 0.26)",
    angle: -67.5,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 20v-7"/>
      <path d="M12 13c0-4.5-3-7.5-7.5-7.5C4.5 10 7.5 13 12 13z"/>
      <path d="M12 13c0-4.5 3-7.5 7.5-7.5 0 4.5-3 7.5-7.5 7.5z"/>
      <path d="M8 20h8"/>
    </svg>`,
    projects: [
      {
        id: "avivit-blossom",
        title: "Blossom",
        creator: "אביבית פדלון",
        type: "רווחה וצמיחה",
        description: "מרחב מקצועי המוקדש לפריחה, רווחה רגשית ואיכות חיים.",
        url: "https://www.avivitfadlon.com/",
        keywords: ["Blossom", "רווחה", "איכות חיים", "נפש", "אביבית"]
      },
      {
        id: "diana-cbt",
        title: "מרחב טיפולי CBT: יומנים ושאלונים",
        creator: "דיאנה דבורקין",
        type: "כלים טיפוליים",
        description: "יומני תיעוד ושאלונים קליניים מובנים לתמיכה בטיפול קוגניטיבי-התנהגותי (CBT).",
        url: "https://cbt-ahron-bek-szq2.vercel.app/",
        keywords: ["CBT", "נפש", "יומנים", "שאלונים", "דיאנה"]
      },
      {
        id: "revital-bpsd",
        title: "תומך החלטות BPSD: מודל DICE",
        creator: "רויטל מדינה",
        type: "תומך החלטות",
        description: "כלי קליני מובנה לפי מודל DICE להתמודדות עם תסמינים התנהגותיים ופסיכולוגיים בדמנציה.",
        url: "https://manegment-bpsd.vercel.app/",
        keywords: ["BPSD", "DICE", "דמנציה", "גריאטריה", "תומך החלטות", "רויטל"]
      },
      {
        id: "shoshana-smartnurse",
        title: "אחות חכמה: אימון לבריאות ואיכות חיים",
        creator: "שושנה כתיב",
        type: "אימון לבריאות",
        description: "פורטל לאימון בריאותי, קידום אורח חיים בריא והעצמת מטופלים וצוותים.",
        url: "https://smart-nurse-health-coaching.vercel.app/",
        keywords: ["אחות חכמה", "אימון לבריאות", "איכות חיים", "אורח חיים", "שושנה"]
      }
    ]
  }
];

const FAVORITES_KEY = "nursing_fan_favorites_v1";

const state = {
  activeCategory: "all", // "all" or category id
  searchQuery: "",
  favoritesOnly: false,
  favorites: loadFavorites()
};

// DOM References
const fanStage = document.getElementById("fanStage");
const fanPivotBtn = document.getElementById("fanPivotBtn");
const pivotLabel = document.getElementById("pivotLabel");
const pivotCount = document.getElementById("pivotCount");
const quickNavStrip = document.getElementById("quickNavStrip");
const activeCategoryMeta = document.getElementById("activeCategoryMeta");
const projectsContainer = document.getElementById("projectsContainer");
const showAllBtn = document.getElementById("showAllBtn");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const favoritesToggle = document.getElementById("favoritesToggle");
const favCountEl = document.getElementById("favCount");
const resetBrandBtn = document.getElementById("resetBrandBtn");

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const parsed = JSON.parse(raw || "[]");
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...state.favorites]));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function getAllProjects() {
  return CATEGORIES.flatMap((cat) =>
    cat.projects.map((p) => ({ ...p, category: cat }))
  );
}

function formatToolCount(count) {
  return count === 1 ? "כלי אחד" : `${count} כלים`;
}

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2);
  return (parts[0][0] || "") + (parts[1][0] || "");
}

function matchesSearch(project, category, query) {
  if (!query) return true;
  const q = query.trim().toLowerCase();
  const haystack = [
    project.title,
    project.creator,
    project.type,
    project.description,
    category.name,
    category.tagline,
    ...(project.keywords || [])
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(q);
}

function getFilteredCategories() {
  const q = state.searchQuery.trim();
  return CATEGORIES.map((cat) => {
    const filteredProjects = cat.projects.filter((proj) => {
      if (state.favoritesOnly && !state.favorites.has(proj.id)) return false;
      if (!matchesSearch(proj, cat, q)) return false;
      return true;
    });
    return { ...cat, filteredProjects };
  });
}

/* ==========================================================================
   Render Open Fan Blades
   ========================================================================== */
function renderFanBlades(filteredCats) {
  const hasFilter = Boolean(state.searchQuery.trim()) || state.favoritesOnly;

  // Build once if empty, otherwise update classes/counts cleanly for smooth CSS transitions
  if (fanStage.children.length === 0) {
    fanStage.classList.add("is-unfurling");

    CATEGORIES.forEach((cat, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "fan-blade";
      btn.dataset.catId = cat.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", "false");
      btn.style.setProperty("--blade-angle", `${cat.angle}deg`);
      btn.style.setProperty("--blade-color", cat.color);
      btn.style.setProperty("--blade-color-light", cat.lightBg);
      btn.style.setProperty("--blade-border", cat.border);
      // Slight natural overlap layering from right to left like a real folding fan
      btn.style.zIndex = String(10 + idx);

      btn.innerHTML = `
        <span class="blade-surface">
          <span class="blade-icon" aria-hidden="true">${cat.icon}</span>
          <span class="blade-title">${cat.name}</span>
          <span class="blade-tagline">${cat.tagline}</span>
          <span class="blade-count" data-role="count">${cat.projects.length} כלים</span>
        </span>
        <span class="blade-stick" aria-hidden="true"></span>
      `;

      btn.addEventListener("click", () => selectCategory(cat.id, true));
      fanStage.appendChild(btn);
    });

    // Trigger graceful open-fan unfurl animation on next frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        fanStage.classList.remove("is-unfurling");
      });
    });
  }

  // Sync visual states (active, dimmed, match count)
  filteredCats.forEach((cat) => {
    const blade = fanStage.querySelector(`[data-cat-id="${cat.id}"]`);
    if (!blade) return;

    const isActive = state.activeCategory === cat.id;
    const hasMatches = cat.filteredProjects.length > 0;
    const isDimmed =
      (state.activeCategory !== "all" && !isActive) ||
      (hasFilter && !hasMatches);

    blade.classList.toggle("is-active", isActive);
    blade.classList.toggle("is-dimmed", isDimmed);
    blade.setAttribute("aria-selected", String(isActive));

    const countEl = blade.querySelector('[data-role="count"]');
    if (countEl) {
      if (hasFilter) {
        countEl.textContent = `${cat.filteredProjects.length} מתוך ${cat.projects.length}`;
      } else {
        countEl.textContent = formatToolCount(cat.projects.length);
      }
    }
  });

  // Update central pivot medallion
  if (state.favoritesOnly) {
    const totalFav = filteredCats.reduce((sum, c) => sum + c.filteredProjects.length, 0);
    pivotLabel.textContent = "מועדפים";
    pivotCount.textContent = formatToolCount(totalFav);
  } else if (state.activeCategory === "all") {
    const totalShown = filteredCats.reduce((sum, c) => sum + c.filteredProjects.length, 0);
    pivotLabel.textContent = "כל התחומים";
    pivotCount.textContent = formatToolCount(totalShown);
  } else {
    const activeCat = filteredCats.find((c) => c.id === state.activeCategory);
    if (activeCat) {
      pivotLabel.textContent = activeCat.name;
      pivotCount.textContent = formatToolCount(activeCat.filteredProjects.length);
    }
  }
}

/* ==========================================================================
   Render Quick Navigation Strip
   ========================================================================== */
function renderQuickNav(filteredCats) {
  const totalAll = filteredCats.reduce((sum, c) => sum + c.filteredProjects.length, 0);
  const allBtnHtml = `
    <button type="button" class="quick-pill ${state.activeCategory === "all" && !state.favoritesOnly ? "is-active" : ""}" data-quick-id="all">
      <span class="pill-dot"></span>
      <span>כל התחומים (${totalAll})</span>
    </button>
  `;

  const catBtnsHtml = filteredCats
    .map(
      (cat) => `
      <button
        type="button"
        class="quick-pill ${state.activeCategory === cat.id ? "is-active" : ""}"
        data-quick-id="${cat.id}"
        style="--pill-color: ${cat.color};"
      >
        <span class="pill-dot"></span>
        <span>${cat.name} (${cat.filteredProjects.length})</span>
      </button>
    `
    )
    .join("");

  quickNavStrip.innerHTML = allBtnHtml + catBtnsHtml;

  quickNavStrip.querySelectorAll("[data-quick-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.quickId;
      if (id === "all") {
        state.favoritesOnly = false;
        selectCategory("all", false);
      } else {
        selectCategory(id, false);
      }
    });
  });
}

/* ==========================================================================
   Render Projects Section & Cards
   ========================================================================== */
function createProjectCardHtml(project, category, showCategoryTag) {
  const isFav = state.favorites.has(project.id);
  return `
    <article class="project-card" style="--card-accent: ${category.color};">
      <div class="card-top">
        <div class="card-badges">
          <span class="card-type-badge">${project.type}</span>
          ${showCategoryTag ? `<span class="card-cat-badge">${category.name}</span>` : ""}
        </div>
        <button
          type="button"
          class="fav-btn ${isFav ? "is-fav" : ""}"
          data-fav-id="${project.id}"
          aria-label="${isFav ? "הסרה מהמועדפים" : "שמירה למועדפים"}"
          title="${isFav ? "הסרה מהמועדפים" : "שמירה למועדפים"}"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9">
            <path d="M12 3.5l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17.4 6.6 20.3l1-6.1-4.4-4.3 6.1-.9L12 3.5z" stroke-linejoin="round" />
          </svg>
        </button>
      </div>

      <h4 class="card-title">${project.title}</h4>
      <p class="card-desc">${project.description}</p>

      <div class="card-footer">
        <div class="creator-chip">
          <span class="creator-avatar" aria-hidden="true">${getInitials(project.creator)}</span>
          <span class="creator-meta">
            <span class="creator-label">פיתוח מקצועי</span>
            <span class="creator-name" title="${project.creator}">${project.creator}</span>
          </span>
        </div>

        <a
          class="open-tool-btn"
          href="${project.url}"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>פתיחת הכלי</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M14 5h5v5"/>
            <path d="M10 14L19 5"/>
            <path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>
          </svg>
        </a>
      </div>
    </article>
  `;
}

function renderProjects(filteredCats) {
  const hasSearch = Boolean(state.searchQuery.trim());
  const activeCatObj =
    state.activeCategory !== "all"
      ? filteredCats.find((c) => c.id === state.activeCategory)
      : null;

  // Header metadata of the projects panel
  if (state.favoritesOnly) {
    const favTotal = filteredCats.reduce((s, c) => s + c.filteredProjects.length, 0);
    activeCategoryMeta.innerHTML = `
      <span class="meta-icon-box" style="background: #fef3c7; color: #b45309;">
        <svg viewBox="0 0 24 24" fill="#d97706" stroke="#b45309" stroke-width="1.6">
          <path d="M12 3.5l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17.4 6.6 20.3l1-6.1-4.4-4.3 6.1-.9L12 3.5z" stroke-linejoin="round" />
        </svg>
      </span>
      <div>
        <h2 class="meta-heading">הכלים המועדפים שלי (${favTotal})</h2>
        <p class="meta-sub">גישה מהירה לכלים הקליניים שסימנתם לשימוש יומיומי.</p>
      </div>
    `;
    showAllBtn.hidden = false;
  } else if (activeCatObj) {
    activeCategoryMeta.innerHTML = `
      <span class="meta-icon-box" style="background: ${activeCatObj.lightBg}; color: ${activeCatObj.color};">
        ${activeCatObj.icon}
      </span>
      <div>
        <h2 class="meta-heading">${activeCatObj.name} (${activeCatObj.filteredProjects.length})</h2>
        <p class="meta-sub">${activeCatObj.description}</p>
      </div>
    `;
    showAllBtn.hidden = false;
  } else {
    const totalVisible = filteredCats.reduce((s, c) => s + c.filteredProjects.length, 0);
    activeCategoryMeta.innerHTML = `
      <span class="meta-icon-box">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 3v18M3 12h18"/>
          <circle cx="12" cy="12" r="9"/>
        </svg>
      </span>
      <div>
        <h2 class="meta-heading">${hasSearch ? `תוצאות חיפוש (${totalVisible})` : "כל תחומי המניפה"}</h2>
        <p class="meta-sub">
          ${hasSearch
            ? `מציג כלים התואמים לחיפוש "${state.searchQuery.trim()}" מכל תתי-הקטגוריות.`
            : "סקירה מלאה של כל 23 הפרויקטים והכלים המקצועיים, מסודרים לפי תחומי הליבה בסיעוד."}
        </p>
      </div>
    `;
    showAllBtn.hidden = !hasSearch;
  }

  // Body content
  const categoriesToDisplay = activeCatObj
    ? [activeCatObj]
    : filteredCats.filter((c) => c.filteredProjects.length > 0);

  const totalDisplayedProjects = categoriesToDisplay.reduce(
    (sum, c) => sum + c.filteredProjects.length,
    0
  );

  if (totalDisplayedProjects === 0) {
    projectsContainer.innerHTML = `
      <div class="empty-state">
        <h3>${state.favoritesOnly ? "עדיין לא נשמרו כלים במועדפים" : "לא נמצאו כלים תואמים"}</h3>
        <p>${
          state.favoritesOnly
            ? "לחצו על סמל הכוכב בכרטיס של כל כלי כדי לשמור אותו לגישה מהירה."
            : "נסו מילת חיפוש אחרת או בחרו תחום אחר מתוך המניפה."
        }</p>
        <button type="button" class="btn-outline" id="resetEmptyBtn">איפוס תצוגה לכל הכלים</button>
      </div>
    `;
    const resetEmptyBtn = document.getElementById("resetEmptyBtn");
    if (resetEmptyBtn) {
      resetEmptyBtn.addEventListener("click", resetAllFilters);
    }
    return;
  }

  if (activeCatObj) {
    projectsContainer.innerHTML = `
      <div class="cards-grid">
        ${activeCatObj.filteredProjects
          .map((proj) => createProjectCardHtml(proj, activeCatObj, false))
          .join("")}
      </div>
    `;
  } else {
    projectsContainer.innerHTML = categoriesToDisplay
      .map(
        (cat) => `
        <div class="category-group-block" style="--group-color: ${cat.color};">
          <div class="group-header">
            <div class="group-header-title">
              <span class="group-color-bar" aria-hidden="true"></span>
              <h3>${cat.name}</h3>
              <span class="group-count-badge">${formatToolCount(cat.filteredProjects.length)}</span>
            </div>
            <button type="button" class="group-focus-link" data-focus-cat="${cat.id}">
              מיקוד בתחום ←
            </button>
          </div>
          <div class="cards-grid">
            ${cat.filteredProjects
              .map((proj) => createProjectCardHtml(proj, cat, false))
              .join("")}
          </div>
        </div>
      `
      )
      .join("");
  }

  // Bind card favorite buttons
  projectsContainer.querySelectorAll("[data-fav-id]").forEach((btn) => {
    btn.addEventListener("click", () => toggleFavorite(btn.dataset.favId));
  });

  // Bind group focus links
  projectsContainer.querySelectorAll("[data-focus-cat]").forEach((btn) => {
    btn.addEventListener("click", () => selectCategory(btn.dataset.focusCat, true));
  });
}

/* ==========================================================================
   State Actions & Interactions
   ========================================================================== */
function selectCategory(catId, scrollToPanel = false) {
  // Clicking the already active fan blade toggles cleanly back to "all"
  if (catId !== "all" && state.activeCategory === catId && !state.favoritesOnly) {
    state.activeCategory = "all";
  } else {
    state.activeCategory = catId;
  }
  state.favoritesOnly = false;
  renderApp();

  if (scrollToPanel && state.activeCategory !== "all") {
    const panel = document.getElementById("projectsSection");
    if (panel) {
      const rect = panel.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.72) {
        panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }
}

function toggleFavorite(projectId) {
  if (state.favorites.has(projectId)) {
    state.favorites.delete(projectId);
  } else {
    state.favorites.add(projectId);
  }
  saveFavorites();
  renderApp();
}

function resetAllFilters() {
  state.activeCategory = "all";
  state.searchQuery = "";
  state.favoritesOnly = false;
  searchInput.value = "";
  clearSearchBtn.hidden = true;
  renderApp();
}

function renderApp() {
  // Sync body ambient theme with active blade
  document.body.dataset.activeTheme = state.activeCategory;

  // Sync favorites UI
  favCountEl.textContent = String(state.favorites.size);
  favoritesToggle.setAttribute("aria-pressed", String(state.favoritesOnly));

  const filteredCats = getFilteredCategories();
  renderFanBlades(filteredCats);
  renderQuickNav(filteredCats);
  renderProjects(filteredCats);
}

/* ==========================================================================
   Event Listeners & Keyboard Navigation
   ========================================================================== */
fanPivotBtn.addEventListener("click", () => {
  state.favoritesOnly = false;
  state.activeCategory = "all";
  renderApp();
});

showAllBtn.addEventListener("click", resetAllFilters);

resetBrandBtn.addEventListener("click", (e) => {
  e.preventDefault();
  resetAllFilters();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

searchInput.addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  clearSearchBtn.hidden = !state.searchQuery.trim();
  // When searching, broaden view to all categories so matching tools appear immediately
  if (state.searchQuery.trim() && state.activeCategory !== "all") {
    state.activeCategory = "all";
  }
  renderApp();
});

clearSearchBtn.addEventListener("click", () => {
  state.searchQuery = "";
  searchInput.value = "";
  clearSearchBtn.hidden = true;
  searchInput.focus();
  renderApp();
});

favoritesToggle.addEventListener("click", () => {
  state.favoritesOnly = !state.favoritesOnly;
  if (state.favoritesOnly) {
    state.activeCategory = "all";
  }
  renderApp();
});

// Keyboard arrow navigation across the open fan blades (RTL-aware)
fanStage.addEventListener("keydown", (e) => {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const blades = [...fanStage.querySelectorAll(".fan-blade")];
  const currentIdx = blades.indexOf(document.activeElement);
  if (currentIdx === -1) return;
  e.preventDefault();
  // In RTL, ArrowLeft moves to next blade (leftward across the fan), ArrowRight moves to previous
  const delta = e.key === "ArrowLeft" ? 1 : -1;
  const nextIdx = (currentIdx + delta + blades.length) % blades.length;
  blades[nextIdx].focus();
});

// Initial Boot
renderApp();
