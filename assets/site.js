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

document.addEventListener("DOMContentLoaded", () => {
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
