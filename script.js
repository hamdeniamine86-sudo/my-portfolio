/* ===========================================================
   Portfolio script
   Edit the PROFILE block below with your real details.
   Anything left empty is hidden or keeps the default text.
   =========================================================== */

const PROFILE = {
  name: "Amine Hamdani",              // shows in the title area, the logo initials and the footer
  email: "hamdeniamine86@gmail.com",  // contact form and email link
  github: "",                     // e.g. "https://github.com/yourname"
  instagram: "https://www.instagram.com/amine___dev/",
  linkedin: "",                   // e.g. "https://linkedin.com/in/yourname"
  whatsapp: "+21699441765"                    // e.g. "https://wa.me/216XXXXXXXX"
};

const SUPABASE_URL = "https://nxlkionxjhjadchdfpey.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_h3_kpAD1qh0gZzz41606Sw_aJcGLGg9"; // Public key only; never use a secret/service-role key.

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

/* ---------- Photo fallback (shows initials if the profile photo is missing) ---------- */
const photo = document.querySelector(".photo-frame img");
if (photo) {
  const frame = photo.closest(".photo-frame");
  const markMissing = () => {
    frame.classList.add("no-photo");
    const fallback = frame.querySelector(".photo-fallback");
    if (fallback) {
      fallback.removeAttribute("aria-hidden");
      fallback.setAttribute("role", "img");
      fallback.setAttribute("aria-label", PROFILE.name + " initials");
    }
  };
  photo.addEventListener("error", markMissing);
  if (photo.complete && photo.naturalWidth === 0) markMissing();
}

/* ---------- Gentle desktop portrait tilt ---------- */
const heroPhoto = document.querySelector(".hero-photo");
const photoFrame = heroPhoto ? heroPhoto.querySelector(".photo-frame") : null;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (heroPhoto && photoFrame && finePointer.matches && !reducedMotion.matches) {
  heroPhoto.addEventListener("pointermove", event => {
    const bounds = heroPhoto.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    photoFrame.style.setProperty("--photo-tilt-x", (-y * 5).toFixed(2) + "deg");
    photoFrame.style.setProperty("--photo-tilt-y", (x * 5).toFixed(2) + "deg");
  });

  heroPhoto.addEventListener("pointerleave", () => {
    photoFrame.style.setProperty("--photo-tilt-x", "0deg");
    photoFrame.style.setProperty("--photo-tilt-y", "0deg");
  });
}

/* ---------- Lightweight background snowfall ---------- */
const snowCanvas = document.querySelector(".snowfall");
const snowContext = snowCanvas ? snowCanvas.getContext("2d") : null;

