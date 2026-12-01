/* B25 election portal — all editable content lives here. */

// Replace these placeholders before publishing.
const election = {
  voteUrl: "",      // Google Form link
  resultsUrl: "",   // optional results sheet/document
  opensAt: "2026-12-02T08:00:00+05:30",   // tomorrow, 8:00 AM Sri Lanka time
  closesAt: "2026-12-02T20:00:00+05:30"   // tomorrow, 8:00 PM Sri Lanka time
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

const programs = [
  {
    id: "AI",
    name: "Artificial Intelligence",
    headline: "Vote for one. Decide the lead.",
    body: "Both AI nominees are guaranteed a seat. The only question is who leads: your single vote decides the Main AI Rep.",
    picks: 1,
    groups: [
      { label: "All nominees", nominated: 2, seats: 2, hint: "Vote for 1. The highest vote becomes Main AI Rep." }
    ]
  },
  {
    id: "IT",
    name: "Information Technology",
    headline: "Two votes decide the batch lead.",
    body: "All five nominated men already have seats, so the men’s vote decides the Main Batch Rep — who also leads IT. Three of the five women join them.",
    picks: 5,
    groups: [
      { label: "Men", nominated: 5, seats: 5, hint: "Vote for your top 2. The highest becomes Main Batch Rep." },
      { label: "Women", nominated: 5, seats: 3, hint: "Vote for your top 3. Two nominees will not be selected." }
    ]
  },
  {
    id: "ITM",
    name: "Information Technology & Management",
    headline: "One pick for the lead. Two for the team.",
    body: "All three nominated men are guaranteed seats, and the men’s vote decides the Main ITM Rep. Two of the three women complete the team.",
    picks: 3,
    groups: [
      { label: "Men", nominated: 3, seats: 3, hint: "Vote for 1. The highest vote becomes Main ITM Rep." },
      { label: "Women", nominated: 3, seats: 2, hint: "Vote for your top 2. One nominee will not be selected." }
    ]
  }
];

/* ---------- Helpers ---------- */

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
}

/* ---------- Theme ---------- */

const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");
const metaTheme = document.getElementById("meta-theme");

function applyTheme(theme, persist) {
  const light = theme === "light";
  root.dataset.theme = light ? "light" : "dark";
  themeLabel.textContent = light ? "Dark" : "Light";
  themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  if (metaTheme) metaTheme.setAttribute("content", light ? "#f6efe4" : "#140f0b");

  if (persist) {
    try {
      localStorage.setItem("b25-theme", light ? "light" : "dark");
    } catch (error) {
      /* Storage can be unavailable in private browsing; the theme still switches. */
    }
  }
}

applyTheme(root.dataset.theme === "light" ? "light" : "dark", false);
themeToggle.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "light" ? "dark" : "light", true);
});

/* ---------- Mechanics tabs ---------- */

const tabs = Array.from(document.querySelectorAll(".mech-tab"));
const tabList = document.querySelector(".mech-tabs");
const mechPanel = document.getElementById("mech-panel");

function renderMechanics(program) {
  const nominees = program.groups.reduce((total, group) => total + group.nominated, 0);
  const seats = program.groups.reduce((total, group) => total + group.seats, 0);

  const copy = makeElement("div", "mech-copy");
  copy.append(
    makeElement("span", "program-label", program.name),
    makeElement("h3", "", program.headline),
    makeElement("p", "", program.body)
  );

  const facts = makeElement("dl", "mech-facts");
  [["Nominees", nominees], ["Seats", seats], ["Your picks", program.picks]].forEach(([term, value]) => {
    const row = document.createElement("div");
    row.append(makeElement("dt", "", term), makeElement("dd", "", String(value)));
    facts.append(row);
  });
  copy.append(facts);

  const map = makeElement("div", "seat-map");
  program.groups.forEach(group => {
    const block = makeElement("div", "seat-group");
    const head = makeElement("div", "seat-group-head");
    head.append(
      makeElement("span", "", group.label),
      makeElement("span", "", `${group.seats} of ${group.nominated} seats`)
    );

    const dots = makeElement("div", "dots");
    for (let i = 0; i < group.nominated; i += 1) {
      const dot = makeElement("span", i < group.seats ? "dot is-filled" : "dot");
      dot.style.setProperty("--i", i);
      dots.append(dot);
    }

    block.append(head, dots, makeElement("p", "seat-hint", group.hint));
    map.append(block);
  });

  mechPanel.replaceChildren(copy, map);
  mechPanel.setAttribute("aria-labelledby", `tab-${program.id.toLowerCase()}`);
}

