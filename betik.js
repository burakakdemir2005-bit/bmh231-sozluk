"use strict";

let kavramlar = [];

const kartKapsayici = document.getElementById("kart-kapsayici");
const sonucBilgisi = document.getElementById("sonuc-bilgisi");
const durumIletisi = document.getElementById("durum-iletisi");

function durumGoster(metin, hataMi = false) {
  durumIletisi.textContent = metin;
  durumIletisi.classList.toggle("hata", hataMi);
  durumIletisi.hidden = false;
}

function durumGizle() {
  durumIletisi.textContent = "";
  durumIletisi.classList.remove("hata");
  durumIletisi.hidden = true;
}

function kartOlustur(kavram) {
  const kart = document.createElement("article");
  kart.className = "kavram-karti";

  const ustSatir = document.createElement("div");
  ustSatir.className = "kart-ust";

  const haftaRozeti = document.createElement("span");
  haftaRozeti.className = "hafta-rozeti";
  haftaRozeti.textContent = "Hafta " + kavram.hafta;

  const kategoriEtiketi = document.createElement("span");
  kategoriEtiketi.className = "kategori-etiketi";
  kategoriEtiketi.textContent = kavram.kategori || kavram.ingilizce || "";

  ustSatir.appendChild(haftaRozeti);
  ustSatir.appendChild(kategoriEtiketi);

  const baslik = document.createElement("h2");
  baslik.className = "kart-baslik";
  baslik.textContent = kavram.terim;

  const tanim = document.createElement("p");
  tanim.className = "kart-tanim";
  tanim.textContent = kavram.tanim;

  const ornek = document.createElement("p");
  ornek.className = "kart-ornek";
  ornek.textContent = "Örnek: " + kavram.ornek;

  kart.appendChild(ustSatir);
  kart.appendChild(baslik);
  kart.appendChild(tanim);
  kart.appendChild(ornek);

  return kart;
}

function kartlariCiz(liste) {
  kartKapsayici.replaceChildren();
  sonucBilgisi.textContent = liste.length + " kavram gösteriliyor";

  if (liste.length === 0) {
    durumGoster("Aramanıza uygun kavram yok.");
    return;
  }

  durumGizle();

  for (const kavram of liste) {
    const kart = kartOlustur(kavram);
    kartKapsayici.appendChild(kart);
  }
}

async function kavramlariYukle() {
  sonucBilgisi.textContent = "";
  durumGoster("Kavramlar yükleniyor...");

  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) {
      throw new Error("HTTP " + yanit.status);
    }

    const veri = await yanit.json();
    if (!Array.isArray(veri)) {
      throw new Error("Beklenen JSON biçimi dizi değil.");
    }

    kavramlar = veri;
    kartlariCiz(kavramlar);
  } catch (hata) {
    sonucBilgisi.textContent = "0 kavram gösteriliyor";
    durumGoster(
      "Kavramlar yüklenirken bir hata oluştu (" +
        hata.message +
        "). Sayfayı yerel sunucu (Live Server) veya GitHub Pages üzerinden açmayı deneyin.",
      true
    );
  }
}

kavramlariYukle();
