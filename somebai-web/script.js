document.getElementById("year").textContent = new Date().getFullYear();

const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("show");
});

document.querySelectorAll("#menu a").forEach(link => {
  link.addEventListener("click", () => menu.classList.remove("show"));
});

const form = document.getElementById("form");
const note = document.getElementById("note");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  note.textContent = "✅ Listo. Mensaje registrado (demo). Si quieres, lo conectamos a WhatsApp o correo.";
});
