/* ==========================================================
   4. script.js – Funktioner
   - 4.1 Burgermenu: åbn/luk (klik på burger, klik på et link, Escape)
   - 4.2 Events: prikker under kortene (laves her, følger scroll, klik = gå til kort)
   - 4.3 Nyhedsbrev: pil → flueben i 3 sek. → pil igen
   - 4.4 Billeder fader frem, når man scroller til dem
   - 4.5 Stempel i Om Vokst: "stemples" på billedet ved scroll
   ========================================================== */
/* ---------- Login kode ---------- */
function checkPassword() {
  const password = "vokstv2";
  const input = document.querySelector("#password").value;
  const error = document.querySelector("#errorMessage");

  if (input === password) {
    document.querySelector("#passwordOverlay").style.display = "none";
  } else {
    error.textContent = "Forkert adgangskode. Prøv igen.";
  }
}

/* ---------- Burgermenu ---------- */
const burger = document.querySelector(".burger");
const nav = document.querySelector("#main-nav");

function setMenu(open) {
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Luk menu" : "Åbn menu");
  nav.classList.toggle("is-open", open);
}

burger.addEventListener("click", () => {
  setMenu(burger.getAttribute("aria-expanded") !== "true");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

/* ---------- 4.2 EVENTS-PRIKKER ---------- */
const track = document.querySelector(".events-scroll");
const cards = [...track.querySelectorAll(".event-card")];
const dotsWrap = document.createElement("div");
dotsWrap.className = "events-dots";

const dots = cards.map((card, i) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "dot";
  dot.setAttribute("aria-label", "Vis event " + (i + 1));
  dot.addEventListener("click", () => {
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  });
  dotsWrap.appendChild(dot);
  return dot;
});
track.after(dotsWrap);

// Aktiv prik følger scroll. Når man er helt ude til højre, er sidste prik aktiv
function updateDots() {
  const step = cards[1].offsetLeft - cards[0].offsetLeft;
  let i = Math.round(track.scrollLeft / step);
  if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) i = cards.length - 1;
  dots.forEach((dot, n) => dot.classList.toggle("is-active", n === i));
}
track.addEventListener("scroll", updateDots);
updateDots();

/* ---------- 4.3 NYHEDSBREV ---------- */
const form = document.querySelector(".newsletter-form");
const sendBtn = form.querySelector("button");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // her kunne en rigtig tilmelding sendes afsted
  form.classList.add("is-sent");
  sendBtn.setAttribute("aria-label", "Tilmeldt");
  form.reset();
  setTimeout(() => {
    form.classList.remove("is-sent");
    sendBtn.setAttribute("aria-label", "Tilmeld nyhedsbrev");
  }, 3000);
});

/* ---------- 4.4 FADE-IN VED SCROLL ---------- */
// Alle billeder undtagen hero. Menukortet glider desuden ind fra siden.
const revealImgs = document.querySelectorAll("main section:not(.herounit) img:not(.stamp)");
revealImgs.forEach((img) => img.classList.add("reveal"));
document.querySelectorAll(".section5 img").forEach((img) => img.classList.add("reveal-side"));

const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target); // kun første gang
      }
    });
  },
  { threshold: 0.15 },
);
revealImgs.forEach((img) => revealObserver.observe(img));

/* ---------- 4.5 STEMPEL ---------- */
const stamp = document.querySelector(".stamp");
if (stamp) {
  stamp.classList.add("is-waiting"); // skjult indtil billedet er i syne
  const stampObserver = new IntersectionObserver(
    (entries, obs) => {
      if (entries[0].isIntersecting) {
        stamp.classList.remove("is-waiting");
        stamp.classList.add("is-stamped");
        obs.disconnect(); // kun én gang
      }
    },
    { threshold: 0.5 },
  );
  stampObserver.observe(document.querySelector(".section2-col1"));
}
