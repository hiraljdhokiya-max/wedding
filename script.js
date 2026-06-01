/* ==========================================================================
   PREMIUM WEDDING INVITATION CONTROLLER (script.js)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // --- DOM Elements ---
  const envelopeContainer = document.getElementById("envelope-container");
  const waxSeal = document.getElementById("wax-seal");
  const envelopeScreen = document.getElementById("envelope-screen");
  const mainSite = document.getElementById("main-site");
  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");
  const musicOnIcon = document.getElementById("music-on-icon");
  const musicOffIcon = document.getElementById("music-off-icon");
  const musicIndicator = document.getElementById("music-indicator");
  
  const siteHeader = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  const particlesContainer = document.getElementById("particles-container");

  // ==========================================================================
  // 1. INTERACTIVE ENVELOPE REVEAL HANDLERS
  // ==========================================================================
  const openInvitation = () => {
    if (envelopeContainer.classList.contains("open")) return;
    
    // Play sound effects & launch background instrumental music
    try {
      bgMusic.volume = 0.45;
      bgMusic.play().then(() => {
        musicIndicator.style.display = "flex";
      }).catch(err => {
        console.log("Audio play postponed due to browser restrictions: ", err);
      });
    } catch(e) {
      console.log("Music play blocked: ", e);
    }

    // Trigger Flap & slide card out animations
    envelopeContainer.classList.add("open");

    // Smoothly fade out screen overlay and transition main site details
    setTimeout(() => {
      envelopeScreen.classList.add("opened");
      mainSite.classList.add("active");
      
      // Spawn elegant falling particles (gold petals / glitters)
      createFallingParticles();
    }, 2200);
  };

  if (waxSeal) waxSeal.addEventListener("click", openInvitation);
  if (envelopeContainer) envelopeContainer.addEventListener("click", openInvitation);


  // ==========================================================================
  // 2. BACKGROUND MUSIC CONTROLS
  // ==========================================================================
  musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
      bgMusic.play();
      musicOnIcon.style.display = "block";
      musicOffIcon.style.display = "none";
      musicIndicator.style.display = "flex";
    } else {
      bgMusic.pause();
      musicOnIcon.style.display = "none";
      musicOffIcon.style.display = "block";
      musicIndicator.style.display = "none";
    }
  });


  // ==========================================================================
  // 3. RESPONSIVE SCROLL NAV & COMPACT HEADER
  // ==========================================================================
  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
    }
  });

  // Mobile Navigation Slide-out Drawer
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    menuToggle.classList.toggle("active");
  });

  // Close Mobile Drawer when clicking links
  document.querySelectorAll("#nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      menuToggle.classList.remove("active");
    });
  });


  // ==========================================================================
  // 4. LIVE WEDDING COUNTDOWN TIMER
  // ==========================================================================
  const targetDate = new Date("November 25, 2026 16:00:00").getTime();

  const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      document.querySelector(".countdown-container").innerHTML = `
        <div class="countdown-box" style="width: 100%; border-color: var(--gold-primary);">
          <span class="countdown-num" style="font-size: 2rem;">Pooja & Gaurav are Married!</span>
        </div>
      `;
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = String(days).padStart(2, '0');
    document.getElementById("hours").innerText = String(hours).padStart(2, '0');
    document.getElementById("minutes").innerText = String(minutes).padStart(2, '0');
    document.getElementById("seconds").innerText = String(seconds).padStart(2, '0');
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);


  // ==========================================================================
  // 5. GOLD GLITTER & CONFETTI FLOATING PARTICLES
  // ==========================================================================
  const createFallingParticles = () => {
    const particleCount = 45;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.classList.add("particle");

      // Randomize sizes, positions, durations, delays, and opacities
      const size = Math.random() * 8 + 4; // 4px to 12px
      const left = Math.random() * 100; // 0% to 100%
      const duration = Math.random() * 6 + 6; // 6s to 12s
      const delay = Math.random() * 8; // 0s to 8s
      const opacity = Math.random() * 0.5 + 0.3;

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${left}%`;
      particle.style.animationDuration = `${duration}s`;
      particle.style.animationDelay = `${delay}s`;
      particle.style.opacity = opacity;

      // Color variances in gold spectrum
      const hue = Math.random() * 15 + 35; // golden hues (35 - 50)
      particle.style.background = `radial-gradient(circle, hsl(${hue}, 80%, 75%) 0%, hsl(${hue - 10}, 75%, 45%) 100%)`;

      particlesContainer.appendChild(particle);
    }
  };


  // ==========================================================================
  // 6. PHOTO GALLERY LIGHTBOX VIEW
  // ==========================================================================
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
      const fullImgUrl = item.getAttribute("data-img");
      lightboxImg.src = fullImgUrl;
      lightbox.classList.add("active");
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove("active");
    setTimeout(() => { lightboxImg.src = ""; }, 300); // clear source on fadeout
  };

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });


  // ==========================================================================
  // 7. CALENDAR ADDITION WIDGETS
  // ==========================================================================
  const calendarModal = document.getElementById("calendar-modal");
  const googleCalLink = document.getElementById("google-cal-link");
  const icsCalLink = document.getElementById("ics-cal-link");

  document.querySelectorAll(".btn-calendar").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const title = btn.getAttribute("data-title");
      const startIso = btn.getAttribute("data-date");
      const venue = btn.getAttribute("data-venue");

      // Format ISO Date to Calendar compatible
      const startDateStr = startIso;
      const endHour = parseInt(startIso.substring(9, 11)) + 4; // Assume a 4 hour function duration
      const endDateStr = startIso.substring(0, 9) + String(endHour).padStart(2, '0') + startIso.substring(11);

      // Google Calendar API Link
      const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startDateStr}/${endDateStr}&details=${encodeURIComponent("We look forward to celebrating with you!")}&location=${encodeURIComponent(venue)}&sf=true&output=xml`;
      googleCalLink.href = googleUrl;

      // ICS File creation
      const icsTemplate = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nSUMMARY:${title}\r\nDTSTART:${startDateStr}\r\nDTEND:${endDateStr}\r\nLOCATION:${venue}\r\nDESCRIPTION:We look forward to celebrating with you!\r\nEND:VEVENT\r\nEND:VCALENDAR`;
      const blob = new Blob([icsTemplate], { type: "text/calendar;charset=utf-8" });
      icsCalLink.href = URL.createObjectURL(blob);
      icsCalLink.download = `${title.replace(/\s+/g, "_")}.ics`;

      calendarModal.classList.add("active");
    });
  });


  // ==========================================================================
  // 8. INTERACTIVE RSVP FORM STATE & SUBMIT
  // ==========================================================================
  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpModal = document.getElementById("rsvp-modal");
  const rsvpModalMsg = document.getElementById("rsvp-modal-msg");

  rsvpForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("guest-name").value.trim();
    const email = document.getElementById("guest-email").value.trim();
    const phone = document.getElementById("guest-phone").value.trim();
    const guests = document.getElementById("guest-count").value;
    const meals = document.getElementById("guest-meals").value;
    const attending = document.querySelector('input[name="attendance"]:checked').value;
    const message = document.getElementById("guest-wishes").value.trim();

    const rsvpData = { name, email, phone, guests, meals, attending, message, timestamp: new Date().toISOString() };

    // Store in LocalStorage to demonstrate state retention
    const currentRsvps = JSON.parse(localStorage.getItem("wedding_rsvps") || "[]");
    currentRsvps.push(rsvpData);
    localStorage.setItem("wedding_rsvps", JSON.stringify(currentRsvps));

    // Custom success message
    if (attending.includes("Yes")) {
      rsvpModalMsg.innerHTML = `Dearest <strong>${name}</strong>, thank you for RSVPing! We are absolutely thrilled to celebrate our special day with you and your family in Mumbai! See you soon.`;
    } else {
      rsvpModalMsg.innerHTML = `Dear <strong>${name}</strong>, we will miss your presence on our wedding day, but we carry your love and beautiful wishes with us! Thank you for letting us know.`;
    }

    // Show Thank you Modal
    rsvpModal.classList.add("active");

    // Reset Form
    rsvpForm.reset();
  });


  // ==========================================================================
  // 9. DYNAMIC BLESSINGS BOARD / GUESTBOOK
  // ==========================================================================
  const wishForm = document.getElementById("wish-form");
  const wishesBoard = document.getElementById("wishes-board");

  const loadWishes = () => {
    const savedWishes = JSON.parse(localStorage.getItem("wedding_wishes") || "[]");
    
    // Clear out standard fallback wishes if user has entered custom wishes, or keep them as foundation
    const initialWishes = [
      {
        author: "Sunita & Vinod Mehta",
        relation: "Family Member",
        text: "Dear Pooja & Gaurav, wishing you a life filled with laughter, endless support, and boundless love. Congratulations on starting this beautiful new chapter together!"
      },
      {
        author: "Karan Johar",
        relation: "Friend of Gaurav",
        text: "Congratulations, guys! Gaurav, you finally found your partner-in-crime. Pooja, welcome to our crazy group! Wishing you both a spectacular wedding and a brilliant marriage."
      },
      {
        author: "Dr. Ananya Rao",
        relation: "Friend of Pooja",
        text: "Pooja, seeing you smile so brightly next to Gaurav makes my heart so happy. You two are a perfect match made in heaven. Cheers to love, happiness, and forever!"
      }
    ];

    const allWishes = [...savedWishes, ...initialWishes];
    wishesBoard.innerHTML = "";

    allWishes.forEach(wish => {
      const card = document.createElement("div");
      card.classList.add("wish-card");
      card.innerHTML = `
        <h4 class="wish-author">${escapeHTML(wish.author)}</h4>
        <span class="wish-relation">${escapeHTML(wish.relation)}</span>
        <p class="wish-text">${escapeHTML(wish.text)}</p>
      `;
      wishesBoard.appendChild(card);
    });
  };

  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const author = document.getElementById("wish-author").value.trim();
    const relation = document.getElementById("wish-relation").value;
    const text = document.getElementById("wish-text").value.trim();

    const newWish = { author, relation, text, timestamp: new Date().toISOString() };

    // Save locally
    const savedWishes = JSON.parse(localStorage.getItem("wedding_wishes") || "[]");
    savedWishes.unshift(newWish); // Prepend to top
    localStorage.setItem("wedding_wishes", JSON.stringify(savedWishes));

    // Reload board
    loadWishes();

    // Reset wish input
    wishForm.reset();

    // Show temporary confirmation
    alert("Thank you! Your warm blessing has been successfully posted to our Wall.");
  });

  // Safe HTML Escaping utility
  const escapeHTML = (str) => {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  };

  // Initial Load of Wishes
  loadWishes();
});

// Global modal closing handlers
const closeModal = (modalId) => {
  document.getElementById(modalId).classList.remove("active");
};
window.closeModal = closeModal;