if (snowCanvas && snowContext && !reducedMotion.matches) {
  let snowWidth = 0;
  let snowHeight = 0;
  let lastSnowFrame = 0;
  let snowFrame = null;
  const snowflakes = [];

  function resizeSnow() {
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    snowWidth = window.innerWidth;
    snowHeight = window.innerHeight;
    snowCanvas.width = Math.round(snowWidth * scale);
    snowCanvas.height = Math.round(snowHeight * scale);
    snowContext.setTransform(scale, 0, 0, scale, 0, 0);

    snowflakes.length = 0;
    const count = Math.min(150, Math.max(40, Math.round(snowWidth / 11)));
    for (let i = 0; i < count; i++) {
      snowflakes.push({
        x: Math.random() * snowWidth,
        y: Math.random() * snowHeight,
        radius: 0.9 + Math.random() * 2.1,
        speed: 0.55 + Math.random() * 1.1,
        drift: (Math.random() - 0.5) * 0.55,
        sway: 0.25 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        twinkle: 0.0015 + Math.random() * 0.003,
        opacity: 0.35 + Math.random() * 0.45
      });
    }
  }

  function drawSnow(timestamp) {
    snowFrame = null;
    if (document.hidden || reducedMotion.matches) return;

    const delta = lastSnowFrame ? Math.min((timestamp - lastSnowFrame) / 16.67, 2) : 1;
    lastSnowFrame = timestamp;
    snowContext.clearRect(0, 0, snowWidth, snowHeight);

    snowflakes.forEach(flake => {
      flake.phase += 0.008 * delta;
      flake.x += (flake.drift + Math.sin(flake.phase) * flake.sway) * delta;
      flake.y += flake.speed * delta;

      if (flake.y > snowHeight + flake.radius) {
        flake.y = -flake.radius;
        flake.x = Math.random() * snowWidth;
      }
      if (flake.x < -flake.radius) flake.x = snowWidth + flake.radius;
      if (flake.x > snowWidth + flake.radius) flake.x = -flake.radius;

      snowContext.globalAlpha = flake.opacity * (0.7 + Math.sin(timestamp * flake.twinkle + flake.phase) * 0.3);
      snowContext.beginPath();
      snowContext.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      snowContext.fillStyle = "#fff";
      snowContext.fill();
    });

    snowContext.globalAlpha = 1;
    snowFrame = window.requestAnimationFrame(drawSnow);
  }

  function startSnow() {
    if (!document.hidden && snowFrame === null && !reducedMotion.matches) {
      snowFrame = window.requestAnimationFrame(drawSnow);
    }
  }

  function stopSnow() {
    if (snowFrame !== null) {
      window.cancelAnimationFrame(snowFrame);
      snowFrame = null;
    }
    snowContext.clearRect(0, 0, snowWidth, snowHeight);
    lastSnowFrame = 0;
  }

  resizeSnow();
  startSnow();
  window.addEventListener("resize", resizeSnow, { passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopSnow();
    else startSnow();
  });
  reducedMotion.addEventListener("change", event => {
    if (event.matches) stopSnow();
    else startSnow();
  });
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
menu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  setMenu(false);
  if (window.matchMedia("(max-width: 860px)").matches) {
    window.setTimeout(() => toggle.focus(), 0);
  }
}));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});

/* ---------- Project picker dialog ---------- */
const projectsDialog = document.getElementById("projects-dialog");
const openProjectsButton = document.querySelector(".project-collection");
const closeProjectsButton = projectsDialog.querySelector(".projects-dialog-close");

openProjectsButton.addEventListener("click", () => projectsDialog.showModal());
closeProjectsButton.addEventListener("click", () => projectsDialog.close());
projectsDialog.addEventListener("cancel", event => {
  event.preventDefault();
  projectsDialog.close();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && projectsDialog.open) {
    event.preventDefault();
    projectsDialog.close();
  }
});
projectsDialog.addEventListener("click", event => {
  if (event.target === projectsDialog) projectsDialog.close();
});
projectsDialog.querySelectorAll("[data-close-projects]").forEach(link => {
  link.addEventListener("click", () => projectsDialog.close());
});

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
  let firstInvalidField = null;

  fields.forEach(field => {
    const value = field.value.trim();
    const valid = value !== "" && (field.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
    field.classList.toggle("invalid", !valid);
    field.setAttribute("aria-invalid", String(!valid));
    if (!valid && !firstInvalidField) firstInvalidField = field;
  });

  if (firstInvalidField) {
    note.className = "form-note error";
    note.textContent = firstInvalidField.type === "email"
      ? "Enter a valid email address."
      : "Please fill in your name, email address, and message.";
    firstInvalidField.focus();
    return;
  }

  const data = new FormData(form);
  const name = data.get("name").trim();
  const email = data.get("email").trim();
  const message = data.get("message").trim();
  const subject = encodeURIComponent("Project inquiry from " + name);
  const body = encodeURIComponent(message + "\n\n" + name + "\n" + email);

  window.location.href = "mailto:" + PROFILE.email + "?subject=" + subject + "&body=" + body;

  note.className = "form-note";
  note.textContent = "Your email app should open with a draft. Review it and press Send there. If it doesn't open, email " + PROFILE.email + ".";
});

