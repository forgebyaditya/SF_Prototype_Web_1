/* ============================================================
   Spring Fest — Interactive Logic & Chinese Dragon Canvas
   ============================================================ */

// ---------- 0. Theatrical Preloader (Embers, Progress Counter & Temple Door Reveal) ----------
const preloader = document.getElementById("preloader");
const skipPreloaderBtn = document.getElementById("skipPreloader");
const progressBar = document.getElementById("preloaderProgress");
const percentLabel = document.getElementById("preloaderPercent");
const preloaderCanvas = document.getElementById("preloaderCanvas");

let preloaderDone = false;
let preloaderRaf = null;

function initPreloaderEmbers() {
  if (!preloaderCanvas) return;
  const ctx = preloaderCanvas.getContext("2d");
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = window.innerWidth;
  let h = window.innerHeight;

  function sizeCanvas() {
    w = window.innerWidth;
    h = window.innerHeight;
    preloaderCanvas.width = Math.floor(w * dpr);
    preloaderCanvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  sizeCanvas();
  window.addEventListener("resize", sizeCanvas);

  const particles = Array.from({ length: 34 }, () => ({
    x: Math.random() * w,
    y: h * (0.3 + Math.random() * 0.8),
    r: 1 + Math.random() * 2.2,
    vy: 0.6 + Math.random() * 1.3,
    vx: (Math.random() - 0.5) * 0.4,
    alpha: 0.25 + Math.random() * 0.55
  }));

  function renderEmbers() {
    if (preloaderDone) return;
    ctx.clearRect(0, 0, w, h);

    for (const p of particles) {
      p.y -= p.vy;
      p.x += p.vx + Math.sin(p.y * 0.02) * 0.25;
      if (p.y < -10) {
        p.y = h + 10;
        p.x = Math.random() * w;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(251, 191, 36, ${p.alpha})`;
      ctx.fill();
    }

    preloaderRaf = requestAnimationFrame(renderEmbers);
  }

  preloaderRaf = requestAnimationFrame(renderEmbers);
}

function openTempleDoors() {
  if (preloaderDone || !preloader) return;
  preloaderDone = true;
  if (preloaderRaf) cancelAnimationFrame(preloaderRaf);

  if (progressBar) progressBar.style.width = "100%";
  if (percentLabel) percentLabel.textContent = "100%";

  preloader.classList.add("is-opening");
  document.body.classList.remove("preloading");

  window.setTimeout(() => {
    preloader.remove();
  }, 950);
}

if (preloader) {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced) {
    window.setTimeout(openTempleDoors, 250);
  } else {
    initPreloaderEmbers();

    const duration = 2200;
    const startTime = performance.now();

    function tickProgress(now) {
      if (preloaderDone) return;
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / duration);
      // Smooth ease-out curve for the percentage readout
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      const pct = Math.round(eased * 100);

      if (progressBar) progressBar.style.width = `${pct}%`;
      if (percentLabel) percentLabel.textContent = `${pct}%`;

      if (ratio < 1) {
        requestAnimationFrame(tickProgress);
      } else {
        window.setTimeout(openTempleDoors, 180);
      }
    }

    requestAnimationFrame(tickProgress);
  }

  if (skipPreloaderBtn) {
    skipPreloaderBtn.addEventListener("click", openTempleDoors);
  }
}

// ---------- 1. Live Animated Imperial Chinese Dragon Canvas (Hero) ----------
function initDragonCanvas() {
  const canvas = document.getElementById("dragonCanvas");
  if (!canvas) return;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize);

  const spineCount = 38;
  const spine = Array.from({ length: spineCount }, (_, i) => ({
    x: -i * 14,
    y: 180
  }));

  const sparks = [];
  let t = 0;

  function drawDragonFrame() {
    ctx.clearRect(0, 0, width, height);
    t += 0.017;

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const goldRgb = isDark ? "245, 185, 42" : "180, 112, 14";
    const crimsonRgb = isDark ? "205, 32, 38" : "172, 22, 28";

    // Flaming Pearl path leading the dragon across the sky
    const cycleWidth = width + 520;
    const pearlX = ((t * 72) % cycleWidth) - 220;
    const pearlY = height * 0.38 + Math.sin(t * 2.0 + 0.5) * (height * 0.14);

    // Head chases slightly behind the pearl
    const headX = pearlX - 58;
    const headY = height * 0.4 + Math.sin(t * 2.0) * (height * 0.14);

    spine[0].x = headX;
    spine[0].y = headY;

    const segDist = 11.5;
    for (let i = 1; i < spineCount; i++) {
      const prev = spine[i - 1];
      const curr = spine[i];
      const dx = prev.x - curr.x;
      const dy = prev.y - curr.y;
      const ang = Math.atan2(dy, dx);
      curr.x = prev.x - Math.cos(ang) * segDist;
      curr.y = prev.y - Math.sin(ang) * segDist + Math.sin(t * 4.8 - i * 0.42) * 1.15;
    }

    // Glowing Flame Pearl (Huo Zhu)
    if (pearlX > -40 && pearlX < width + 40) {
      const pearlGlow = ctx.createRadialGradient(pearlX, pearlY, 1, pearlX, pearlY, 26);
      pearlGlow.addColorStop(0, `rgba(255, 244, 194, ${isDark ? 0.65 : 0.45})`);
      pearlGlow.addColorStop(0.4, `rgba(${goldRgb}, ${isDark ? 0.32 : 0.2})`);
      pearlGlow.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.fillStyle = pearlGlow;
      ctx.beginPath();
      ctx.arc(pearlX, pearlY, 26, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(pearlX, pearlY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(254, 240, 138, ${isDark ? 0.78 : 0.55})`;
      ctx.fill();
    }

    // Embers trailing from the pearl and tail
    if (Math.random() < 0.42 && headX > -40 && headX < width + 40) {
      sparks.push({
        x: pearlX + (Math.random() - 0.5) * 10,
        y: pearlY + (Math.random() - 0.5) * 10,
        vx: -0.9 - Math.random() * 0.9,
        vy: -0.35 + (Math.random() - 0.5) * 0.6,
        life: 1
      });
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.life -= 0.022;
      if (s.life <= 0) {
        sparks.splice(i, 1);
      } else {
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${goldRgb}, ${s.life * 0.42})`;
        ctx.fill();
      }
    }

    // Build continuous upper & lower contour for a sleek serpentine dragon ribbon
    const leftPts = [];
    const rightPts = [];

    for (let i = 0; i < spineCount; i++) {
      const p = spine[i];
      const next = spine[Math.min(i + 1, spineCount - 1)];
      const prev = spine[Math.max(i - 1, 0)];
      const dir = Math.atan2(prev.y - next.y, prev.x - next.x);
      const normal = dir + Math.PI / 2;

      const u = i / (spineCount - 1);
      // Thick muscular torso near neck/mid, tapering sharply into a sweeping tail
      const widthProfile =
        i < 3
          ? 7 + i * 2
          : Math.max(1.2, 13.5 * Math.pow(1 - u, 0.85) * (0.85 + 0.15 * Math.sin(u * Math.PI)));

      leftPts.push({
        x: p.x + Math.cos(normal) * widthProfile,
        y: p.y + Math.sin(normal) * widthProfile,
        dir,
        normal,
        w: widthProfile
      });
      rightPts.push({
        x: p.x - Math.cos(normal) * widthProfile,
        y: p.y - Math.sin(normal) * widthProfile
      });
    }

    // Fill continuous dragon silhouette
    const bodyGrad = ctx.createLinearGradient(
      spine[0].x,
      spine[0].y,
      spine[spineCount - 1].x,
      spine[spineCount - 1].y
    );
    const bodyAlpha = isDark ? 0.34 : 0.22;
    bodyGrad.addColorStop(0, `rgba(${goldRgb}, ${bodyAlpha + 0.08})`);
    bodyGrad.addColorStop(0.35, `rgba(${crimsonRgb}, ${bodyAlpha + 0.05})`);
    bodyGrad.addColorStop(0.8, `rgba(${crimsonRgb}, ${bodyAlpha * 0.8})`);
    bodyGrad.addColorStop(1, `rgba(${goldRgb}, ${bodyAlpha * 0.45})`);

    ctx.beginPath();
    ctx.moveTo(leftPts[0].x, leftPts[0].y);
    for (let i = 1; i < spineCount; i++) {
      ctx.lineTo(leftPts[i].x, leftPts[i].y);
    }
    for (let i = spineCount - 1; i >= 0; i--) {
      ctx.lineTo(rightPts[i].x, rightPts[i].y);
    }
    ctx.closePath();
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Gold belly trim & dorsal flame-fin ridges along the spine
    ctx.beginPath();
    ctx.moveTo(leftPts[0].x, leftPts[0].y);
    for (let i = 1; i < spineCount; i++) {
      ctx.lineTo(leftPts[i].x, leftPts[i].y);
    }
    ctx.strokeStyle = `rgba(${goldRgb}, ${isDark ? 0.46 : 0.3})`;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Serrated dorsal crests & scale arcs
    for (let i = 2; i < spineCount - 3; i += 2) {
      const lp = leftPts[i];
      const crestLen = lp.w * 0.85 + 3;
      const tipX = lp.x + Math.cos(lp.normal) * crestLen - Math.cos(lp.dir) * 5;
      const tipY = lp.y + Math.sin(lp.normal) * crestLen - Math.sin(lp.dir) * 5;

      ctx.beginPath();
      ctx.moveTo(lp.x, lp.y);
      ctx.lineTo(tipX, tipY);
      ctx.lineTo(leftPts[i + 1].x, leftPts[i + 1].y);
      ctx.fillStyle = `rgba(${goldRgb}, ${isDark ? 0.36 : 0.24})`;
      ctx.fill();
    }

    // Two pairs of dragon legs with swept claws
    [9, 22].forEach((idx, legIndex) => {
      const joint = rightPts[idx];
      const dir = leftPts[idx].dir;
      const norm = leftPts[idx].normal;
      const stride = Math.sin(t * 4.5 + legIndex * 2.1) * 6;
      const kneeX = joint.x - Math.cos(norm) * 14 - Math.cos(dir) * (4 - stride);
      const kneeY = joint.y - Math.sin(norm) * 14 - Math.sin(dir) * (4 - stride);
      const footX = kneeX - Math.cos(norm) * 8 + Math.cos(dir) * 9;
      const footY = kneeY - Math.sin(norm) * 8 + Math.sin(dir) * 9;

      ctx.beginPath();
      ctx.moveTo(joint.x, joint.y);
      ctx.lineTo(kneeX, kneeY);
      ctx.lineTo(footX, footY);
      ctx.strokeStyle = `rgba(${goldRgb}, ${isDark ? 0.42 : 0.28})`;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.stroke();

      // Three stylized claws
      [-0.35, 0, 0.35].forEach((offset) => {
        ctx.beginPath();
        ctx.moveTo(footX, footY);
        ctx.lineTo(
          footX + Math.cos(dir + offset) * 6,
          footY + Math.sin(dir + offset) * 6
        );
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });
    });

    // Sculpted Imperial Dragon Head (snout, fangs, horns, flowing mane & whiskers)
    const head = spine[0];
    const neck = spine[2];
    const headAngle = Math.atan2(head.y - neck.y, head.x - neck.x);

    ctx.save();
    ctx.translate(head.x, head.y);
    ctx.rotate(headAngle);

    const hAlpha = isDark ? 0.52 : 0.34;
    ctx.fillStyle = `rgba(${crimsonRgb}, ${hAlpha})`;
    ctx.strokeStyle = `rgba(${goldRgb}, ${hAlpha + 0.14})`;
    ctx.lineWidth = 1.6;

    // Upper skull & curved dragon snout
    ctx.beginPath();
    ctx.moveTo(26, -2);
    ctx.quadraticCurveTo(18, -11, 5, -9);
    ctx.lineTo(-10, -11);
    ctx.lineTo(-14, 0);
    ctx.lineTo(-6, 9);
    ctx.quadraticCurveTo(10, 10, 21, 4);
    ctx.lineTo(8, 2);
    ctx.lineTo(20, -1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Glowing eye
    ctx.beginPath();
    ctx.arc(6, -4, 1.9, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(254, 240, 138, ${isDark ? 0.9 : 0.7})`;
    ctx.fill();

    // Swept Imperial Antlers
    ctx.beginPath();
    ctx.moveTo(-4, -9);
    ctx.bezierCurveTo(-14, -22, -26, -22, -34, -14);
    ctx.moveTo(-16, -17);
    ctx.lineTo(-19, -24);
    ctx.strokeStyle = `rgba(${goldRgb}, ${hAlpha + 0.16})`;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Flowing Silk Whiskers
    ctx.beginPath();
    ctx.moveTo(21, -4);
    ctx.bezierCurveTo(34, -14 + Math.sin(t * 5) * 4, 42, -16, 52, -9 + Math.cos(t * 4) * 3);
    ctx.moveTo(19, 3);
    ctx.bezierCurveTo(32, 13 + Math.cos(t * 5) * 4, 40, 15, 50, 9 + Math.sin(t * 4) * 3);
    ctx.lineWidth = 1.3;
    ctx.stroke();

    ctx.restore();

    requestAnimationFrame(drawDragonFrame);
  }

  requestAnimationFrame(drawDragonFrame);
}

initDragonCanvas();

// ---------- 2. Schedule & Events Data (IIT Kharagpur) ----------
const SCHEDULE_DATA = {
  day1: [
    {
      time: "10:00 AM – 12:30 PM",
      venue: "Main Gate & Arena",
      title: "Dragon Procession & Inauguration",
      description: "Opening ceremony featuring traditional drum ensembles, lantern avenue lighting, and contingent welcomes."
    },
    {
      time: "02:00 PM – 05:30 PM",
      venue: "Kalidas Auditorium",
      title: "SF Idol — Prelims",
      description: "Solo vocalists from colleges nationwide take the stage across classical, Bollywood, and western genres."
    },
    {
      time: "06:30 PM – 10:00 PM",
      venue: "TOAT (Open Air Theatre)",
      title: "Opening Star Night",
      description: "Opening evening concert beneath the Kharagpur sky with live indie and fusion headliners."
    }
  ],
  day2: [
    {
      time: "10:30 AM – 01:30 PM",
      venue: "Gymkhana Arena",
      title: "Nukkad — Street Play",
      description: "Open-air street theatre tackling social themes with raw vocal power and rhythmic storytelling."
    },
    {
      time: "02:30 PM – 06:00 PM",
      venue: "Netaji Auditorium",
      title: "Rangmanch — Stage Play Finals",
      description: "Top college dramatics societies compete with full-scale theatrical productions, lighting, and live scores."
    },
    {
      time: "07:00 PM – 10:30 PM",
      venue: "TOAT (Open Air Theatre)",
      title: "Crimson Fusion Pro-Nite",
      description: "Mainstage live concert experience featuring playback vocalists and visual stagecraft."
    }
  ],
  day3: [
    {
      time: "11:00 AM – 03:00 PM",
      venue: "Kalidas Auditorium",
      title: "Mary Bucknell Trophy — Quiz",
      description: "Spring Fest’s flagship quizzing championship testing intellect across culture, history, arts, and current affairs."
    },
    {
      time: "03:30 PM – 06:30 PM",
      venue: "Gymkhana Arena",
      title: "Centrifuge — Group Dance",
      description: "Synchronized choreography and inter-collegiate Western group dance face-offs."
    },
    {
      time: "07:30 PM – 11:00 PM",
      venue: "TOAT (Open Air Theatre)",
      title: "Wildfire — Grand Rock Finals",
      description: "Nationwide rock bands battle for the Wildfire crown before an electric crowd at TOAT."
    }
  ],
  day4: [
    {
      time: "11:00 AM – 02:00 PM",
      venue: "Fine Arts Pavilion",
      title: "Paper Lantern & Calligraphy Session",
      description: "Spring Festival craft workshop blending Chinese New Year motifs with campus fine arts."
    },
    {
      time: "04:00 PM – 06:30 PM",
      venue: "Netaji Auditorium",
      title: "Navyata — Fashion Showcase",
      description: "Runway showcase celebrating crimson-and-gold couture, theatrical themes, and styling."
    },
    {
      time: "07:30 PM – 11:00 PM",
      venue: "TOAT (Open Air Theatre)",
      title: "Grand Finale & EDM Nite",
      description: "Closing ceremony, trophy presentations, and the final night celebration at TOAT."
    }
  ]
};

const ACTIVITIES_DATA = [
  {
    code: "01",
    title: "Wildfire",
    genre: "music",
    genreLabel: "Music",
    venue: "TOAT",
    format: "Nationwide Prelims + Finals",
    description: "One of India’s oldest semi-professional rock band competitions with nationwide prelims and a massive finale stage."
  },
  {
    code: "02",
    title: "Centrifuge",
    genre: "dance",
    genreLabel: "Dance",
    venue: "Gymkhana Arena",
    format: "Group Dance",
    description: "Flagship inter-collegiate Western group dance showdown known for precision choreography and stagecraft."
  },
  {
    code: "03",
    title: "Rangmanch",
    genre: "dramatics",
    genreLabel: "Dramatics",
    venue: "Netaji Auditorium",
    format: "Stage Play",
    description: "Premier indoor stage play competition spotlighting powerful scripts, set design, and theatrical acting."
  },
  {
    code: "04",
    title: "SF Idol",
    genre: "music",
    genreLabel: "Music",
    venue: "Kalidas Auditorium",
    format: "Solo Vocal",
    description: "The hunt for India’s top collegiate solo vocalists across classical, semi-classical, and contemporary styles."
  },
  {
    code: "05",
    title: "Nukkad",
    genre: "dramatics",
    genreLabel: "Dramatics",
    venue: "Gymkhana Arena",
    format: "Street Theatre",
    description: "Unfiltered street theatre performed in the round, turning social narratives into unforgettable live art."
  },
  {
    code: "06",
    title: "Mary Bucknell Trophy",
    genre: "literary",
    genreLabel: "Quiz & Lit",
    venue: "Kalidas Auditorium",
    format: "Flagship Quiz",
    description: "Spring Fest’s iconic quizzing championship alongside high-energy poetry slams and literary battles."
  },
  {
    code: "07",
    title: "Navyata & Pro-Nites",
    genre: "showcase",
    genreLabel: "Showcases & Workshops",
    venue: "TOAT & Netaji",
    format: "Runway & Concerts",
    description: "Crimson-and-gold couture on the Navyata runway followed by star-studded concerts at Tagore Open Air Theatre."
  },
  {
    code: "08",
    title: "Lantern & Calligraphy Workshops",
    genre: "showcase",
    genreLabel: "Showcases & Workshops",
    venue: "Fine Arts Pavilion",
    format: "Hands-on Workshop",
    description: "Interactive Spring Festival craft sessions with visiting artists—paper lantern making, brush calligraphy, and festival prop design."
  }
];

// ---------- 3. Dark / Light Mode Toggle ----------
const themeToggle = document.getElementById("themeToggle");
const rootEl = document.documentElement;

function applyTheme(theme) {
  rootEl.setAttribute("data-theme", theme);
  localStorage.setItem("sf-theme", theme);
  const label = themeToggle.querySelector(".theme-label");
  if (label) {
    label.textContent = theme === "dark" ? "Light" : "Dark";
  }
}

const savedTheme = localStorage.getItem("sf-theme");
applyTheme(savedTheme || "dark");

themeToggle.addEventListener("click", () => {
  const current = rootEl.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// ---------- 4. Mobile Navigation Menu ----------
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ---------- 5. Countdown Timer ----------
const festStartDate = new Date("2027-01-22T10:00:00+05:30").getTime();

function updateCountdown() {
  const diff = Math.max(0, festStartDate - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ---------- 6. Schedule Day Switcher ----------
const scheduleList = document.getElementById("scheduleList");
const dayTabs = document.querySelectorAll(".day-tab");

function renderSchedule(dayKey) {
  const items = SCHEDULE_DATA[dayKey] || [];
  scheduleList.innerHTML = items
    .map(
      (item) => `
      <article class="schedule-row">
        <div>
          <span class="schedule-time">${item.time}</span>
          <span class="schedule-venue">${item.venue}</span>
        </div>
        <div class="schedule-body">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
      </article>
    `
    )
    .join("");
}

dayTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    dayTabs.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderSchedule(tab.dataset.day);
  });
});

renderSchedule("day1");

// ---------- 7. Activities Filter (No Redundant Register Buttons) ----------
const activitiesGrid = document.getElementById("activitiesGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderActivities(genre = "all") {
  const filtered =
    genre === "all"
      ? ACTIVITIES_DATA
      : ACTIVITIES_DATA.filter((item) => item.genre === genre);

  activitiesGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="activity-card">
        <div>
          <div class="activity-meta">
            <span>${item.genreLabel}</span>
            <span class="activity-index">${item.code}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
        <div class="activity-footer">
          <span>${item.venue}</span>
          <span class="activity-format">${item.format}</span>
        </div>
      </article>
    `
    )
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderActivities(btn.dataset.genre);
  });
});

renderActivities("all");

// ---------- 8. FAQ Accordion ----------
document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    const answer = button.nextElementSibling;
    button.setAttribute("aria-expanded", String(!expanded));
    answer.hidden = expanded;
  });
});

// ---------- 9. Registration Form Validation ----------
const form = document.getElementById("registrationForm");
const confirmationBox = document.getElementById("confirmationBox");
const confirmationMessage = document.getElementById("confirmationMessage");
const ticketSummary = document.getElementById("ticketSummary");
const resetFormBtn = document.getElementById("resetFormBtn");

const validators = {
  fullName: (val) => val.trim().length >= 2 || "Please enter your full name (at least 2 characters).",
  email: (val) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim()) || "Please enter a valid email address.",
  college: (val) => val.trim().length >= 2 || "Please enter your college or institute name.",
  phone: (val) => {
    const cleaned = val.trim().replace(/[\s()-]+/g, "").replace(/^\+?91/, "");
    return /^[6-9]\d{9}$/.test(cleaned) || "Enter a valid 10-digit Indian mobile number.";
  },
  selectedEvent: (val) => val.trim() !== "" || "Please select an event or pass."
};

function validateField(fieldId) {
  const input = document.getElementById(fieldId);
  const errorEl = document.getElementById(`${fieldId}Error`);
  const result = validators[fieldId](input.value);

  if (result === true) {
    input.classList.remove("invalid");
    input.setAttribute("aria-invalid", "false");
    errorEl.textContent = "";
    return true;
  }

  input.classList.add("invalid");
  input.setAttribute("aria-invalid", "true");
  errorEl.textContent = result;
  return false;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

Object.keys(validators).forEach((fieldId) => {
  const input = document.getElementById(fieldId);
  input.addEventListener("blur", () => validateField(fieldId));
  input.addEventListener("input", () => {
    if (input.classList.contains("invalid")) {
      validateField(fieldId);
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const allValid = Object.keys(validators)
    .map((id) => validateField(id))
    .every(Boolean);

  if (!allValid) {
    const firstInvalid = form.querySelector(".invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const college = document.getElementById("college").value.trim();
  const selectedEvent = document.getElementById("selectedEvent").value;
  const entryType = document.getElementById("entryType").value;
  const refId = `SF27-${Math.floor(1000 + Math.random() * 9000)}`;

  confirmationMessage.textContent = `Thank you, ${name}. Your registration request has been recorded.`;
  ticketSummary.innerHTML = `
    <p><strong>Reference ID:</strong> ${escapeHtml(refId)}</p>
    <p><strong>Participant:</strong> ${escapeHtml(name)} (${escapeHtml(college)})</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Event:</strong> ${escapeHtml(selectedEvent)} &mdash; ${escapeHtml(entryType)}</p>
  `;

  form.hidden = true;
  confirmationBox.hidden = false;
});

resetFormBtn.addEventListener("click", () => {
  form.reset();
  Object.keys(validators).forEach((id) => {
    const input = document.getElementById(id);
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
    document.getElementById(`${id}Error`).textContent = "";
  });
  confirmationBox.hidden = true;
  form.hidden = false;
});
