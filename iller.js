// Plaka numarası, dosya adı ve seçici aynı sırayı kullanır.
const cities = [
  ["Adana", "Taşköprü"],
  ["Adıyaman", "Nemrut Dağı"],
  ["Afyonkarahisar", "Karahisar Kalesi"],
  ["Ağrı", "İshak Paşa Sarayı"],
  ["Amasya", "Yalıboyu Evleri"],
  ["Ankara", "Atakule"],
  ["Antalya", "Hadrian Kapısı"],
  ["Artvin", "Çifte Köprüler"],
  ["Aydın", "İncir"],
  ["Balıkesir", "Saat Kulesi"],
  ["Bilecik", "Şeyh Edebali Türbesi"],
  ["Bingöl", "Yüzen Adalar"],
  ["Bitlis", "Ahlat Selçuklu Mezarlığı"],
  ["Bolu", "Yedigöller"],
  ["Burdur", "Salda Gölü"],
  ["Bursa", "Ulu Cami"],
  ["Çanakkale", "Şehitler Abidesi"],
  ["Çankırı", "Kaya Tuzu"],
  ["Çorum", "Hitit Güneş Kursu"],
  ["Denizli", "Denizli Horozu"],
  ["Diyarbakır", "Diyarbakır Surları"],
  ["Edirne", "Selimiye Camii"],
  ["Elazığ", "Harput Kalesi"],
  ["Erzincan", "Girlevik Şelalesi"],
  ["Erzurum", "Çifte Minareli Medrese"],
  ["Eskişehir", "Porsuk Çayı"],
  ["Gaziantep", "Antep Fıstığı"],
  ["Giresun", "Fındık"],
  ["Gümüşhane", "Karaca Mağarası"],
  ["Hakkâri", "Ters Lale"],
  ["Hatay", "Titus Tüneli"],
  ["Isparta", "Gül"],
  ["Mersin", "Kızkalesi"],
  ["İstanbul", "Galata Kulesi"],
  ["İzmir", "Saat Kulesi"],
  ["Kars", "Ani Katedrali"],
  ["Kastamonu", "Taşköprü Sarımsağı"],
  ["Kayseri", "Erciyes Dağı"],
  ["Kırklareli", "İğneada Longozları"],
  ["Kırşehir", "Cacabey Medresesi"],
  ["Kocaeli", "İzmit Saat Kulesi"],
  ["Konya", "Mevlânâ Müzesi"],
  ["Kütahya", "Çini"],
  ["Malatya", "Kayısı"],
  ["Manisa", "Sultaniye Üzümü"],
  ["Kahramanmaraş", "Maraş Dondurması"],
  ["Mardin", "Taş Evler"],
  ["Muğla", "Bodrum Yel Değirmenleri"],
  ["Muş", "Muş Lalesi"],
  ["Nevşehir", "Kapadokya"],
  ["Niğde", "Elma"],
  ["Ordu", "Boztepe Teleferiği"],
  ["Rize", "Çay"],
  ["Sakarya", "Justinianus Köprüsü"],
  ["Samsun", "Bandırma Vapuru"],
  ["Siirt", "Bıttım"],
  ["Sinop", "İnceburun Feneri"],
  ["Sivas", "Gök Medrese"],
  ["Tekirdağ", "Ayçiçeği"],
  ["Tokat", "Yazma"],
  ["Trabzon", "Sümela Manastırı"],
  ["Tunceli", "Munzur Vadisi"],
  ["Şanlıurfa", "Göbeklitepe"],
  ["Uşak", "Uşak Halısı"],
  ["Van", "Van Kedisi"],
  ["Yozgat", "Saat Kulesi"],
  ["Zonguldak", "Taş Kömürü"],
  ["Aksaray", "Ihlara Vadisi"],
  ["Bayburt", "Bayburt Kalesi"],
  ["Karaman", "Karaman Koyunu"],
  ["Kırıkkale", "Çeşnigir Köprüsü"],
  ["Batman", "Hasankeyf"],
  ["Şırnak", "Cudi Dağı"],
  ["Bartın", "Amasra"],
  ["Ardahan", "Çıldır Gölü"],
  ["Iğdır", "Ağrı Dağı"],
  ["Yalova", "Yürüyen Köşk"],
  ["Karabük", "Safranbolu Evleri"],
  ["Kilis", "Zeytin"],
  ["Osmaniye", "Yer Fıstığı"],
  ["Düzce", "Efteni Gölü"]
];
const selector = document.querySelector(".atlas select");
const picture = document.querySelector("#city-image");
const caption = document.querySelector("#caption");
const [previous, next, toggle] = document.querySelectorAll(".controls button");
const preload = new Image();
let timer;
let paused = false;

cities.forEach(([city], index) => {
  const plate = String(index + 1).padStart(2, "0");
  selector.add(new Option(plate + " · " + city, plate));
});

function schedule() {
  clearTimeout(timer);
  if (!paused && !document.hidden) {
    timer = setTimeout(() => {
      if (CSS.supports("selector(:open)") && selector.matches(":open")) schedule();
      else showCity(selector.selectedIndex + 1);
    }, 3000);
  }
}

function showCity(index) {
  const current = (index + cities.length) % cities.length;
  const [city, symbol] = cities[current];
  selector.selectedIndex = current;
  picture.src = "iller/" + selector.value + ".webp";
  picture.alt = city + " · " + symbol;
  caption.textContent = symbol;
  preload.src = "iller/" + selector.options[(current + 1) % cities.length].value + ".webp";
  schedule();
}

previous.onclick = () => showCity(selector.selectedIndex - 1);
next.onclick = () => showCity(selector.selectedIndex + 1);
selector.onchange = () => showCity(selector.selectedIndex);
toggle.onclick = () => {
  paused = !paused;
  toggle.textContent = paused ? "▶" : "Ⅱ";
  toggle.setAttribute("aria-label", paused ? "Slaytları oynat" : "Slaytları duraklat");
  schedule();
};
document.addEventListener("visibilitychange", schedule);
showCity(0);
