document.getElementById("year").textContent = new Date().getFullYear();

const gpuGrid = document.querySelector(".gpu-grid");
for (let index = 0; index < 40; index += 1) {
  gpuGrid.appendChild(document.createElement("span"));
}

const sections = document.querySelectorAll(".section-shell");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("reveal-enabled");
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }),
    { threshold: 0.08 }
  );
  sections.forEach((section) => observer.observe(section));
}
