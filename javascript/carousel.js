const carousel = document.querySelector(".carousel");
const deretan = carousel.querySelector(".deretan");
const indikator = carousel.querySelectorAll(".indikator i");
const keterangan = carousel.querySelector(".kontrol p");
const kategori = ["Karakter", "Chaos Easy", "Chaos Medium", "Chaos Crisis"];
const karakter = ["Igu", "Marie", "Nara", "Lyth", "Martha"];
const total = 23;
let aktif = 1;

function kategoriKartu(nomor) {
  if (nomor <= 5) return 0;
  if (nomor <= 13) return 1;
  if (nomor <= 19) return 2;
  return 3;
}

function bungkusNomor(nomor) {
  while (nomor < 1) nomor += total;
  while (nomor > total) nomor -= total;
  return nomor;
}

function geser(arah) {
  aktif = bungkusNomor(aktif + arah);
  const grup = kategoriKartu(aktif);
  const nomorBaru = bungkusNomor(aktif + 3 * arah);
  const baru = document.createElement("img");
  baru.src = "asset/kartu/" + nomorBaru + ".webp";
  baru.alt = "";

  deretan.children[3].alt = "";
  if (arah === 1) {
    deretan.firstElementChild.remove();
    deretan.append(baru);
  } else {
    deretan.lastElementChild.remove();
    deretan.prepend(baru);
  }

  if (aktif <= 5) {
    deretan.children[3].alt = karakter[aktif - 1];
  } else {
    deretan.children[3].alt = kategori[grup] + " " + (aktif - 5);
  }


  indikator.forEach((titik, i) => {
    if (i === grup) {
      titik.classList.add("aktif");
    } else {
      titik.classList.remove("aktif");
    }
  });
  keterangan.textContent = aktif + " / " + total + " • " + kategori[grup];
}

carousel.querySelector(".sebelumnya").addEventListener("click", () => geser(-1));
carousel.querySelector(".berikutnya").addEventListener("click", () => geser(1));

deretan.addEventListener("click", (event) => {
  if (event.target === deretan.children[2]) geser(-1);
  if (event.target === deretan.children[4]) geser(1);
});

carousel.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") geser(-1);
  if (event.key === "ArrowRight") geser(1);
});

let posisiAwal;
carousel.addEventListener("touchstart", (event) => {
  posisiAwal = event.touches[0].clientX;
});

carousel.addEventListener("touchend", (event) => {
  const jarak = posisiAwal - event.changedTouches[0].clientX;
  if (jarak > 40) {
    geser(1);
  } else if (jarak < -40) {
    geser(-1);
  }
});
