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
const popupGreeting = document.querySelector("#popup-greeting");
const popupBody = document.querySelector("#popup-body");
const hint = document.querySelector("#hint");

const STORAGE_KEY = "advent-opened-days";
let hintTimer;

function getAvailableDay() {
  const today = new Date();
  return today.getMonth() === 11 ? today.getDate() : 0;
}

function getOpenedDays() {
  try {
    return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
  } catch {
    return new Set();
  }
}

const openedDays = getOpenedDays();

function saveOpenedDays() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...openedDays]));
}

function showHint(message) {
  hint.textContent = message;
  hint.hidden = false;
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => {
    hint.hidden = true;
  }, 2600);
}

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

const DAY_NOTES = {
  1: {
    greeting: "Hi, my dearest bestie!",
    body: "I can't be there with you to share the magic of the Christmas season, but I still want to send you a little love every day. That's why I made this Advent calendar just for you! Open one window each day to find a note from me. :) I hope it makes your Christmas season a little brighter!"
  },
  2: {
    greeting: "It's TIIIIIIMEEEE!",
    body: "Have you listened to \"All I want for Christmas is you\" this year already?"
  },
  3: {
    greeting: "Hi bestie!",
    body: "This is just a reminder that you are doing great. You're cool, you're strong, you're fun to be around and you are definitely the light in the room!"
  },
  4: {
    greeting: "I remember there is some dramaaaaa you have to tell me!",
    body: "We can't meet for a gossip session with a cup of hot chocolate, but we can CALL for a gossip session with a cup of hot chocolate *wink, wink*"
  },
  5: {
    greeting: "If I am not mistaken today is the first Nutcracker!",
    body: "It is actually the ballet that made me decide that I want to dance ballet myself. So maybe today, when you are on the stage, you will inspire someone with what you do. Toi toi toi!"
  },
  6: {
    greeting: "What's your favorite thing to do on Christmas? Let me guess... your mom.",
    body: "Okay no, but I am actually curious - send me a video message, I would be happy to talk!"
  },
  7: {
    greeting: "When was the last time you baked something?",
    body: "Something is telling me that NOW is the best time to treat yourself with some gingerbread cookies :)"
  },
  8: {
    greeting: "Remember our first hangouts, our first Christmas sleepover?",
    body: "How we drank champagne from the bottles and took funny pictures. How we exchanged gifts and how great it was. I am so glad that we have this tradition and every year it is as great as before. Can't wait for it this year too!"
  },
  9: {
    greeting: "Hi bestie!",
    body: "Remember that the hard work always pays off and the biggest growth happens when you are out of your comfort zone. You have come so far, you did so much so keep going and great things are waiting for you in the future!"
  },
  10: {
    greeting: "When are we watching a Christmas movie together?",
    body: "I would love to spend some evening like that, let me know, when you are free!"
  },
  11: {
    greeting: "Don't forget to slow down sometimes and enjoy the beautiful things around you.",
    body: "The lights on the streets, the warmth of your home, the people with you, the Christmas spirit in the air."
  },
  12: {
    greeting: "Sleigh the day, bestie!",
    body: ""
  },
  13: {
    greeting: "Would you rather go skating or skiing?",
    body: "Would you rather make one gingerbread house or many gingerbread men? Aaaaaand would you rather have one big gift or many small gifts? Let me know!"
  },
  14: {
    greeting: "YO BITCHHHH I'M COMING BACK TODAY!",
    body: "If the temperature goes to like +30 I'm sorrryyyy, the blame is on me. Anyway, can't wait to meet you!!!"
  },
  15: {
    greeting: "What do you call a snowman in summer? A puddle.",
    body: "Okay, maybe this is not funny, but you know what is always funny? Your mom."
  },
  16: {
    greeting: "Have you decorated your robot vacuum cleaner?",
    body: "I think your pet (or a slave..) deserves some Christmas spirit too!"
  },
  17: {
    greeting: "I really hope that with all the Nutcrackers you still manage to not go nuts.",
    body: "Remember that after all you dance because you love doing that, I hope you can still enjoy it even though now it is so much work for you."
  },
  18: {
    greeting: "Today I am handing out \"____ of the year\" awards.",
    body: "Aaaaaand the \"Bestie of the year\" award goes to *drum roll* YOU OF COURSE! Thank you for being in my life, bestie <3"
  },
  19: {
    greeting: "I wish you a great day today, filled with Christmas mood, cozy moments and great people!",
    body: ""
  },
  20: {
    greeting: "How long has it been since the last baking session?",
    body: "I'm not saying anythinggggg, but now that I am here in Riga I would love to get my designated share of the haul ;)"
  },
  21: {
    greeting: "Hiiii!",
    body: "This is just another reminder that you're like mega-extra cool. Remember that always and never let anyone tell you otherwise. You are a fantastic person and a great friend <3"
  },
  22: {
    greeting: "How are you doing?",
    body: "I hope you're doing great but either way - let me know! I would love to talk, maybe let's meet for coffee in a cozy cafe (if you have time ofc)?"
  },
  23: {
    greeting: "Only one day left until THE day!",
    body: "I hope all your presents are wrapped, plans are made, people are invited and the spirit is high!"
  },
  24: { greeting: "Day 24", body: "" }
};

function renderWindows() {
  const imageWidth = houseImage.naturalWidth;
  const imageHeight = houseImage.naturalHeight;

  if (!imageWidth || !imageHeight) return;

  const availableDay = getAvailableDay();
  windows.replaceChildren();

  for (const area of WINDOW_AREAS) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "window";
    button.dataset.day = area.day;
    button.setAttribute("aria-label", `Day ${area.day}`);
    button.setAttribute("aria-disabled", String(area.day > availableDay && !openedDays.has(area.day)));
    if (openedDays.has(area.day)) button.classList.add("window--open");
    button.style.left = `${(area.x1 / imageWidth) * 100}%`;
    button.style.top = `${(area.y1 / imageHeight) * 100}%`;
    button.style.width = `${((area.x2 - area.x1) / imageWidth) * 100}%`;
    button.style.height = `${((area.y2 - area.y1) / imageHeight) * 100}%`;
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      if (area.day > getAvailableDay() && !openedDays.has(area.day)) {
        showHint(`Day ${area.day} is not available yet.`);
        return;
      }
      if (!openedDays.has(area.day)) {
        openedDays.add(area.day);
        saveOpenedDays();
        button.classList.add("window--open");
        button.setAttribute("aria-disabled", "false");
      }
      const note = DAY_NOTES[area.day];
      popupGreeting.textContent = note.greeting;
      popupBody.textContent = note.body;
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
