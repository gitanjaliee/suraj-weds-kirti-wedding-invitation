
/* =========================================
   WEDDING COUNTDOWN
========================================= */

const weddingDate = new Date("December 9, 2026 18:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const difference = weddingDate - now;

    const days = document.getElementById("days");
    const hours = document.getElementById("hours");
    const minutes = document.getElementById("minutes");
    const seconds = document.getElementById("seconds");

    if (!days || !hours || !minutes || !seconds) return;

    if (difference <= 0) {
        days.textContent = "00";
        hours.textContent = "00";
        minutes.textContent = "00";
        seconds.textContent = "00";
        return;
    }

    days.textContent = String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(2, "0");
    hours.textContent = String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(2, "0");
    minutes.textContent = String(Math.floor((difference / (1000 * 60)) % 60)).padStart(2, "0");
    seconds.textContent = String(Math.floor((difference / 1000) % 60)).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("active");
        menuBtn.textContent = navLinks.classList.contains("active") ? "×" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuBtn.textContent = "☰";
        });
    });
}


/* =========================================
   EVENT DETAILS
========================================= */

const eventData = {
    paritran: {
        title: "Paritran Path",
        date: "Tuesday, 08 December 2026 · 12:00 PM",
        description: "A prayerful beginning with the blessings of Lord Buddha, our elders and family."
    },

    haldi: {
        title: "Haldi",
        date: "Tuesday, 08 December 2026 · 05:00 PM",
        description: "A joyful family celebration filled with laughter, blessings and happiness."
    },

    baraat: {
        title: "Baraat",
        date: "Wednesday, 09 December 2026 · 04:00 PM",
        description: "Join the Meshram family for the baraat and celebrate the groom's wedding procession."
    },

    wedding: {
        title: "Wedding Ceremony & Dinner",
        date: "Wednesday, 09 December 2026 · 07:00 PM onwards",
        description: "The wedding celebration at Arora Bhavan, South Tukoganj, Indore. Dinner follows as both families come together."
    },

    pheras: {
        title: "Pheras",
        date: "Wednesday, 09 December 2026 · 10:00 PM",
        description: "Witness the sacred vows as Suraj and Kirti begin their new journey together."
    }
};


/* =========================================
   EVENT MODAL
========================================= */

const eventModal = document.getElementById("eventModal");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalDescription = document.getElementById("modalDescription");
const modalClose = document.getElementById("modalClose");
const modalOk = document.getElementById("modalOk");
const eventButtons = document.querySelectorAll(".event-btn");

function closeEventModal() {
    if (!eventModal) return;

    eventModal.classList.remove("active");
    eventModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

eventButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const event = eventData[this.dataset.event];

        if (!event || !eventModal) return;

        modalTitle.textContent = event.title;
        modalDate.textContent = event.date;
        modalDescription.textContent = event.description;

        eventModal.classList.add("active");
        eventModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    });
});

if (modalClose) modalClose.addEventListener("click", closeEventModal);
if (modalOk) modalOk.addEventListener("click", closeEventModal);


/* =========================================
   VENUE DETAILS
========================================= */

const venueInfoBtn = document.getElementById("venueInfoBtn");

if (venueInfoBtn) {
    venueInfoBtn.addEventListener("click", function () {
        if (!eventModal) return;

        modalTitle.textContent = "Arora Bhavan";
        modalDate.textContent = "South Tukoganj · Indore (M.P.)";

        modalDescription.textContent =
            "Arora Bhavan is the wedding venue for the ceremony and dinner on Wednesday, 09 December 2026, from 07:00 PM onwards.";

        eventModal.classList.add("active");
        eventModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    });
}


/* =========================================
   PHOTO GALLERY
========================================= */

const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("galleryLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentImageIndex = 0;
let previousBodyOverflow = "";

const galleryImages = Array.from(galleryItems)
    .map(function (item) {
        const image = item.querySelector("img");
        return image ? image.src : "";
    })
    .filter(Boolean);

function openLightbox(index) {
    if (!lightbox || !lightboxImage || galleryImages.length === 0) return;

    currentImageIndex = (index + galleryImages.length) % galleryImages.length;

    previousBodyOverflow = document.body.style.overflow;

    showGalleryImage();

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (lightboxClose) lightboxClose.focus();
}

function showGalleryImage() {
    if (!lightboxImage || galleryImages.length === 0) return;

    lightboxImage.src = galleryImages[currentImageIndex];
    lightboxImage.alt = "Wedding gallery photo " + (currentImageIndex + 1);

    if (lightboxCounter) {
        lightboxCounter.textContent =
            (currentImageIndex + 1) + " / " + galleryImages.length;
    }
}

function nextGalleryImage() {
    if (!galleryImages.length) return;

    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    showGalleryImage();
}

function previousGalleryImage() {
    if (!galleryImages.length) return;

    currentImageIndex =
        (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;

    showGalleryImage();
}

function closeLightbox() {
    if (!lightbox) return;

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");

    if (lightboxImage) lightboxImage.src = "";

    document.body.style.overflow = previousBodyOverflow;

    if (galleryItems[currentImageIndex]) {
        galleryItems[currentImageIndex].focus();
    }
}

galleryItems.forEach(function (item, index) {
    item.addEventListener("click", function () {
        openLightbox(index);
    });
});

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxNext) lightboxNext.addEventListener("click", nextGalleryImage);
if (lightboxPrev) lightboxPrev.addEventListener("click", previousGalleryImage);

if (lightbox) {
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });
}


/* =========================================
   KEYBOARD NAVIGATION
========================================= */

document.addEventListener("keydown", function (event) {
    if (lightbox && lightbox.classList.contains("active")) {
        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowRight") nextGalleryImage();
        if (event.key === "ArrowLeft") previousGalleryImage();

        return;
    }

    if (
        event.key === "Escape" &&
        eventModal &&
        eventModal.classList.contains("active")
    ) {
        closeEventModal();
    }
});

if (eventModal) {
    eventModal.addEventListener("click", function (event) {
        if (event.target === eventModal) {
            closeEventModal();
        }
    });
}
