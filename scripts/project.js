const currentYearSpan = document.querySelector("#currentyear");
const today = new Date();
currentYearSpan.textContent = today.getFullYear();

const lastModifiedParagraph = document.querySelector("#lastmodified");
lastModifiedParagraph.textContent = `Last Modification: ${document.lastModified}`;

const options = [
  {
    place: "Cuzco",
    location: "It is the predilected place when you decided to visit Peru, Cuzco has so many historical places and nature that is one of the most visited places by the tourists",
    imageUrl:
    "https://cdn.getyourguide.com/image/format=auto%2Cfit=crop%2Cgravity=auto%2Cquality=60%2Cwidth=400%2Cheight=265%2Cdpr=2/tour_img/1a6ba5e210dc4b2e.jpeg"
  },
  {
    place: "Iquitos",
    location: "Enjoy the city or the nature. Iquitos is located in the jungle for that reason it is a great oppotunity to explore a see the wild while you enjoy all the things nature has to give.",
    imageUrl:
    "https://larepublica.cronosmedia.glr.pe/original/2024/08/11/66b951f7dd1365046c7b0940.jpg"
  },
];

function createOptionsCard() {
  const container = document.querySelector(".figcon");
  if (!container) return;

  container.innerHTML = "";

  options.forEach(option => {
    const card = document.createElement("section");
    const name = document.createElement("h3");
    const charac = document.createElement("p");
    const label = document.createElement("span");
    const img = document.createElement("img");

    name.textContent = option.place;

    label.className = "label";
    label.textContent = "";
    charac.append(label, option.location);

    img.src = option.imageUrl;
    img.alt = `${option.place} Option`;
    img.loading = "lazy";

    card.append(name, charac, img);
    container.appendChild(card);
  });
}

createOptionsCard();