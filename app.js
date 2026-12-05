
/* =========================================
   ANNIVERSARY WEBSITE - APP.JS
========================================= */

/* =========================================
   CONFIGURATION
========================================= */

const CORRECT_PIN = "181225";

const LETTERS = [
  {
    title: "A Little Reminder",
    message: "di antara banyak hal yang terjadi setiap hari, jangan pernah lupa kalau ada seseorang yang selalu bersyukur karena sudah mengenal kamu. thank you for being here."
  },
  {
    title: "When You Feel Tired",
    message: "kalau suatu hari kamu merasa lelah, istirahatlah. kamu tidak harus selalu kuat setiap waktu. aku harap kamu selalu ingat kalau kamu berharga dan pantas mendapatkan hal-hal baik."
  },
  {
    title: "My Favorite Person",
    message: "terima kasih sudah menjadi bagian dari hari-hariku. bahkan hal sederhana yang kita lakukan bersama selalu punya tempat tersendiri di hati aku."
  },
  {
    title: "For Our Future",
    message: "semoga masih banyak cerita yang bisa kita tulis bersama. semoga kita selalu punya alasan untuk bertahan, saling memahami, dan terus tumbuh menjadi lebih baik."
  }
];

/* =========================================
   DOM HELPERS
========================================= */

const $ = (id) => document.getElementById(id);

const pages = [
  "pinPage",
  "welcomePage",
  "storyPage",
  "memoriesPage",
  "anniversaryPage",
  "mapPage",
  "lettersPage",
  "reasonsPage",
  "futurePage",
  "finalPage"
];

let currentPage = 0;
let enteredPin = "";
let isGiftOpened = false;

/* =========================================
   PAGE NAVIGATION
========================================= */

