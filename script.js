function toggleTheme() {
  document.body.classList.toggle("dark");
}

// Simple scroll animation
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      sec.style.opacity = 1;
      sec.style.transform = "translateY(0)";
    }
  });
});

sections.forEach(sec => {
  sec.style.opacity = 0;
  sec.style.transform = "translateY(30px)";
  sec.style.transition = "all 0.6s ease";
});

// Download resume function
function downloadResume() {
  const link = document.createElement("a");
  link.href = "Meylai_Mphepo_Resume.pdf";
  link.download = "Meylai_Mphepo_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  alert("Your resume download will start now.");
  window.location.href = "Meylai_Mphepo_Resume.pdf";
}