/* FIT B25 election portal — all editable content lives here. */

// Replace these placeholders before publishing.
const election = {
  voteUrl: "",      // Google Form link
  resultsUrl: "",   // optional results sheet/document
  opensAt: "",      // e.g. "2027-04-11T08:00:00"
  closesAt: ""      // e.g. "2027-04-11T20:00:00"
};

// Placeholder nominees adapted from the B24 reference site.
const candidates = [
  { name: "Thesuru Praneeth",          index: "245509A", degree: "AI",  gender: "Male" },
  { name: "Sivasampu Varmina",         index: "245543V", degree: "AI",  gender: "Female" },
  { name: "Hirun Kavinda Jayalath",    index: "244082X", degree: "IT",  gender: "Male" },
  { name: "Chawheethaa Nallainathan",  index: "244246F", degree: "IT",  gender: "Female" },
  { name: "Kumararajah Bagushanrajh",  index: "244028N", degree: "IT",  gender: "Male" },
  { name: "Nesarasa Santhuru",         index: "244192J", degree: "IT",  gender: "Male" },
  { name: "Sanduni Kaushalya Wijesiri",index: "244230C", degree: "IT",  gender: "Female" },
  { name: "Tihara Kalhari",            index: "244096T", degree: "IT",  gender: "Female" },
  { name: "Pasan Rajinda",             index: "244165F", degree: "IT",  gender: "Male" },
  { name: "Kumudya Gnanaweera",        index: "244065A", degree: "IT",  gender: "Female" },
  { name: "Dilki Nimeshika",           index: "244144P", degree: "IT",  gender: "Female" },
  { name: "Thejaka Perera",            index: "244195V", degree: "IT",  gender: "Male" },
  { name: "Sandun Tharaka",            index: "245129H", degree: "ITM", gender: "Male" },
  { name: "Fathima Zaara",             index: "245121C", degree: "ITM", gender: "Female" },
  { name: "Agassi Marriott Croos",     index: "245016J", degree: "ITM", gender: "Male" },
  { name: "Subramaniyam Prashnidha",   index: "245079D", degree: "ITM", gender: "Female" },
  { name: "Nisumi Nelithma",           index: "245057J", degree: "ITM", gender: "Female" },
  { name: "Vishwa Madushanka",         index: "245073E", degree: "ITM", gender: "Male" }
];

/* ---------- Candidate cards ---------- */

const grid = document.getElementById("candidate-grid");
const emptyState = document.getElementById("empty-state");
const filterButtons = Array.from(document.querySelectorAll(".filter"));

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
}

function makeCandidateCard(candidate) {
  const card = document.createElement("article");
  card.className = "candidate-card";

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.dataset.degree = candidate.degree;
  avatar.setAttribute("aria-hidden", "true");

  if (candidate.photo) {
    const img = document.createElement("img");
    img.src = candidate.photo;
    img.alt = "";
    img.loading = "lazy";
    img.addEventListener("error", () => {
      avatar.textContent = initials(candidate.name);
    });
    avatar.appendChild(img);
  } else {
    avatar.textContent = initials(candidate.name);
  }

  const degree = document.createElement("span");
  degree.className = "candidate-degree";
  degree.dataset.degree = candidate.degree;
  degree.textContent = `${candidate.degree} candidate`;

  const name = document.createElement("h3");
  name.textContent = candidate.name;

  const index = document.createElement("span");
  index.className = "candidate-index";
  index.textContent = candidate.index;

  const gender = document.createElement("span");
  gender.className = "candidate-gender";
  gender.textContent = candidate.gender;

  card.append(avatar, degree, name, index, gender);
  return card;
}

function renderCandidates(filter) {
  const list = filter === "All" ? candidates : candidates.filter(c => c.degree === filter);
  grid.replaceChildren(...list.map(makeCandidateCard));
  emptyState.hidden = list.length > 0;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(other => {
      const active = other === button;
      other.classList.toggle("is-active", active);
      other.setAttribute("aria-pressed", String(active));
    });
    renderCandidates(button.dataset.filter);
  });
});

renderCandidates("All");

document.querySelector('[data-stat="nominees"]').textContent = candidates.length;
document.querySelector('[data-stat="programmes"]').textContent = new Set(candidates.map(c => c.degree)).size;

/* ---------- Links ---------- */

const voteButton = document.getElementById("vote-btn");
const voteNote = document.getElementById("vote-note");
const resultsButton = document.getElementById("results-btn");

if (election.voteUrl) {
  voteButton.href = election.voteUrl;
} else {
  voteButton.addEventListener("click", event => {
    event.preventDefault();
    voteNote.textContent = "The voting link has not been added yet. Set election.voteUrl in app.js.";
    voteNote.hidden = false;
  });
}

if (election.resultsUrl) {
  resultsButton.href = election.resultsUrl;
} else {
  resultsButton.hidden = true;
}

/* ---------- Countdown ---------- */

const countdown = document.getElementById("countdown");
const opensAt = election.opensAt ? new Date(election.opensAt).getTime() : null;
const closesAt = election.closesAt ? new Date(election.closesAt).getTime() : null;

function formatDuration(milliseconds) {
  const total = Math.max(0, Math.floor(milliseconds / 1000));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  if (days) return `${days}d ${hours}h ${minutes}m`;
  if (hours) return `${hours}h ${minutes}m ${seconds}s`;
  return `${minutes}m ${seconds}s`;
}

function updateCountdown() {
  const now = Date.now();
  if (!opensAt && !closesAt) {
    countdown.textContent = "Dates to be announced";
  } else if (opensAt && now < opensAt) {
    countdown.textContent = `Opens in ${formatDuration(opensAt - now)}`;
  } else if (closesAt && now < closesAt) {
    countdown.textContent = `Closes in ${formatDuration(closesAt - now)}`;
  } else {
    countdown.textContent = "Voting is closed";
  }
}

updateCountdown();
if (opensAt || closesAt) window.setInterval(updateCountdown, 1000);

/* ---------- Active navigation link ---------- */

const navLinks = Array.from(document.querySelectorAll(".nav-link"));
const observedSections = navLinks
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  observedSections.forEach(section => observer.observe(section));
}
