// --- Slideshow ---
let slideIndex = 0;
function showSlides() {
  let slides = document.getElementsByClassName("slide");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  if (slideIndex >= slides.length) { slideIndex = 0; }
  slides[slideIndex].style.display = "block";
  slideIndex++;
  setTimeout(showSlides, 3000);
}
showSlides();

// --- Progress bar ---
let progress = 0;
const bar = document.getElementById("bar");
const joinBtn = document.getElementById("join");
const fullMsg = document.getElementById("fullMsg");

joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress += 10;
    updateBar();
  }
});

document.getElementById("reset").addEventListener("click", function () {
  progress = 0;
  fullMsg.textContent = "";
  joinBtn.disabled = false;
  updateBar();
});

function updateBar() {
  bar.style.width = progress + "%";
  bar.textContent = progress + "%";
  if (progress >= 100) {
    fullMsg.textContent = "Registration full!";
    joinBtn.disabled = true;
  }
}

// --- FAQ ---
const collapsibles = document.querySelectorAll(".collapsible");
collapsibles.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = btn.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});