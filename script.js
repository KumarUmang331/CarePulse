const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("show");
  });
}

const appointmentForm = document.getElementById("appointmentForm");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

if (appointmentForm) {
  appointmentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const department = document.getElementById("department").value;
    const date = document.getElementById("date").value;

    if (!name || !email || !phone || !department || !date) {
      alert("Please fill all required fields.");
      return;
    }

    popup.style.display = "flex";
    appointmentForm.reset();
  });
}

if (closePopup) {
  closePopup.addEventListener("click", () => {
    popup.style.display = "none";
  });
}

window.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const loginEmail = document.getElementById("loginEmail").value.trim();
    const loginPassword = document.getElementById("loginPassword").value.trim();

    if (!loginEmail || !loginPassword) {
      alert("Please enter email and password.");
      return;
    }

    alert("Login successful! This is a front-end demo.");
    loginForm.reset();
  });
}