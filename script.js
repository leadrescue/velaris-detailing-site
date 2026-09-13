// Gallery: tap/click a photo to flip between after/before
document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const flipped = item.getAttribute("data-flipped") === "true";
    item.setAttribute("data-flipped", String(!flipped));
  });
});

const form = document.getElementById("quoteForm");
const note = document.getElementById("formNote");

function showFormError() {
  note.textContent =
    "Something went wrong sending your request. Please call 407-881-2262 or email Proboatdetailing8@gmail.com.";
  note.style.color = "#e07a5f";
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      note.textContent = "Please fill in all required fields.";
      note.style.color = "#e07a5f";
      return;
    }

    fetch("https://formspree.io/f/mvkojbnr", {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    })
      .then((response) => {
        if (!response.ok) {
          showFormError();
          return;
        }
        note.textContent = "Thanks! We'll follow up within one business day.";
        note.style.color = "var(--teal)";
        form.reset();
      })
      .catch(() => {
        showFormError();
      });
  });
}
