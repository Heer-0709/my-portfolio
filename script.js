// ============================================================================
// 1. DARK / LIGHT MODE TOGGLE
// Saves the user's choice in localStorage so it stays after refreshing.
// ============================================================================
const themeToggleBtn = document.getElementById("theme-toggle");
const rootElement = document.documentElement;

/**
 * Updates the page theme and the toggle button label/accessibility state.
 * @param {"light" | "dark"} theme
 */
function applyTheme(theme) {
  const isDark = theme === "dark";

  if (isDark) {
    rootElement.setAttribute("data-theme", "dark");
    themeToggleBtn.textContent = "☀️ Light";
    themeToggleBtn.setAttribute("aria-label", "Switch to light mode");
    themeToggleBtn.setAttribute("aria-pressed", "true");
  } else {
    rootElement.removeAttribute("data-theme");
    themeToggleBtn.textContent = "🌙 Dark";
    themeToggleBtn.setAttribute("aria-label", "Switch to dark mode");
    themeToggleBtn.setAttribute("aria-pressed", "false");
  }
}

// Load saved theme on startup (defaults to "light")
let savedTheme = "light";
try {
  savedTheme = localStorage.getItem("portfolio-theme") || "light";
} catch (error) {
  // Ignore storage errors in restricted browsing modes
}
applyTheme(savedTheme);

// Toggle theme when the button is clicked
themeToggleBtn.addEventListener("click", () => {
  const isCurrentlyDark = rootElement.getAttribute("data-theme") === "dark";
  const nextTheme = isCurrentlyDark ? "light" : "dark";

  applyTheme(nextTheme);

  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch (error) {
    // Ignore storage errors in restricted browsing modes
  }
});

// ============================================================================
// 2. MOBILE NAVIGATION MENU
// Opens and closes the nav menu on smaller screens.
// ============================================================================
const menuToggleBtn = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

function closeMobileMenu() {
  primaryNav.classList.remove("open");
  menuToggleBtn.setAttribute("aria-expanded", "false");
}

menuToggleBtn.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
});

// ============================================================================
// 3. SMOOTH SCROLLING FOR NAVIGATION LINKS
// Smoothly scrolls to each target section when clicking any #anchor link.
// ============================================================================
const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const targetSection = document.querySelector(targetId);
    if (!targetSection) return;

    // Prevent instant jump and scroll smoothly instead
    event.preventDefault();
    targetSection.scrollIntoView({ behavior: "smooth", block: "start" });

    // Close the mobile menu after selecting a link
    closeMobileMenu();
  });
});

// ============================================================================
// 4. CONTACT FORM VALIDATION
// Checks name, email, and message before showing a success message.
// ============================================================================
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const formStatus = document.getElementById("form-status");

/**
 * Displays or clears an error message for a given input field.
 * @param {HTMLInputElement | HTMLTextAreaElement} input
 * @param {string} errorMessage
 */
function setFieldError(input, errorMessage) {
  const errorEl = document.getElementById(`${input.id}-error`);
  if (!errorEl) return;

  errorEl.textContent = errorMessage;
  input.classList.toggle("invalid", Boolean(errorMessage));
}

/**
 * Checks whether an email string looks like a valid email address.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validates all form fields and returns true if everything is valid.
 * @returns {boolean}
 */
function validateForm() {
  let isValid = true;

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const messageValue = messageInput.value.trim();

  if (nameValue.length < 2) {
    setFieldError(nameInput, "Please enter your name (at least 2 characters).");
    isValid = false;
  } else {
    setFieldError(nameInput, "");
  }

  if (!emailValue) {
    setFieldError(emailInput, "Please enter your email address.");
    isValid = false;
  } else if (!isValidEmail(emailValue)) {
    setFieldError(emailInput, "Please enter a valid email address (e.g. name@example.com).");
    isValid = false;
  } else {
    setFieldError(emailInput, "");
  }

  if (messageValue.length < 10) {
    setFieldError(messageInput, "Please enter a message (at least 10 characters).");
    isValid = false;
  } else {
    setFieldError(messageInput, "");
  }

  return isValid;
}

// Clear field errors as soon as the user starts typing again
[nameInput, emailInput, messageInput].forEach((input) => {
  input.addEventListener("input", () => {
    setFieldError(input, "");
    formStatus.textContent = "";
    formStatus.classList.remove("success");
  });
});

// Handle form submission
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!validateForm()) {
    formStatus.textContent = "";
    formStatus.classList.remove("success");
    return;
  }

  // No backend is used here, so show a friendly confirmation message
  const senderName = nameInput.value.trim();
  formStatus.textContent = `Thanks, ${senderName}! Your message passed validation and is ready to send.`;
  formStatus.classList.add("success");

  contactForm.reset();
});

// ============================================================================
// 5. FOOTER YEAR
// Automatically keeps the copyright year up to date.
// ============================================================================
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}
