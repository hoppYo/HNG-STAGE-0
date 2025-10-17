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
