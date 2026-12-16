document.addEventListener("DOMContentLoaded", function () {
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