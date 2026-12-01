const snow = document.querySelector(".snow");

const FLAKE_COUNT = 64;

for (let i = 0; i < FLAKE_COUNT; i += 1) {
  const flake = document.createElement("span");
  const variant = Math.random() < 0.5 ? "a" : "b";

  flake.className = `snowflake snowflake--${variant}`;
  flake.setAttribute("aria-hidden", "true");

  flake.style.setProperty("--x", `${(Math.random() * 100).toFixed(2)}%`);
  flake.style.setProperty("--size", `${(6 + Math.random() * 4).toFixed(1)}px`);
  flake.style.setProperty("--opacity", (0.35 + Math.random() * 0.45).toFixed(2));
  flake.style.setProperty("--duration", `${(9 + Math.random() * 13).toFixed(1)}s`);
  flake.style.setProperty("--delay", `${(-Math.random() * 22).toFixed(1)}s`);
  flake.style.setProperty("--drift", `${Math.round(Math.random() * 80 - 40)}px`);

  snow.appendChild(flake);
}

const houseImage = document.querySelector(".house__image");
const windows = document.querySelector("#windows");
const dayPopup = document.querySelector("#day-popup");

const WINDOW_AREAS = [
  { day: 1, x1: 1210, y1: 324, x2: 1567, y2: 557 },
  { day: 2, x1: 554, y1: 1027, x2: 817, y2: 1260 },
  { day: 3, x1: 1736, y1: 757, x2: 1953, y2: 1067 },
  { day: 4, x1: 384, y1: 34, x2: 697, y2: 201 },
  { day: 5, x1: 91, y1: 744, x2: 461, y2: 1030 },
  { day: 6, x1: 2000, y1: 17, x2: 2276, y2: 307 },
  { day: 7, x1: 2010, y1: 1430, x2: 2193, y2: 1610 },
  { day: 8, x1: 1184, y1: 1334, x2: 1626, y2: 1570 },
  { day: 9, x1: 764, y1: 294, x2: 1007, y2: 620 },
  { day: 10, x1: 1124, y1: 17, x2: 1457, y2: 261 },
  { day: 11, x1: 611, y1: 1350, x2: 1060, y2: 1537 },
  { day: 12, x1: 118, y1: 64, x2: 301, y2: 650 },
  { day: 13, x1: 950, y1: 637, x2: 1353, y2: 880 },
  { day: 14, x1: 557, y1: 674, x2: 874, y2: 977 },
  { day: 15, x1: 2003, y1: 664, x2: 2286, y2: 1057 },
  { day: 16, x1: 1537, y1: 27, x2: 1926, y2: 247 },
  { day: 17, x1: 1670, y1: 1204, x2: 1893, y2: 1517 },
  { day: 18, x1: 817, y1: 27, x2: 1067, y2: 254 },
  { day: 19, x1: 1423, y1: 677, x2: 1686, y2: 1184 },
  { day: 20, x1: 927, y1: 940, x2: 1310, y2: 1300 },
  { day: 21, x1: 1956, y1: 1154, x2: 2276, y2: 1377 },
  { day: 22, x1: 361, y1: 311, x2: 694, y2: 614 },
  { day: 23, x1: 1736, y1: 347, x2: 2249, y2: 627 },
  { day: 24, x1: 168, y1: 1127, x2: 517, y2: 1623 }
];

function renderWindows() {
  const imageWidth = houseImage.naturalWidth;
  const imageHeight = houseImage.naturalHeight;

  if (!imageWidth || !imageHeight) return;

  windows.replaceChildren();

  for (const area of WINDOW_AREAS) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "window";
    button.dataset.day = area.day;
    button.setAttribute("aria-label", `Day ${area.day}`);
    button.style.left = `${(area.x1 / imageWidth) * 100}%`;
    button.style.top = `${(area.y1 / imageHeight) * 100}%`;
    button.style.width = `${((area.x2 - area.x1) / imageWidth) * 100}%`;
    button.style.height = `${((area.y2 - area.y1) / imageHeight) * 100}%`;
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      dayPopup.showModal();
    });
    windows.appendChild(button);
  }
}

if (houseImage.complete) {
  renderWindows();
} else {
  houseImage.addEventListener("load", renderWindows, { once: true });
}

document.addEventListener("click", () => {
  if (dayPopup.open) dayPopup.close();
});
