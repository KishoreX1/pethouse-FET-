/* ==========================================================
   PetHouse – script.js
   1. Data  2. Helpers  3. Header & nav  4. Reveal & parallax
   5. Catalog (filter, search, sort)  6. Modals & lightbox
   7. Adoption form  8. Init
   ========================================================== */
"use strict";

/* ---------- 1. DATA ---------- */
// Photos come from Unsplash. To change a photo, replace its `photo` ID.
const IMG_BASE = "https://images.unsplash.com/";
const photoUrl = (id, width) => `${IMG_BASE}${id}?auto=format&fit=crop&w=${width}&q=80`;
const FALLBACK_IMG = "assets/images/placeholder.svg";

const pets = [
  {
    id: 1, name: "Buddy", type: "dog", breed: "Golden Retriever",
    ageLabel: "2 years", ageMonths: 24, gender: "Male", location: "Coimbatore", status: "Available",
    photo: "photo-1552053831-71594a27632d", position: "center 35%",
    personality: "A sunny, tail-wagging softie who loves fetch and belly rubs.",
    about: "Buddy greets everyone like an old friend. He is house-trained, great with children and happiest when he is by your side on a long walk.",
    traits: ["Friendly", "Playful", "Good with kids"], health: "Vaccinated"
  },
  {
    id: 2, name: "Max", type: "dog", breed: "Labrador Mix",
    ageLabel: "3 years", ageMonths: 36, gender: "Male", location: "Pollachi", status: "Available",
    photo: "photo-1587300003388-59208cc962cb", position: "center 30%",
    personality: "Gentle and loyal, always ready for an adventure.",
    about: "Max is calm indoors and full of energy outdoors. He knows basic commands and loves learning new tricks for treats.",
    traits: ["Loyal", "Energetic", "Trainable"], health: "Vaccinated"
  },
  {
    id: 3, name: "Daisy", type: "dog", breed: "Indian Spitz",
    ageLabel: "8 months", ageMonths: 8, gender: "Female", location: "Erode", status: "Pending",
    photo: "photo-1543466835-00a7907e9de1", position: "center 40%",
    personality: "A bouncy puppy with a big smile and endless curiosity.",
    about: "Daisy is still learning the ropes but picks things up fast. She will thrive with a family that has time for walks and training.",
    traits: ["Curious", "Cheerful", "Quick learner"], health: "Vaccinated"
  },
  {
    id: 4, name: "Luna", type: "cat", breed: "Siamese",
    ageLabel: "1 year", ageMonths: 12, gender: "Female", location: "Coimbatore", status: "Available",
    photo: "photo-1514888286974-6c03e2ca1dba", position: "center 30%",
    personality: "Elegant, chatty and always the queen of the sofa.",
    about: "Luna loves conversation and sunny window spots. She bonds closely with her people and enjoys gentle play with feather toys.",
    traits: ["Talkative", "Affectionate", "Indoor cat"], health: "Vaccinated"
  },
  {
    id: 5, name: "Oliver", type: "cat", breed: "Tabby",
    ageLabel: "4 years", ageMonths: 48, gender: "Male", location: "Tiruppur", status: "Available",
    photo: "photo-1518791841217-8f162f1e1131", position: "center 35%",
    personality: "Laid-back, cuddly and a champion napper.",
    about: "Oliver is a calm companion who loves lap time and quiet evenings. He gets along well with other cats and mellow dogs.",
    traits: ["Calm", "Cuddly", "Gets along with pets"], health: "Vaccinated & neutered"
  },
  {
    id: 6, name: "Mittens", type: "cat", breed: "Domestic Shorthair",
    ageLabel: "6 months", ageMonths: 6, gender: "Female", location: "Pollachi", status: "Available",
    photo: "photo-1573865526739-10659fec78a5", position: "center 40%",
    personality: "A playful kitten who chases anything that moves.",
    about: "Mittens is a bundle of energy who loves pouncing on toys. She is litter-trained and ready to fill a home with fun.",
    traits: ["Playful", "Curious", "Litter-trained"], health: "Vaccinated"
  },
  {
    id: 7, name: "Clover", type: "rabbit", breed: "Holland Lop",
    ageLabel: "1 year", ageMonths: 12, gender: "Female", location: "Coimbatore", status: "Available",
    photo: "photo-1585110396000-c9ffd4e4b308", position: "center 45%",
    personality: "Sweet, gentle and obsessed with fresh carrots.",
    about: "Clover enjoys supervised time to hop around and loves being petted between the ears. She is perfect for a quiet, caring home.",
    traits: ["Gentle", "Quiet", "Loves veggies"], health: "Health checked"
  },
  {
    id: 8, name: "Biscuit", type: "rabbit", breed: "Mini Rex",
    ageLabel: "2 years", ageMonths: 24, gender: "Male", location: "Erode", status: "Available",
    photo: "photo-1415369629372-26f2fe60c467", position: "center 50%",
    personality: "Velvety soft and surprisingly adventurous.",
    about: "Biscuit loves exploring and doing happy little jumps called binkies. He settles in quickly with patient, gentle owners.",
    traits: ["Adventurous", "Soft coat", "Easy going"], health: "Health checked"
  },
  {
    id: 9, name: "Peanut", type: "hamster", breed: "Syrian Hamster",
    ageLabel: "5 months", ageMonths: 5, gender: "Male", location: "Tiruppur", status: "Available",
    photo: "photo-1425082661705-1834bfd09dca", position: "center 50%",
    personality: "Tiny, busy and full of personality.",
    about: "Peanut is most active in the evenings and loves his wheel and tunnels. He is easy to care for and ideal for first-time owners.",
    traits: ["Active at night", "Easy care", "Curious"], health: "Health checked"
  }
];

