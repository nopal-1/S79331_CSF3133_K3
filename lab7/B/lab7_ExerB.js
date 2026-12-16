// Wait for the DOM to load before attaching events
document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("signupForm");
  const progressBar = document.getElementById("progressBar");
  const progressText = document.getElementById("progressText");

  // Required fields counted toward progress
  const fields = ["name", "email", "phone", "activity"];
  const totalFields = fields.length;
  const stepPercent = 100 / totalFields; // 25% per field

  // Recalculate progress when a field changes
  function updateProgress() {
    let filledCount = 0;

    fields.forEach((id) => {
      const field = document.getElementById(id);
      if (field.value.trim() !== "") {
        filledCount++;
      }
    });

    const percent = filledCount * stepPercent;
    progressBar.style.width = percent + "%";
    progressText.textContent = percent + "% completed";

    // At 100%, show ready message and change bar color
    if (percent === 100) {
      progressText.textContent = "Ready to submit!";
      progressBar.style.backgroundColor = "#2e7d32";
    } else {
      progressBar.style.backgroundColor = "#4caf50";
    }
  }

  // Attach listeners: input (typing/clearing), change (for <select>)
  fields.forEach((id) => {
    const field = document.getElementById(id);
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
  });

  // Prevent page reload on submit (demo only)
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thanks for signing up for KampusFit!");
  });

});