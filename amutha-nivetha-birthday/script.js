const updateCountdown = () => {
  const now = new Date();
  const countdownEl = document.querySelector(".countdown");
  const mode = countdownEl?.dataset?.mode || "to-birthday";

  let diff = 0;

  if (mode === "since-birth") {
    const birth = new Date("2003-03-18T00:00:00");
    diff = Math.max(0, now - birth);
  } else {
    const currentYear = now.getFullYear();
    const target = new Date(`${currentYear}-03-18T00:00:00`);
    if (now > target) {
      target.setFullYear(currentYear + 1);
    }
    diff = Math.max(0, target - now);
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const map = {
    days,
    hours,
    minutes,
    seconds,
  };

  Object.entries(map).forEach(([key, value]) => {
    const el = document.getElementById(key);
    if (el) {
      el.textContent = String(value).padStart(2, "0");
    }
  });
};

updateCountdown();
setInterval(updateCountdown, 1000);

const confettiButton = document.querySelector(".confetti-btn");
if (confettiButton) {
  confettiButton.addEventListener("click", () => {
    confettiButton.classList.remove("burst");
    void confettiButton.offsetWidth;
    confettiButton.classList.add("burst");
  });
}

const wishForm = document.querySelector(".wish-form");
if (wishForm) {
  const submitButton = wishForm.querySelector("button");
  wishForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const endpoint = wishForm.dataset.endpoint;
    if (!endpoint) {
      return;
    }
    const nameInput = wishForm.querySelector('input[name="name"]');
    const wishInput = wishForm.querySelector('textarea[name="wish"]');
    const payload = {
      name: nameInput ? nameInput.value.trim() : "",
      wish: wishInput ? wishInput.value.trim() : "",
    };
    if (!payload.name && !payload.wish) {
      return;
    }
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }
    try {
      const body = new URLSearchParams(payload);
      await fetch(endpoint, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body,
      });
      if (nameInput) {
        nameInput.value = "";
      }
      if (wishInput) {
        wishInput.value = "";
      }
      if (submitButton) {
        submitButton.textContent = "Sent!";
      }
    } catch (error) {
      if (submitButton) {
        submitButton.textContent = "Try again";
      }
    } finally {
      setTimeout(() => {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = "Add Wish";
        }
      }, 1200);
    }
  });
}

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxClose = document.querySelector(".lightbox-close");
const prevButton = document.querySelector(".lightbox-nav.prev");
const nextButton = document.querySelector(".lightbox-nav.next");
const galleryLinks = Array.from(document.querySelectorAll(".mosaic-link"));

if (lightbox && lightboxImage && galleryLinks.length > 0) {
  let currentIndex = 0;

  const openLightbox = (index) => {
    const link = galleryLinks[index];
    if (!link) {
      return;
    }
    const href = link.getAttribute("href");
    if (!href) {
      return;
    }
    currentIndex = index;
    lightboxImage.src = href;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.removeAttribute("src");
  };

  const showNext = () => {
    const nextIndex = (currentIndex + 1) % galleryLinks.length;
    openLightbox(nextIndex);
  };

  const showPrev = () => {
    const prevIndex =
      (currentIndex - 1 + galleryLinks.length) % galleryLinks.length;
    openLightbox(prevIndex);
  };

  galleryLinks.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openLightbox(index);
    });
  });

  lightbox.addEventListener("click", closeLightbox);
  lightboxImage.addEventListener("click", showNext);

  if (nextButton) {
    nextButton.addEventListener("click", (event) => {
      event.stopPropagation();
      showNext();
    });
  }

  if (prevButton) {
    prevButton.addEventListener("click", (event) => {
      event.stopPropagation();
      showPrev();
    });
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", (event) => {
      event.stopPropagation();
      closeLightbox();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) {
      return;
    }
    if (event.key === "Escape") {
      closeLightbox();
    }
    if (event.key === "ArrowRight") {
      showNext();
    }
    if (event.key === "ArrowLeft") {
      showPrev();
    }
  });
}
