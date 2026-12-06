const menu = document.getElementById("siteMenu");
const menuButton = document.querySelector("header .menu-button");
const appearance = [
  { control: document.getElementById("theme"), key: "theme" },
  { control: document.getElementById("accent"), key: "accent" },
  { control: document.getElementById("texture"), key: "texture" },
];

menuButton.hidden = false;
menuButton.closest("nav").dataset.menuReady = "";
menuButton.addEventListener("click", () => {
  menu.showModal();
  menuButton.setAttribute("aria-expanded", "true");
});
menu.addEventListener("close", () => menuButton.setAttribute("aria-expanded", "false"));
document.getElementById("closeMenu").addEventListener("click", () => menu.close());
document.getElementById("year").textContent = new Date().getFullYear();

const counterServiceUrl = "https://alxchstr-portfolio-counter.alxchstr-dev.workers.dev";
const sharedCounterOrigin = window.location.origin === "https://alxchstr.github.io"
  ? counterServiceUrl.replace(/\/+$/, "")
  : "";

function refreshWhileVisible(refresh) {
  const update = () => {
    if (!document.hidden) refresh();
  };
  setInterval(update, 15000);
  document.addEventListener("visibilitychange", update);
}

const clickButton = document.getElementById("click-me");
if (clickButton) {
  const display = document.getElementById("click-count");
  const status = document.getElementById("click-status");
  const service = document.getElementById("click-service");
  const endpoint = sharedCounterOrigin && `${sharedCounterOrigin}/clicks`;
  let latestTotal = -1n;
  const key = "portfolio-click-count";
  let count = 0n;

  function readCount() {
    try {
      const saved = localStorage.getItem(key);
      if (saved && /^\d+$/.test(saved)) return BigInt(saved);
    } catch {
      // The count can still update for this visit.
    }
    return count;
  }

  function showPersonalCount() {
    status.textContent = `You’ve clicked ${count.toLocaleString("en-US")} ${count === 1n ? "time" : "times"}`;
    if (!endpoint) display.textContent = count.toLocaleString("en-US");
  }

  async function refreshTotal(method) {
    service.hidden = true;
    try {
      const response = await fetch(endpoint, { method, keepalive: method === "POST", signal: AbortSignal.timeout(6000) });
      if (!response.ok) throw new Error("Counter request failed.");
      const { total } = await response.json();
      if (typeof total !== "string" || !/^\d+$/.test(total)) throw new Error("Invalid counter total.");
      const next = BigInt(total);
      if (next >= latestTotal) {
        latestTotal = next;
        display.textContent = latestTotal.toLocaleString("en-US");
      }
    } catch {
      service.textContent = method === "POST" ? "Your click was saved on this device. The shared total could not be confirmed." : "Shared total currently unavailable.";
      service.hidden = false;
    }
  }

  count = readCount();
  showPersonalCount();
  if (endpoint) {
    document.getElementById("click-title").textContent = "Total clicks";
    document.getElementById("click-explanation").textContent =
      "The total counts clicks from everyone using this site. Your personal count is saved in this browser.";
    display.textContent = "…";
    refreshTotal("GET");
    refreshWhileVisible(() => refreshTotal("GET"));
  }
  clickButton.addEventListener("click", () => {
    count = readCount() + 1n;
    try {
      localStorage.setItem(key, String(count));
    } catch {
      // The current visitor can still see the count.
    }
    showPersonalCount();
    if (endpoint) refreshTotal("POST");
  });
}

for (const { control, key } of appearance) {
  const checkbox = control.type === "checkbox";
  const storageKey = `portfolio-${key}`;
  try {
    const saved = localStorage.getItem(storageKey);
    if (checkbox) {
      control.checked = saved === "on";
    } else if ([...control.options].some(option => option.value === saved)) {
      control.value = saved;
    }
  } catch {
    // The controls still work when browser storage is unavailable.
  }

  const apply = () => {
    const value = checkbox ? (control.checked ? "on" : "off") : control.value;
    document.documentElement.dataset[key] = value;
    return value;
  };

  apply();
  control.addEventListener("change", () => {
    const value = apply();
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      // The current page already reflects the setting.
    }
  });
}

