const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.getElementById("primary-nav");

if (navToggle && mainNav) {
  const setNavOpen = (open) => {
    navToggle.setAttribute("aria-expanded", String(open));
    mainNav.classList.toggle("is-open", open);
    const label = navToggle.querySelector(".visually-hidden");
    if (label) label.textContent = open ? "Close menu" : "Menu";
  };

  navToggle.addEventListener("click", () => {
    setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNavOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setNavOpen(false);
  });
}

document.querySelectorAll(".gallery-item").forEach((item) => {
  if (!item.querySelector(".img-before")) return;

  item.addEventListener("click", () => {
    const flipped = item.getAttribute("data-flipped") === "true";
    const next = !flipped;
    item.setAttribute("data-flipped", String(next));
    item.setAttribute("aria-pressed", String(next));
  });
});

const form = document.getElementById("quoteForm");
const note = document.getElementById("formNote");
const submitBtn = document.getElementById("quoteSubmit");
const photoInput = document.getElementById("photos");

const MAX_PHOTOS = 4;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const ALLOWED_PHOTO_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);
const ALLOWED_PHOTO_EXTS = [".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"];

function showFormMessage(message, ok) {
  note.textContent = message;
  note.style.color = ok ? "var(--teal)" : "#e07a5f";
}

function showFormError() {
  showFormMessage(
    "Something went wrong sending your request. Please call 407-881-2262 or email Proboatdetailing8@gmail.com.",
    false
  );
}

function isAllowedPhoto(file) {
  if (ALLOWED_PHOTO_TYPES.has(file.type)) return true;
  const name = file.name.toLowerCase();
  return ALLOWED_PHOTO_EXTS.some((ext) => name.endsWith(ext));
}

function validatePhotos(files) {
  if (files.length > MAX_PHOTOS) {
    return `Please attach no more than ${MAX_PHOTOS} photos.`;
  }
  for (const file of files) {
    if (!isAllowedPhoto(file)) {
      return "Photos must be JPEG, PNG, WebP, or HEIC.";
    }
    if (file.size > MAX_PHOTO_BYTES) {
      return "Each photo must be 5 MB or smaller.";
    }
  }
  return "";
}

if (photoInput) {
  photoInput.addEventListener("change", () => {
    const error = validatePhotos(photoInput.files);
    if (error) {
      showFormMessage(error, false);
      photoInput.value = "";
    } else if (note.textContent) {
      note.textContent = "";
    }
  });
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      showFormMessage("Please fill in all required fields.", false);
      return;
    }

    const email = (form.email.value || "").trim();
    const phone = (form.phone.value || "").trim();
    if (!email && !phone) {
      showFormMessage("Please add an email or a phone number.", false);
      return;
    }

    const photoError = validatePhotos(photoInput ? photoInput.files : []);
    if (photoError) {
      showFormMessage(photoError, false);
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
    }

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    })
      .then((response) => {
        if (!response.ok) {
          showFormError();
          return;
        }
        showFormMessage("Thanks! We'll follow up within one business day.", true);
        form.reset();
      })
      .catch(() => {
        showFormError();
      })
      .finally(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Request quote";
        }
      });
  });
}
