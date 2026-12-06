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
  const feedback = document.getElementById("click-feedback");
  const key = "portfolio-click-count";
  let count = 0n;

  function readCount(fallback) {
    try {
      const saved = localStorage.getItem(key);
      if (saved && /^\d+$/.test(saved)) return BigInt(saved);
    } catch {
      // The counter still works during this visit.
    }
    return fallback;
  }

  count = readCount(count);
  display.textContent = count.toLocaleString("en-US");
  clickButton.addEventListener("click", () => {
    count = readCount(count) + 1n;
    display.textContent = count.toLocaleString("en-US");
    feedback.textContent = " · You’ve clicked me!";
    try {
      localStorage.setItem(key, String(count));
    } catch {
      // The current visitor can still see the count.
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
