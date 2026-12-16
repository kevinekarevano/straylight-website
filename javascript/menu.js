const tombolMenu = document.querySelector(".hamburger");
const menu = document.querySelector("#menu");

function aturMenu(terbuka) {
  tombolMenu.setAttribute("aria-expanded", String(terbuka));
  if (terbuka) {
    menu.classList.add("terbuka");
  } else {
    menu.classList.remove("terbuka");
  }
}

tombolMenu.addEventListener("click", () => {
  aturMenu(!menu.classList.contains("terbuka"));
});

document.addEventListener("click", (event) => {
  if (!tombolMenu.contains(event.target)) aturMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("terbuka")) {
    aturMenu(false);
    tombolMenu.focus();
  }
});

const tombolAtas = document.querySelector(".kembali");

function perbaruiTombolAtas() {
  if (window.scrollY >= 80) {
    tombolAtas.classList.add("muncul");
  } else {
    tombolAtas.classList.remove("muncul");
  }
}

window.addEventListener("scroll", perbaruiTombolAtas);
window.addEventListener("pageshow", perbaruiTombolAtas);
perbaruiTombolAtas();
