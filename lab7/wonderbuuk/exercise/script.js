document.addEventListener("DOMContentLoaded", function () {

    /* ---------- Automatic Slideshow ---------- */
    let slideIndex = 0;

    function showSlides() {
        const slides = document.getElementsByClassName("slide");

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }

        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }

        slides[slideIndex - 1].style.display = "block";
        setTimeout(showSlides, 3000);
    }

    showSlides();

    /* ---------- Progress Bars (animate when visible) ---------- */
    const bars = document.querySelectorAll(".progress-bar");
    const skillsSection = document.getElementById("skills");

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                bars.forEach(function (bar) {
                    bar.style.width = bar.dataset.level + "%";
                });
            } else {
                bars.forEach(function (bar) {
                    bar.style.width = "0%";
                });
            }
        });
    }, { threshold: 0.4 });

    observer.observe(skillsSection);

    /* ---------- Collapsible Sections ---------- */
    const buttons = document.querySelectorAll(".collapsible");

    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            const content = button.nextElementSibling;

            button.classList.toggle("active");
            content.classList.toggle("open");

            if (content.classList.contains("open")) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });

});