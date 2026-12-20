// Portfolio interactions — vanilla JavaScript only.
const menuToggle = document.querySelector("#menuToggle");
const navMenu = document.querySelector("#navMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Reveal content as it enters the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(element);
});

// Subtle cursor light on desktop.
const cursorGlow = document.querySelector(".cursor-glow");
const heroVisual = document.querySelector(".hero-visual");
const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (supportsFinePointer && !prefersReducedMotion) {
  window.addEventListener("pointermove", (event) => {
    cursorGlow.style.opacity = "1";
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
  document.addEventListener("pointerleave", () => cursorGlow.style.opacity = "0");

  heroVisual.addEventListener("pointermove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    heroVisual.style.setProperty("--tilt-x", `${x * 10}deg`);
    heroVisual.style.setProperty("--tilt-y", `${y * -10}deg`);
  });

  heroVisual.addEventListener("pointerleave", () => {
    heroVisual.style.setProperty("--tilt-x", "0deg");
    heroVisual.style.setProperty("--tilt-y", "0deg");
  });

  document.querySelectorAll(".student-dashboard").forEach((dashboard) => {
    const art = dashboard.closest(".student-project-art");

    art.addEventListener("pointermove", (event) => {
      const bounds = art.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      dashboard.style.setProperty("--dashboard-tilt-x", `${x * 8}deg`);
      dashboard.style.setProperty("--dashboard-tilt-y", `${y * -8}deg`);
    });

    art.addEventListener("pointerleave", () => {
      dashboard.style.setProperty("--dashboard-tilt-x", "0deg");
      dashboard.style.setProperty("--dashboard-tilt-y", "0deg");
    });
  });

  document.querySelectorAll("[data-design-stage]").forEach((stage) => {
    const browser = stage.querySelector(".design-browser");

    stage.addEventListener("pointermove", (event) => {
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;

      browser.style.setProperty("--design-tilt-x", `${x * 7}deg`);
      browser.style.setProperty("--design-tilt-y", `${y * -7}deg`);
    });

    stage.addEventListener("pointerleave", () => {
      browser.style.setProperty("--design-tilt-x", "0deg");
      browser.style.setProperty("--design-tilt-y", "0deg");
    });
  });
}

const designViews = {
  portfolio: {
    url: "app.vediyappan.dev",
    brand: "VP.",
    overline: "PYTHON FULL-STACK DEVELOPER",
    title: ["Ideas into", "applications."],
    description: "Interfaces connected to useful APIs.",
    cta: "EXPLORE THE APP",
    bottom: "FRONTEND → API → DATABASE"
  },
  product: {
    url: "api.buildboard.dev/v1",
    brand: "API / V1",
    overline: "DJANGO REST FRAMEWORK",
    title: ["Reliable", "by design."],
    description: "A clear API connects every product workflow.",
    cta: "VIEW API ROUTES",
    bottom: "VALIDATE → PROCESS → RESPOND"
  },
  studio: {
    url: "db.buildboard.dev/schema",
    brand: "DATA / MODEL",
    overline: "SQL · STRUCTURE · INTEGRITY",
    title: ["Data with", "purpose."],
    description: "Thoughtful models keep information useful.",
    cta: "EXPLORE THE DATA",
    bottom: "MODEL → QUERY → INSIGHT"
  }
};

document.querySelectorAll("[data-design-stage]").forEach((stage) => {
  stage.closest(".design-lab-layout").querySelectorAll("[data-design-view]").forEach((button) => {
    button.addEventListener("click", () => {
      const design = designViews[button.dataset.designView];
      if (!design) return;

      stage.dataset.theme = button.dataset.designView;
      stage.closest(".design-lab-layout").querySelectorAll("[data-design-view]").forEach((tab) => {
        const isActive = tab === button;
        tab.classList.toggle("is-active", isActive);
        tab.setAttribute("aria-pressed", String(isActive));
      });

      stage.querySelector("[data-design-url]").textContent = design.url;
      stage.querySelector("[data-design-brand]").textContent = design.brand;
      stage.querySelector("[data-design-overline]").textContent = design.overline;
      const previewTitle = stage.querySelector("[data-design-title]");
      previewTitle.firstChild.textContent = design.title[0];
      previewTitle.querySelector("em").textContent = design.title[1];
      stage.querySelector("[data-design-description]").textContent = design.description;
      stage.querySelector("[data-design-cta]").firstChild.textContent = design.cta;
      stage.querySelector("[data-design-bottom]").textContent = design.bottom;
    });
  });
});

const dashboardViews = {
  Overview: {
    students: ["REGISTERED STUDENTS", "248"],
    attendance: ["PRESENT TODAY", "93.6%"],
    classes: ["CLASSES TODAY", "12"],
    detail: "Ready for attendance."
  },
  Students: {
    students: ["ACTIVE STUDENTS", "248"],
    attendance: ["NEW THIS MONTH", "16"],
    classes: ["COURSES", "12"],
    detail: "Student profiles are ready to review."
  },
  Attendance: {
    students: ["PRESENT TODAY", "232"],
    attendance: ["ATTENDANCE RATE", "93.6%"],
    classes: ["NEEDS REVIEW", "16"],
    detail: "Review unmatched or duplicate check-ins."
  },
  Reports: {
    students: ["RECORDS THIS MONTH", "4,820"],
    attendance: ["AVG. ATTENDANCE", "91.2%"],
    classes: ["REPORTS READY", "08"],
    detail: "Attendance summaries are ready to review."
  }
};

document.querySelectorAll("[data-student-dashboard]").forEach((dashboard) => {
  const title = dashboard.querySelector("[data-dashboard-title]");
  const detail = dashboard.querySelector("[data-dashboard-detail]");

  dashboard.querySelectorAll("[data-dashboard-view]").forEach((button) => {
    button.addEventListener("click", () => {
      const view = dashboardViews[button.dataset.dashboardView];
      if (!view) return;

      dashboard.querySelectorAll("[data-dashboard-view]").forEach((tab) => {
        const isActive = tab === button;
        tab.classList.toggle("is-active", isActive);
        tab.setAttribute("aria-pressed", String(isActive));
      });

      title.textContent = button.dataset.dashboardView;
      detail.textContent = view.detail;

      Object.entries(view).forEach(([key, value]) => {
        if (key === "detail") return;
        dashboard.querySelector(`[data-stat-label="${key}"]`).textContent = value[0];
        dashboard.querySelector(`[data-stat-value="${key}"]`).textContent = value[1];
      });
    });
  });
});

const EMAILJS_SERVICE_ID = "service_im5r61h";
const EMAILJS_TEMPLATE_ID = "template_93loojs";
const EMAILJS_PUBLIC_KEY = "MnA6p4_byNftX3Xq0";
const PORTFOLIO_EMAIL = "vediyappanbusiness77@gmail.com";
const contactForm = document.querySelector("#contactForm");
const contactFormStatus = document.querySelector("#contactFormStatus");
const contactSubmit = contactForm.querySelector(".contact-submit");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const name = String(formData.get("name")).trim();
  const email = String(formData.get("email")).trim();
  const phone = String(formData.get("phone")).trim();
  const message = String(formData.get("message")).trim();
  const requiredFields = [...contactForm.querySelectorAll("[required]")];
  requiredFields.forEach((field) => {
    field.setCustomValidity(field.value.trim() ? "" : "Please complete this field.");
  });
  if (!contactForm.reportValidity()) return;

  contactFormStatus.hidden = false;
  contactFormStatus.classList.remove("is-success", "is-error");

  if (
    EMAILJS_SERVICE_ID.startsWith("YOUR_") ||
    EMAILJS_TEMPLATE_ID.startsWith("YOUR_") ||
    EMAILJS_PUBLIC_KEY.startsWith("YOUR_")
  ) {
    contactFormStatus.textContent = "Email sending is not connected yet. Add your EmailJS Service ID, Template ID, and Public Key in script.js.";
    contactFormStatus.classList.add("is-error");
    return;
  }

  if (!window.emailjs) {
    contactFormStatus.textContent = "The email service could not load. Check your internet connection and try again.";
    contactFormStatus.classList.add("is-error");
    return;
  }

  contactSubmit.disabled = true;
  contactSubmit.textContent = "Sending...";
  contactFormStatus.textContent = "Sending your message...";

  const formattedMessage = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Mobile Number: ${phone}`,
    "",
    "Message:",
    message
  ].join("\n");

  try {
    await window.emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        to_email: PORTFOLIO_EMAIL,
        from_name: name,
        reply_to: email,
        phone_number: phone,
        message: formattedMessage
      },
      { publicKey: EMAILJS_PUBLIC_KEY }
    );

    contactForm.reset();
    contactFormStatus.textContent = "Message sent successfully. Thank you for reaching out!";
    contactFormStatus.classList.add("is-success");
  } catch (error) {
    const emailJsError = error && typeof error === "object" ? error : {};
    const errorStatus = Number(emailJsError.status) || 0;
    const errorText = typeof emailJsError.text === "string" ? emailJsError.text : "";
    const safeErrorText = errorText.replace(/\s+/g, " ").trim().slice(0, 240);
    console.error("EmailJS contact form submission failed:", {
      status: errorStatus,
      message: safeErrorText || String(error)
    });

    if (/service id not found/i.test(errorText)) {
      contactFormStatus.textContent = "EmailJS could not find the configured Service ID. Check EMAILJS_SERVICE_ID in script.js against the Service ID shown in your EmailJS dashboard.";
    } else if (/template id not found/i.test(errorText)) {
      contactFormStatus.textContent = "EmailJS could not find the configured Template ID. Check EMAILJS_TEMPLATE_ID in script.js against the Template ID shown in your EmailJS dashboard.";
    } else if (errorStatus === 403 && /strict mode|private key/i.test(errorText)) {
      contactFormStatus.textContent = "EmailJS strict mode requires a private key. Do not add a private key to this frontend. Disable strict mode for this public browser integration in your EmailJS account settings, or send mail through a secure backend.";
    } else if (errorStatus === 403) {
      contactFormStatus.textContent = `EmailJS denied this request. In your EmailJS dashboard, add ${window.location.origin} to the allowed origins in Account > Security, then try again. Add only the origin (no page path).`;
    } else if (errorStatus === 412 && /Gmail_API:\s*Invalid grant|invalid grant/i.test(errorText)) {
      contactFormStatus.textContent = "Your Gmail connection to EmailJS has expired or been revoked. In EmailJS, open Email Services, select the Gmail service used by this form, choose Reconnect Account, and complete Google's authorization. Then send a test email.";
    } else if (errorStatus === 412) {
      contactFormStatus.textContent = `EmailJS rejected the request (412 Precondition Failed). Reconnect the email service in your EmailJS dashboard and verify the template's recipient and required fields. Provider details: ${safeErrorText || "No response details were returned."}`;
    } else {
      contactFormStatus.textContent = `Your message could not be sent${errorStatus ? ` (EmailJS error ${errorStatus})` : ""}${safeErrorText ? `: ${safeErrorText}` : ""}. Please try again or email vediyappanbusiness77@gmail.com directly.`;
    }
    contactFormStatus.classList.add("is-error");
  } finally {
    contactSubmit.disabled = false;
    contactSubmit.innerHTML = 'Send mail <span>↗</span>';
  }
});

// Current year in footer.
document.querySelector("#year").textContent = new Date().getFullYear();

// Keep the reading progress indicator in sync without updating on every scroll event.
const readingProgress = document.querySelector(".reading-progress");
let progressFrame = 0;
const updateReadingProgress = () => {
  if (progressFrame) return;
  progressFrame = window.requestAnimationFrame(() => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    readingProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    progressFrame = 0;
  });
};
window.addEventListener("scroll", updateReadingProgress, { passive: true });
updateReadingProgress();
