const menu = document.getElementById("siteMenu");
const appearance = [
  { control: document.getElementById("theme"), key: "theme" },
  { control: document.getElementById("accent"), key: "accent" },
  { control: document.getElementById("texture"), key: "texture" },
];

document.querySelector(".menu-button").addEventListener("click", () => menu.showModal());
document.getElementById("closeMenu").addEventListener("click", () => menu.close());
document.getElementById("year").textContent = new Date().getFullYear();

const clickButton = document.getElementById("click-me");
if (clickButton) {
  const display = document.getElementById("click-count");
  const status = document.getElementById("click-status");
  const service = document.getElementById("click-service");
  const endpoint = clickButton.dataset.endpoint;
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
      const response = await fetch(endpoint, { method, signal: AbortSignal.timeout(6000) });
      if (!response.ok) throw new Error("Counter request failed.");
      const { total } = await response.json();
      if (typeof total !== "string" || !/^\d+$/.test(total)) throw new Error("Invalid counter total.");
      display.textContent = BigInt(total).toLocaleString("en-US");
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
    clickButton.disabled = true;
    refreshTotal("GET").finally(() => { clickButton.disabled = false; });
  }
  clickButton.addEventListener("click", async () => {
    count = readCount() + 1n;
    try {
      localStorage.setItem(key, String(count));
    } catch {
      // The current visitor can still see the count.
    }
    showPersonalCount();
    if (endpoint) {
      clickButton.disabled = true;
      try {
        await refreshTotal("POST");
      } finally {
        clickButton.disabled = false;
      }
    }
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
