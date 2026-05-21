document.addEventListener("DOMContentLoaded", function () {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const forms = document.querySelectorAll("form");
  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }

      if (form.id === "loginForm") {
        const password = document.getElementById("password");
        const message = document.getElementById("message");
        if (password.value.trim().length < 6) {
          message.textContent = "Password must be at least 6 characters.";
          message.className = "text-warning mt-3 text-center fw-bold";
          return;
        }
        message.textContent = "Login successful. Redirecting...";
        message.className = "text-success mt-3 text-center fw-bold";
        setTimeout(function () { window.location.href = "index.html"; }, 1200);
        return;
      }

      const response = form.querySelector("[data-form-response]");
      if (response) {
        response.textContent = "Thank you. Eco Smiles has received your message.";
        response.className = "text-success mt-3 fw-bold";
      } else {
        alert("Thank you. Eco Smiles has received your message.");
      }
      form.reset();
      form.classList.remove("was-validated");
    });
  });

  const showPassword = document.getElementById("showPassword");
  const password = document.getElementById("password");
  if (showPassword && password) {
    showPassword.addEventListener("change", function () {
      password.type = this.checked ? "text" : "password";
    });
  }
});
