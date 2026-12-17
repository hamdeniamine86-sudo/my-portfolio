/* ===========================================================
   Portfolio script
   Edit the PROFILE block below with your real details.
   Anything left empty is hidden or keeps the default text.
   =========================================================== */

const PROFILE = {
  name: "Amine Hamdani",              // shows in the title area, the logo initials and the footer
  email: "hamdeniamine86@gmail.com",  // contact form and email link
  github: "",                     // e.g. "https://github.com/yourname"
  instagram: "",                  // e.g. "https://instagram.com/yourname"
  linkedin: "",                   // e.g. "https://linkedin.com/in/yourname"
  whatsapp: "+21699441765"                    // e.g. "https://wa.me/216XXXXXXXX"
};

/* ---------- Fill in the profile ---------- */
function initials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "YN";
  return (parts[0][0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
}

document.querySelectorAll("[data-name]").forEach(el => { el.textContent = PROFILE.name; });
document.querySelectorAll("[data-initials]").forEach(el => { el.textContent = initials(PROFILE.name); });

document.querySelectorAll("[data-email]").forEach(el => {
  el.textContent = PROFILE.email;
  el.href = "mailto:" + PROFILE.email;
});

document.querySelectorAll("[data-social]").forEach(el => {
  const url = PROFILE[el.dataset.social];
  if (url) {
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener";
    el.hidden = false;
  }
});

if (PROFILE.name !== "Your Name") {
  document.title = PROFILE.name + " | Web Developer from Tunisia";
}

/* ---------- Photo fallback (shows initials if me.jpg is missing) ---------- */
const photo = document.querySelector(".photo-frame img");
if (photo) {
  const frame = photo.closest(".photo-frame");
  const markMissing = () => frame.classList.add("no-photo");
  photo.addEventListener("error", markMissing);
  if (photo.complete && photo.naturalWidth === 0) markMissing();
}

/* ---------- Mobile menu ---------- */
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("nav-menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* ---------- Header border on scroll ---------- */
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Reveal on scroll ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add("visible"));
}

/* ---------- Highlight the current section in the menu ---------- */
const navLinks = [...menu.querySelectorAll('a[href^="#"]:not(.btn)')];
const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));
}

/* ---------- Contact form (opens the visitor's email app) ---------- */
const form = document.getElementById("email-panel");
const note = document.getElementById("form-note");

form.addEventListener("submit", e => {
  e.preventDefault();

  const fields = [...form.querySelectorAll("input, textarea")];
  let valid = true;

  fields.forEach(field => {
    const ok = field.value.trim() !== "" && (field.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value));
    field.classList.toggle("invalid", !ok);
    if (!ok) valid = false;
  });

  if (!valid) {
    note.className = "form-note error";
    note.textContent = "Please fill in all fields with a valid email.";
    return;
  }

  const data = new FormData(form);
  const subject = encodeURIComponent("Project inquiry from " + data.get("name"));
  const body = encodeURIComponent(data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email"));

  window.location.href = "mailto:" + PROFILE.email + "?subject=" + subject + "&body=" + body;

  note.className = "form-note ok";
  note.textContent = "Opening your email app...";
  form.reset();
});

form.addEventListener("input", e => e.target.classList.remove("invalid"));

/* ---------- Client review form (opens the visitor's email app) ---------- */
const reviewForm = document.getElementById("review-form");
const reviewNote = document.getElementById("review-note");
const ratingChoices = [...reviewForm.querySelectorAll("[data-rating-choice]")];

reviewForm.querySelectorAll('input[name="rating"]').forEach(input => {
  input.addEventListener("change", () => {
    ratingChoices.forEach(choice => {
      choice.classList.toggle("is-selected", Number(choice.dataset.ratingChoice) <= Number(input.value));
    });
  });
});

reviewForm.addEventListener("submit", e => {
  e.preventDefault();

  if (!reviewForm.reportValidity()) return;

  const data = new FormData(reviewForm);
  const subject = encodeURIComponent("Portfolio review from " + data.get("name"));
  const body = encodeURIComponent(
    "Name: " + data.get("name") +
    "\nRating: " + data.get("rating") + (data.get("rating") === "1" ? " star" : " stars") +
    "\n\nReview:\n" + data.get("review")
  );

  window.location.href = "mailto:" + PROFILE.email + "?subject=" + subject + "&body=" + body;
  reviewNote.className = "form-note ok";
  reviewNote.textContent = "Opening your email app with your review...";
  reviewForm.reset();
});

/* ---------- Contact method tabs ---------- */
const contactTabs = [...document.querySelectorAll("[data-contact-tab]")];
const contactPanels = [...document.querySelectorAll("[data-contact-panel]")];

contactTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const method = tab.dataset.contactTab;

    contactTabs.forEach(item => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });

    contactPanels.forEach(panel => {
      const active = panel.dataset.contactPanel === method;
      panel.classList.toggle("active", active);
      panel.hidden = !active;
    });
  });
});

const meetingLink = document.getElementById("schedule-meeting");
const calendarParams = new URLSearchParams({
  action: "TEMPLATE",
  text: "Project call with Amine Hamdani",
  details: "Discuss my project with Amine Hamdani. Please add a Google Meet link to this event.",
  add: PROFILE.email
});
meetingLink.href = "https://calendar.google.com/calendar/render?" + calendarParams.toString();

const whatsappLink = document.getElementById("whatsapp-link");
const whatsappNumber = PROFILE.whatsapp.replace(/\D/g, "");
whatsappLink.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent("Hello Amine, I'd like to discuss a project.");

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