const visitTime = document.getElementById("visit-time");
if (visitTime) {
  const visitKey = "portfolio-active-visit-ms";

  function readVisitTime() {
    try {
      const stored = Number(sessionStorage.getItem(visitKey));
      if (Number.isFinite(stored) && stored >= 0) return stored;
    } catch {
      // Active time still works on the current page.
    }
    return 0;
  }

  let elapsed = readVisitTime();
  let activeSince = document.hidden ? null : performance.now();

  function showVisitTime() {
    const active = activeSince === null ? 0 : performance.now() - activeSince;
    const seconds = Math.floor((elapsed + active) / 1000);
    const hours = Math.floor(seconds / 3600);
    const minutes = String(Math.floor(seconds / 60) % 60).padStart(2, "0");
    const remainder = String(seconds % 60).padStart(2, "0");
    visitTime.textContent = `${hours}:${minutes}:${remainder}`;
  }

  function pauseVisit() {
    if (activeSince === null) return;
    elapsed += performance.now() - activeSince;
    activeSince = null;
    try {
      sessionStorage.setItem(visitKey, String(elapsed));
    } catch {
      // The time remains visible for this page.
    }
    showVisitTime();
  }

  function resumeVisit() {
    if (document.hidden || activeSince !== null) return;
    elapsed = Math.max(elapsed, readVisitTime());
    activeSince = performance.now();
    showVisitTime();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pauseVisit();
    else resumeVisit();
  });
  window.addEventListener("pagehide", pauseVisit);
  window.addEventListener("pageshow", resumeVisit);
  setInterval(() => {
    if (activeSince !== null) showVisitTime();
  }, 1000);
  showVisitTime();
}

const pageViews = document.getElementById("page-views");
const pageViewsEndpoint = sharedCounterOrigin && `${sharedCounterOrigin}/views`;
if (pageViews) {
  function showPageViews(count) {
    const unit = count === 1n ? "view" : "views";
    pageViews.textContent = `${count.toLocaleString("en-US")} ${unit}`;
    pageViews.hidden = false;
  }

  function recordBrowserView() {
    const key = "portfolio-page-views";
    let count = 1n;
    try {
      const saved = localStorage.getItem(key);
      if (saved && /^\d+$/.test(saved)) count += BigInt(saved);
      localStorage.setItem(key, String(count));
    } catch {
      // Browser storage may be disabled.
    }
    return count;
  }

  let latestViewTotal = -1n;

  async function showSharedViews(method) {
    try {
      const response = await fetch(pageViewsEndpoint, {
        method,
        keepalive: method === "POST",
        signal: AbortSignal.timeout(6000),
      });
      if (!response.ok) throw new Error("View count unavailable.");
      const { total } = await response.json();
      if (typeof total !== "string" || !/^\d+$/.test(total)) throw new Error("Invalid view count.");
      const next = BigInt(total);
      if (next >= latestViewTotal) {
        latestViewTotal = next;
        showPageViews(latestViewTotal);
      }
    } catch {
      // Keep displaying this browser's count if the service is unavailable.
    }
  }

  showPageViews(recordBrowserView());
  if (pageViewsEndpoint) {
    showSharedViews("POST");
    refreshWhileVisible(() => showSharedViews("GET"));
  }
}

const backToTop = document.getElementById("back-to-top");
if (backToTop) {
  function updateBackToTop() {
    const page = document.scrollingElement;
    backToTop.hidden = !page || page.scrollHeight <= page.clientHeight || page.scrollTop <= 0;
  }

  window.addEventListener("scroll", updateBackToTop, { passive: true });
  window.addEventListener("resize", updateBackToTop);
  window.addEventListener("pageshow", updateBackToTop);
  updateBackToTop();
}

const projectVideos = document.querySelectorAll(".project-demo video");
if (projectVideos.length > 1) {
  for (const video of projectVideos) {
    video.addEventListener("play", () => {
      for (const other of projectVideos) {
        if (other !== video && !other.paused) other.pause();
      }
    });
  }
}
