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
  day: "59+",
  focus: "Trees: traversal and binary search trees",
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
    title: "Trees on the daily series",
    status: "learning",
    summary:
      "I'm studying tree traversal and binary search trees in my daily posts. I have not implemented trees in the DSA-Journey repository.",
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
  if (!host || !series) return;

  host.replaceChildren();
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
    mark.textContent = tag;
    meta.append(mark);
  });

  card.append(eyebrow, day, focus, meta, externalLink(series.url, "Open the X profile"));
  host.append(card);
}

function renderTimeline(items) {
  const list = document.querySelector("[data-dsa-timeline]");
  if (!list) return;

  list.replaceChildren();
  items.forEach((item) => {
    const li = document.createElement("li");
    li.className = "timeline__item timeline__item--" + (item.status || "done");

    const status = document.createElement("p");
    status.className = "timeline__status";
    status.textContent = STATUS_LABEL[item.status] || item.status || "";

    const title = document.createElement("h3");
    title.textContent = item.title;

    const summary = document.createElement("p");
    summary.textContent = item.summary;

    li.append(status, title, summary);

    if (item.files && item.files.length) {
      const files = document.createElement("ul");
      files.className = "timeline__files";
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
  if (!node) return;
  if (!topics || !topics.length) {
    node.replaceChildren();
    return;
  }

  let listed = topics[0];
  if (topics.length === 2) {
    listed = topics[0] + " and " + topics[1];
  } else if (topics.length > 2) {
    listed = topics.slice(0, -1).join(", ") + ", and " + topics[topics.length - 1];
  }

  node.textContent =
    "Named in my DSA-Journey README and not implemented in the repository yet: " +
    listed +
    ".";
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
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
  );

  nodes.forEach((node) => observer.observe(node));
}

function setupNavSpy() {
  const links = Array.from(document.querySelectorAll(".nav-list a"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const ratios = new Map();
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      });
      let current = "";
      let best = 0;
      ratios.forEach((ratio, id) => {
        if (ratio > best) {
          best = ratio;
          current = id;
        }
      });
      links.forEach((link) => {
        if (current && link.getAttribute("href") === "#" + current) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    },
    { rootMargin: "-20% 0px -55% 0px", threshold: [0.15, 0.4, 0.75] }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupMenu() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  if (!header || !toggle || !nav) return;

  const label = toggle.querySelector(".nav-toggle__label");

  function setMenu(open) {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (label) label.textContent = open ? "Close" : "Menu";
  }

  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) setMenu(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 980) setMenu(false);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderSeries(DSA_SERIES);
  renderTimeline(DSA_TIMELINE);
  renderNotYet(DSA_NOT_YET);
  setupReveal();
  setupNavSpy();
  setupMenu();
});
