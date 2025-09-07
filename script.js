
// Dark mode toggle
const toggleBtn = document.getElementById("darkToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Tabs functionality
function openPage(evt, pageName) {
  const tabContents = document.querySelectorAll(".tab-content");
  const tabButtons = document.querySelectorAll(".tab-btn");

  tabContents.forEach(tc => tc.classList.remove("active"));
  tabButtons.forEach(tb => tb.classList.remove("active"));

  document.getElementById(pageName).classList.add("active");
  evt.currentTarget.classList.add("active");
}