form.addEventListener("input", e => {
  e.target.classList.remove("invalid");
  e.target.removeAttribute("aria-invalid");
});

/* ---------- Shared client reviews (Supabase) ---------- */
const reviewForm = document.getElementById("review-form");
const reviewNote = document.getElementById("review-note");
const reviewList = document.getElementById("review-list");
const reviewListNote = document.getElementById("review-list-note");
const ratingChoices = [...reviewForm.querySelectorAll("[data-rating-choice]")];

reviewForm.querySelectorAll('input[name="rating"]').forEach(input => {
  input.addEventListener("change", () => {
    ratingChoices.forEach(choice => {
      choice.classList.toggle("is-selected", Number(choice.dataset.ratingChoice) <= Number(input.value));
    });
  });
});

function reviewsAreConfigured() {
  return Boolean(SUPABASE_URL.trim() && SUPABASE_ANON_KEY.trim());
}

function reviewRequestHeaders(apiKey = SUPABASE_ANON_KEY) {
  const key = apiKey.trim();
  const headers = { apikey: key };
  if (!key.startsWith("sb_publishable_")) {
    headers.Authorization = "Bearer " + key;
  }
  return headers;
}

function setReviewNote(message, state) {
  reviewNote.className = "form-note" + (state ? " " + state : "");
  reviewNote.textContent = message;
}

function makeReviewCard(review) {
  const card = document.createElement("article");
  card.className = "review-card";

  const heading = document.createElement("div");
  heading.className = "review-card-heading";

  const name = document.createElement("h4");
  name.textContent = review.name;

  const stars = document.createElement("p");
  stars.className = "review-card-rating";
  stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  stars.setAttribute("role", "img");
  stars.setAttribute("aria-label", review.rating + " out of 5 stars");

  const text = document.createElement("p");
  text.className = "review-card-text";
  text.textContent = review.review;

  const date = document.createElement("time");
  date.className = "review-card-date";
  date.dateTime = review.created_at;
  const createdAt = new Date(review.created_at);
  date.textContent = Number.isNaN(createdAt.getTime())
    ? ""
    : createdAt.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

  heading.append(name, stars);
  card.append(heading, text, date);
  return card;
}

function isReview(review) {
  return review &&
    typeof review.name === "string" &&
    Number.isInteger(review.rating) &&
    review.rating >= 1 &&
    review.rating <= 5 &&
    typeof review.review === "string" &&
    typeof review.created_at === "string" &&
    !Number.isNaN(new Date(review.created_at).getTime());
}

function reviewRequestErrorMessage(status) {
  if (status === 401 || status === 403) {
    return "Supabase rejected the request. Check the project URL, public anon key, and reviews table permissions.";
  }
  if (status === 404) {
    return "The reviews table was not found. Run supabase-reviews.sql in your Supabase project.";
  }
  if (status === 400) {
    return "Supabase rejected the review data. Check the table setup and try again.";
  }
  return "Supabase returned an error (HTTP " + status + "). Please try again later.";
}

async function loadReviews() {
  if (!reviewsAreConfigured()) {
    reviewListNote.textContent = "Reviews are not configured yet. Add your Supabase project URL and public anon key in script.js.";
    return;
  }

  try {
    const response = await fetch(
      SUPABASE_URL.replace(/\/$/, "") +
      "/rest/v1/reviews?select=id,name,rating,review,created_at&status=eq.approved&order=created_at.desc&limit=50",
      {
        headers: reviewRequestHeaders(),
        cache: "no-store"
      }
    );

    if (!response.ok) throw new Error(reviewRequestErrorMessage(response.status));

    const reviews = await response.json();
    if (!Array.isArray(reviews) || !reviews.every(isReview)) {
      throw new Error("Supabase returned reviews in an unexpected format.");
    }
    reviewList.replaceChildren(...reviews.map(makeReviewCard));
    reviewListNote.textContent = reviews.length === 50
      ? "Showing the 50 latest client reviews."
      : reviews.length
        ? reviews.length + (reviews.length === 1 ? " client review" : " client reviews")
        : "No published reviews yet. Be the first to share your experience.";
  } catch (error) {
    console.error("Could not load client reviews.", error);
    reviewListNote.textContent = error instanceof TypeError
      ? "Could not reach Supabase. Check your connection and project URL, then try again."
      : error.message || "Could not load client reviews right now. Please try again later.";
  }
}

