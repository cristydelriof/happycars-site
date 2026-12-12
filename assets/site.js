// ===== EDIT ME =====
// Shop phone number. Leave empty to hide every phone link and button on the site.
// Example: const PHONE = "(615) 555-1234";
const PHONE = "";

// Google reviews for the home-page carousel. Paste each review's EXACT text from
// Google (get the shop's OK first). The carousel stays hidden while this list is empty.
// Reviewers found so far, with what they said in summary (find the full text on Google):
//   Kacee C.   - traveling through Nashville; honest, helpful, diagnosed it quickly
//   Mary L.    - two vehicles incl. difficult repairs; honest and hardworking
//   Cj J.      - upfront and honest; rarely writes reviews but recommends him
//   Michael D. - fixed in one day; friendly service, good prices
//   Nettie G.  - flat-fee pre-purchase inspection; no pressure to buy extras
//   Michelle N. (Yelp) - same-day Jeep repair, reasonable cost
const REVIEWS = [
  // { name: "Kacee C.", text: "Paste the exact review text here", source: "Google" },
];
// ===================

// Shop hours in Nashville time (0 = Sunday). [open, close] in minutes after midnight.
const HOURS = {
  0: null,
  1: [510, 1080], 2: [510, 1080], 3: [510, 1080], 4: [510, 1080], 5: [510, 1080],
  6: [510, 1020],
};

function nashvilleNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago", weekday: "short", hour: "numeric", minute: "numeric", hour12: false,
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10) };
}

function fmt(m) {
  const h = Math.floor(m / 60), mm = m % 60;
  const suffix = h >= 12 ? "pm" : "am";
  return `${((h + 11) % 12) + 1}${mm ? ":" + String(mm).padStart(2, "0") : ""}${suffix}`;
}

function updateStatus() {
  const { day, minutes } = nashvilleNow();
  const today = HOURS[day];
  const isOpen = today && minutes >= today[0] && minutes < today[1];
  let text;
  if (isOpen) {
    text = `Open now · until ${fmt(today[1])}`;
  } else {
    let d = day, label = "today";
    if (today && minutes < today[0]) {
      text = `Closed · opens ${fmt(today[0])} today`;
    } else {
      for (let i = 1; i <= 7; i++) {
        d = (day + i) % 7;
        if (HOURS[d]) { label = i === 1 ? "tomorrow" : ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d]; break; }
      }
      text = `Closed · opens ${fmt(HOURS[d][0])} ${label}`;
    }
  }
  document.querySelectorAll("[data-status]").forEach((el) => {
    el.innerHTML = `<span class="dot ${isOpen ? "open" : "closed"}"></span>${text}`;
  });
  document.querySelectorAll(`.hours tr[data-day="${day}"]`).forEach((tr) => tr.classList.add("today"));
}

function applyPhone() {
  const digits = PHONE.replace(/\D/g, "");
  if (digits.length < 10) {
    // No phone yet: make "Get directions" the main button instead.
    document.querySelectorAll("[data-directions]").forEach((a) => a.classList.replace("btn-secondary", "btn-primary"));
    return;
  }
  const tel = "tel:+1" + digits.slice(-10);
  document.querySelectorAll("[data-phone]").forEach((el) => {
    el.hidden = false;
    if (el.tagName === "A") el.href = tel;
    el.querySelectorAll("a[href^='tel:']").forEach((a) => (a.href = tel));
  });
  document.querySelectorAll("[data-phone-text]").forEach((el) => (el.textContent = PHONE));
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function initCarousel() {
  const root = document.querySelector("[data-carousel]");
  if (!root || !REVIEWS.length) return;
  const track = root.querySelector(".car-track");
  const dots = root.querySelector(".car-dots");
  track.innerHTML = REVIEWS.map((r, i) => `
    <figure class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${REVIEWS.length}">
      <div class="stars" aria-label="5 stars">★★★★★</div>
      <blockquote>“${esc(r.text)}”</blockquote>
      <figcaption><strong>${esc(r.name)}</strong> · ${esc(r.source || "Google")}</figcaption>
    </figure>`).join("");
  dots.innerHTML = REVIEWS.map((_, i) => `<button type="button" role="tab" aria-label="Review ${i + 1}"></button>`).join("");
  root.hidden = false;

  const slides = [...track.children];
  const dotBtns = [...dots.children];
  let current = 0;
  const go = (i) => {
    current = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[current].offsetLeft - track.offsetLeft, behavior: "smooth" });
  };
  const sync = () => {
    const i = Math.round(track.scrollLeft / slides[0].offsetWidth);
    current = Math.min(i, slides.length - 1);
    dotBtns.forEach((d, k) => d.setAttribute("aria-selected", k === current));
  };
  track.addEventListener("scroll", () => requestAnimationFrame(sync), { passive: true });
  root.querySelector(".prev").addEventListener("click", () => go(current - 1));
  root.querySelector(".next").addEventListener("click", () => go(current + 1));
  dotBtns.forEach((d, k) => d.addEventListener("click", () => go(k)));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(current + 1);
    if (e.key === "ArrowLeft") go(current - 1);
  });
  sync();

  // Auto-advance every 7s; pauses on hover/focus and for reduced-motion users.
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && slides.length > 1) {
    let timer = setInterval(() => go(current + 1), 7000);
    const stop = () => clearInterval(timer);
    const start = () => { stop(); timer = setInterval(() => go(current + 1), 7000); };
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", start);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyPhone();
  initCarousel();
  updateStatus();
  const btn = document.querySelector(".menu-btn");
  const nav = document.querySelector("nav.main");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  }
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
