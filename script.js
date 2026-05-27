// script.js
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formMessage = document.getElementById("formMessage");

  if (!name || !email || !message) {
    formMessage.textContent = "Semua field harus diisi.";
    formMessage.style.color = "red";
    return;
  }

  // Simulasi pengiriman pesan
  formMessage.textContent = "Pesan berhasil dikirim! Terima kasih.";
  formMessage.style.color = "green";
  document.getElementById("contactForm").reset();
});
