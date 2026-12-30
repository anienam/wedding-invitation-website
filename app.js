const preloader = document.getElementById("preloader");
if (preloader) {
  window.setTimeout(() => preloader.classList.add("is-hidden"), 120);
  window.setTimeout(() => preloader.remove(), 420);
}

document.addEventListener("DOMContentLoaded", () => {
  const calendarLink = document.getElementById("calendar-link");
  const calendarEvent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Maro & Anienam//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:maro-anienam-wedding-20270717@local",
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
    "DTSTART:20270717T100000Z",
    "DTEND:20270717T140000Z",
    "SUMMARY:Maro & Anienam Wedding",
    "LOCATION:Treasure Baptist Church\\, Asaba",
    "DESCRIPTION:White wedding and reception at Treasure Baptist Church\\, Asaba.",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
  const calendarUrl = URL.createObjectURL(
    new Blob([calendarEvent], { type: "text/calendar;charset=utf-8" }),
  );
  calendarLink.href = calendarUrl;
  window.addEventListener("pagehide", (event) => {
    if (!event.persisted) URL.revokeObjectURL(calendarUrl);
  });

  document.querySelectorAll("[data-carousel-track]").forEach((carousel) => {
    const progress = carousel.nextElementSibling;
    const progressThumb = progress.querySelector("span");
    let updateScheduled = false;

    function updateProgress() {
      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      const maxOffset = progress.clientWidth - progressThumb.clientWidth;
      const ratio =
        maxScroll > 0
          ? Math.min(1, Math.max(0, carousel.scrollLeft / maxScroll))
          : 0;

      progress.classList.toggle("is-scrollable", maxScroll > 0);
      progressThumb.style.setProperty(
        "--progress-offset",
        `${Math.max(0, maxOffset) * ratio}px`,
      );
    }

    carousel.addEventListener(
      "scroll",
      () => {
        if (updateScheduled) return;
        updateScheduled = true;
        requestAnimationFrame(() => {
          updateScheduled = false;
          updateProgress();
        });
      },
      { passive: true },
    );
    window.addEventListener("resize", updateProgress);
    updateProgress();
  });

  // 1. Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIcon = document.getElementById("menu-icon");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
    if (mobileMenu.classList.contains("hidden")) {
      menuIcon.classList.remove("fa-xmark");
      menuIcon.classList.add("fa-bars");
    } else {
      menuIcon.classList.remove("fa-bars");
      menuIcon.classList.add("fa-xmark");
    }
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      menuIcon.classList.remove("fa-xmark");
      menuIcon.classList.add("fa-bars");
    });
  });

  // Sticky Navbar Shadow on Scroll
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("shadow-sm", "border-gold/20");
      navbar.classList.remove("border-transparent");
    } else {
      navbar.classList.remove("shadow-sm", "border-gold/20");
      navbar.classList.add("border-transparent");
    }
  });

  // 2. Live Countdown Timer (Target: July 17, 2027 11:00:00 WAT)
  const weddingDate = new Date("July 17, 2027 11:00:00").getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
      document.getElementById("days").textContent = "00";
      document.getElementById("hours").textContent = "00";
      document.getElementById("minutes").textContent = "00";
      document.getElementById("seconds").textContent = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(
      2,
      "0",
    );
    document.getElementById("minutes").textContent = String(minutes).padStart(
      2,
      "0",
    );
    document.getElementById("seconds").textContent = String(seconds).padStart(
      2,
      "0",
    );
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 3. Scroll Reveal Animation (Intersection Observer)
  const reveals = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  reveals.forEach((el) => revealObserver.observe(el));

  // 4. Lightbox Gallery Logic
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const galleryItems = document.querySelectorAll(".gallery-item");

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      lightboxImg.src = item.getAttribute("data-src");
      lightboxCaption.textContent = item.getAttribute("data-caption");
      lightbox.classList.remove("hidden-lightbox");
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    lightbox.classList.add("hidden-lightbox");
    document.body.style.overflow = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.classList.contains("hidden-lightbox")) {
      closeLightbox();
    }
  });

  // 5. Interactive RSVP Form Handling
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpSuccess = document.getElementById("rsvp-success");
  const rsvpSuccessText = document.getElementById("rsvp-success-text");
  const rsvpReset = document.getElementById("rsvp-reset");
  const rsvpKeepsakeName = document.getElementById("rsvp-keepsake-name");
  const rsvpKeepsakeMessage = document.getElementById(
    "rsvp-keepsake-message",
  );
  const rsvpKeepsakePrint = document.getElementById("rsvp-keepsake-print");

  rsvpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fullName").value.trim();
    const attendance = document.getElementById("attendance").value;
    const guests = document.getElementById("guests").value;

    if (attendance === "accept") {
      rsvpSuccessText.textContent = `Dearest ${name}, we are thrilled that you will be joining us! We have reserved ${guests} seat(s) for you. We can't wait to celebrate together in Lagos.`;
      rsvpKeepsakeMessage.textContent = `We are delighted to welcome you and have reserved ${guests} guest${guests === "1" ? "" : "s"} in your honour.`;
    } else {
      rsvpSuccessText.textContent = `Dearest ${name}, thank you for letting us know. We will miss having you there, and we deeply appreciate your love and well wishes.`;
      rsvpKeepsakeMessage.textContent =
        "Though we will miss you on the day, your love and well wishes mean so much to us.";
    }

    rsvpKeepsakeName.textContent = name;
    rsvpForm.classList.add("hidden");
    rsvpSuccess.classList.remove("hidden");
    showToast("RSVP received with gratitude!");
  });

  rsvpKeepsakePrint.addEventListener("click", () => {
    const clearPrintMode = () =>
      document.body.classList.remove("printing-keepsake");
    document.body.classList.add("printing-keepsake");
    window.addEventListener("afterprint", clearPrintMode, { once: true });
    window.setTimeout(clearPrintMode, 1000);
    window.print();
  });

  rsvpReset.addEventListener("click", () => {
    rsvpSuccess.classList.add("hidden");
    rsvpForm.classList.remove("hidden");
  });
});

// 6. Clipboard Copy & Toast Notification Helper
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toast");
  const toastMsg = document.getElementById("toast-message");
  toastMsg.textContent = message;
  toast.classList.remove("toast-hidden");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add("toast-hidden");
  }, 3000);
}

function copyText(text, successMessage) {
  const tempInput = document.createElement("textarea");
  tempInput.value = text;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand("copy");
    showToast(successMessage || "Copied to clipboard!");
  } catch (err) {
    showToast("Could not copy automatically. Please copy manually.");
  }
  document.body.removeChild(tempInput);
}