reviewForm.addEventListener("submit", async e => {
  e.preventDefault();

  if (!reviewForm.reportValidity()) return;

  const data = new FormData(reviewForm);
  const name = data.get("name").trim();
  const reviewText = data.get("review").trim();
  if (!name || !reviewText) {
    setReviewNote("Please enter your name and review. Whitespace alone doesn't count.", "error");
    return;
  }

  if (!reviewsAreConfigured()) {
    setReviewNote("Reviews are not configured yet. Add your Supabase project URL and public anon key in script.js.", "error");
    return;
  }

  const submitButton = reviewForm.querySelector('button[type="submit"]');
  if (submitButton.disabled) return;
  submitButton.disabled = true;
  setReviewNote("Sending your review...", "");

  try {
    const response = await fetch(SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/reviews", {
      method: "POST",
      headers: {
        ...reviewRequestHeaders(),
        "Content-Type": "application/json",
        Prefer: "return=minimal"
      },
      body: JSON.stringify({
        name,
        rating: Number(data.get("rating")),
        review: reviewText
      })
    });

    if (!response.ok) throw new Error(reviewRequestErrorMessage(response.status));

    reviewForm.reset();
    ratingChoices.forEach(choice => choice.classList.remove("is-selected"));
    setReviewNote("Thank you! Your review was sent and will appear after approval.", "ok");
  } catch (error) {
    console.error("Could not submit client review.", error);
    setReviewNote(error instanceof TypeError
      ? "We couldn't reach Supabase. Check your connection and try again."
      : error.message || "We couldn't send your review. Please try again later.", "error");
  } finally {
    submitButton.disabled = false;
  }
});

loadReviews();

/* ---------- Contact method tabs ---------- */
const contactTabs = [...document.querySelectorAll("[data-contact-tab]")];
const contactPanels = [...document.querySelectorAll("[data-contact-panel]")];

function activateContactTab(tab) {
  const method = tab.dataset.contactTab;

  contactTabs.forEach(item => {
    const active = item === tab;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
  });

  contactPanels.forEach(panel => {
    const active = panel.dataset.contactPanel === method;
    panel.classList.toggle("active", active);
    panel.hidden = !active;
  });
}

activateContactTab(contactTabs.find(tab => tab.getAttribute("aria-selected") === "true") || contactTabs[0]);

contactTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    activateContactTab(tab);
  });

  tab.addEventListener("keydown", event => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % contactTabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + contactTabs.length) % contactTabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = contactTabs.length - 1;
    else return;

    event.preventDefault();
    contactTabs[nextIndex].focus();
    activateContactTab(contactTabs[nextIndex]);
  });
});

const meetingLink = document.getElementById("schedule-meeting");
const calendarParams = new URLSearchParams({
  action: "TEMPLATE",
  text: "Project call with Amine Hamdani",
  details: "Discuss my project with Amine Hamdani. Please add a Google Meet link to this event."
});
meetingLink.href = "https://calendar.google.com/calendar/render?" + calendarParams.toString();

const whatsappLink = document.getElementById("whatsapp-link");
const whatsappNumber = PROFILE.whatsapp.replace(/\D/g, "");
whatsappLink.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent("Hello Amine, I'd like to discuss a project.");

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
