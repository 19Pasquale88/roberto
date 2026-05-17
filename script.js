/* ========================= */
/* script.js */
/* ========================= */

// LIGHTBOX

function openLightbox(src) {

  document.getElementById("lightbox").style.display = "flex";

  document.getElementById("lightbox-img").src = src;

}

function closeLightbox() {

  document.getElementById("lightbox").style.display = "none";

}

// SCROLL ANIMATION

window.addEventListener("scroll", revealSections);

function revealSections() {

  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach(section => {

    const windowHeight = window.innerHeight;

    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < windowHeight - 100) {
      section.classList.add("active");
    }

  });

}

// RUN ON LOAD

revealSections();