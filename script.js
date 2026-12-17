/**
 * DSA learning journey.
 * Edit these three values to update the journey section.
 *   DSA_SERIES.day / focus  — where the daily X series is
 *   DSA_TIMELINE            — topics with code, or the series itself
 *   DSA_NOT_YET             — README topics that are not implemented in the repo
 * status: "done" (code is in DSA-Journey) or "learning" (series only).
 */
const DSA_SERIES = {
  handle: "@KSimonJNR",
  url: "https://x.com/KSimonJNR",
  tags: ["#DSA", "#100DaysOfCode"],
  day: "60+",
  focus: "Big O notation, after trees",
};

const DSA_TIMELINE = [
  {
    title: "Array basics",
    status: "done",
    summary:
      "I create, access, update, append, remove, and traverse a Python list. Pytest covers each of those operations.",
    files: [
      {
        label: "Arrays/basics.py",
        href: "https://github.com/KSimonJNR/DSA-Journey/blob/main/Arrays/basics.py",
      },
      {
        label: "Arrays/test_basics.py",
        href: "https://github.com/KSimonJNR/DSA-Journey/blob/main/Arrays/test_basics.py",
      },
    ],
  },
  {
    title: "Linear search",
    status: "done",
    summary:
      "I scan a list from left to right and return the index, or -1. My tests include a hit, a miss, and an empty list.",
    files: [
      {
        label: "Arrays/searching.py",
        href: "https://github.com/KSimonJNR/DSA-Journey/blob/main/Arrays/searching.py",
      },
      {
        label: "Arrays/test_searching.py",
        href: "https://github.com/KSimonJNR/DSA-Journey/blob/main/Arrays/test_searching.py",
      },
    ],
  },
  {
    title: "Binary search",
    status: "done",
    summary:
      "I search a sorted array iteratively and return the index, or -1 when the value is absent. My tests cover the ends, a miss, an empty list, and a one-element list.",
    files: [
      {
        label: "Arrays/binary_search.py",
        href: "https://github.com/KSimonJNR/DSA-Journey/blob/main/Arrays/binary_search.py",
      },
      {
        label: "Arrays/test_binary_search.py",
        href: "https://github.com/KSimonJNR/DSA-Journey/blob/main/Arrays/test_binary_search.py",
      },
    ],
  },
  {
    title: "Pytest on GitHub Actions",
    status: "done",
    summary:
      "On pushes and pull requests to main, my workflow checks out the repo, installs pytest, and runs it in the Arrays folder.",
    files: [
      {
        label: ".github/workflows/tests.yml",
        href: "https://github.com/KSimonJNR/DSA-Journey/blob/main/.github/workflows/tests.yml",
      },
    ],
  },
  {
    title: "Trees and Big O on the daily series",
    status: "learning",
    summary:
      "I covered tree traversal and binary search trees in my daily posts, and I'm now on Big O notation. I have not implemented trees in the DSA-Journey repository.",
    files: [
      {
        label: "Daily posts on X",
        href: "https://x.com/KSimonJNR",
      },
    ],
  },
];

const DSA_NOT_YET = [
  "Strings",
  "Stacks and queues",
  "Sorting",
  "Linked lists",
  "Recursion",
  "Hash tables",
  "Trees",
  "Big O notation",
  "DSA projects",
];

const STATUS_LABEL = {
  done: "In the repository",
  learning: "Daily series",
};

function externalLink(href, label) {
  const link = document.createElement("a");
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = label;
  const note = document.createElement("span");
  note.className = "sr-only";
  note.textContent = " (opens in a new tab)";
  link.append(note);
  return link;
}

function renderSeries(series) {
  const host = document.querySelector("[data-dsa-series]");
  if (!host) return;
  const card = document.createElement("article");
  card.className = "series-card";
  const eyebrow = document.createElement("p");
  eyebrow.className = "eyebrow";
  eyebrow.textContent = "Daily series on X";
  const day = document.createElement("p");
  day.className = "series-card__day";
  day.textContent = "Day " + series.day;
  const focus = document.createElement("p");
  focus.className = "series-card__focus";
  focus.textContent = series.focus;
  const meta = document.createElement("p");
  meta.className = "series-card__meta";
  meta.append(document.createTextNode(series.handle + " · "));
  series.tags.forEach((tag, index) => {
    if (index > 0) meta.append(document.createTextNode(" "));
    const mark = document.createElement("span");
    mark.className = "mark";
    mark.textContent = tag;
    meta.append(mark);
  });
  card.append(eyebrow, day, focus, meta, externalLink(series.url, "Open my X profile ↗"));
  host.append(card);
}

