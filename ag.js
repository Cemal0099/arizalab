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

async function kuyruguBosalt() {
  const liste = kuyrukOku();
  let gonderilen = 0;
  while (liste.length > 0) {
    const is = liste[0];
    try {
      await istekGonder(is.yontem, is.yol, is.veri);
    } catch (e) {
      console.warn("Kuyruk durdu:", e.message);
      break;
    }
    liste.shift();
    kuyrukYaz(liste);
    gonderilen++;
  }
  return gonderilen;
}
