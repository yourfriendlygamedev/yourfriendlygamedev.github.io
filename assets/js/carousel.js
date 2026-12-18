
// ==============================
// File: carousel.js
// Description: JSON-driven rotating image carousel
// ==============================

document.addEventListener("DOMContentLoaded", () => {

  fetch("carousel-images.json")
    .then(response => response.json())
    .then(jsonData => {

      const containers = document.querySelectorAll(".rotating-container");
      const defaultInterval = 4000;

      containers.forEach(container => {
        const img = container.querySelector("img");
        if (!img) return;

        const carouselKey = container.dataset.carousel;
        if (!carouselKey || !jsonData[carouselKey]) return;

        const images = jsonData[carouselKey];
        if (images.length <= 1) return;

        const interval = container.dataset.interval
          ? parseInt(container.dataset.interval)
          : defaultInterval;

        let index = 0;

        setInterval(() => {
          const nextIndex = (index + 1) % images.length;
          const nextImage = new Image();

          nextImage.onload = () => {
            img.style.opacity = 0;

            setTimeout(() => {
              index = nextIndex;
              img.src = nextImage.src;
              img.style.opacity = 1;
            }, 800);
          };

          nextImage.src = images[nextIndex];

        }, interval);

      });

    })
    .catch(error => {
      console.error("Error loading carousel-images.json:", error);
    });

});
