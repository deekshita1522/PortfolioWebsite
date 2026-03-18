// Button click event
document.getElementById("viewProjectsBtn").addEventListener("click", function() {
    
  // Smooth scroll to Projects section
  const projectsSection = document.getElementById("projects");
  if (projectsSection) {
    projectsSection.scrollIntoView({ behavior: "smooth" });
  } else {
    alert("Projects section not found!");
  }
});