/* ---------- 2. HELPERS ---------- */
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const findPet = (id) => pets.find((pet) => pet.id === Number(id));
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const icon = (name) => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;

document.documentElement.classList.add("js");

// Replace any image that fails to load with the local placeholder
document.addEventListener("error", (event) => {
  const img = event.target;
  if (img.tagName === "IMG" && !img.dataset.fallbackUsed) {
    img.dataset.fallbackUsed = "true";
    img.src = FALLBACK_IMG;
  }
}, true);

/* ---------- 3. HEADER & NAVIGATION ---------- */
const header = $("#header");
const navToggle = $("#navToggle");
const navMenu = $("#navMenu");
const navLinks = $$(".nav__link");

function setMenu(open) {
  navMenu.classList.toggle("is-open", open);
  navToggle.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.classList.toggle("no-scroll", open);
}

function initNav() {
  navToggle.addEventListener("click", () => setMenu(!navMenu.classList.contains("is-open")));
  navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  // Subtle background change after scrolling
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Highlight the nav link of the section in view
  const sectionIds = ["home", "pets", "about", "how"];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((section) => spy.observe(section));
}

/* ---------- 4. REVEAL & PARALLAX ---------- */
function initReveal() {
  const items = $$("[data-reveal]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const delay = Number(el.dataset.delay || 0);
      el.style.setProperty("--reveal-delay", `${delay}ms`);
      el.classList.add("is-visible");
      observer.unobserve(el);
      // Once revealed, drop the attribute so hover transitions are not slowed down
      setTimeout(() => {
        el.removeAttribute("data-reveal");
        el.classList.remove("is-visible");
        el.style.removeProperty("--reveal-delay");
      }, delay + 900);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  items.forEach((item) => observer.observe(item));
}

function initParallax() {
  if (prefersReducedMotion) return;
  const layers = $$("[data-parallax]");
  const hero = $("#home");
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    if (y < hero.offsetHeight + 200) {
      layers.forEach((layer) => {
        const speed = Number(layer.dataset.parallax);
        layer.style.translate = `0 ${(y * speed).toFixed(1)}px`;
      });
    }
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
}

/* ---------- 5. CATALOG ---------- */
const state = { filter: "all", query: "", sort: "default" };
const grid = $("#petGrid");
const emptyState = $("#emptyState");
const resultCount = $("#resultCount");
const searchInput = $("#searchInput");
const sortSelect = $("#sortSelect");
const filterWrap = $("#filters");

function getVisiblePets() {
  const query = state.query.trim().toLowerCase();
  let list = pets.filter((pet) => {
    const matchesType = state.filter === "all" || pet.type === state.filter;
    const matchesQuery = !query || pet.name.toLowerCase().includes(query) || pet.breed.toLowerCase().includes(query);
    return matchesType && matchesQuery;
  });

  switch (state.sort) {
    case "name-asc": list = [...list].sort((a, b) => a.name.localeCompare(b.name)); break;
    case "name-desc": list = [...list].sort((a, b) => b.name.localeCompare(a.name)); break;
    case "age-asc": list = [...list].sort((a, b) => a.ageMonths - b.ageMonths); break;
    case "age-desc": list = [...list].sort((a, b) => b.ageMonths - a.ageMonths); break;
    default: break;
  }
  return list;
}

function petCardHTML(pet, index) {
  const statusClass = pet.status === "Available" ? "" : " badge--pending";
  return `
    <article class="pet-card" style="--i:${index}">
      <div class="pet-card__media">
        <img src="${photoUrl(pet.photo, 700)}" alt="${pet.name}, a ${pet.breed}" style="object-position:${pet.position}" loading="lazy" width="700" height="600">
        <span class="badge${statusClass}">${pet.status}</span>
      </div>
      <div class="pet-card__body">
        <div class="pet-card__top">
          <h3>${pet.name}</h3>
          <span class="gender gender--${pet.gender.toLowerCase()}">${pet.gender}</span>
        </div>
        <p class="pet-card__breed">${pet.breed}</p>
        <ul class="pet-card__meta">
          <li>${icon("paw")} ${pet.ageLabel}</li>
          <li>${icon("pin")} ${pet.location}</li>
        </ul>
        <p class="pet-card__desc">${pet.personality}</p>
        <button class="btn btn--dark btn--sm" type="button" data-open-pet="${pet.id}">Meet Me ${icon("arrow")}</button>
      </div>
    </article>`;
}

function renderCatalog() {
  const list = getVisiblePets();
  grid.innerHTML = list.map(petCardHTML).join("");
  emptyState.hidden = list.length > 0;
  grid.hidden = list.length === 0;
  resultCount.textContent = list.length
    ? `Showing ${list.length} of ${pets.length} pets`
    : "No pets to show";
}

// Fade out, update, fade in
let fadeTimer;
function updateCatalog() {
  clearTimeout(fadeTimer);
  if (prefersReducedMotion) {
    renderCatalog();
    return;
  }
  grid.classList.add("is-fading");
  fadeTimer = setTimeout(() => {
    renderCatalog();
    requestAnimationFrame(() => grid.classList.remove("is-fading"));
  }, 220);
}

function setFilter(value) {
  state.filter = value;
  $$(".chip", filterWrap).forEach((chip) => {
    const active = chip.dataset.filter === value;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
}

function initCatalog() {
  $$(".chip", filterWrap).forEach((chip) => chip.setAttribute("aria-pressed", String(chip.classList.contains("is-active"))));

  filterWrap.addEventListener("click", (event) => {
    const chip = event.target.closest(".chip");
    if (!chip) return;
    setFilter(chip.dataset.filter);
    updateCatalog();
  });

  let searchTimer;
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.query = searchInput.value;
      updateCatalog();
    }, 200);
  });

  sortSelect.addEventListener("change", () => {
    state.sort = sortSelect.value;
    updateCatalog();
  });

  $("#resetFilters").addEventListener("click", () => {
    state.query = "";
    state.sort = "default";
    searchInput.value = "";
    sortSelect.value = "default";
    setFilter("all");
    updateCatalog();
  });

  // Jump from the "Find Your Companion" style links should always show everything
  renderCatalog();
}

