// 1. Theme toggle (remembers the choice in the browser)
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  toggle.textContent = theme === "dark" ? "Light" : "Dark";
  toggle.setAttribute("aria-label", "Switch to " + (theme === "dark" ? "light" : "dark") + " theme");
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
if (saved) setTheme(saved);
else if (window.matchMedia("(prefers-color-scheme: dark)").matches) setTheme("dark");

toggle.addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// 2. Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// 3. Contact form validation
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

function showError(id, message) {
  document.getElementById(id + "-error").textContent = message;
  document.getElementById(id).classList.toggle("invalid", message !== "");
}

function validate() {
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let ok = true;

  showError("name", name.length < 2 ? "Enter your name (at least 2 letters)." : "");
  showError("email", !emailPattern.test(email) ? "Enter a valid email, like name@example.com." : "");
  showError("message", message.length < 10 ? "Write a message of at least 10 characters." : "");

  if (name.length < 2 || !emailPattern.test(email) || message.length < 10) ok = false;
  return ok;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "";
  if (!validate()) {
    status.textContent = "Fix the highlighted fields and try again.";
    return;
  }
  // A static site has no server, so nothing is sent yet.
  // See README.md ("Make the form send email") for the next step.
  status.textContent = "Thanks, " + form.name.value.trim() + "! Your message passed validation.";
  form.reset();
});
