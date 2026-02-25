"use strict";
// ─── Dark Mode Toggle ─────────────────────────────────────────
const savedTheme = localStorage.getItem("nbp134-theme");
if (savedTheme === "dark") {
  document.documentElement.classList.add("dark-mode");
}
function toggleTheme() {
  const root = document.documentElement;
  const isDark = root.classList.toggle("dark-mode");
  localStorage.setItem("nbp134-theme", isDark ? "dark" : "light");
  // CSS değişkenini JavaScript ile güncelle
  root.style.setProperty("--color-bg", isDark ? "#1a202c" : "#f7fafc");
  root.style.setProperty("--color-text", isDark ? "#f7fafc" : "#1a202c");
  root.style.setProperty("--color-bg-card", isDark ? "#2d3748" : "#ffffff");
}
// ─── Form Validation ─────────────────────────────────────────
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    // :valid sözde sınıfını kullanarak geçersiz alanları bul
    const invalidFields = this.querySelectorAll("input:invalid");
    if (invalidFields.length > 0) {
      // İlk hatalı alana odaklan
      invalidFields[0].focus();
      // CSS değişkeni aracılığıyla hata rengini öne çıkar
      document.documentElement.style.setProperty("--color-danger", "#c53030");
      setTimeout(() => {
        document.documentElement.style.removeProperty("--color-danger");
      }, 2000);
      return;
    }
    const formData = new FormData(this);
    console.log("Form gönderildi:", Object.fromEntries(formData));
    alert("Mesajınız gönderildi!");
    this.reset();
  });
}
// ─── CSS Değişkenini Runtime'da Okuma (Demo) ─────────────────
const rootStyles = getComputedStyle(document.documentElement);
const primaryColor = rootStyles.getPropertyValue("--color-primary").trim();
console.log("Primary renk:", primaryColor); // #4A90E2