function renderTimeline(items) {
  const list = document.querySelector("[data-dsa-timeline]");
  if (!list) return;
  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "is-" + (item.status || "done");
    const status = document.createElement("span");
    status.className = "status";
    status.textContent = (item.status === "learning" ? "◐ " : "✓ ") + (STATUS_LABEL[item.status] || item.status || "");
    const title = document.createElement("h3");
    title.textContent = item.title;
    const summary = document.createElement("p");
    summary.textContent = item.summary;
    li.append(status, title, summary);
    if (item.files && item.files.length) {
      const files = document.createElement("ul");
      files.className = "files";
      item.files.forEach((file) => {
        const fileItem = document.createElement("li");
        fileItem.append(externalLink(file.href, file.label));
        files.append(fileItem);
      });
      li.append(files);
    }
    list.append(li);
  });
}

function renderNotYet(topics) {
  const node = document.querySelector("[data-dsa-not-yet]");
  if (!node || !topics.length) return;
  let listed;
  if (topics.length === 1) listed = topics[0];
  else if (topics.length === 2) listed = topics[0] + " and " + topics[1];
  else listed = topics.slice(0, -1).join(", ") + ", and " + topics[topics.length - 1];
  node.textContent = "Named in my DSA-Journey README and not implemented in the repository yet: " + listed + ".";
}

function setupTheme() {
  const root = document.documentElement;
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;
  const label = btn.querySelector(".toggle-label");
  function apply(theme) {
    root.setAttribute("data-theme", theme);
    const next = theme === "dark" ? "light" : "dark";
    label.textContent = next === "light" ? "Light" : "Dark";
    btn.setAttribute("aria-label", "Switch to " + next + " theme");
    document.querySelectorAll("img.stat").forEach((img) => {
      const src = theme === "dark" ? img.dataset.dark : img.dataset.light;
      if (src && img.getAttribute("src") !== src) img.src = src;
    });
  }
  btn.addEventListener("click", () => {
    const theme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(theme);
    try { localStorage.setItem("theme", theme); } catch (e) {}
  });
  apply(root.getAttribute("data-theme") === "light" ? "light" : "dark");
}

function setupMenu() {
  const bar = document.querySelector(".topbar");
  const btn = document.getElementById("menu-btn");
  const nav = document.getElementById("site-nav");
  if (!bar || !btn || !nav) return;
  const label = btn.querySelector(".menu-label");
  function set(open) {
    bar.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (label) label.textContent = open ? "Close" : "Menu";
  }
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    set(!bar.classList.contains("is-open"));
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => set(false)));
  document.addEventListener("click", (e) => {
    if (!bar.contains(e.target)) set(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && bar.classList.contains("is-open")) {
      set(false);
      btn.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) set(false);
  });
}

function setupReveal() {
  const nodes = document.querySelectorAll("[data-reveal]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    nodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
  );
  nodes.forEach((node) => observer.observe(node));
  // Anything targeted by a link (e.g. #projects) shows at once.
  function revealHash() {
    if (!location.hash) return;
    const target = document.querySelector(location.hash);
    const section = target && target.closest("[data-reveal]");
    if (section) section.classList.add("is-visible");
  }
  window.addEventListener("hashchange", revealHash);
  revealHash();
}

function setupActiveLink() {
  const links = Array.from(document.querySelectorAll(".topnav a"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if (!sections.length || !("IntersectionObserver" in window)) return;
  const visible = new Map();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
      const current = sections.find((s) => visible.get(s.id));
      links.forEach((link) => {
        if (current && link.getAttribute("href") === "#" + current.id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
  );
  sections.forEach((s) => observer.observe(s));
}

function setupImageFallbacks() {
  document.querySelectorAll("img[data-hide-on-error]").forEach((img) => {
    img.addEventListener("error", () => {
      const box = img.closest("figure") || img;
      box.hidden = true;
    });
  });
}

renderSeries(DSA_SERIES);
renderTimeline(DSA_TIMELINE);
renderNotYet(DSA_NOT_YET);
setupTheme();
setupMenu();
setupReveal();
setupActiveLink();
setupImageFallbacks();