/* ---------- 6. MODALS & LIGHTBOX ---------- */
const petModal = $("#petModal");
const confirmModal = $("#confirmModal");
const lightbox = $("#lightbox");
let lastFocused = null;

function openOverlay(overlay) {
  lastFocused = document.activeElement;
  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  const closeBtn = $("[data-close]", overlay);
  if (closeBtn) setTimeout(() => closeBtn.focus({ preventScroll: true }), 50);
}

function closeOverlay(overlay) {
  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden", "true");
  if (!$(".modal.is-open, .lightbox.is-open") && !navMenu.classList.contains("is-open")) {
    document.body.classList.remove("no-scroll");
  }
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus({ preventScroll: true });
}

function openPetModal(id) {
  const pet = findPet(id);
  if (!pet) return;
  const statusClass = pet.status === "Available" ? "" : " badge--pending";
  $("#modalContent").innerHTML = `
    <div class="pet-detail">
      <div class="pet-detail__media">
        <img src="${photoUrl(pet.photo, 1000)}" alt="${pet.name}, a ${pet.breed}" style="object-position:${pet.position}">
      </div>
      <div class="pet-detail__info">
        <span class="badge${statusClass}">${pet.status}</span>
        <h2 id="modalPetName">${pet.name}</h2>
        <p class="pet-detail__breed">${pet.breed}</p>
        <ul class="pet-detail__facts">
          <li><span>Age</span><strong>${pet.ageLabel}</strong></li>
          <li><span>Gender</span><strong>${pet.gender}</strong></li>
          <li><span>Location</span><strong>${pet.location}</strong></li>
          <li><span>Health</span><strong>${pet.health}</strong></li>
        </ul>
        <p class="pet-detail__about">${pet.about}</p>
        <div class="pet-detail__tags">${pet.traits.map((trait) => `<span class="tag">${trait}</span>`).join("")}</div>
        <button class="btn btn--dark btn--lg" type="button" data-adopt-pet="${pet.id}">Adopt ${pet.name} ${icon("arrow")}</button>
      </div>
    </div>`;
  openOverlay(petModal);
}

