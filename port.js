document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");
  const sections = document.querySelectorAll("main section");

  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = link.getAttribute("data-section");

      // Hide all sections
      sections.forEach(sec => sec.classList.remove("active"));

      // Show the clicked section
      const activeSection = document.getElementById(target);
      if (activeSection) {
        activeSection.classList.add("active");
      }
    });
  });
});
