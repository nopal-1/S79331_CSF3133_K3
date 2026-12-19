// Validasi borang contact (halaman lain tak ada borang, jadi skip)
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.classList.add("was-validated");

    if (form.checkValidity()) {
      document.getElementById("successAlert").classList.remove("d-none");
      form.reset();
      form.classList.remove("was-validated");
    }
  });
}