function initModals() {
  // Open pet modal from any [data-open-pet] button (cards and hero card)
  document.addEventListener("click", (event) => {
    const openBtn = event.target.closest("[data-open-pet]");
    if (openBtn) {
      openPetModal(openBtn.dataset.openPet);
      return;
    }

    // "Adopt" button inside the pet modal: close it and jump to the form
    const adoptBtn = event.target.closest("[data-adopt-pet]");
    if (adoptBtn) {
      petSelect.value = adoptBtn.dataset.adoptPet;
      clearError(petSelect);
      closeOverlay(petModal);
      lastFocused = null;
      $("#adopt").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      setTimeout(() => petSelect.focus({ preventScroll: true }), 600);
      return;
    }

    // Close buttons and backdrops
    const closer = event.target.closest("[data-close]");
    if (closer) {
      const overlay = closer.closest(".modal, .lightbox");
      if (overlay) closeOverlay(overlay);
    }
  });

  // Click on the dark area around the lightbox image closes it
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeOverlay(lightbox);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const open = $(".modal.is-open, .lightbox.is-open");
    if (open) closeOverlay(open);
    else if (navMenu.classList.contains("is-open")) setMenu(false);
  });

  // Gallery lightbox
  $$(".gallery__item").forEach((item) => {
    item.addEventListener("click", () => {
      const img = $("img", item);
      const lightboxImg = $("#lightboxImg");
      lightboxImg.src = item.dataset.full;
      lightboxImg.alt = img ? img.alt : "";
      $("#lightboxCaption").textContent = item.dataset.caption || "";
      openOverlay(lightbox);
    });
  });
}

/* ---------- 7. ADOPTION FORM ---------- */
const form = $("#adoptForm");
const petSelect = $("#petSelect");

