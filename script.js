// Interactive Feature 1: Project Category Filter (Uses a Function, Loop, and Conditional)
function filterProjects(selectedCategory) {
  const projectCards = document.querySelectorAll(".project-card");
  const statusText = document.getElementById("filterStatus");
  let visibleCount = 0;

  for (let i = 0; i < projectCards.length; i++) {
    const cardCategory = projectCards[i].getAttribute("data-category");

    if (selectedCategory === "all" || cardCategory === selectedCategory) {
      projectCards[i].classList.remove("hidden");
      visibleCount++;
    } else {
      projectCards[i].classList.add("hidden");
    }
  }

  if (selectedCategory === "all") {
    statusText.textContent = "Showing all " + visibleCount + " projects.";
  } else {
    statusText.textContent = "Showing " + visibleCount + " project(s) in '" + selectedCategory + "'.";
  }
}

const filterButtons = document.querySelectorAll(".filter-btn");
for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    this.classList.add("active");
    const category = this.getAttribute("data-category");
    filterProjects(category);
  });
}

// Interactive Feature 2: Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
      themeToggle.textContent = "Light Mode";
    } else {
      themeToggle.textContent = "Dark Mode";
    }
  });
}

// Mobile Hamburger Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
}
