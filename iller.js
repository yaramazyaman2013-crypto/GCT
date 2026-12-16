// Plaka sırasına göre her görselde dokuz il bulunur.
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
const icons = document.querySelector("#icons");
const caption = document.querySelector("#caption");
const [previous, next] = document.querySelectorAll(".controls button");

cities.forEach(([city], index) => {
  const code = String(index + 1).padStart(2, "0");
  selector.add(new Option(code + " · " + city, index));
});

function selectCity(index) {
  const group = Math.floor(index / 9);
  if (group !== Number(icons.dataset.group)) {
    icons.dataset.group = group;
    icons.replaceChildren();
    for (let i = 0; i < 9; i++) {
      const id = group * 9 + i;
      const button = document.createElement("button");
      const image = document.createElement("span");
      image.style.backgroundImage = "url(iller/" + group + ".webp)";
      image.style.backgroundPosition = (i % 3) * 50 + "% " + Math.floor(i / 3) * 50 + "%";
      button.title = cities[id].join(" · ");
      button.setAttribute("aria-label", button.title);
      button.append(image);
      button.onclick = () => selectCity(id);
      icons.append(button);
    }
  }
  selector.selectedIndex = index;
  caption.textContent = cities[index][1];
  Array.from(icons.children).forEach((button, i) => {
    button.setAttribute("aria-pressed", i === index % 9);
  });
}

selector.onchange = () => selectCity(selector.selectedIndex);
previous.onclick = () => selectCity((selector.selectedIndex + cities.length - 9) % cities.length);
next.onclick = () => selectCity((selector.selectedIndex + 9) % cities.length);
selectCity(33);
