function updateTime() {
  const timeElement = document.querySelector('[data-testid="test-user-time"]');
  if (timeElement) {
    const currentTime = Date.now();
    timeElement.textContent = currentTime;
  }
}

updateTime();
setInterval(updateTime, 100);

const avatarUrlInput = document.getElementById("avatarUrlInput");
const setAvatarUrlBtn = document.getElementById("setAvatarUrlBtn");
const avatarFileInput = document.getElementById("avatarFileInput");
const avatarImg = document.querySelector('[data-testid="test-user-avatar"]');

if (setAvatarUrlBtn && avatarUrlInput && avatarImg) {
  setAvatarUrlBtn.addEventListener("click", () => {
    const url = avatarUrlInput.value.trim();
    if (url) {
      avatarImg.src = url;
      avatarImg.alt = "User uploaded avatar";
      console.log("Avatar updated from URL:", url);
    }
  });

  avatarUrlInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      setAvatarUrlBtn.click();
    }
  });
}

if (avatarFileInput && avatarImg) {
  avatarFileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target.result;
        avatarImg.src = dataUrl;
        avatarImg.alt = file.name || "User uploaded avatar";
        console.log(
          "Avatar updated from file upload. Data URL length:",
          dataUrl.length
        );
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please select a valid image file.");
    }
  });
}

console.log("Profile Card Test IDs:");
document.querySelectorAll("[data-testid]").forEach((el) => {
  console.log(`- ${el.getAttribute("data-testid")}`);
});

window.addEventListener("load", () => {
  const announcement = document.createElement("div");
  announcement.setAttribute("role", "status");
  announcement.setAttribute("aria-live", "polite");
  announcement.className = "sr-only";
  announcement.textContent = "Profile card loaded successfully";
  document.body.appendChild(announcement);

  setTimeout(() => announcement.remove(), 1000);
});

// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navOverlay = document.getElementById("navOverlay");
const navLinks = document.querySelectorAll(".nav-link");

function toggleNav() {
  const isActive = navMenu.classList.toggle("active");
  navToggle.classList.toggle("active");
  navOverlay.classList.toggle("active");
  navToggle.setAttribute("aria-expanded", isActive);

  // Prevent body scroll when menu is open
  if (isActive) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }
}

function closeNav() {
  navMenu.classList.remove("active");
  navToggle.classList.remove("active");
  navOverlay.classList.remove("active");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

// Toggle menu when button is clicked
if (navToggle) {
  navToggle.addEventListener("click", toggleNav);
}

// Close menu when overlay is clicked
if (navOverlay) {
  navOverlay.addEventListener("click", closeNav);
}

// Close menu when a nav link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", closeNav);
});

// Close menu on escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navMenu.classList.contains("active")) {
    closeNav();
  }
});

// Focus trap for mobile navigation
if (navToggle && navMenu) {
  const focusableElements = navMenu.querySelectorAll(
    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  const firstFocusable = focusableElements[0];
  const lastFocusable = focusableElements[focusableElements.length - 1];

  navMenu.addEventListener("keydown", (e) => {
    if (e.key === "Tab" && navMenu.classList.contains("active")) {
      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  });
}

// ===================================
// Contact Form Validation
// ===================================
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showError(fieldName, message) {
  const field = document.getElementById(fieldName);
  const errorElement = document.getElementById(`${fieldName}-error`);

  if (field && errorElement) {
    field.setAttribute("aria-invalid", "true");
    field.classList.add("error");
    errorElement.textContent = message;
    errorElement.style.display = "block";
  }
}

function clearError(fieldName) {
  const field = document.getElementById(fieldName);
  const errorElement = document.getElementById(`${fieldName}-error`);

  if (field && errorElement) {
    field.setAttribute("aria-invalid", "false");
    field.classList.remove("error");
    errorElement.textContent = "";
    errorElement.style.display = "none";
  }
}

function validateField(fieldName, value) {
  clearError(fieldName);

  switch (fieldName) {
    case "name":
      if (!value.trim()) {
        showError(fieldName, "Full name is required");
        return false;
      }
      break;

    case "email":
      if (!value.trim()) {
        showError(fieldName, "Email address is required");
        return false;
      }
      if (!emailRegex.test(value)) {
        showError(
          fieldName,
          "Please enter a valid email address (e.g., name@example.com)"
        );
        return false;
      }
      break;

    case "subject":
      if (!value.trim()) {
        showError(fieldName, "Subject is required");
        return false;
      }
      break;

    case "message":
      if (!value.trim()) {
        showError(fieldName, "Message is required");
        return false;
      }
      if (value.trim().length < 10) {
        showError(fieldName, "Message must be at least 10 characters long");
        return false;
      }
      break;
  }

  return true;
}

function validateForm() {
  const name = document.getElementById("name")?.value || "";
  const email = document.getElementById("email")?.value || "";
  const subject = document.getElementById("subject")?.value || "";
  const message = document.getElementById("message")?.value || "";

  let isValid = true;

  if (!validateField("name", name)) isValid = false;
  if (!validateField("email", email)) isValid = false;
  if (!validateField("subject", subject)) isValid = false;
  if (!validateField("message", message)) isValid = false;

  return isValid;
}

// Initialize contact form if it exists
if (contactForm) {
  ["name", "email", "subject", "message"].forEach((fieldName) => {
    const field = document.getElementById(fieldName);
    if (field) {
      // Real-time validation on blur
      field.addEventListener("blur", () => {
        validateField(fieldName, field.value);
      });

      // Clear error on input
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") {
          clearError(fieldName);
        }
      });
    }
  });

  // Handle form submission
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Clear previous success message
    if (formStatus) {
      formStatus.textContent = "";
      formStatus.style.display = "none";
    }

    // Validate form
    if (!validateForm()) {
      // Focus on first error
      const firstError = contactForm.querySelector('[aria-invalid="true"]');
      if (firstError) {
        firstError.focus();
      }
      return;
    }

    // Get form data
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Show loading state
    if (formStatus) {
      formStatus.textContent = "Sending message...";
      formStatus.className = "form-status success-message loading";
      formStatus.style.display = "block";
    }

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      if (formStatus) {
        formStatus.textContent =
          "✓ Message sent successfully! I'll get back to you soon.";
        formStatus.className = "form-status success-message";
        formStatus.style.display = "block";
      }

      contactForm.reset();

      // Clear all error states
      ["name", "email", "subject", "message"].forEach(clearError);

      console.log("Form submitted:", data);

      // Clear success message after 5 seconds
      setTimeout(() => {
        if (formStatus) {
          formStatus.textContent = "";
          formStatus.style.display = "none";
        }
      }, 5000);
    }, 1500);
  });
}
