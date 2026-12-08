// productos.js
// Data file for the motorbike store. It only holds data and tiny helper functions.
// Load it with a normal script tag BEFORE your other scripts:
// <script src="productos.js"></script>
// All values below are fictional sample data, including prices and kilometers.

// Array that holds every bike. Each bike is one object.
const productos = [
  // ---------- 1 - Yamaha MT-07 (the first object has a comment on every line) ----------
  {
    id: 1, // unique number, used in the address: product.html?id=1
    name: "Yamaha MT-07", // name shown on the cards and on the product page
    brand: "Yamaha", // used by the brand filter
    type: "Naked", // used by the type filter and the category icons
    year: 2021, // year of first registration, stored as a number so it can be sorted
    km: 18500, // kilometers as a number (not text), so sorting works
    license: "A2", // driving license needed: "A1/B", "A2" or "A"
    price: 6490, // price in euros, stored as a number (no symbol, no commas)
    engineCc: 689, // engine size in cubic centimeters, shown in the specs table
    power: 73, // power in horsepower, shown in the specs table
    fuel: "Petrol", // fuel type, shown in the specs table
    color: "Blue", // color, shown in the specs table
    condition: "Good", // condition of the bike, shown in the specs table
    stock: 3, // units available; the product page can show "Only 3 left"
    image: "/media/2025-Yamaha-MT07AS-EU-Ice_Storm-Studio-002-03.jpg", // photo used on the card in the store grid
    gallery: ["images/bikes/01-main.jpg", "images/bikes/01-side.jpg", "images/bikes/01-detail.jpg"], // three photos for the product page gallery
    description: "Lightweight and punchy twin, one of the most popular naked bikes for riders moving up to a bigger machine. One owner and full service history." // text shown on the product page
  },

  // ---------- 2 - Honda CB650R ----------
  {
    id: 2,
    name: "Honda CB650R",
    brand: "Honda",
    type: "Naked",
    year: 2020,
    km: 22300,
    license: "A2",
    price: 6990,
    engineCc: 649,
    power: 95,
    fuel: "Petrol",
    color: "Black",
    condition: "Good",
    stock: 2,
    image: "images/bikes/02-main.jpg",
    gallery: ["images/bikes/02-main.jpg", "images/bikes/02-side.jpg", "images/bikes/02-detail.jpg"],
    description: "Smooth four-cylinder engine with a modern neo-retro look. A comfortable and sporty choice for daily riding and weekend trips."
  },

  // ---------- 3 - Kawasaki Z650 ----------
  {
    id: 3,
    name: "Kawasaki Z650",
    brand: "Kawasaki",
    type: "Naked",
    year: 2022,
    km: 9800,
    license: "A2",
    price: 6890,
    engineCc: 649,
    power: 68,
    fuel: "Petrol",
    color: "Green",
    condition: "Like new",
    stock: 1,
    image: "images/bikes/03-main.jpg",
    gallery: ["images/bikes/03-main.jpg", "images/bikes/03-side.jpg", "images/bikes/03-detail.jpg"],
    description: "Easy to ride, light and agile in the city. Recently serviced, with new tires and a very clean bodywork."
  },

  // ---------- 4 - Kawasaki Ninja 400 ----------
  {
    id: 4,
    name: "Kawasaki Ninja 400",
    brand: "Kawasaki",
    type: "Sport",
    year: 2021,
    km: 14200,
    license: "A2",
    price: 5990,
    engineCc: 399,
    power: 45,
    fuel: "Petrol",
    color: "Green",
    condition: "Good",
    stock: 2,
    image: "images/bikes/04-main.jpg",
    gallery: ["images/bikes/04-main.jpg", "images/bikes/04-side.jpg", "images/bikes/04-detail.jpg"],
    description: "A friendly sport bike with a full fairing and sharp handling. Ideal as a first step into sport riding."
  },

  // ---------- 5 - Honda CBR650R ----------
  {
    id: 5,
    name: "Honda CBR650R",
    brand: "Honda",
    type: "Sport",
    year: 2022,
    km: 7600,
    license: "A2",
    price: 8490,
    engineCc: 649,
    power: 95,
    fuel: "Petrol",
    color: "Red",
    condition: "Like new",
    stock: 1,
    image: "images/bikes/05-main.jpg",
    gallery: ["images/bikes/05-main.jpg", "images/bikes/05-side.jpg", "images/bikes/05-detail.jpg"],
    description: "Sporty look with a relaxed riding position, so it is just as good for long rides as for a fast morning on a mountain road."
  },

  // ---------- 6 - Ducati Panigale V2 ----------
  {
    id: 6,
    name: "Ducati Panigale V2",
    brand: "Ducati",
    type: "Sport",
    year: 2021,
    km: 11000,
    license: "A",
    price: 13900,
    engineCc: 955,
    power: 155,
    fuel: "Petrol",
    color: "Red",
    condition: "Good",
    stock: 1,
    image: "images/bikes/06-main.jpg",
    gallery: ["images/bikes/06-main.jpg", "images/bikes/06-side.jpg", "images/bikes/06-detail.jpg"],
    description: "Italian superbike with a powerful twin engine and race-inspired electronics. For experienced riders who want maximum performance."
  },

  // ---------- 7 - BMW R 1250 GS (long name on purpose, used for the visual overflow bug) ----------
  {
    id: 7,
    name: "BMW R 1250 GS Adventure Edición 40 Aniversario",
    brand: "BMW",
    type: "Adventure",
    year: 2020,
    km: 28500,
    license: "A",
    price: 15990,
    engineCc: 1254,
    power: 136,
    fuel: "Petrol",
    color: "Yellow",
    condition: "Good",
    stock: 1,
    image: "images/bikes/07-main.jpg",
    gallery: ["images/bikes/07-main.jpg", "images/bikes/07-side.jpg", "images/bikes/07-detail.jpg"],
    description: "The reference adventure touring bike. Includes panniers, heated grips and a full service record. Ready for any long trip."
  },

  // ---------- 8 - Suzuki V-Strom 650 ----------
  {
    id: 8,
    name: "Suzuki V-Strom 650",
    brand: "Suzuki",
    type: "Adventure",
    year: 2019,
    km: 31000,
    license: "A2",
    price: 5990,
    engineCc: 645,
    power: 71,
    fuel: "Petrol",
    color: "Grey",
    condition: "Good",
    stock: 2,
    image: "images/bikes/08-main.jpg",
    gallery: ["images/bikes/08-main.jpg", "images/bikes/08-side.jpg", "images/bikes/08-detail.jpg"],
    description: "A reliable and comfortable all-rounder with a tall windscreen. Great value for commuting and touring."
  },

  // ---------- 9 - Triumph Tiger 900 ----------
  {
    id: 9,
    name: "Triumph Tiger 900",
    brand: "Triumph",
    type: "Adventure",
    year: 2022,
    km: 8900,
    license: "A",
    price: 11490,
    engineCc: 888,
    power: 95,
    fuel: "Petrol",
    color: "White",
    condition: "Like new",
    stock: 1,
    image: "images/bikes/09-main.jpg",
    gallery: ["images/bikes/09-main.jpg", "images/bikes/09-side.jpg", "images/bikes/09-detail.jpg"],
    description: "A three-cylinder engine with plenty of character, and a chassis that is just as happy on tarmac as on gravel roads."
  },

  // ---------- 10 - Vespa Primavera 125 ----------
  {
    id: 10,
    name: "Vespa Primavera 125",
    brand: "Vespa",
    type: "Scooter",
    year: 2022,
    km: 4200,
    license: "A1/B",
    price: 3290,
    engineCc: 125,
    power: 12,
    fuel: "Petrol",
    color: "Pastel green",
    condition: "Like new",
    stock: 4,
    image: "images/bikes/10-main.jpg",
    gallery: ["images/bikes/10-main.jpg", "images/bikes/10-side.jpg", "images/bikes/10-detail.jpg"],
    description: "The classic Italian scooter with its steel body and timeless style. Perfect for the city and easy to park."
  },

  // ---------- 11 - Honda PCX 125 ----------
  {
    id: 11,
    name: "Honda PCX 125",
    brand: "Honda",
    type: "Scooter",
    year: 2021,
    km: 12500,
    license: "A1/B",
    price: 2790,
    engineCc: 125,
    power: 12.5,
    fuel: "Petrol",
    color: "Silver",
    condition: "Good",
    stock: 3,
    image: "images/bikes/11-main.jpg",
    gallery: ["images/bikes/11-main.jpg", "images/bikes/11-side.jpg", "images/bikes/11-detail.jpg"],
    description: "Very economical scooter with generous storage under the seat and a smooth automatic gearbox."
  },

  // ---------- 12 - Yamaha NMAX 125 ----------
  {
    id: 12,
    name: "Yamaha NMAX 125",
    brand: "Yamaha",
    type: "Scooter",
    year: 2023,
    km: 3100,
    license: "A1/B",
    price: 3190,
    engineCc: 125,
    power: 12.2,
    fuel: "Petrol",
    color: "Matte grey",
    condition: "Like new",
    stock: 2,
    image: "images/bikes/12-main.jpg",
    gallery: ["images/bikes/12-main.jpg", "images/bikes/12-side.jpg", "images/bikes/12-detail.jpg"],
    description: "A modern urban scooter with large wheels for stability and a digital dashboard. Barely used."
  },

  // ---------- 13 - Royal Enfield Meteor 350 ----------
  {
    id: 13,
    name: "Royal Enfield Meteor 350",
    brand: "Royal Enfield",
    type: "Custom",
    year: 2022,
    km: 6700,
    license: "A2",
    price: 3990,
    engineCc: 349,
    power: 20,
    fuel: "Petrol",
    color: "Dark blue",
    condition: "Good",
    stock: 2,
    image: "images/bikes/13-main.jpg",
    gallery: ["images/bikes/13-main.jpg", "images/bikes/13-side.jpg", "images/bikes/13-detail.jpg"],
    description: "A relaxed cruiser with a low seat and a classic look. Not fast, but very comfortable and easy to love."
  },

  // ---------- 14 - Honda Rebel 500 ----------
  {
    id: 14,
    name: "Honda Rebel 500",
    brand: "Honda",
    type: "Custom",
    year: 2021,
    km: 10400,
    license: "A2",
    price: 5690,
    engineCc: 471,
    power: 46,
    fuel: "Petrol",
    color: "Black",
    condition: "Good",
    stock: 2,
    image: "images/bikes/14-main.jpg",
    gallery: ["images/bikes/14-main.jpg", "images/bikes/14-side.jpg", "images/bikes/14-detail.jpg"],
    description: "A minimalist bobber style with a low seat and a smooth twin engine. Great for relaxed rides and easy to customize."
  },

  // ---------- 15 - KTM 300 EXC ----------
  {
    id: 15,
    name: "KTM 300 EXC",
    brand: "KTM",
    type: "Enduro",
    year: 2020,
    km: 3600,
    license: "A",
    price: 7490,
    engineCc: 293,
    power: 55,
    fuel: "Petrol",
    color: "Orange",
    condition: "Good",
    stock: 1,
    image: "images/bikes/15-main.jpg",
    gallery: ["images/bikes/15-main.jpg", "images/bikes/15-side.jpg", "images/bikes/15-detail.jpg"],
    description: "A two-stroke enduro machine, light and powerful, built for technical trails. Fresh engine rebuild."
  },

  // ---------- 16 - Yamaha WR250F ----------
  {
    id: 16,
    name: "Yamaha WR250F",
    brand: "Yamaha",
    type: "Enduro",
    year: 2021,
    km: 2800,
    license: "A2",
    price: 5990,
    engineCc: 250,
    power: 40,
    fuel: "Petrol",
    color: "Blue",
    condition: "Good",
    stock: 2,
    image: "images/bikes/16-main.jpg",
    gallery: ["images/bikes/16-main.jpg", "images/bikes/16-side.jpg", "images/bikes/16-detail.jpg"],
    description: "A four-stroke off-road bike with a broad, predictable power band. A good choice for riders moving into enduro."
  }
];