function populatePetSelect() {
  pets.forEach((pet) => {
    const option = document.createElement("option");
    option.value = pet.id;
    option.textContent = `${pet.name} (${pet.breed})`;
    petSelect.appendChild(option);
  });
}

function showError(field, message) {
  const name = field.name || field.id;
  const box = $(`[data-error-for="${name}"]`, form);
  if (box) box.textContent = message;
  if (field.type !== "radio") {
    field.classList.add("is-invalid");
    field.setAttribute("aria-invalid", "true");
  }
}

function clearError(field) {
  const name = field.name || field.id;
  const box = $(`[data-error-for="${name}"]`, form);
  if (box) box.textContent = "";
  field.classList.remove("is-invalid");
  field.removeAttribute("aria-invalid");
}

const validators = {
  fullName: (value) => {
    if (!value.trim()) return "Please enter your full name.";
    if (value.trim().length < 2 || !/^[A-Za-z][A-Za-z .'-]*$/.test(value.trim())) return "Use letters only (at least 2 characters).";
    return "";
  },
  email: (value) => {
    if (!value.trim()) return "Please enter your email address.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())) return "Enter a valid email, like name@example.com.";
    return "";
  },
  phone: (value) => {
    if (!value.trim()) return "Please enter your phone number.";
    const digits = value.replace(/[\s()+-]/g, "");
    if (!/^\d{7,15}$/.test(digits)) return "Enter a valid phone number (7 to 15 digits).";
    return "";
  },
  petSelect: (value) => (value ? "" : "Please choose the pet you'd like to adopt."),
  living: (value) => (value ? "" : "Please select your living situation."),
  reason: (value) => {
    if (!value.trim()) return "Please tell us why you want to adopt.";
    if (value.trim().length < 20) return "Please write at least 20 characters so we can know you better.";
    return "";
  }
};

function validateForm() {
  let firstInvalid = null;

  Object.keys(validators).forEach((name) => {
    const field = form.elements[name];
    const message = validators[name](field.value);
    if (message) {
      showError(field, message);
      if (!firstInvalid) firstInvalid = field;
    } else {
      clearError(field);
    }
  });

  const chosen = form.querySelector('input[name="experience"]:checked');
  const radios = $$('input[name="experience"]', form);
  if (!chosen) {
    showError(radios[0], "Please tell us if you've owned a pet before.");
    if (!firstInvalid) firstInvalid = radios[0];
  } else {
    clearError(radios[0]);
  }

  return firstInvalid;
}

function initForm() {
  populatePetSelect();

  // Clear an error as soon as the user fixes the field
  form.addEventListener("input", (event) => {
    const field = event.target;
    if (field.name === "experience" || !validators[field.name]) {
      if (field.name === "experience") clearError(field);
      return;
    }
    if (field.classList.contains("is-invalid") && !validators[field.name](field.value)) clearError(field);
  });

  form.addEventListener("change", (event) => {
    const field = event.target;
    if (field.name === "experience") clearError(field);
    else if (validators[field.name] && !validators[field.name](field.value)) clearError(field);
  });

  // Validate a field when the user leaves it
  form.addEventListener("focusout", (event) => {
    const field = event.target;
    if (!validators[field.name] || field.type === "radio") return;
    if (field.value === "" && !field.classList.contains("is-invalid")) return;
    const message = validators[field.name](field.value);
    if (message) showError(field, message);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const firstInvalid = validateForm();
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const pet = findPet(petSelect.value);
    $("#confirmPetName").textContent = pet ? pet.name : "your new friend";
    $("#confirmName").textContent = form.elements.fullName.value.trim().split(" ")[0];
    form.reset();
    // Nothing is sent anywhere: the data stays in this browser tab.
    openOverlay(confirmModal);
  });
}

/* ---------- 8. INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  initNav();
  initCatalog();
  initModals();
  initForm();
  initReveal();
  initParallax();
}); 