function showPage(index) {
  if (index < 0 || index >= pages.length) return;

  currentPage = index;

  pages.forEach((pageId, i) => {
    const page = $(pageId);
    if (!page) return;

    page.classList.toggle("active", i === index);
  });

  updateNavigation();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function updateNavigation() {
  const navigation = $("pageNavigation");
  const previous = $("previousPage");
  const next = $("nextPage");
  const counter = $("pageCounter");

  if (!navigation) return;

  const shouldShow = currentPage >= 2;

  navigation.classList.toggle("visible", shouldShow);

  if (previous) {
    previous.disabled = currentPage <= 2;
  }

  if (next) {
    next.disabled = currentPage >= pages.length - 1;
  }

  if (counter) {
    counter.textContent = `${String(currentPage + 1).padStart(2, "0")} / ${pages.length}`;
  }
}

function nextPage() {
  if (currentPage < pages.length - 1) {
    showPage(currentPage + 1);
  }
}

function previousPage() {
  if (currentPage > 2) {
    showPage(currentPage - 1);
  }
}

/* =========================================
   PIN SYSTEM
========================================= */

function updatePinDisplay() {
  const dots = $("pinDots");
  if (!dots) return;

  const pinDots = dots.querySelectorAll(".pin-dot");

  pinDots.forEach((dot, index) => {
    dot.classList.toggle("filled", index < enteredPin.length);
  });
}

function showPinError(message) {
  const error = $("pinError");
  const wrapper = document.querySelector(".pin-wrapper");

  if (error) error.textContent = message;

  if (wrapper) {
    wrapper.classList.remove("shake");

    void wrapper.offsetWidth;

    wrapper.classList.add("shake");
  }
}

function addPinNumber(number) {
  if (enteredPin.length >= 6) return;

  enteredPin += String(number);

  updatePinDisplay();

  if (enteredPin.length === 6) {
    setTimeout(checkPin, 250);
  }
}

function deletePinNumber() {
  enteredPin = enteredPin.slice(0, -1);

  updatePinDisplay();

  const error = $("pinError");
  if (error) error.textContent = "";
}

function checkPin() {
  if (enteredPin === CORRECT_PIN) {
    const error = $("pinError");

    if (error) error.textContent = "";

    showPage(1);
  } else {
    showPinError("PIN belum tepat, coba lagi ya.");

    enteredPin = "";

    setTimeout(updatePinDisplay, 250);
  }
}

/* =========================================
   GIFT BOX
========================================= */

function openGift() {
  if (isGiftOpened) return;

  isGiftOpened = true;

  const gift = $("giftBox");
  const button = $("openGift");

  if (gift) gift.classList.add("opened");

  if (button) {
    button.disabled = true;
    button.textContent = "a little surprise for you...";
  }

  startBackgroundMusic();
  createFlowerSurprise();

  setTimeout(() => {
    showPage(2);
  }, 4200);
}

/* =========================================
   FLOWER SURPRISE
========================================= */

function createFlowerSurprise() {
  const container = $("flowerContainer");
  if (!container) return;

  container.innerHTML = "";

  const flowers = ["✿", "❀", "✽", "✾", "❁", "♡"];

  for (let i = 0; i < 45; i++) {
    const flower = document.createElement("span");

    flower.className = "floating-flower";
    flower.textContent = flowers[
      Math.floor(Math.random() * flowers.length)
    ];

    flower.style.left = `${Math.random() * 100}%`;
    flower.style.fontSize = `${18 + Math.random() * 25}px`;
    flower.style.setProperty(
      "--duration",
      `${3 + Math.random() * 3}s`
    );

    flower.style.animationDelay = `${Math.random() * 1.5}s`;

    container.appendChild(flower);
  }

  setTimeout(() => {
    container.innerHTML = "";
  }, 7000);
}

/* =========================================
   BACKGROUND MUSIC
========================================= */

function startBackgroundMusic() {
  const music = $("backgroundMusic");
  if (!music) return;

  music.volume = 0.45;

  const playPromise = music.play();

  if (playPromise !== undefined) {
    playPromise.catch((error) => {
      console.warn("Music could not start:", error);
    });
  }
}

/* =========================================
   LOVE LETTERS
========================================= */

function openLetter(index) {
  const letter = LETTERS[index];

  if (!letter) return;

  const modal = $("letterModal");
  const title = $("letterTitle");
  const message = $("letterMessage");

  if (!modal || !title || !message) return;

  title.textContent = letter.title;
  message.textContent = letter.message;

  modal.classList.add("show");
}

function closeLetter() {
  const modal = $("letterModal");

  if (modal) {
    modal.classList.remove("show");
  }
}

/* =========================================
   REPLAY WEBSITE
========================================= */

function replayWebsite() {
  enteredPin = "";
  isGiftOpened = false;

  updatePinDisplay();

  const gift = $("giftBox");
  const button = $("openGift");
  const error = $("pinError");
  const container = $("flowerContainer");

  if (gift) gift.classList.remove("opened");

  if (button) {
    button.disabled = false;
    button.textContent = "buka kejutan";
  }

  if (error) error.textContent = "";
  if (container) container.innerHTML = "";

  closeLetter();

  showPage(0);
}

/* =========================================
   EVENT LISTENERS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* PIN keypad */

  document.querySelectorAll("[data-number]").forEach((button) => {
    button.addEventListener("click", () => {
      addPinNumber(button.dataset.number);
    });
  });

  const deleteButton = $("deletePin");

  if (deleteButton) {
    deleteButton.addEventListener("click", deletePinNumber);
  }

  /* Gift */

  const openGiftButton = $("openGift");

  if (openGiftButton) {
    openGiftButton.addEventListener("click", openGift);
  }

  /* Navigation */

  const nextButton = $("nextPage");
  const previousButton = $("previousPage");

  if (nextButton) {
    nextButton.addEventListener("click", nextPage);
  }

  if (previousButton) {
    previousButton.addEventListener("click", previousPage);
  }

  document.querySelectorAll(".next-page").forEach((button) => {
    button.addEventListener("click", nextPage);
  });

  /* Love letters */

  document.querySelectorAll("[data-letter]").forEach((button) => {
    button.addEventListener("click", () => {
      openLetter(Number(button.dataset.letter));
    });
  });

  const closeButton = $("closeLetter");

  if (closeButton) {
    closeButton.addEventListener("click", closeLetter);
  }

  const modal = $("letterModal");

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeLetter();
      }
    });
  }

  /* Replay */

  const replayButton = $("replayWebsite");

  if (replayButton) {
    replayButton.addEventListener("click", replayWebsite);
  }

  /* Keyboard PIN */

  document.addEventListener("keydown", (event) => {
    if (currentPage === 0) {
      if (/^[0-9]$/.test(event.key)) {
        addPinNumber(event.key);
      }

      if (event.key === "Backspace") {
        deletePinNumber();
      }
    }

    if (event.key === "Escape") {
      closeLetter();
    }
  });

  /* Initial state */

  showPage(0);
  updatePinDisplay();

});
