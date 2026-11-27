export const productPhoto = "/wayne-look.png";

export const catalog = [
  {
    id: "jacket",
    name: "Black Hooded Jacket",
    price: 3490,
    description: "A black, longline jacket with a fur-trimmed hood and roomy front pockets.",
    photoAlt: "Black hooded jacket worn outdoors",
  },
  {
    id: "eyeglasses",
    name: "Dark-Frame Eyeglasses",
    price: 1290,
    description: "Slim, dark frames with softly rounded lenses.",
    photoAlt: "Dark-frame eyeglasses worn outdoors",
  },
  {
    id: "the-wayne",
    name: "The Wayne",
    price: 4780,
    description: "The featured WAYNE look in the original full-length photo.",
    photoAlt: "Full-length photo of a person wearing a black hooded jacket and dark-frame eyeglasses outdoors",
  },
];

export const pesos = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});
