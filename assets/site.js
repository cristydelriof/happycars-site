// ===== EDIT ME =====
// Reviews shown in the home-page carousel, in this order. Quote customers' EXACT words; never reword.
// "…" marks where part of a review was left out. `name` is optional (some directories don't show it).
// Sources: Google reviews via the Google listing, the Yelp review via Yelp, the unnamed ones via Loc8NearMe.
const REVIEWS = [
  { source: "Customer review", date: "Jun 2026", text: "Romel at Happy Cars was the best interaction I have ever had with a mechanic and an auto shop! He was 100% transparent with what needed to be done, very quick, and extremely efficient. He made my car like new again, and I will only go to Romel for any car troubles!" },
  { name: "Kacee C.", source: "Google", date: "Oct 2025", text: "I believe that his name is Rommel, but he was our saving Grace today. He is completely knowledgeable, honest, kind and reasonable! We are traveling from Minnesota through to Nashville. He save the day and diagnosed the problem quickly and efficiently. We are so grateful and feeling very blessed by him and his business. I’m praying that him, and his business are completely and abundantly blessed highly highly recommend!!" },
  { name: "Nettie G.", source: "Google", date: "Apr 2025", text: "I called before going to get a quote for a pre-purchase inspection on a used car we were buying. He quoted me $50. Once we arrived, he test drove it, checked the engine, and told us it was good to go. He asked us about the car and kicked into Dad Mode? And started googling to see if we were getting a good price for our used car. He was super kind, incredibly friendly, and very very helpful. He didn’t have to do the extra stuff but he did. And it was still $50. Didn’t pressure us into any extra stuff, which is a huge pet peeve of mine with mechanics. 12/10 experience." },
  { source: "Customer review", date: "Jul 2026", text: "Anytime any of our cars need work, we go to Romel. We always get great service at great prices and he’s very knowledgeable! I wouldn’t hesitate at all to recommend him to anyone!" },
  { source: "Customer review", date: "Apr 2026", text: "Yep, just another 5 star review. The guy has a masters in customer service and knows how to fix a car. He replaced a rear spring in my Audi Q7 and got us back on the road to Florida in no time. Perfect!" },
  { name: "Mary L.", source: "Google", date: "Aug 2025", text: "This guy is great honest and caring he’s worked on 2 of my vehicles did great job they weren’t easy fixes but he did it Thank you so much if you want an honest hard working guy this is the place. Thanks again" },
  { name: "Michael D.", source: "Google", date: "Jun 2025", text: "Got to my problem and fixed it in one day! Super friendly and great prices!! Highly recommend!!" },
  { name: "Michelle N.", source: "Yelp", date: "Nov 2023", text: "Needed some repair on my Jeep and was able to get same day service. The repair cost was very reasonable with great customer service. I'll be returning if I need anymore repairs." },
  { name: "Cj J.", source: "Google", date: "Jun 2025", text: "Very good guy\nVery upfront and honest\n… he deserves this right here\nAppreciative man" },
];

