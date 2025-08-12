function showSection(id, btn) {
  document.querySelectorAll(".section").forEach((sec) => {
    sec.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");

  document
    .querySelectorAll(".nav-btn")
    .forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  // No title change, as it clutters the luxury look
}

function toggleDetails(id) {
  const el = document.getElementById(id);
  const isVisible = el.style.display === "block";
  el.style.display = isVisible ? "none" : "block";

  // Add a class to the button to rotate the arrow
  const button = el.previousElementSibling;
  if (button) {
    button.classList.toggle("open", !isVisible);
  }
}

function chooseItem(name) {
  // A more elegant modal or toast notification would be better for a luxury feel
  alert(
    `You have successfully selected ${name}. An agent will be in touch shortly.`
  );
}

// Initial setup
document.addEventListener("DOMContentLoaded", () => {
  showSection("home", document.querySelector(".nav-btn"));
});
