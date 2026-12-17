// ------------------------------------------------- C2: çevrimdışı kuyruk
function kuyrukOku() {
  const ham = localStorage.getItem("kuyruk");
  if (!ham) return [];
  return JSON.parse(ham);
}

function kuyrukYaz(liste) {
  localStorage.setItem("kuyruk", JSON.stringify(liste));
}

function kuyrugaEkle(yontem, yol, veri) {
  const liste = kuyrukOku();
  liste.push({ yontem, yol, veri });
  kuyrukYaz(liste);
}

function kuyrukOku() {
  const ham = localStorage.getItem("kuyruk");
  if (!ham) return [];
  try {
    const liste = JSON.parse(ham);
    if (!Array.isArray(liste)) throw new Error("kuyruk bir liste değil");
    return liste;
  } catch (e) {
    localStorage.setItem("kuyruk-bozuk-" + Date.now(), ham);
    localStorage.removeItem("kuyruk");
    console.error("Kuyruk okunamadı, kenara alındı:", e.message);
    return [];
  }
}

    liste.shift();
    kuyrukYaz(liste);
    gonderilen++;
  }
  return gonderilen;
}