// Shop hours in Nashville time (0 = Sunday). [open, close] in minutes after midnight.
// If these change, also update the hours charts and footers in the HTML pages.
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
  document.querySelectorAll(`.week .row[data-day="${day}"]`).forEach((r) => r.classList.add("today"));
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function initCarousel() {
  const root = document.querySelector("[data-carousel]");
  if (!root || !REVIEWS.length) return;
  const track = root.querySelector(".car-track");
  const dots = root.querySelector(".car-dots");
  const count = root.querySelector(".car-count");
  const n = REVIEWS.length;

  track.innerHTML = REVIEWS.map((r, i) => `
    <figure class="slide" role="group" aria-roledescription="slide" aria-label="Review ${i + 1} of ${n}">
      <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
      <blockquote><p>“${esc(r.text)}”</p></blockquote>
      <button class="more-btn" type="button" hidden>Read more</button>
      <figcaption><span class="avatar" aria-hidden="true">${r.name ? esc(r.name[0]) : "★"}</span><span><strong>${esc(r.name || r.source)}</strong>${r.name ? esc(r.source) + " review · " : ""}${esc(r.date)}</span></figcaption>
    </figure>`).join("");
  dots.innerHTML = REVIEWS.map((_, i) => `<button type="button" role="tab" aria-label="Show review ${i + 1}"></button>`).join("");
  root.hidden = false;

  const slides = [...track.children];
  const dotBtns = [...dots.children];
  let current = 0;

  // "Read more" only on reviews that are cut off.
  const fitMore = () => slides.forEach((s) => {
    const q = s.querySelector("blockquote"), b = s.querySelector(".more-btn");
    if (s.classList.contains("open")) return;
    b.hidden = q.scrollHeight <= q.clientHeight + 2;
  });
  slides.forEach((s) => s.querySelector(".more-btn").addEventListener("click", (e) => {
    const open = s.classList.toggle("open");
    e.currentTarget.textContent = open ? "Show less" : "Read more";
    stop();
  }));

  const perView = () => Math.max(1, Math.round(track.clientWidth / slides[0].getBoundingClientRect().width));
  const lastStart = () => Math.max(0, n - perView());
  const left = (i) => slides[i].offsetLeft - slides[0].offsetLeft;
  const go = (i) => {
    const last = lastStart();
    current = i > last ? 0 : i < 0 ? last : i;
    track.scrollTo({ left: left(current), behavior: reduce ? "auto" : "smooth" });
  };
  const sync = () => {
    const x = track.scrollLeft;
    let best = 0;
    slides.forEach((s, k) => { if (Math.abs(left(k) - x) < Math.abs(left(best) - x)) best = k; });
    if (x >= track.scrollWidth - track.clientWidth - 4) best = lastStart();
    current = best;
    const pv = perView();
    dotBtns.forEach((d, k) => d.setAttribute("aria-selected", k >= current && k < current + pv));
    count.textContent = pv > 1 ? `${current + 1}–${Math.min(n, current + pv)} of ${n}` : `${current + 1} of ${n}`;
  };
  let raf = 0;
  track.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); }, { passive: true });
  root.querySelector(".prev").addEventListener("click", () => { stop(); go(current - 1); });
  root.querySelector(".next").addEventListener("click", () => { stop(); go(current + 1); });
  dotBtns.forEach((d, k) => d.addEventListener("click", () => { stop(); go(Math.min(k, lastStart())); }));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); stop(); go(current + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); stop(); go(current - 1); }
  });

  // Drag with a mouse on desktop (touch already swipes natively).
  let drag = null;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.target.closest("button")) return;
    drag = { x: e.clientX, left: track.scrollLeft, moved: false };
    track.classList.add("dragging");
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) drag.moved = true;
    track.scrollLeft = drag.left - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!drag) return;
    track.classList.remove("dragging");
    if (drag.moved) { stop(); sync(); go(current); }
    drag = null;
  });

  // Auto-advance every 6s while visible; stops for good once someone interacts.
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer = null, touched = false, visible = false;
  function stop() { touched = true; clearInterval(timer); timer = null; }
  const pause = () => { clearInterval(timer); timer = null; };
  const play = () => { if (reduce || touched || !visible || timer) return; timer = setInterval(() => go(current + 1), 6000); };
  root.addEventListener("mouseenter", pause);
  root.addEventListener("mouseleave", play);
  root.addEventListener("focusin", pause);
  track.addEventListener("touchstart", stop, { passive: true });
  document.addEventListener("visibilitychange", () => (document.hidden ? pause() : play()));
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? play() : pause(); }, { threshold: 0.4 });
  io.observe(root);

  const ro = new ResizeObserver(() => { fitMore(); sync(); });
  ro.observe(track);
  fitMore();
  sync();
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
