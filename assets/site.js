// ===== EDIT ME =====
// Google reviews shown in the home-page carousel. Quote customers' EXACT words from Google.
// "…" marks where part of a long review was left out. Never reword a review.
const REVIEWS = [
  { name: "Kacee C.", date: "Oct 2025", text: "…he was our saving Grace today. He is completely knowledgeable, honest, kind and reasonable! We are traveling from Minnesota through to Nashville. … diagnosed the problem quickly and efficiently. … highly highly recommend!!" },
  { name: "Nettie G.", date: "Apr 2025", text: "I called before going to get a quote for a pre-purchase inspection on a used car we were buying. He quoted me $50. … He was super kind, incredibly friendly, and very very helpful. He didn’t have to do the extra stuff but he did. And it was still $50. Didn’t pressure us into any extra stuff… 12/10 experience." },
  { name: "Mary L.", date: "Aug 2025", text: "This guy is great honest and caring he’s worked on 2 of my vehicles did great job they weren’t easy fixes but he did it Thank you so much if you want an honest hard working guy this is the place. Thanks again" },
  { name: "Michael D.", date: "Jun 2025", text: "Got to my problem and fixed it in one day! Super friendly and great prices!! Highly recommend!!" },
  { name: "Cj J.", date: "Jun 2025", text: "Very good guy\nVery upfront and honest\n… he deserves this right here\nAppreciative man" },
];

// Shop hours in Nashville time (0 = Sunday). [open, close] in minutes after midnight.
// If these change, also update the hours tables and footers in the HTML pages.
const HOURS = {
  0: null,
  1: [510, 1080], 2: [510, 1080], 3: [510, 1080], 4: [510, 1080], 5: [510, 1080],
  6: [510, 1020],
};
// ===================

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
  return `${((h + 11) % 12) + 1}${mm ? ":" + String(mm).padStart(2, "0") : ""}${h >= 12 ? "pm" : "am"}`;
}

function updateStatus() {
  const { day, minutes } = nashvilleNow();
  const today = HOURS[day];
  const isOpen = today && minutes >= today[0] && minutes < today[1];
  let text;
  if (isOpen) {
    text = `Open now · until ${fmt(today[1])}`;
  } else if (today && minutes < today[0]) {
    text = `Closed · opens ${fmt(today[0])} today`;
  } else {
    let d = day, label = "";
    for (let i = 1; i <= 7; i++) {
      d = (day + i) % 7;
      if (HOURS[d]) { label = i === 1 ? "tomorrow" : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d]; break; }
    }
    text = `Closed · opens ${fmt(HOURS[d][0])} ${label}`;
  }
  document.querySelectorAll("[data-status]").forEach((el) => {
    el.innerHTML = `<span class="dot ${isOpen ? "open" : "closed"}"></span>${text}`;
    el.hidden = false;
  });
  document.querySelectorAll(`.hours tr[data-day="${day}"]`).forEach((tr) => tr.classList.add("today"));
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
    <figure class="slide" role="group" aria-roledescription="slide" aria-label="Review ${i + 1} of ${REVIEWS.length}">
      <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
      <blockquote>“${esc(r.text)}”</blockquote>
      <figcaption><span class="avatar" aria-hidden="true">${esc(r.name[0])}</span><span><strong>${esc(r.name)}</strong>Google review${r.date ? " · " + esc(r.date) : ""}</span></figcaption>
    </figure>`).join("");
  dots.innerHTML = REVIEWS.map((_, i) => `<button type="button" role="tab" aria-label="Show review ${i + 1}"></button>`).join("");
  root.hidden = false;

  const slides = [...track.children];
  const dotBtns = [...dots.children];
  let current = 0;
  const step = () => slides.length > 1 ? slides[1].offsetLeft - slides[0].offsetLeft : track.clientWidth;
  const go = (i) => {
    current = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[current].offsetLeft - slides[0].offsetLeft, behavior: "smooth" });
  };
  const sync = () => {
    const maxLeft = track.scrollWidth - track.clientWidth;
    current = track.scrollLeft >= maxLeft - 4 ? slides.length - 1 : Math.round(track.scrollLeft / step());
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

  // Auto-advance every 7s; pauses on hover/focus/touch and for reduced-motion users.
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && slides.length > 1) {
    let timer = null;
    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => { stop(); timer = setInterval(() => {
      const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
      go(atEnd ? 0 : current + 1);
    }, 7000); };
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", start);
    track.addEventListener("touchstart", stop, { passive: true });
    start();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initCarousel();
  updateStatus();
  const btn = document.querySelector(".menu-btn");
  const nav = document.querySelector("nav.main");
  if (btn && nav) {
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", false);
    }));
  }
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