function selectProgram(id) {
  const program = programs.find(item => item.id === id);
  if (!program) return;

  tabs.forEach(tab => {
    const active = tab.dataset.program === id;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });

  renderMechanics(program);
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => selectProgram(tab.dataset.program));
});

tabList.addEventListener("keydown", event => {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  event.preventDefault();
  const current = tabs.findIndex(tab => tab.classList.contains("is-active"));
  const next = (current + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
  tabs[next].focus();
  selectProgram(tabs[next].dataset.program);
});

selectProgram("AI");

/* ---------- Roster ---------- */

const rosterList = document.getElementById("roster-list");
const emptyState = document.getElementById("empty-state");
const filterButtons = Array.from(document.querySelectorAll(".filter"));

function makeRosterRow(candidate, position) {
  const row = makeElement("li", "roster-row");

  const number = makeElement("span", "row-no", String(position + 1).padStart(2, "0"));

  const person = makeElement("div", "row-person");
  const avatar = makeElement("span", "avatar");
  avatar.dataset.degree = candidate.degree;
  avatar.setAttribute("aria-hidden", "true");

  if (candidate.photo) {
    const image = document.createElement("img");
    image.src = candidate.photo;
    image.alt = "";
    image.loading = "lazy";
    image.addEventListener("error", () => { avatar.textContent = initials(candidate.name); });
    avatar.append(image);
  } else {
    avatar.textContent = initials(candidate.name);
  }

  const personText = makeElement("span", "person-text");
  personText.append(
    makeElement("span", "row-name", candidate.name),
    makeElement("span", "row-sub", `${candidate.index} · ${candidate.gender}`)
  );
  person.append(avatar, personText);

  const degree = makeElement("span", "degree-badge", candidate.degree);
  degree.dataset.degree = candidate.degree;
  const index = makeElement("span", "row-index", candidate.index);
  const gender = makeElement("span", "row-gender", candidate.gender);

  row.append(number, person, degree, index, gender);
  return row;
}

function renderRoster(filter) {
  const list = filter === "All" ? candidates : candidates.filter(candidate => candidate.degree === filter);
  rosterList.replaceChildren(...list.map(makeRosterRow));
  emptyState.hidden = list.length > 0;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(other => {
      const active = other === button;
      other.classList.toggle("is-active", active);
      other.setAttribute("aria-pressed", String(active));
    });
    renderRoster(button.dataset.filter);
  });
});

document.querySelectorAll(".filter-count").forEach(count => {
  const key = count.dataset.count;
  count.textContent = key === "All"
    ? candidates.length
    : candidates.filter(candidate => candidate.degree === key).length;
});

document.querySelector('[data-stat="nominees"]').textContent = candidates.length;
document.querySelector('[data-stat="programmes"]').textContent = new Set(candidates.map(candidate => candidate.degree)).size;

renderRoster("All");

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
const electionDate = document.getElementById("election-date");
const opensAt = election.opensAt ? new Date(election.opensAt).getTime() : null;
const closesAt = election.closesAt ? new Date(election.closesAt).getTime() : null;

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Colombo"
});
const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Colombo"
});

if (opensAt && closesAt) {
  electionDate.textContent = `${dateFormat.format(opensAt)} · ${timeFormat.format(opensAt)} – ${timeFormat.format(closesAt)}`;
} else if (opensAt) {
  electionDate.textContent = `${dateFormat.format(opensAt)} · from ${timeFormat.format(opensAt)}`;
} else {
  electionDate.hidden = true;
}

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
    countdown.textContent = "Dates TBA";
  } else if (opensAt && now < opensAt) {
    countdown.textContent = `Opens in ${formatDuration(opensAt - now)}`;
  } else if (closesAt && now < closesAt) {
    countdown.textContent = `Closes in ${formatDuration(closesAt - now)}`;
  } else {
    countdown.textContent = "Voting closed";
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
