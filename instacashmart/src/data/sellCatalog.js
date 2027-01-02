import { checkedOffer, offerLimit } from "../pages/sell/estimate";
import phoneImg from "../assets/categories/phone.webp";
import laptopImg from "../assets/categories/laptop.webp";
import tabletImg from "../assets/categories/tablet.webp";
import smartwatchImg from "../assets/categories/smartwatch.webp";
import earbudsImg from "../assets/categories/earbuds.webp";
import consoleImg from "../assets/categories/console.webp";
import cameraImg from "../assets/categories/camera.webp";
import { PHONE_LINEUP } from "./phoneLineup";
import { PHONE_PRICES } from "./phonePrices";
import { MISSING_PHONE_MODELS } from "./phoneMissing";
import { ADDED_PHONE_VARIANTS } from "./phoneVariantsAdded";

export const SELL_CATALOG = {
  phone: {
    brands: [
      "Apple",
      "Samsung",
      "OnePlus",
      "Xiaomi",
      "Redmi",
      "POCO",
      "Vivo",
      "Oppo",
      "Realme",
      "Motorola",
      "Nothing",
      "Nokia",
      "Infinix",
      "Tecno",
      "Honor",
      "iQOO",
      "Asus",
      "Sony",
      "LG",
      "Lenovo",
      "Ai+",
      "Google",
      "Huawei",
    ],
    models: {
      Apple: [
        {
          name: "Apple iPhone 17",
          base: 62000,
          series: "iPhone (numbered standard)",
        },
        {
          name: "Apple iPhone 16",
          base: 58000,
          series: "iPhone (numbered standard)",
        },
        {
          name: "Apple iPhone 15",
          base: 51000,
          series: "iPhone (numbered standard)",
        },
        {
          name: "Apple iPhone 14",
          base: 39500,
          series: "iPhone (numbered standard)",
        },
        {
          name: "Apple iPhone 13",
          base: 31000,
          series: "iPhone (numbered standard)",
        },
        {
          name: "Apple iPhone 12",
          base: 22000,
          series: "iPhone (numbered standard)",
        },
        {
          name: "Apple iPhone 11",
          base: 15000,
          series: "iPhone (numbered standard)",
        },
        {
          name: "Apple iPhone 16 Plus",
          base: 60000,
          series: "iPhone Plus",
        },
        {
          name: "Apple iPhone 15 Plus",
          base: 50000,
          series: "iPhone Plus",
        },
        {
          name: "Apple iPhone 14 Plus",
          base: 40000,
          series: "iPhone Plus",
        },
        {
          name: "Apple iPhone 8 Plus",
          base: 7000,
          series: "iPhone Plus",
        },
        {
          name: "Apple iPhone 17 Pro",
          base: 95000,
          series: "iPhone Pro",
        },
        {
          name: "Apple iPhone 16 Pro",
          base: 81000,
          series: "iPhone Pro",
        },
        {
          name: "Apple iPhone 15 Pro",
          base: 72500,
          series: "iPhone Pro",
        },
        {
          name: "Apple iPhone 14 Pro",
          base: 55000,
          series: "iPhone Pro",
        },
        {
          name: "Apple iPhone 13 Pro",
          base: 42000,
          series: "iPhone Pro",
        },
        {
          name: "Apple iPhone 12 Pro",
          base: 30000,
          series: "iPhone Pro",
        },
        {
          name: "Apple iPhone 11 Pro",
          base: 20000,
          series: "iPhone Pro",
        },
        {
          name: "Apple iPhone 17 Pro Max",
          base: 110000,
          series: "iPhone Pro Max",
        },
        {
          name: "Apple iPhone 16 Pro Max",
          base: 92000,
          series: "iPhone Pro Max",
        },
        {
          name: "Apple iPhone 15 Pro Max",
          base: 84500,
          series: "iPhone Pro Max",
        },
        {
          name: "Apple iPhone 14 Pro Max",
          base: 64000,
          series: "iPhone Pro Max",
        },
        {
          name: "Apple iPhone 13 Pro Max",
          base: 48000,
          series: "iPhone Pro Max",
        },
        {
          name: "Apple iPhone 12 Pro Max",
          base: 34000,
          series: "iPhone Pro Max",
        },
        {
          name: "Apple iPhone 11 Pro Max",
          base: 24000,
          series: "iPhone Pro Max",
        },
        {
          name: "Apple iPhone 13 mini",
          base: 26000,
          series: "iPhone mini (legacy)",
        },
        {
          name: "Apple iPhone 12 mini",
          base: 18000,
          series: "iPhone mini (legacy)",
        },
        {
          name: "Apple iPhone Air",
          base: 70000,
          series: "iPhone Air",
        },
        {
          name: "Apple iPhone 16e",
          base: 42000,
          series: "iPhone e / SE (budget line)",
        },
        {
          name: "Apple iPhone SE (3rd generation)",
          base: 16000,
          series: "iPhone e / SE (budget line)",
        },
        {
          name: "Apple iPhone SE (2nd generation)",
          base: 9000,
          series: "iPhone e / SE (budget line)",
        },
      ],
      Samsung: [
        {
          name: "Samsung Galaxy S25 Ultra",
          base: 92000,
        },
        {
          name: "Samsung Galaxy S25 Plus",
          base: 64000,
        },
        {
          name: "Samsung Galaxy S25 Edge",
          base: 58000,
        },
        {
          name: "Samsung Galaxy S25",
          base: 52000,
        },
        {
          name: "Samsung Galaxy S25 FE",
          base: 34000,
        },
        {
          name: "Samsung Galaxy S24 Ultra",
          base: 78000,
        },
        {
          name: "Samsung Galaxy S24 Plus",
          base: 56000,
        },
        {
          name: "Samsung Galaxy S24",
          base: 45000,
        },
        {
          name: "Samsung Galaxy S24 FE",
          base: 28000,
        },
        {
          name: "Samsung Galaxy S23 Ultra",
          base: 51000,
        },
        {
          name: "Samsung Galaxy S23",
          base: 32000,
        },
        {
          name: "Samsung Galaxy S23 FE",
          base: 22000,
        },
        {
          name: "Samsung Galaxy S22 Ultra",
          base: 34000,
        },
        {
          name: "Samsung Galaxy S22",
          base: 26000,
        },
        {
          name: "Samsung Galaxy S21 Ultra",
          base: 24000,
        },
        {
          name: "Samsung Galaxy S21 FE",
          base: 15000,
        },
        {
          name: "Samsung Galaxy S20 FE",
          base: 11000,
        },
        {
          name: "Samsung Galaxy S10",
          base: 6500,
        },
        {
          name: "Samsung Galaxy Z Fold 7",
          base: 105000,
        },
        {
          name: "Samsung Galaxy Z Fold 6",
          base: 78000,
        },
        {
          name: "Samsung Galaxy Z Fold 5",
          base: 62000,
        },
        {
          name: "Samsung Galaxy Z Fold 4",
          base: 42000,
        },
        {
          name: "Samsung Galaxy Z Fold 3",
          base: 28000,
        },
        {
          name: "Samsung Galaxy Z Flip 7",
          base: 58000,
        },
        {
          name: "Samsung Galaxy Z Flip 6",
          base: 45000,
        },
        {
          name: "Samsung Galaxy Z Flip 5",
          base: 38000,
        },
        {
          name: "Samsung Galaxy Z Flip 4",
          base: 22000,
        },
        {
          name: "Samsung Galaxy Z Flip 3",
          base: 14000,
        },
        {
          name: "Samsung Galaxy A56",
          base: 24000,
        },
        {
          name: "Samsung Galaxy A55 5G",
          base: 15500,
        },
        {
          name: "Samsung Galaxy A36",
          base: 18000,
        },
        {
          name: "Samsung Galaxy A35",
          base: 13000,
        },
        {
          name: "Samsung Galaxy A54",
          base: 12500,
        },
        {
          name: "Samsung Galaxy A34",
          base: 10500,
        },
        {
          name: "Samsung Galaxy A26",
          base: 11000,
        },
        {
          name: "Samsung Galaxy A25",
          base: 9000,
        },
        {
          name: "Samsung Galaxy A16",
          base: 8000,
        },
        {
          name: "Samsung Galaxy A15",
          base: 7000,
        },
        {
          name: "Samsung Galaxy A14",
          base: 5500,
        },
        {
          name: "Samsung Galaxy A73",
          base: 11000,
        },
        {
          name: "Samsung Galaxy A52",
          base: 7500,
        },
        {
          name: "Samsung Galaxy A51",
          base: 5000,
        },
        {
          name: "Samsung Galaxy A50",
          base: 4000,
        },
        {
          name: "Samsung Galaxy M55",
          base: 12000,
        },
        {
          name: "Samsung Galaxy M35",
          base: 9500,
        },
        {
          name: "Samsung Galaxy M34 5G",
          base: 7500,
        },
        {
          name: "Samsung Galaxy M15",
          base: 6500,
        },
        {
          name: "Samsung Galaxy M14",
          base: 5000,
        },
        {
          name: "Samsung Galaxy M33",
          base: 5500,
        },
        {
          name: "Samsung Galaxy M32",
          base: 4500,
        },
        {
          name: "Samsung Galaxy M31",
          base: 4000,
        },
        {
          name: "Samsung Galaxy M21",
          base: 3000,
        },
        {
          name: "Samsung Galaxy F55",
          base: 13000,
        },
        {
          name: "Samsung Galaxy F54",
          base: 9500,
        },
        {
          name: "Samsung Galaxy F34",
          base: 8000,
        },
        {
          name: "Samsung Galaxy F15",
          base: 6500,
        },
        {
          name: "Samsung Galaxy F23",
          base: 5000,
        },
        {
          name: "Samsung Galaxy F62",
          base: 5500,
        },
        {
          name: "Samsung Galaxy F41",
          base: 3500,
        },
        {
          name: "Samsung Galaxy XCover 7",
          base: 14000,
        },
        {
          name: "Samsung Galaxy XCover6 Pro",
          base: 12000,
        },
        {
          name: "Samsung Galaxy XCover 5",
          base: 6000,
        },
        {
          name: "Samsung Galaxy XCover 4s",
          base: 3500,
        },
        {
          name: "Samsung Galaxy Note 20 Ultra",
          base: 22000,
        },
        {
          name: "Samsung Galaxy Note 20",
          base: 14000,
        },
        {
          name: "Samsung Galaxy Note 10 Plus",
          base: 11000,
        },
        {
          name: "Samsung Galaxy Note 10 Lite",
          base: 7000,
        },
        {
          name: "Samsung Galaxy Note 9",
          base: 6500,
        },
        {
          name: "Samsung Galaxy Note 8",
          base: 4500,
        },
        {
          name: "Samsung Galaxy J8",
          base: 2000,
        },
        {
          name: "Samsung Galaxy J7 Pro",
          base: 2000,
        },
        {
          name: "Samsung Galaxy J7 Prime",
          base: 1500,
        },
        {
          name: "Samsung Galaxy J6",
          base: 1800,
        },
        {
          name: "Samsung Galaxy J5 Prime",
          base: 1200,
        },
        {
          name: "Samsung Galaxy J2 Pro",
          base: 1000,
        },
        {
          name: "Samsung Galaxy C9 Pro",
          base: 2500,
        },
        {
          name: "Samsung Galaxy C7 Pro",
          base: 2000,
        },
        {
          name: "Samsung Galaxy C5 Pro",
          base: 1500,
        },
        {
          name: "Samsung Galaxy On8",
          base: 1800,
        },
        {
          name: "Samsung Galaxy On Max",
          base: 1800,
        },
        {
          name: "Samsung Galaxy On Nxt",
          base: 1500,
        },
        {
          name: "Samsung Galaxy On7 Pro",
          base: 1200,
        },
        {
          name: "Samsung Galaxy On5 Pro",
          base: 900,
        },
        {
          name: "Samsung Galaxy Core Prime",
          base: 600,
        },
        {
          name: "Samsung Galaxy Core 2",
          base: 500,
        },
        {
          name: "Samsung Galaxy Core",
          base: 400,
        },
        {
          name: "Samsung Galaxy Grand Prime Plus",
          base: 1000,
        },
        {
          name: "Samsung Galaxy Grand Prime",
          base: 800,
        },
        {
          name: "Samsung Galaxy Grand 2",
          base: 700,
        },
        {
          name: "Samsung Galaxy Grand Neo",
          base: 600,
        },
        {
          name: "Samsung Galaxy Grand Quattro",
          base: 500,
        },
        {
          name: "Samsung Galaxy Ace 4",
          base: 400,
        },
        {
          name: "Samsung Galaxy Ace 3",
          base: 400,
        },
        {
          name: "Samsung Galaxy Ace 2",
          base: 300,
        },
        {
          name: "Samsung Galaxy Ace Plus",
          base: 300,
        },
        {
          name: "Samsung Galaxy Ace",
          base: 300,
        },
        {
          name: "Samsung Galaxy Mega 6.3",
          base: 800,
        },
        {
          name: "Samsung Galaxy Mega 5.8",
          base: 600,
        },
        {
          name: "Samsung Galaxy Mega 2",
          base: 700,
        },
        {
          name: "Samsung Galaxy Y Plus",
          base: 250,
        },
        {
          name: "Samsung Galaxy Y Duos",
          base: 250,
        },
        {
          name: "Samsung Galaxy Y",
          base: 200,
        },
      ],
      OnePlus: [
        {
          name: "OnePlus 13",
          base: 50000,
          series: "Number Series",
        },
        {
          name: "OnePlus 12 (16GB RAM)",
          base: 41000,
          series: "Number Series",
        },
        {
          name: "OnePlus 11 5G",
          base: 27000,
          series: "Number Series",
        },
        {
          name: "OnePlus 10 Pro",
          base: 22000,
          series: "Number Series",
        },
        {
          name: "OnePlus 9 Pro",
          base: 17000,
          series: "Number Series",
        },
        {
          name: "OnePlus 8 Pro",
          base: 13000,
          series: "Number Series",
        },
        {
          name: "OnePlus 7 Pro",
          base: 9000,
          series: "Number Series",
        },
        {
          name: "OnePlus 13R",
          base: 32000,
          series: "R Series",
        },
        {
          name: "OnePlus 12R",
          base: 28500,
          series: "R Series",
        },
        {
          name: "OnePlus 11R",
          base: 18000,
          series: "R Series",
        },
        {
          name: "OnePlus 10R",
          base: 14000,
          series: "R Series",
        },
        {
          name: "OnePlus 10T",
          base: 16000,
          series: "T Series (legacy)",
        },
        {
          name: "OnePlus 8T",
          base: 11000,
          series: "T Series (legacy)",
        },
        {
          name: "OnePlus 7T",
          base: 8000,
          series: "T Series (legacy)",
        },
        {
          name: "OnePlus 6T",
          base: 6000,
          series: "T Series (legacy)",
        },
        {
          name: "OnePlus Nord 4",
          base: 20000,
          series: "Nord",
        },
        {
          name: "OnePlus Nord 3",
          base: 16500,
          series: "Nord",
        },
        {
          name: "OnePlus Nord 2",
          base: 9000,
          series: "Nord",
        },
        {
          name: "OnePlus Nord",
          base: 6000,
          series: "Nord",
        },
        {
          name: "OnePlus Nord CE 4",
          base: 11500,
          series: "Nord CE",
        },
        {
          name: "OnePlus Nord CE 3",
          base: 9000,
          series: "Nord CE",
        },
        {
          name: "OnePlus Nord CE 2",
          base: 6500,
          series: "Nord CE",
        },
        {
          name: "OnePlus Nord CE",
          base: 5000,
          series: "Nord CE",
        },
        {
          name: "OnePlus Nord N30",
          base: 7000,
          series: "Nord N (regional)",
        },
        {
          name: "OnePlus Nord N20",
          base: 5000,
          series: "Nord N (regional)",
        },
        {
          name: "OnePlus Nord N10",
          base: 4000,
          series: "Nord N (regional)",
        },
        {
          name: "OnePlus Nord 2T",
          base: 10000,
          series: "Nord 2T / CE Lite sub-lines",
        },
        {
          name: "OnePlus Nord CE 4 Lite",
          base: 8500,
          series: "Nord 2T / CE Lite sub-lines",
        },
        {
          name: "OnePlus Nord CE 3 Lite",
          base: 7000,
          series: "Nord 2T / CE Lite sub-lines",
        },
        {
          name: "OnePlus Nord CE 2 Lite",
          base: 5000,
          series: "Nord 2T / CE Lite sub-lines",
        },
        {
          name: "OnePlus Open",
          base: 70000,
          series: "Open (foldable)",
        },
        {
          name: "OnePlus Ace 3",
          base: 22000,
          series: "Ace (mainly China)",
        },
        {
          name: "OnePlus Ace 2",
          base: 15000,
          series: "Ace (mainly China)",
        },
        {
          name: "OnePlus Ace Pro",
          base: 16000,
          series: "Ace Pro (regional naming)",
        },
      ],
      Xiaomi: [
        {
          name: "Xiaomi 15 Ultra",
          base: 70000,
          series: "Xiaomi Number Series",
        },
        {
          name: "Xiaomi 15",
          base: 50000,
          series: "Xiaomi Number Series",
        },
        {
          name: "Xiaomi 14 Ultra",
          base: 48000,
          series: "Xiaomi Number Series",
        },
        {
          name: "Xiaomi 14",
          base: 36000,
          series: "Xiaomi Number Series",
        },
        {
          name: "Xiaomi 13 Pro",
          base: 31000,
          series: "Xiaomi Number Series",
        },
        {
          name: "Xiaomi 12 Pro",
          base: 20000,
          series: "Xiaomi Number Series",
        },
        {
          name: "Xiaomi Mi 11 Ultra",
          base: 22000,
          series: "Xiaomi Number Series",
        },
        {
          name: "Xiaomi 14T Pro",
          base: 32000,
          series: "Xiaomi T Series",
        },
        {
          name: "Xiaomi 13T Pro",
          base: 26000,
          series: "Xiaomi T Series",
        },
        {
          name: "Xiaomi 11T Pro",
          base: 14000,
          series: "Xiaomi T Series",
        },
        {
          name: "Xiaomi Mi 10T Pro",
          base: 10000,
          series: "Xiaomi T Series",
        },
        {
          name: "Xiaomi MIX 4",
          base: 18000,
          series: "Xiaomi MIX",
        },
        {
          name: "Xiaomi Mi MIX 3",
          base: 7000,
          series: "Xiaomi MIX",
        },
        {
          name: "Xiaomi Mi MIX 2",
          base: 5000,
          series: "Xiaomi MIX",
        },
        {
          name: "Xiaomi 14 Civi",
          base: 22000,
          series: "Xiaomi Civi",
        },
        {
          name: "Xiaomi Civi 3",
          base: 15000,
          series: "Xiaomi Civi",
        },
        {
          name: "Xiaomi MIX Fold 3",
          base: 45000,
          series: "Xiaomi Fold / MIX Fold (regional/legacy)",
        },
        {
          name: "Xiaomi MIX Fold 2",
          base: 32000,
          series: "Xiaomi Fold / MIX Fold (regional/legacy)",
        },
        {
          name: "Xiaomi MIX Flip",
          base: 35000,
          series: "Xiaomi Fold / MIX Fold (regional/legacy)",
        },
        {
          name: "Xiaomi Mi A3",
          base: 3000,
          series: "Xiaomi A (Android One, legacy)",
        },
        {
          name: "Xiaomi Mi A2",
          base: 2500,
          series: "Xiaomi A (Android One, legacy)",
        },
        {
          name: "Xiaomi Mi A1",
          base: 2000,
          series: "Xiaomi A (Android One, legacy)",
        },
      ],
      Redmi: [
        {
          name: "Redmi Note 14 Pro+",
          base: 22000,
          series: "Redmi Note",
        },
        {
          name: "Redmi Note 13 Pro+",
          base: 16000,
          series: "Redmi Note",
        },
        {
          name: "Redmi Note 13 Pro",
          base: 12500,
          series: "Redmi Note",
        },
        {
          name: "Redmi Note 12 Pro",
          base: 9500,
          series: "Redmi Note",
        },
        {
          name: "Redmi Note 12 5G",
          base: 8000,
          series: "Redmi Note",
        },
        {
          name: "Redmi Note 11",
          base: 6000,
          series: "Redmi Note",
        },
        {
          name: "Redmi Note 10 Pro",
          base: 7000,
          series: "Redmi Note",
        },
        {
          name: "Redmi Note 9 Pro",
          base: 5000,
          series: "Redmi Note",
        },
        {
          name: "Redmi Note 8 Pro",
          base: 4000,
          series: "Redmi Note",
        },
        {
          name: "Redmi Note 7 Pro",
          base: 3000,
          series: "Redmi Note",
        },
        {
          name: "Redmi 13 5G",
          base: 7000,
          series: "Redmi Number",
        },
        {
          name: "Redmi 12 5G",
          base: 5500,
          series: "Redmi Number",
        },
        {
          name: "Redmi 10",
          base: 4000,
          series: "Redmi Number",
        },
        {
          name: "Redmi 9",
          base: 3000,
          series: "Redmi Number",
        },
        {
          name: "Redmi 8",
          base: 2200,
          series: "Redmi Number",
        },
        {
          name: "Redmi A3",
          base: 3500,
          series: "Redmi A",
        },
        {
          name: "Redmi A2",
          base: 2500,
          series: "Redmi A",
        },
        {
          name: "Redmi A1",
          base: 2000,
          series: "Redmi A",
        },
        {
          name: "Redmi K70 Pro",
          base: 30000,
          series: "Redmi K",
        },
        {
          name: "Redmi K50i",
          base: 14000,
          series: "Redmi K",
        },
        {
          name: "Redmi K20 Pro",
          base: 9000,
          series: "Redmi K",
        },
        {
          name: "Redmi Turbo 4 Pro",
          base: 25000,
          series: "Redmi Turbo",
        },
        {
          name: "Redmi Turbo 3",
          base: 18000,
          series: "Redmi Turbo",
        },
        {
          name: "Redmi 14C 5G",
          base: 5500,
          series: "Redmi C",
        },
        {
          name: "Redmi 13C 5G",
          base: 4500,
          series: "Redmi C",
        },
        {
          name: "Redmi 12C",
          base: 3500,
          series: "Redmi C",
        },
        {
          name: "Redmi Y3",
          base: 2000,
          series: "Redmi Y (legacy/regional)",
        },
        {
          name: "Redmi Y2",
          base: 1500,
          series: "Redmi Y (legacy/regional)",
        },
        {
          name: "Redmi Y1",
          base: 1200,
          series: "Redmi Y (legacy/regional)",
        },
      ],
      POCO: [
        {
          name: "POCO F7",
          base: 26000,
          series: "POCO F",
        },
        {
          name: "POCO F6",
          base: 17500,
          series: "POCO F",
        },
        {
          name: "POCO F5",
          base: 14000,
          series: "POCO F",
        },
        {
          name: "POCO F1",
          base: 4000,
          series: "POCO F",
        },
        {
          name: "POCO X7 Pro",
          base: 18000,
          series: "POCO X",
        },
        {
          name: "POCO X6 Pro",
          base: 13500,
          series: "POCO X",
        },
        {
          name: "POCO X5 Pro",
          base: 11000,
          series: "POCO X",
        },
        {
          name: "POCO X3 Pro",
          base: 7000,
          series: "POCO X",
        },
        {
          name: "POCO M7 Pro",
          base: 10000,
          series: "POCO M",
        },
        {
          name: "POCO M6 Pro",
          base: 7000,
          series: "POCO M",
        },
        {
          name: "POCO M4 Pro",
          base: 5000,
          series: "POCO M",
        },
        {
          name: "POCO C75",
          base: 5000,
          series: "POCO C",
        },
        {
          name: "POCO C65",
          base: 3800,
          series: "POCO C",
        },
        {
          name: "POCO C55",
          base: 3000,
          series: "POCO C",
        },
      ],
      Vivo: [
        {
          name: "Vivo X200 Pro",
          base: 62000,
          series: "X",
        },
        {
          name: "Vivo X100 Pro",
          base: 49000,
          series: "X",
        },
        {
          name: "Vivo X90",
          base: 28000,
          series: "X",
        },
        {
          name: "Vivo X80 Pro",
          base: 26000,
          series: "X",
        },
        {
          name: "Vivo X70 Pro+",
          base: 20000,
          series: "X",
        },
        {
          name: "Vivo X60 Pro",
          base: 14000,
          series: "X",
        },
        {
          name: "Vivo V40 Pro",
          base: 26000,
          series: "V",
        },
        {
          name: "Vivo V30 Pro",
          base: 23500,
          series: "V",
        },
        {
          name: "Vivo V29 Pro",
          base: 16000,
          series: "V",
        },
        {
          name: "Vivo V27 Pro",
          base: 13000,
          series: "V",
        },
        {
          name: "Vivo V25 Pro",
          base: 10000,
          series: "V",
        },
        {
          name: "Vivo Y200",
          base: 9000,
          series: "Y",
        },
        {
          name: "Vivo Y100",
          base: 7500,
          series: "Y",
        },
        {
          name: "Vivo Y58 5G",
          base: 7000,
          series: "Y",
        },
        {
          name: "Vivo Y28 5G",
          base: 5500,
          series: "Y",
        },
        {
          name: "Vivo Y56 5G",
          base: 5000,
          series: "Y",
        },
        {
          name: "Vivo T3 Ultra",
          base: 18000,
          series: "T",
        },
        {
          name: "Vivo T2 Pro",
          base: 12000,
          series: "T",
        },
        {
          name: "Vivo T3 5G",
          base: 9500,
          series: "T",
        },
        {
          name: "Vivo T1 Pro",
          base: 8000,
          series: "T",
        },
        {
          name: "Vivo S19 Pro",
          base: 25000,
          series: "S",
        },
        {
          name: "Vivo S18",
          base: 18000,
          series: "S",
        },
        {
          name: "Vivo S1 Pro",
          base: 5000,
          series: "S",
        },
        {
          name: "Vivo X Fold3 Pro",
          base: 85000,
          series: "X Fold",
        },
        {
          name: "Vivo X Fold2",
          base: 40000,
          series: "X Fold",
        },
        {
          name: "Vivo NEX 3",
          base: 9000,
          series: "NEX (legacy)",
        },
        {
          name: "Vivo NEX S",
          base: 6000,
          series: "NEX (legacy)",
        },
        {
          name: "Vivo U20",
          base: 2500,
          series: "U (legacy/regional)",
        },
        {
          name: "Vivo U10",
          base: 2000,
          series: "U (legacy/regional)",
        },
        {
          name: "Vivo Z1 Pro",
          base: 3000,
          series: "Z (legacy/regional)",
        },
        {
          name: "Vivo Z1x",
          base: 3000,
          series: "Z (legacy/regional)",
        },
      ],
      Oppo: [
        {
          name: "Oppo Find X8 Pro",
          base: 60000,
          series: "Find X",
        },
        {
          name: "Oppo Find X7 Ultra",
          base: 46000,
          series: "Find X",
        },
        {
          name: "Oppo Find X5 Pro",
          base: 30000,
          series: "Find X",
        },
        {
          name: "Oppo Find X3 Pro",
          base: 20000,
          series: "Find X",
        },
        {
          name: "Oppo Find X2 Pro",
          base: 14000,
          series: "Find X",
        },
        {
          name: "Oppo Find N5",
          base: 80000,
          series: "Find N (foldables)",
        },
        {
          name: "Oppo Find N3",
          base: 55000,
          series: "Find N (foldables)",
        },
        {
          name: "Oppo Find N3 Flip",
          base: 38000,
          series: "Find N (foldables)",
        },
        {
          name: "Oppo Find N2 Flip",
          base: 25000,
          series: "Find N (foldables)",
        },
        {
          name: "Oppo Reno 13 Pro",
          base: 32000,
          series: "Reno",
        },
        {
          name: "Oppo Reno 12 Pro",
          base: 26000,
          series: "Reno",
        },
        {
          name: "Oppo Reno 11 Pro",
          base: 21000,
          series: "Reno",
        },
        {
          name: "Oppo Reno 10 Pro",
          base: 16000,
          series: "Reno",
        },
        {
          name: "Oppo Reno 8 Pro",
          base: 13000,
          series: "Reno",
        },
        {
          name: "Oppo A3 Pro",
          base: 9000,
          series: "A",
        },
        {
          name: "Oppo A79 5G",
          base: 6500,
          series: "A",
        },
        {
          name: "Oppo A78 5G",
          base: 6000,
          series: "A",
        },
        {
          name: "Oppo A59 5G",
          base: 5500,
          series: "A",
        },
        {
          name: "Oppo A17",
          base: 3000,
          series: "A",
        },
        {
          name: "Oppo F27 Pro+",
          base: 14000,
          series: "F",
        },
        {
          name: "Oppo F25 Pro",
          base: 11000,
          series: "F",
        },
        {
          name: "Oppo F21 Pro",
          base: 8000,
          series: "F",
        },
        {
          name: "Oppo F19 Pro",
          base: 6000,
          series: "F",
        },
        {
          name: "Oppo K12x",
          base: 8000,
          series: "K",
        },
        {
          name: "Oppo K10",
          base: 6000,
          series: "K",
        },
        {
          name: "Oppo R17 Pro",
          base: 7000,
          series: "R (legacy/regional)",
        },
        {
          name: "Oppo R15 Pro",
          base: 5000,
          series: "R (legacy/regional)",
        },
        {
          name: "Oppo R11s",
          base: 3500,
          series: "R (legacy/regional)",
        },
        {
          name: "Oppo Ace2",
          base: 8000,
          series: "Ace (legacy / revived in some markets)",
        },
        {
          name: "Oppo N3",
          base: 2500,
          series: "N (legacy camera-focused)",
        },
        {
          name: "Oppo N1",
          base: 2000,
          series: "N (legacy camera-focused)",
        },
        {
          name: "Oppo Neo 7",
          base: 1200,
          series: "Neo (legacy/regional)",
        },
        {
          name: "Oppo Neo 5",
          base: 900,
          series: "Neo (legacy/regional)",
        },
        {
          name: "Oppo Mirror 5",
          base: 1000,
          series: "Mirror (legacy/regional)",
        },
        {
          name: "Oppo Mirror 3",
          base: 800,
          series: "Mirror (legacy/regional)",
        },
        {
          name: "Oppo Joy 3",
          base: 600,
          series: "Joy (legacy/regional)",
        },
        {
          name: "Oppo Joy Plus",
          base: 500,
          series: "Joy (legacy/regional)",
        },
        {
          name: "Oppo U3",
          base: 1500,
          series: "U (legacy/regional)",
        },
      ],
      Realme: [
        {
          name: "Realme GT 7 Pro",
          base: 35000,
          series: "GT",
        },
        {
          name: "Realme GT 6",
          base: 19500,
          series: "GT",
        },
        {
          name: "Realme GT 6T",
          base: 17000,
          series: "GT",
        },
        {
          name: "Realme GT 2 Pro",
          base: 14000,
          series: "GT",
        },
        {
          name: "Realme GT Neo 3",
          base: 11000,
          series: "GT",
        },
        {
          name: "Realme 13 5G",
          base: 9000,
          series: "Number Series",
        },
        {
          name: "Realme 12 5G",
          base: 8000,
          series: "Number Series",
        },
        {
          name: "Realme 11 5G",
          base: 7000,
          series: "Number Series",
        },
        {
          name: "Realme 10",
          base: 5000,
          series: "Number Series",
        },
        {
          name: "Realme 9",
          base: 4500,
          series: "Number Series",
        },
        {
          name: "Realme 14 Pro+",
          base: 20000,
          series: "Pro / Pro+",
        },
        {
          name: "Realme 13 Pro+",
          base: 17000,
          series: "Pro / Pro+",
        },
        {
          name: "Realme 12 Pro+",
          base: 14500,
          series: "Pro / Pro+",
        },
        {
          name: "Realme 12 Pro",
          base: 12000,
          series: "Pro / Pro+",
        },
        {
          name: "Realme 11 Pro+",
          base: 12000,
          series: "Pro / Pro+",
        },
        {
          name: "Realme P3 Pro",
          base: 15000,
          series: "P Series",
        },
        {
          name: "Realme P2 Pro",
          base: 13000,
          series: "P Series",
        },
        {
          name: "Realme P1 Pro",
          base: 9000,
          series: "P Series",
        },
        {
          name: "Realme Narzo 70 Pro",
          base: 9000,
          series: "Narzo",
        },
        {
          name: "Realme Narzo 60 Pro",
          base: 8500,
          series: "Narzo",
        },
        {
          name: "Realme Narzo 50",
          base: 5000,
          series: "Narzo",
        },
        {
          name: "Realme C67 5G",
          base: 5000,
          series: "C Series",
        },
        {
          name: "Realme C65",
          base: 4000,
          series: "C Series",
        },
        {
          name: "Realme C55",
          base: 3500,
          series: "C Series",
        },
        {
          name: "Realme C53",
          base: 3000,
          series: "C Series",
        },
        {
          name: "Realme V60",
          base: 4000,
          series: "V Series (China)",
        },
        {
          name: "Realme V50",
          base: 3500,
          series: "V Series (China)",
        },
        {
          name: "Realme Q5 Pro",
          base: 9000,
          series: "Q Series (China)",
        },
        {
          name: "Realme Q3 Pro",
          base: 6000,
          series: "Q Series (China)",
        },
        {
          name: "Realme X50 Pro",
          base: 7000,
          series: "X Series (legacy)",
        },
        {
          name: "Realme X7 Pro",
          base: 6000,
          series: "X Series (legacy)",
        },
        {
          name: "Realme X",
          base: 3000,
          series: "X Series (legacy)",
        },
        {
          name: "Realme U1",
          base: 1500,
          series: "U Series (legacy)",
        },
        {
          name: "Realme XT",
          base: 2500,
          series: "XT (legacy)",
        },
        {
          name: "Realme Narzo N55",
          base: 4500,
          series: "N Series (regional/legacy)",
        },
        {
          name: "Realme Narzo N53",
          base: 3500,
          series: "N Series (regional/legacy)",
        },
      ],
      Motorola: [
        {
          name: "Motorola Razr 50 Ultra",
          base: 45000,
          series: "Razr",
        },
        {
          name: "Motorola Razr 50",
          base: 30000,
          series: "Razr",
        },
        {
          name: "Motorola Razr 40 Ultra",
          base: 24000,
          series: "Razr",
        },
        {
          name: "Motorola Razr 40",
          base: 18000,
          series: "Razr",
        },
        {
          name: "Motorola Edge 60 Pro",
          base: 20000,
          series: "Edge",
        },
        {
          name: "Motorola Edge 30 Ultra",
          base: 18000,
          series: "Edge",
        },
        {
          name: "Motorola Edge 50 Pro",
          base: 15500,
          series: "Edge",
        },
        {
          name: "Motorola Edge 50 Fusion",
          base: 12000,
          series: "Edge",
        },
        {
          name: "Motorola Edge 40",
          base: 11500,
          series: "Edge",
        },
        {
          name: "Moto G85 5G",
          base: 9000,
          series: "Moto G",
        },
        {
          name: "Moto G64 5G",
          base: 7000,
          series: "Moto G",
        },
        {
          name: "Moto G84 5G",
          base: 6500,
          series: "Moto G",
        },
        {
          name: "Moto G54 5G",
          base: 6000,
          series: "Moto G",
        },
        {
          name: "Moto G34 5G",
          base: 4500,
          series: "Moto G",
        },
        {
          name: "Moto E32",
          base: 2500,
          series: "Moto E",
        },
        {
          name: "Moto E40",
          base: 2200,
          series: "Moto E",
        },
        {
          name: "Moto E13",
          base: 2000,
          series: "Moto E",
        },
        {
          name: "Moto X4",
          base: 2500,
          series: "Moto X (legacy / selective revival)",
        },
        {
          name: "Moto X Style",
          base: 1500,
          series: "Moto X (legacy / selective revival)",
        },
        {
          name: "Moto Z3",
          base: 3000,
          series: "Moto Z (legacy)",
        },
        {
          name: "Moto Z2 Play",
          base: 2500,
          series: "Moto Z (legacy)",
        },
        {
          name: "Moto Z",
          base: 2000,
          series: "Moto Z (legacy)",
        },
        {
          name: "Motorola One Fusion+",
          base: 4000,
          series: "Moto One (legacy)",
        },
        {
          name: "Motorola One Action",
          base: 2500,
          series: "Moto One (legacy)",
        },
        {
          name: "Motorola One Power",
          base: 2500,
          series: "Moto One (legacy)",
        },
        {
          name: "Moto C Plus",
          base: 800,
          series: "Moto C (legacy)",
        },
        {
          name: "Moto C",
          base: 600,
          series: "Moto C (legacy)",
        },
        {
          name: "Moto M",
          base: 1200,
          series: "Moto M (legacy)",
        },
        {
          name: "Motorola P30",
          base: 1500,
          series: "Moto P (regional/legacy)",
        },
        {
          name: "Motorola ThinkPhone",
          base: 18000,
          series: "ThinkPhone",
        },
        {
          name: "Motorola Defy 2",
          base: 15000,
          series: "Defy (rugged, selective releases)",
        },
        {
          name: "Motorola Defy (2021)",
          base: 6000,
          series: "Defy (rugged, selective releases)",
        },
      ],
      Nothing: [
        {
          name: "Nothing Phone (2)",
          base: 20500,
        },
        {
          name: "Nothing Phone (2a)",
          base: 12000,
        },
        {
          name: "Nothing Phone (1)",
          base: 9500,
        },
        {
          name: "CMF Phone 1",
          base: 6000,
        },
      ],
      Nokia: [
        {
          name: "Nokia X30 5G",
          base: 9000,
        },
        {
          name: "Nokia G42 5G",
          base: 4500,
        },
        {
          name: "Nokia C32",
          base: 2500,
        },
      ],
      Infinix: [
        {
          name: "Infinix GT 20 Pro",
          base: 9500,
        },
        {
          name: "Infinix Zero 30 5G",
          base: 8500,
        },
        {
          name: "Infinix Note 40 Pro",
          base: 7500,
        },
        {
          name: "Infinix Hot 40i",
          base: 3000,
        },
      ],
      Tecno: [
        {
          name: "Tecno Phantom V Fold 2",
          base: 32000,
        },
        {
          name: "Tecno Camon 30 Premier",
          base: 13500,
        },
        {
          name: "Tecno Pova 6 Pro",
          base: 7000,
        },
        {
          name: "Tecno Spark 20 Pro+",
          base: 5000,
        },
      ],
      Honor: [
        {
          name: "Honor Magic 6 Pro",
          base: 34000,
        },
        {
          name: "Honor 200 Pro",
          base: 21000,
        },
        {
          name: "Honor 90",
          base: 10500,
        },
        {
          name: "Honor X9b",
          base: 8500,
        },
      ],
      iQOO: [
        {
          name: "iQOO 12",
          base: 26500,
        },
        {
          name: "iQOO 11",
          base: 18000,
        },
        {
          name: "iQOO Neo 9 Pro",
          base: 15500,
        },
        {
          name: "iQOO Z9 5G",
          base: 8500,
        },
      ],
      Asus: [
        {
          name: "Asus ROG Phone 8 Pro",
          base: 42000,
        },
        {
          name: "Asus ROG Phone 7",
          base: 28000,
        },
        {
          name: "Asus Zenfone 10",
          base: 21000,
        },
      ],
      Sony: [
        {
          name: "Sony Xperia 1 V",
          base: 36000,
        },
        {
          name: "Sony Xperia 5 V",
          base: 26000,
        },
        {
          name: "Sony Xperia 10 V",
          base: 11000,
        },
      ],
      // 32 GB is added in front of the usual storage choices for these LG phones.
      LG: [
        {
          name: "LG Wing 5G",
          base: 9000,
          extraStorage: ["32 GB"],
        },
        {
          name: "LG Velvet",
          base: 6500,
          extraStorage: ["32 GB"],
        },
        {
          name: "LG G8X ThinQ",
          base: 4500,
          extraStorage: ["32 GB"],
        },
      ],
      Google: [
        {
          name: "Google Pixel 10",
          base: 55000,
          series: "Pixel (number series)",
        },
        {
          name: "Google Pixel 9",
          base: 45000,
          series: "Pixel (number series)",
        },
        {
          name: "Google Pixel 8",
          base: 33000,
          series: "Pixel (number series)",
        },
        {
          name: "Google Pixel 7",
          base: 20000,
          series: "Pixel (number series)",
        },
        {
          name: "Google Pixel 6",
          base: 13000,
          series: "Pixel (number series)",
        },
        {
          name: "Google Pixel 5",
          base: 9000,
          series: "Pixel (number series)",
        },
        {
          name: "Google Pixel 4",
          base: 6000,
          series: "Pixel (number series)",
        },
        {
          name: "Google Pixel 10 Pro",
          base: 72000,
          series: "Pixel Pro",
        },
        {
          name: "Google Pixel 9 Pro",
          base: 60000,
          series: "Pixel Pro",
        },
        {
          name: "Google Pixel 8 Pro",
          base: 44000,
          series: "Pixel Pro",
        },
        {
          name: "Google Pixel 7 Pro",
          base: 26000,
          series: "Pixel Pro",
        },
        {
          name: "Google Pixel 6 Pro",
          base: 17000,
          series: "Pixel Pro",
        },
        {
          name: "Google Pixel 10 Pro XL",
          base: 80000,
          series: "Pixel Pro XL",
        },
        {
          name: "Google Pixel 9 Pro XL",
          base: 65000,
          series: "Pixel Pro XL",
        },
        {
          name: "Google Pixel 9a",
          base: 30000,
          series: "Pixel a Series",
        },
        {
          name: "Google Pixel 8a",
          base: 24000,
          series: "Pixel a Series",
        },
        {
          name: "Google Pixel 7a",
          base: 17000,
          series: "Pixel a Series",
        },
        {
          name: "Google Pixel 6a",
          base: 11000,
          series: "Pixel a Series",
        },
        {
          name: "Google Pixel Fold",
          base: 45000,
          series: "Pixel Fold",
        },
        {
          name: "Google Pixel 10 Pro Fold",
          base: 95000,
          series: "Pixel Pro Fold",
        },
        {
          name: "Google Pixel 9 Pro Fold",
          base: 75000,
          series: "Pixel Pro Fold",
        },
        {
          name: "Google Pixel 4 XL",
          base: 7000,
          series: "Pixel XL (legacy)",
        },
        {
          name: "Google Pixel 3 XL",
          base: 5000,
          series: "Pixel XL (legacy)",
        },
        {
          name: "Google Pixel 2 XL",
          base: 4000,
          series: "Pixel XL (legacy)",
        },
        {
          name: "Google Pixel XL",
          base: 3000,
          series: "Pixel XL (legacy)",
        },
        {
          name: "Google Pixel 5a",
          base: 8000,
          series: "Pixel 3a / 4a / 5a (legacy a generations)",
        },
        {
          name: "Google Pixel 4a",
          base: 6000,
          series: "Pixel 3a / 4a / 5a (legacy a generations)",
        },
        {
          name: "Google Pixel 3a",
          base: 4000,
          series: "Pixel 3a / 4a / 5a (legacy a generations)",
        },
      ],
      Huawei: [
        {
          name: "Huawei Mate 60 Pro",
          base: 40000,
          series: "Mate",
        },
        {
          name: "Huawei Mate 50 Pro",
          base: 30000,
          series: "Mate",
        },
        {
          name: "Huawei Mate 40 Pro",
          base: 20000,
          series: "Mate",
        },
        {
          name: "Huawei Mate 20 Pro",
          base: 8000,
          series: "Mate",
        },
        {
          name: "Huawei Pura 70 Ultra",
          base: 50000,
          series: "Pura",
        },
        {
          name: "Huawei Pura 70 Pro",
          base: 40000,
          series: "Pura",
        },
        {
          name: "Huawei P60 Pro",
          base: 30000,
          series: "P (legacy naming)",
        },
        {
          name: "Huawei P50 Pro",
          base: 22000,
          series: "P (legacy naming)",
        },
        {
          name: "Huawei P40 Pro",
          base: 15000,
          series: "P (legacy naming)",
        },
        {
          name: "Huawei P30 Pro",
          base: 9000,
          series: "P (legacy naming)",
        },
        {
          name: "Huawei nova 12 Pro",
          base: 20000,
          series: "nova",
        },
        {
          name: "Huawei nova 11 Pro",
          base: 15000,
          series: "nova",
        },
        {
          name: "Huawei nova 9",
          base: 9000,
          series: "nova",
        },
        {
          name: "Huawei nova 5T",
          base: 5000,
          series: "nova",
        },
        {
          name: "Huawei Enjoy 70",
          base: 6000,
          series: "Enjoy",
        },
        {
          name: "Huawei Enjoy 60",
          base: 5000,
          series: "Enjoy",
        },
        {
          name: "Huawei Mate X5",
          base: 70000,
          series: "Mate X (foldables)",
        },
        {
          name: "Huawei Mate X3",
          base: 55000,
          series: "Mate X (foldables)",
        },
        {
          name: "Huawei Mate X2",
          base: 30000,
          series: "Mate X (foldables)",
        },
        {
          name: "Huawei Pocket 2",
          base: 35000,
          series: "Pocket",
        },
        {
          name: "Huawei P50 Pocket",
          base: 25000,
          series: "Pocket",
        },
        {
          name: "Huawei P Smart 2021",
          base: 4000,
          series: "P Smart (legacy/regional)",
        },
        {
          name: "Huawei P Smart 2019",
          base: 2500,
          series: "P Smart (legacy/regional)",
        },
        {
          name: "Huawei Y9 Prime 2019",
          base: 3000,
          series: "Y (legacy/regional)",
        },
        {
          name: "Huawei Y7 2019",
          base: 2000,
          series: "Y (legacy/regional)",
        },
      ],
    },
  },
  laptop: {
    brands: [
      "Apple",
      "Dell",
      "HP",
      "Lenovo",
      "Asus",
      "Acer",
      "Microsoft",
      "MSI",
      "Alienware",
      "Razer",
      "LG",
      "Samsung",
      "Toshiba",
      "VAIO",
      "Huawei",
      "Honor",
      "Gigabyte",
      "Fujitsu",
      "Framework",
      "Chuwi",
      "Medion",
    ],
    models: {
      Apple: [
        {
          name: "MacBook Air M4 13\"",
          base: 82000,
          series: "MacBook Air",
        },
        {
          name: "MacBook Air M3 15\"",
          base: 80000,
          series: "MacBook Air",
        },
        {
          name: "MacBook Air M2 15\"",
          base: 70000,
          series: "MacBook Air",
        },
        {
          name: "MacBook Air M3 13\"",
          base: 68000,
          series: "MacBook Air",
        },
        {
          name: "MacBook Air M2 13\"",
          base: 59500,
          series: "MacBook Air",
        },
        {
          name: "MacBook Air M1 13\"",
          base: 41000,
          series: "MacBook Air",
        },
        {
          name: "MacBook Pro M4 Pro 14\"",
          base: 150000,
          series: "MacBook Pro",
        },
        {
          name: "MacBook Pro M3 Max 16\"",
          base: 140000,
          series: "MacBook Pro",
        },
        {
          name: "MacBook Pro M4 14\"",
          base: 115000,
          series: "MacBook Pro",
        },
        {
          name: "MacBook Pro M3 14\"",
          base: 92000,
          series: "MacBook Pro",
        },
        {
          name: "MacBook Pro M2 Pro 14\"",
          base: 85000,
          series: "MacBook Pro",
        },
        {
          name: "MacBook Pro M1 Pro 16\"",
          base: 74000,
          series: "MacBook Pro",
        },
        {
          name: "MacBook Pro M1 13\"",
          base: 45000,
          series: "MacBook Pro",
        },
        {
          name: "MacBook Pro Intel 16\" (2019)",
          base: 35000,
          series: "MacBook Pro",
        },
        {
          name: "MacBook 12\" (2017)",
          base: 12000,
          series: "MacBook (legacy)",
        },
        {
          name: "MacBook 12\" (2015)",
          base: 8000,
          series: "MacBook (legacy)",
        },
        {
          name: "PowerBook G4",
          base: 3000,
          series: "PowerBook (legacy)",
        },
        {
          name: "iBook G4",
          base: 2000,
          series: "iBook (legacy)",
        },
        {
          name: "iBook G3",
          base: 2000,
          series: "iBook (legacy)",
        },
      ],
      Dell: [
        {
          name: "Dell 14 (2025)",
          base: 32000,
          series: "Dell",
        },
        {
          name: "Dell 15 (2025)",
          base: 30000,
          series: "Dell",
        },
        {
          name: "Dell 16 Plus",
          base: 50000,
          series: "Dell Plus",
        },
        {
          name: "Dell 14 Plus",
          base: 45000,
          series: "Dell Plus",
        },
        {
          name: "Dell Pro 14",
          base: 45000,
          series: "Dell Pro",
        },
        {
          name: "Dell Pro 16",
          base: 45000,
          series: "Dell Pro",
        },
        {
          name: "Dell Pro 14 Plus",
          base: 55000,
          series: "Dell Pro Plus",
        },
        {
          name: "Dell Pro 14 Premium",
          base: 85000,
          series: "Dell Pro Premium",
        },
        {
          name: "Dell Pro 13 Premium",
          base: 80000,
          series: "Dell Pro Premium",
        },
        {
          name: "Dell Pro Max 16",
          base: 110000,
          series: "Dell Pro Max",
        },
        {
          name: "Dell Pro Max 14",
          base: 95000,
          series: "Dell Pro Max",
        },
        {
          name: "Dell XPS 16 (2024)",
          base: 95000,
          series: "XPS (current/returning line)",
        },
        {
          name: "Dell XPS 14 (2024)",
          base: 85000,
          series: "XPS (current/returning line)",
        },
        {
          name: "Dell XPS 13 Plus",
          base: 60000,
          series: "XPS (current/returning line)",
        },
        {
          name: "Dell XPS 15 (Core i7)",
          base: 58000,
          series: "XPS (current/returning line)",
        },
        {
          name: "Dell XPS 13 (Core i7)",
          base: 46000,
          series: "XPS (current/returning line)",
        },
        {
          name: "Dell Inspiron 14 Plus",
          base: 45000,
          series: "Inspiron (legacy name)",
        },
        {
          name: "Dell Inspiron 14 2-in-1",
          base: 32000,
          series: "Inspiron (legacy name)",
        },
        {
          name: "Dell Inspiron 16",
          base: 30000,
          series: "Inspiron (legacy name)",
        },
        {
          name: "Dell Inspiron 15 (Core i5)",
          base: 28000,
          series: "Inspiron (legacy name)",
        },
        {
          name: "Dell Latitude 9440 2-in-1",
          base: 70000,
          series: "Latitude (legacy name)",
        },
        {
          name: "Dell Latitude 7440",
          base: 32000,
          series: "Latitude (legacy name)",
        },
        {
          name: "Dell Latitude 5440",
          base: 25000,
          series: "Latitude (legacy name)",
        },
        {
          name: "Dell Latitude 3540",
          base: 18000,
          series: "Latitude (legacy name)",
        },
        {
          name: "Dell Vostro 5620",
          base: 25000,
          series: "Vostro (legacy)",
        },
        {
          name: "Dell Vostro 3520",
          base: 18000,
          series: "Vostro (legacy)",
        },
        {
          name: "Dell Vostro 3420",
          base: 16000,
          series: "Vostro (legacy)",
        },
        {
          name: "Dell Precision 5680",
          base: 110000,
          series: "Precision (legacy name)",
        },
        {
          name: "Dell Precision 3581",
          base: 60000,
          series: "Precision (legacy name)",
        },
        {
          name: "Dell G16 7630",
          base: 55000,
          series: "G Series (legacy gaming)",
        },
        {
          name: "Dell G15 5530",
          base: 42000,
          series: "G Series (legacy gaming)",
        },
        {
          name: "Dell Latitude 5430 Chromebook",
          base: 18000,
          series: "Chromebook (legacy/select)",
        },
        {
          name: "Dell Chromebook 3110",
          base: 6000,
          series: "Chromebook (legacy/select)",
        },
      ],
      HP: [
        {
          name: "HP OmniBook Ultra 14",
          base: 70000,
          series: "OmniBook",
        },
        {
          name: "HP OmniBook X 14",
          base: 55000,
          series: "OmniBook",
        },
        {
          name: "HP OmniBook 5 14",
          base: 35000,
          series: "OmniBook",
        },
        {
          name: "HP Pavilion Plus 14",
          base: 34000,
          series: "Pavilion",
        },
        {
          name: "HP Pavilion Aero 13",
          base: 30000,
          series: "Pavilion",
        },
        {
          name: "HP Pavilion x360 14",
          base: 26000,
          series: "Pavilion",
        },
        {
          name: "HP Pavilion 15",
          base: 24000,
          series: "Pavilion",
        },
        {
          name: "HP Envy x360 15",
          base: 38000,
          series: "Envy (legacy / select models)",
        },
        {
          name: "HP Envy 14",
          base: 32000,
          series: "Envy (legacy / select models)",
        },
        {
          name: "HP Envy 13",
          base: 26000,
          series: "Envy (legacy / select models)",
        },
        {
          name: "HP Spectre x360",
          base: 47000,
          series: "Spectre (legacy / select models)",
        },
        {
          name: "HP Spectre Folio",
          base: 25000,
          series: "Spectre (legacy / select models)",
        },
        {
          name: "HP EliteBook 840 G10",
          base: 40000,
          series: "EliteBook",
        },
        {
          name: "HP EliteBook x360 1040",
          base: 38000,
          series: "EliteBook",
        },
        {
          name: "HP EliteBook 830 G8",
          base: 22000,
          series: "EliteBook",
        },
        {
          name: "HP ProBook 450 G10",
          base: 28000,
          series: "ProBook",
        },
        {
          name: "HP ProBook 440 G9",
          base: 22000,
          series: "ProBook",
        },
        {
          name: "HP ZBook Studio G10",
          base: 90000,
          series: "ZBook",
        },
        {
          name: "HP ZBook Power G10",
          base: 60000,
          series: "ZBook",
        },
        {
          name: "HP ZBook Firefly 14",
          base: 55000,
          series: "ZBook",
        },
        {
          name: "HP Omen Transcend 14",
          base: 85000,
          series: "OMEN",
        },
        {
          name: "HP Omen 17",
          base: 60000,
          series: "OMEN",
        },
        {
          name: "HP Omen 16",
          base: 45000,
          series: "OMEN",
        },
        {
          name: "HP Victus 16",
          base: 38000,
          series: "Victus",
        },
        {
          name: "HP Victus 15",
          base: 30000,
          series: "Victus",
        },
        {
          name: "HP 15s",
          base: 15000,
          series: "HP Essential / Notebook",
        },
        {
          name: "HP 250 G9",
          base: 14000,
          series: "HP Essential / Notebook",
        },
        {
          name: "HP 14s",
          base: 13000,
          series: "HP Essential / Notebook",
        },
        {
          name: "HP Stream 14",
          base: 5000,
          series: "Stream (legacy)",
        },
        {
          name: "HP Stream 11",
          base: 4000,
          series: "Stream (legacy)",
        },
        {
          name: "HP Chromebook x360 14",
          base: 12000,
          series: "Chromebook",
        },
        {
          name: "HP Chromebook 14",
          base: 8000,
          series: "Chromebook",
        },
        {
          name: "HP Elite Dragonfly",
          base: 60000,
          series: "Dragonfly (legacy / select models)",
        },
        {
          name: "HP Dragonfly Pro",
          base: 55000,
          series: "Dragonfly (legacy / select models)",
        },
      ],
      Lenovo: [
        {
          name: "Lenovo ThinkPad X1 Carbon",
          base: 53000,
          series: "ThinkPad (T, X, E, L, P, Z, X1)",
        },
        {
          name: "Lenovo ThinkPad P16s",
          base: 45000,
          series: "ThinkPad (T, X, E, L, P, Z, X1)",
        },
        {
          name: "Lenovo ThinkPad Z13",
          base: 40000,
          series: "ThinkPad (T, X, E, L, P, Z, X1)",
        },
        {
          name: "Lenovo ThinkPad T14",
          base: 38000,
          series: "ThinkPad (T, X, E, L, P, Z, X1)",
        },
        {
          name: "Lenovo ThinkPad E14",
          base: 30000,
          series: "ThinkPad (T, X, E, L, P, Z, X1)",
        },
        {
          name: "Lenovo ThinkPad X13",
          base: 25000,
          series: "ThinkPad (T, X, E, L, P, Z, X1)",
        },
        {
          name: "Lenovo ThinkPad L14",
          base: 22000,
          series: "ThinkPad (T, X, E, L, P, Z, X1)",
        },
        {
          name: "Lenovo ThinkBook 16",
          base: 30000,
          series: "ThinkBook",
        },
        {
          name: "Lenovo ThinkBook 14",
          base: 28000,
          series: "ThinkBook",
        },
        {
          name: "Lenovo ThinkBook 13s",
          base: 24000,
          series: "ThinkBook",
        },
        {
          name: "Lenovo IdeaPad Pro 5",
          base: 35000,
          series: "IdeaPad (1, 3, 5, Pro, Slim, Flex)",
        },
        {
          name: "Lenovo IdeaPad Gaming 3",
          base: 27000,
          series: "IdeaPad (1, 3, 5, Pro, Slim, Flex)",
        },
        {
          name: "Lenovo IdeaPad Flex 5",
          base: 24000,
          series: "IdeaPad (1, 3, 5, Pro, Slim, Flex)",
        },
        {
          name: "Lenovo IdeaPad Slim 5",
          base: 22000,
          series: "IdeaPad (1, 3, 5, Pro, Slim, Flex)",
        },
        {
          name: "Lenovo IdeaPad Slim 3",
          base: 18000,
          series: "IdeaPad (1, 3, 5, Pro, Slim, Flex)",
        },
        {
          name: "Lenovo IdeaPad 1",
          base: 12000,
          series: "IdeaPad (1, 3, 5, Pro, Slim, Flex)",
        },
        {
          name: "Lenovo Yoga Book 9i",
          base: 60000,
          series: "Yoga",
        },
        {
          name: "Lenovo Yoga 9i",
          base: 55000,
          series: "Yoga",
        },
        {
          name: "Lenovo Yoga 7i",
          base: 38000,
          series: "Yoga",
        },
        {
          name: "Lenovo Yoga Slim 7 Pro",
          base: 34000,
          series: "Yoga",
        },
        {
          name: "Lenovo Legion 9i",
          base: 150000,
          series: "Legion (5, 7, 9, Pro, Slim)",
        },
        {
          name: "Lenovo Legion Pro 7i",
          base: 110000,
          series: "Legion (5, 7, 9, Pro, Slim)",
        },
        {
          name: "Lenovo Legion Slim 5",
          base: 65000,
          series: "Legion (5, 7, 9, Pro, Slim)",
        },
        {
          name: "Lenovo Legion 5i",
          base: 55000,
          series: "Legion (5, 7, 9, Pro, Slim)",
        },
        {
          name: "Lenovo Legion 5 Pro",
          base: 48000,
          series: "Legion (5, 7, 9, Pro, Slim)",
        },
        {
          name: "Lenovo LOQ 16",
          base: 46000,
          series: "LOQ",
        },
        {
          name: "Lenovo LOQ 15",
          base: 42000,
          series: "LOQ",
        },
        {
          name: "Lenovo V15",
          base: 14000,
          series: "V Series",
        },
        {
          name: "Lenovo V14",
          base: 13000,
          series: "V Series",
        },
        {
          name: "Lenovo IdeaPad Flex 5i Chromebook",
          base: 15000,
          series: "Chromebook",
        },
        {
          name: "Lenovo Chromebook Duet",
          base: 12000,
          series: "Chromebook",
        },
        {
          name: "Lenovo G50",
          base: 5000,
          series: "Essential (legacy)",
        },
        {
          name: "Lenovo B50",
          base: 4500,
          series: "Essential (legacy)",
        },
        {
          name: "Lenovo Miix 630",
          base: 8000,
          series: "Miix (legacy 2-in-1)",
        },
        {
          name: "Lenovo Miix 510",
          base: 6000,
          series: "Miix (legacy 2-in-1)",
        },
      ],
      Asus: [
        {
          name: "Asus Zenbook Duo (2024)",
          base: 90000,
          series: "Zenbook",
        },
        {
          name: "Asus Zenbook S 14",
          base: 75000,
          series: "Zenbook",
        },
        {
          name: "Asus Zenbook 14X OLED",
          base: 50000,
          series: "Zenbook",
        },
        {
          name: "Asus ZenBook 14 OLED",
          base: 37000,
          series: "Zenbook",
        },
        {
          name: "Asus Vivobook S 15 OLED",
          base: 45000,
          series: "Vivobook",
        },
        {
          name: "Asus Vivobook 16X",
          base: 35000,
          series: "Vivobook",
        },
        {
          name: "Asus VivoBook 15",
          base: 18000,
          series: "Vivobook",
        },
        {
          name: "Asus Vivobook Go 15",
          base: 15000,
          series: "Vivobook",
        },
        {
          name: "Asus ProArt P16",
          base: 110000,
          series: "ProArt",
        },
        {
          name: "Asus ProArt PX13",
          base: 85000,
          series: "ProArt",
        },
        {
          name: "Asus ProArt Studiobook 16",
          base: 80000,
          series: "ProArt",
        },
        {
          name: "Asus ExpertBook B9",
          base: 60000,
          series: "ExpertBook",
        },
        {
          name: "Asus ExpertBook P5",
          base: 50000,
          series: "ExpertBook",
        },
        {
          name: "Asus ExpertBook B1",
          base: 22000,
          series: "ExpertBook",
        },
        {
          name: "Asus ROG Zephyrus G16",
          base: 110000,
          series: "ROG Zephyrus",
        },
        {
          name: "Asus ROG Zephyrus Duo 16",
          base: 80000,
          series: "ROG Zephyrus",
        },
        {
          name: "Asus ROG Zephyrus M16",
          base: 60000,
          series: "ROG Zephyrus",
        },
        {
          name: "Asus ROG Zephyrus G14",
          base: 56000,
          series: "ROG Zephyrus",
        },
        {
          name: "Asus ROG Strix SCAR 18",
          base: 140000,
          series: "ROG Strix",
        },
        {
          name: "Asus ROG Strix SCAR 16",
          base: 120000,
          series: "ROG Strix",
        },
        {
          name: "Asus ROG Strix G16",
          base: 52000,
          series: "ROG Strix",
        },
        {
          name: "Asus ROG Strix G15",
          base: 45000,
          series: "ROG Strix",
        },
        {
          name: "Asus ROG Flow X16",
          base: 75000,
          series: "ROG Flow",
        },
        {
          name: "Asus ROG Flow Z13",
          base: 70000,
          series: "ROG Flow",
        },
        {
          name: "Asus ROG Flow X13",
          base: 55000,
          series: "ROG Flow",
        },
        {
          name: "Asus TUF Gaming A15",
          base: 40000,
          series: "TUF Gaming",
        },
        {
          name: "Asus TUF Gaming F17",
          base: 35000,
          series: "TUF Gaming",
        },
        {
          name: "Asus TUF Gaming F15",
          base: 30000,
          series: "TUF Gaming",
        },
        {
          name: "Asus Chromebook Flip CX5",
          base: 18000,
          series: "Chromebook",
        },
        {
          name: "Asus Chromebook CX1",
          base: 7000,
          series: "Chromebook",
        },
        {
          name: "Asus EeeBook X205TA",
          base: 2500,
          series: "Eee PC / EeeBook (legacy)",
        },
        {
          name: "Asus Eee PC 1015",
          base: 2000,
          series: "Eee PC / EeeBook (legacy)",
        },
        {
          name: "Asus Transformer 3 Pro",
          base: 10000,
          series: "Transformer (legacy)",
        },
        {
          name: "Asus Transformer Book T100",
          base: 3000,
          series: "Transformer (legacy)",
        },
      ],
      Acer: [
        {
          name: "Acer Aspire Vero",
          base: 25000,
          series: "Aspire",
        },
        {
          name: "Acer Aspire 7",
          base: 24000,
          series: "Aspire",
        },
        {
          name: "Acer Aspire 5",
          base: 22000,
          series: "Aspire",
        },
        {
          name: "Acer Aspire 3",
          base: 16000,
          series: "Aspire",
        },
        {
          name: "Acer Aspire Lite 15",
          base: 14000,
          series: "Aspire",
        },
        {
          name: "Acer Swift X 14",
          base: 55000,
          series: "Swift",
        },
        {
          name: "Acer Swift Edge 16",
          base: 50000,
          series: "Swift",
        },
        {
          name: "Acer Swift Go 14",
          base: 28000,
          series: "Swift",
        },
        {
          name: "Acer Swift 3",
          base: 22000,
          series: "Swift",
        },
        {
          name: "Acer Spin 5",
          base: 35000,
          series: "Spin",
        },
        {
          name: "Acer Spin 3",
          base: 22000,
          series: "Spin",
        },
        {
          name: "Acer Switch 5",
          base: 9000,
          series: "Switch (legacy 2-in-1)",
        },
        {
          name: "Acer Switch Alpha 12",
          base: 8000,
          series: "Switch (legacy 2-in-1)",
        },
        {
          name: "Acer Extensa 15",
          base: 15000,
          series: "Extensa",
        },
        {
          name: "Acer Extensa 215",
          base: 12000,
          series: "Extensa",
        },
        {
          name: "Acer TravelMate P6",
          base: 35000,
          series: "TravelMate",
        },
        {
          name: "Acer TravelMate P2",
          base: 20000,
          series: "TravelMate",
        },
        {
          name: "Acer Nitro 16",
          base: 50000,
          series: "Nitro",
        },
        {
          name: "Acer Nitro 5",
          base: 35000,
          series: "Nitro",
        },
        {
          name: "Acer Nitro V 15",
          base: 30000,
          series: "Nitro",
        },
        {
          name: "Acer Predator Helios 18",
          base: 110000,
          series: "Predator Helios",
        },
        {
          name: "Acer Predator Helios 16",
          base: 90000,
          series: "Predator Helios",
        },
        {
          name: "Acer Predator Helios Neo 16",
          base: 50000,
          series: "Predator Helios",
        },
        {
          name: "Acer Predator Helios 300",
          base: 40000,
          series: "Predator Helios",
        },
        {
          name: "Acer Predator Triton 500 SE",
          base: 75000,
          series: "Predator Triton (legacy/select)",
        },
        {
          name: "Acer Predator Triton 300 SE",
          base: 50000,
          series: "Predator Triton (legacy/select)",
        },
        {
          name: "Acer ConceptD 7",
          base: 60000,
          series: "ConceptD (legacy)",
        },
        {
          name: "Acer ConceptD 3",
          base: 35000,
          series: "ConceptD (legacy)",
        },
        {
          name: "Acer Enduro Urban N3",
          base: 22000,
          series: "Enduro (rugged)",
        },
        {
          name: "Acer Enduro N3",
          base: 20000,
          series: "Enduro (rugged)",
        },
        {
          name: "Acer Chromebook Spin 714",
          base: 25000,
          series: "Chromebook",
        },
        {
          name: "Acer Chromebook Plus 515",
          base: 18000,
          series: "Chromebook",
        },
        {
          name: "Acer Chromebook 314",
          base: 8000,
          series: "Chromebook",
        },
        {
          name: "Acer Aspire One Cloudbook 14",
          base: 4000,
          series: "Aspire One (legacy)",
        },
        {
          name: "Acer Aspire One D270",
          base: 1500,
          series: "Aspire One (legacy)",
        },
      ],
      Microsoft: [
        {
          name: "Microsoft Surface Laptop 7",
          base: 85000,
          series: "Surface Laptop",
        },
        {
          name: "Microsoft Surface Laptop 6",
          base: 60000,
          series: "Surface Laptop",
        },
        {
          name: "Microsoft Surface Laptop 5",
          base: 48000,
          series: "Surface Laptop",
        },
        {
          name: "Microsoft Surface Laptop 4",
          base: 35000,
          series: "Surface Laptop",
        },
        {
          name: "Microsoft Surface Laptop Go 3",
          base: 30000,
          series: "Surface Laptop",
        },
        {
          name: "Microsoft Surface Laptop Studio 2",
          base: 110000,
          series: "Surface Laptop Studio",
        },
        {
          name: "Microsoft Surface Laptop Studio",
          base: 75000,
          series: "Surface Laptop Studio",
        },
        {
          name: "Microsoft Surface Pro 11",
          base: 85000,
          series: "Surface Pro (2-in-1)",
        },
        {
          name: "Microsoft Surface Pro 9",
          base: 45000,
          series: "Surface Pro (2-in-1)",
        },
        {
          name: "Microsoft Surface Pro 8",
          base: 35000,
          series: "Surface Pro (2-in-1)",
        },
        {
          name: "Microsoft Surface Pro 7",
          base: 25000,
          series: "Surface Pro (2-in-1)",
        },
        {
          name: "Microsoft Surface Book 3",
          base: 40000,
          series: "Surface Book (legacy)",
        },
        {
          name: "Microsoft Surface Book 2",
          base: 25000,
          series: "Surface Book (legacy)",
        },
        {
          name: "Microsoft Surface Go 4",
          base: 25000,
          series: "Surface Go (tablet/2-in-1)",
        },
        {
          name: "Microsoft Surface Go 3",
          base: 18000,
          series: "Surface Go (tablet/2-in-1)",
        },
      ],
      MSI: [
        {
          name: "MSI Titan 18 HX",
          base: 250000,
          series: "Titan",
        },
        {
          name: "MSI Titan GT77",
          base: 150000,
          series: "Titan",
        },
        {
          name: "MSI Raider 18 HX",
          base: 180000,
          series: "Raider",
        },
        {
          name: "MSI Raider GE78 HX",
          base: 95000,
          series: "Raider",
        },
        {
          name: "MSI Raider GE68 HX",
          base: 85000,
          series: "Raider",
        },
        {
          name: "MSI Stealth 18 AI Studio",
          base: 160000,
          series: "Stealth",
        },
        {
          name: "MSI Stealth 16 Studio",
          base: 72000,
          series: "Stealth",
        },
        {
          name: "MSI Stealth 14 Studio",
          base: 70000,
          series: "Stealth",
        },
        {
          name: "MSI Vector 16 HX",
          base: 90000,
          series: "Vector",
        },
        {
          name: "MSI Vector GP68 HX",
          base: 75000,
          series: "Vector",
        },
        {
          name: "MSI Crosshair 16 HX",
          base: 70000,
          series: "Crosshair",
        },
        {
          name: "MSI Crosshair 15",
          base: 45000,
          series: "Crosshair",
        },
        {
          name: "MSI Pulse 17",
          base: 55000,
          series: "Pulse",
        },
        {
          name: "MSI Pulse GL66",
          base: 40000,
          series: "Pulse",
        },
        {
          name: "MSI Katana 17",
          base: 42000,
          series: "Katana",
        },
        {
          name: "MSI Katana 15",
          base: 38000,
          series: "Katana",
        },
        {
          name: "MSI Katana GF66",
          base: 30000,
          series: "Katana",
        },
        {
          name: "MSI Cyborg 15",
          base: 35000,
          series: "Cyborg",
        },
        {
          name: "MSI Thin 15",
          base: 30000,
          series: "Thin",
        },
        {
          name: "MSI Thin GF63",
          base: 25000,
          series: "Thin",
        },
        {
          name: "MSI Modern 15",
          base: 18000,
          series: "Modern",
        },
        {
          name: "MSI Modern 14",
          base: 16000,
          series: "Modern",
        },
        {
          name: "MSI Prestige 16 AI Evo",
          base: 65000,
          series: "Prestige",
        },
        {
          name: "MSI Prestige 14",
          base: 40000,
          series: "Prestige",
        },
        {
          name: "MSI Summit E14 Flip",
          base: 50000,
          series: "Summit",
        },
        {
          name: "MSI Summit E13 Flip Evo",
          base: 45000,
          series: "Summit",
        },
        {
          name: "MSI Creator Z17",
          base: 100000,
          series: "Creator",
        },
        {
          name: "MSI Creator Z16",
          base: 80000,
          series: "Creator",
        },
        {
          name: "MSI Bravo 17",
          base: 32000,
          series: "Bravo (legacy/select)",
        },
        {
          name: "MSI Bravo 15",
          base: 30000,
          series: "Bravo (legacy/select)",
        },
        {
          name: "MSI Alpha 17",
          base: 30000,
          series: "Alpha (legacy)",
        },
        {
          name: "MSI Alpha 15",
          base: 28000,
          series: "Alpha (legacy)",
        },
      ],
      Alienware: [
        {
          name: "Alienware m18 R2",
          base: 105000,
        },
        {
          name: "Alienware x16 R2",
          base: 98000,
        },
        {
          name: "Alienware m16 R2",
          base: 71000,
        },
        {
          name: "Alienware x14 R2",
          base: 62000,
        },
      ],
      Razer: [
        {
          name: "Razer Blade 14",
          base: 78000,
          series: "Blade 14",
        },
        {
          name: "Razer Blade 15",
          base: 85000,
          series: "Blade 15",
        },
        {
          name: "Razer Blade 15 Advanced",
          base: 70000,
          series: "Blade 15",
        },
        {
          name: "Razer Blade 16",
          base: 120000,
          series: "Blade 16",
        },
        {
          name: "Razer Blade 17",
          base: 90000,
          series: "Blade 17 (legacy)",
        },
        {
          name: "Razer Blade 18",
          base: 160000,
          series: "Blade 18",
        },
        {
          name: "Razer Blade Stealth 13",
          base: 30000,
          series: "Blade Stealth (legacy)",
        },
      ],
      LG: [
        {
          name: "LG gram 17",
          base: 52000,
          series: "Gram",
        },
        {
          name: "LG gram 16",
          base: 45000,
          series: "Gram",
        },
        {
          name: "LG gram 14",
          base: 34000,
          series: "Gram",
        },
        {
          name: "LG gram 15",
          base: 30000,
          series: "Gram",
        },
        {
          name: "LG gram Pro 17",
          base: 90000,
          series: "Gram Pro",
        },
        {
          name: "LG gram Pro 16",
          base: 85000,
          series: "Gram Pro",
        },
        {
          name: "LG gram Style 16",
          base: 70000,
          series: "Gram Style",
        },
        {
          name: "LG gram Style 14",
          base: 60000,
          series: "Gram Style",
        },
        {
          name: "LG gram 16 2-in-1",
          base: 46000,
          series: "Gram 2-in-1",
        },
        {
          name: "LG gram 14 2-in-1",
          base: 40000,
          series: "Gram 2-in-1",
        },
        {
          name: "LG Ultra PC 15",
          base: 18000,
          series: "Ultra PC (legacy)",
        },
      ],
      Samsung: [
        {
          name: "Samsung Galaxy Book4",
          base: 22000,
          series: "Galaxy Book",
        },
        {
          name: "Samsung Galaxy Book3",
          base: 18000,
          series: "Galaxy Book",
        },
        {
          name: "Samsung Galaxy Book2",
          base: 14000,
          series: "Galaxy Book",
        },
        {
          name: "Samsung Galaxy Book4 Pro",
          base: 55000,
          series: "Galaxy Book Pro",
        },
        {
          name: "Samsung Galaxy Book3 Pro",
          base: 42000,
          series: "Galaxy Book Pro",
        },
        {
          name: "Samsung Galaxy Book Pro",
          base: 28000,
          series: "Galaxy Book Pro",
        },
        {
          name: "Samsung Galaxy Book4 Ultra",
          base: 110000,
          series: "Galaxy Book Ultra",
        },
        {
          name: "Samsung Galaxy Book3 Ultra",
          base: 85000,
          series: "Galaxy Book Ultra",
        },
        {
          name: "Samsung Galaxy Book4 Pro 360",
          base: 62000,
          series: "Galaxy Book 360",
        },
        {
          name: "Samsung Galaxy Book4 360",
          base: 40000,
          series: "Galaxy Book 360",
        },
        {
          name: "Samsung Galaxy Book3 360",
          base: 38000,
          series: "Galaxy Book 360",
        },
        {
          name: "Samsung Galaxy Book Pro 360",
          base: 30000,
          series: "Galaxy Book 360",
        },
        {
          name: "Samsung Galaxy Book4 Edge",
          base: 70000,
          series: "Galaxy Book Edge",
        },
        {
          name: "Samsung Galaxy Chromebook",
          base: 20000,
          series: "Galaxy Chromebook (select markets)",
        },
        {
          name: "Samsung Galaxy Chromebook 2",
          base: 15000,
          series: "Galaxy Chromebook (select markets)",
        },
        {
          name: "Samsung Notebook 9 Pro",
          base: 12000,
          series: "Notebook 9 (legacy)",
        },
        {
          name: "Samsung Notebook 9 Pen",
          base: 12000,
          series: "Notebook 9 (legacy)",
        },
        {
          name: "Samsung Notebook 7 Spin",
          base: 9000,
          series: "Notebook 7 (legacy)",
        },
        {
          name: "Samsung Notebook Odyssey",
          base: 8000,
          series: "Notebook Odyssey (legacy)",
        },
      ],
      Toshiba: [
        {
          name: "Dynabook Portégé X40-K",
          base: 40000,
          series: "Portégé",
        },
        {
          name: "Dynabook Portégé X30L",
          base: 24000,
          series: "Portégé",
        },
        {
          name: "Dynabook Tecra A40-K",
          base: 30000,
          series: "Tecra",
        },
        {
          name: "Dynabook Tecra A50",
          base: 20000,
          series: "Tecra",
        },
        {
          name: "Dynabook Satellite Pro C50",
          base: 15000,
          series: "Satellite Pro",
        },
        {
          name: "Dynabook Satellite Pro C40",
          base: 14000,
          series: "Satellite Pro",
        },
        {
          name: "Toshiba Satellite Pro L50",
          base: 8000,
          series: "Satellite Pro",
        },
        {
          name: "Toshiba Satellite C850",
          base: 2500,
          series: "Satellite (legacy Toshiba)",
        },
        {
          name: "Toshiba Satellite L755",
          base: 2000,
          series: "Satellite (legacy Toshiba)",
        },
        {
          name: "Toshiba Chromebook 2",
          base: 4000,
          series: "Chromebook (select markets)",
        },
      ],
      VAIO: [
        {
          name: "VAIO SX14",
          base: 42000,
          series: "VAIO SX",
        },
        {
          name: "VAIO SX12",
          base: 35000,
          series: "VAIO SX",
        },
        {
          name: "VAIO S13",
          base: 20000,
          series: "VAIO S",
        },
        {
          name: "VAIO FE 15.6",
          base: 20000,
          series: "VAIO FE",
        },
        {
          name: "VAIO FE 14.1",
          base: 18000,
          series: "VAIO FE",
        },
        {
          name: "VAIO F14",
          base: 25000,
          series: "VAIO F",
        },
        {
          name: "VAIO Z (2021)",
          base: 80000,
          series: "VAIO Z (premium / legacy)",
        },
        {
          name: "VAIO C15",
          base: 4000,
          series: "VAIO C (legacy)",
        },
        {
          name: "VAIO E15",
          base: 13000,
        },
      ],
      Huawei: [
        {
          name: "Huawei MateBook X",
          base: 35000,
          series: "MateBook X",
        },
        {
          name: "Huawei MateBook X Pro (2024)",
          base: 90000,
          series: "MateBook X Pro",
        },
        {
          name: "Huawei MateBook X Pro",
          base: 60000,
          series: "MateBook X Pro",
        },
        {
          name: "Huawei MateBook 13",
          base: 25000,
          series: "MateBook",
        },
        {
          name: "Huawei MateBook D 16",
          base: 24000,
          series: "MateBook D",
        },
        {
          name: "Huawei MateBook D 15",
          base: 20000,
          series: "MateBook D",
        },
        {
          name: "Huawei MateBook D 14",
          base: 18000,
          series: "MateBook D",
        },
        {
          name: "Huawei MateBook 14s",
          base: 35000,
          series: "MateBook 14",
        },
        {
          name: "Huawei MateBook 14",
          base: 32000,
          series: "MateBook 14",
        },
        {
          name: "Huawei MateBook 16s",
          base: 45000,
          series: "MateBook 16",
        },
        {
          name: "Huawei MateBook E",
          base: 30000,
          series: "MateBook E (2-in-1)",
        },
      ],
      Honor: [
        {
          name: "Honor MagicBook 14",
          base: 20000,
          series: "MagicBook",
        },
        {
          name: "Honor MagicBook 15",
          base: 18000,
          series: "MagicBook",
        },
        {
          name: "Honor MagicBook X16",
          base: 21000,
          series: "MagicBook X",
        },
        {
          name: "Honor MagicBook X14",
          base: 18000,
          series: "MagicBook X",
        },
        {
          name: "Honor MagicBook Pro 16",
          base: 42000,
          series: "MagicBook Pro",
        },
        {
          name: "Honor MagicBook Pro",
          base: 25000,
          series: "MagicBook Pro",
        },
        {
          name: "Honor MagicBook Art 14",
          base: 70000,
          series: "MagicBook Art",
        },
        {
          name: "Honor MagicBook View 14",
          base: 35000,
          series: "MagicBook View (regional naming)",
        },
      ],
      Gigabyte: [
        {
          name: "Gigabyte AORUS 16X",
          base: 85000,
          series: "AORUS",
        },
        {
          name: "Gigabyte AORUS 17H",
          base: 75000,
          series: "AORUS",
        },
        {
          name: "Gigabyte AORUS 15",
          base: 70000,
          series: "AORUS",
        },
        {
          name: "Gigabyte AERO 16 OLED",
          base: 90000,
          series: "AERO",
        },
        {
          name: "Gigabyte AERO 14 OLED",
          base: 70000,
          series: "AERO",
        },
        {
          name: "Gigabyte G6",
          base: 50000,
          series: "G Series",
        },
        {
          name: "Gigabyte G5",
          base: 45000,
          series: "G Series",
        },
        {
          name: "Gigabyte U4",
          base: 30000,
          series: "U Series (select models)",
        },
      ],
      Fujitsu: [
        {
          name: "Fujitsu LIFEBOOK U9311",
          base: 35000,
          series: "LIFEBOOK U",
        },
        {
          name: "Fujitsu LIFEBOOK U7411",
          base: 25000,
          series: "LIFEBOOK U",
        },
        {
          name: "Fujitsu LIFEBOOK E5411",
          base: 20000,
          series: "LIFEBOOK E",
        },
        {
          name: "Fujitsu LIFEBOOK E449",
          base: 12000,
          series: "LIFEBOOK E",
        },
        {
          name: "Fujitsu LIFEBOOK A3511",
          base: 15000,
          series: "LIFEBOOK A (legacy/select)",
        },
        {
          name: "Fujitsu LIFEBOOK A555",
          base: 5000,
          series: "LIFEBOOK A (legacy/select)",
        },
        {
          name: "Fujitsu LIFEBOOK S938",
          base: 10000,
          series: "LIFEBOOK S (legacy)",
        },
        {
          name: "Fujitsu CELSIUS H7510",
          base: 45000,
          series: "CELSIUS mobile workstation",
        },
        {
          name: "Fujitsu STYLISTIC Q7311",
          base: 25000,
          series: "STYLISTIC (tablet/2-in-1)",
        },
      ],
      Framework: [
        {
          name: "Framework Laptop 13 (Intel Core Ultra)",
          base: 70000,
          series: "Laptop 13",
        },
        {
          name: "Framework Laptop 13 (AMD Ryzen 7040)",
          base: 60000,
          series: "Laptop 13",
        },
        {
          name: "Framework Laptop 16",
          base: 90000,
          series: "Laptop 16",
        },
        {
          name: "Framework Laptop Chromebook Edition",
          base: 35000,
          series: "Laptop Chromebook Edition (13-inch family)",
        },
      ],
      Chuwi: [
        {
          name: "Chuwi CoreBook Pro",
          base: 18000,
          series: "CoreBook",
        },
        {
          name: "Chuwi CoreBook X",
          base: 20000,
          series: "CoreBook X",
        },
        {
          name: "Chuwi GemiBook X",
          base: 15000,
          series: "GemiBook",
        },
        {
          name: "Chuwi GemiBook Plus",
          base: 14000,
          series: "GemiBook",
        },
        {
          name: "Chuwi MiniBook X",
          base: 15000,
          series: "MiniBook",
        },
        {
          name: "Chuwi FreeBook",
          base: 18000,
          series: "FreeBook",
        },
        {
          name: "Chuwi HeroBook Pro",
          base: 9000,
          series: "HeroBook",
        },
        {
          name: "Chuwi HeroBook Air",
          base: 7000,
          series: "HeroBook",
        },
        {
          name: "Chuwi UBook X",
          base: 14000,
          series: "UBook (2-in-1)",
        },
      ],
      Medion: [
        {
          name: "Medion ERAZER Beast X40",
          base: 120000,
          series: "ERAZER (gaming)",
        },
        {
          name: "Medion ERAZER Major X10",
          base: 70000,
          series: "ERAZER (gaming)",
        },
        {
          name: "Medion ERAZER Crawler E40",
          base: 40000,
          series: "ERAZER (gaming)",
        },
        {
          name: "Medion AKOYA S6445",
          base: 8000,
          series: "AKOYA",
        },
        {
          name: "Medion AKOYA E6247",
          base: 6000,
          series: "AKOYA",
        },
      ],
    },
  },
  tablet: {
    brands: [
      "Apple",
      "Samsung",
      "Lenovo",
      "Xiaomi",
      "OnePlus",
      "Realme",
      "Oppo",
      "Vivo",
      "Honor",
      "Huawei",
      "Microsoft",
      "Nokia",
      "Amazon",
      "Google",
      "Asus",
      "Acer",
      "TCL",
      "Blackview",
      "Ulefone",
      "Doogee",
    ],
    models: {
      Apple: [
        {
          name: "iPad (A16)",
          base: 30000,
          series: "iPad",
        },
        {
          name: "iPad mini (A17 Pro)",
          base: 38000,
          series: "iPad mini",
        },
        {
          name: "iPad Mini 6",
          base: 28000,
          series: "iPad mini",
        },
        {
          name: "iPad mini 5",
          base: 14000,
          series: "iPad mini",
        },
        {
          name: "iPad Air M3 (11-inch)",
          base: 52000,
          series: "iPad Air",
        },
        {
          name: "iPad Air M2 (6th Gen)",
          base: 40000,
          series: "iPad Air",
        },
        {
          name: "iPad Air M1 (5th Gen)",
          base: 33000,
          series: "iPad Air",
        },
        {
          name: "iPad Air 4",
          base: 22000,
          series: "iPad Air",
        },
        {
          name: "iPad Pro 13\" M4",
          base: 65000,
          series: "iPad Pro",
        },
        {
          name: "iPad Pro 12.9\" M2",
          base: 64000,
          series: "iPad Pro",
        },
        {
          name: "iPad Pro 11\" M4",
          base: 55000,
          series: "iPad Pro",
        },
        {
          name: "iPad Pro 11\" M2",
          base: 48000,
          series: "iPad Pro",
        },
        {
          name: "iPad Pro 11\" M1",
          base: 38000,
          series: "iPad Pro",
        },
        {
          name: "iPad 10th Gen",
          base: 24000,
          series: "iPad (numbered generations)",
        },
        {
          name: "iPad 9th Gen",
          base: 15000,
          series: "iPad (numbered generations)",
        },
        {
          name: "iPad 8th Gen",
          base: 10000,
          series: "iPad (numbered generations)",
        },
        {
          name: "iPad 7th Gen",
          base: 8000,
          series: "iPad (numbered generations)",
        },
        {
          name: "iPad 4",
          base: 2500,
          series: "iPad 2 / 3 / 4 (legacy)",
        },
        {
          name: "iPad 3",
          base: 2000,
          series: "iPad 2 / 3 / 4 (legacy)",
        },
        {
          name: "iPad 2",
          base: 1500,
          series: "iPad 2 / 3 / 4 (legacy)",
        },
      ],
      Samsung: [
        {
          name: "Galaxy Tab S10 Ultra",
          base: 75000,
          series: "Galaxy Tab S",
        },
        {
          name: "Galaxy Tab S10+",
          base: 60000,
          series: "Galaxy Tab S",
        },
        {
          name: "Galaxy Tab S9 Ultra",
          base: 52000,
          series: "Galaxy Tab S",
        },
        {
          name: "Galaxy Tab S9+",
          base: 42000,
          series: "Galaxy Tab S",
        },
        {
          name: "Galaxy Tab S8 Ultra",
          base: 38000,
          series: "Galaxy Tab S",
        },
        {
          name: "Galaxy Tab S9",
          base: 36000,
          series: "Galaxy Tab S",
        },
        {
          name: "Galaxy Tab S8",
          base: 25000,
          series: "Galaxy Tab S",
        },
        {
          name: "Galaxy Tab S10 FE",
          base: 30000,
          series: "Galaxy Tab S FE",
        },
        {
          name: "Galaxy Tab S9 FE+",
          base: 28000,
          series: "Galaxy Tab S FE",
        },
        {
          name: "Galaxy Tab S9 FE",
          base: 24500,
          series: "Galaxy Tab S FE",
        },
        {
          name: "Galaxy Tab S7 FE",
          base: 15000,
          series: "Galaxy Tab S FE",
        },
        {
          name: "Galaxy Tab A9+",
          base: 9500,
          series: "Galaxy Tab A",
        },
        {
          name: "Galaxy Tab A9",
          base: 6500,
          series: "Galaxy Tab A",
        },
        {
          name: "Galaxy Tab A8",
          base: 6000,
          series: "Galaxy Tab A",
        },
        {
          name: "Galaxy Tab A7",
          base: 4500,
          series: "Galaxy Tab A",
        },
        {
          name: "Galaxy Tab A7 Lite",
          base: 4000,
          series: "Galaxy Tab A Lite / A Kids (regional)",
        },
        {
          name: "Galaxy Tab A Kids Edition",
          base: 3000,
          series: "Galaxy Tab A Lite / A Kids (regional)",
        },
        {
          name: "Galaxy Tab Active5",
          base: 25000,
          series: "Galaxy Tab Active",
        },
        {
          name: "Galaxy Tab Active3",
          base: 12000,
          series: "Galaxy Tab Active",
        },
        {
          name: "Galaxy Tab Active4 Pro",
          base: 22000,
          series: "Galaxy Tab Active Pro",
        },
        {
          name: "Galaxy Tab Active Pro",
          base: 15000,
          series: "Galaxy Tab Active Pro",
        },
        {
          name: "Galaxy Tab E 9.6",
          base: 2000,
          series: "Galaxy Tab E (legacy)",
        },
        {
          name: "Galaxy Tab 4 10.1",
          base: 1500,
          series: "Galaxy Tab 3 / 4 (legacy)",
        },
        {
          name: "Galaxy Tab 3 8.0",
          base: 1000,
          series: "Galaxy Tab 3 / 4 (legacy)",
        },
        {
          name: "Galaxy Note 10.1 (2014)",
          base: 2500,
          series: "Galaxy Note 10.1 (legacy)",
        },
      ],
      Lenovo: [
        {
          name: "Lenovo Tab Plus",
          base: 18000,
          series: "Lenovo Tab",
        },
        {
          name: "Lenovo Tab (2024)",
          base: 9000,
          series: "Lenovo Tab",
        },
        {
          name: "Lenovo Tab M10 Plus (3rd Gen)",
          base: 9000,
          series: "Tab M",
        },
        {
          name: "Lenovo Tab M11",
          base: 8000,
          series: "Tab M",
        },
        {
          name: "Lenovo Tab M10 (3rd Gen)",
          base: 5500,
          series: "Tab M",
        },
        {
          name: "Lenovo Tab M9",
          base: 5000,
          series: "Tab M",
        },
        {
          name: "Lenovo Tab M8",
          base: 3500,
          series: "Tab M",
        },
        {
          name: "Lenovo Tab P12 Pro",
          base: 21000,
          series: "Tab P",
        },
        {
          name: "Lenovo Tab P11 Pro (2nd Gen)",
          base: 18000,
          series: "Tab P",
        },
        {
          name: "Lenovo Tab P12",
          base: 14000,
          series: "Tab P",
        },
        {
          name: "Lenovo Tab P11",
          base: 9000,
          series: "Tab P",
        },
        {
          name: "Lenovo Tab K10",
          base: 6000,
          series: "Tab K (regional/legacy)",
        },
        {
          name: "Lenovo Yoga Tab Plus",
          base: 35000,
          series: "Yoga Tab",
        },
        {
          name: "Lenovo Yoga Tab 13",
          base: 25000,
          series: "Yoga Tab",
        },
        {
          name: "Lenovo Yoga Tab 11",
          base: 14000,
          series: "Yoga Tab",
        },
        {
          name: "Lenovo Yoga Book C930",
          base: 12000,
          series: "Yoga Book",
        },
        {
          name: "Lenovo Yoga Book (2016)",
          base: 6000,
          series: "Yoga Book",
        },
        {
          name: "Lenovo Legion Tab",
          base: 30000,
          series: "Legion Tab / Y700",
        },
        {
          name: "Lenovo Legion Y700 (2023)",
          base: 20000,
          series: "Legion Tab / Y700",
        },
        {
          name: "Lenovo ThinkPad X1 Tablet",
          base: 10000,
          series: "ThinkPad X Tablet (legacy)",
        },
        {
          name: "Lenovo IdeaPad Duet 5 Chromebook",
          base: 14000,
          series: "IdeaPad Duet Chromebook",
        },
        {
          name: "Lenovo IdeaPad Duet Chromebook",
          base: 9000,
          series: "IdeaPad Duet Chromebook",
        },
      ],
      Xiaomi: [
        {
          name: "Xiaomi Pad 7",
          base: 25000,
          series: "Xiaomi Pad",
        },
        {
          name: "Xiaomi Pad 6",
          base: 15000,
          series: "Xiaomi Pad",
        },
        {
          name: "Xiaomi Pad 5",
          base: 11000,
          series: "Xiaomi Pad",
        },
        {
          name: "Xiaomi Pad 7 Pro",
          base: 32000,
          series: "Xiaomi Pad Pro",
        },
        {
          name: "Xiaomi Pad 6S Pro",
          base: 30000,
          series: "Xiaomi Pad Pro",
        },
        {
          name: "Xiaomi Mi Pad 4",
          base: 5000,
          series: "Mi Pad (legacy)",
        },
        {
          name: "Xiaomi Mi Pad 3",
          base: 4000,
          series: "Mi Pad (legacy)",
        },
        {
          name: "Redmi Pad 2",
          base: 11000,
          series: "Redmi Pad",
        },
        {
          name: "Redmi Pad",
          base: 9000,
          series: "Redmi Pad",
        },
        {
          name: "Redmi Pad SE",
          base: 6500,
          series: "Redmi Pad SE",
        },
        {
          name: "Redmi Pad SE 8.7",
          base: 5500,
          series: "Redmi Pad SE",
        },
        {
          name: "Redmi Pad Pro 5G",
          base: 15000,
          series: "Redmi Pad Pro",
        },
        {
          name: "Redmi Pad Pro",
          base: 12000,
          series: "Redmi Pad Pro",
        },
      ],
      OnePlus: [
        {
          name: "OnePlus Pad",
          base: 18000,
          series: "OnePlus Pad",
        },
        {
          name: "OnePlus Pad Go",
          base: 9500,
          series: "OnePlus Pad Go",
        },
        {
          name: "OnePlus Pad Pro",
          base: 35000,
          series: "OnePlus Pad Pro",
        },
        {
          name: "OnePlus Pad 2",
          base: 25000,
          series: "OnePlus Pad 2",
        },
        {
          name: "OnePlus Pad Lite",
          base: 11000,
          series: "OnePlus Pad Lite",
        },
      ],
      Realme: [
        {
          name: "Realme Pad 2",
          base: 8500,
        },
        {
          name: "Realme Pad X",
          base: 8000,
        },
        {
          name: "Realme Pad Mini",
          base: 4000,
        },
      ],
      Oppo: [
        {
          name: "Oppo Pad",
          base: 15000,
          series: "OPPO Pad",
        },
        {
          name: "Oppo Pad Air 2",
          base: 10000,
          series: "OPPO Pad Air",
        },
        {
          name: "Oppo Pad Air",
          base: 7500,
          series: "OPPO Pad Air",
        },
        {
          name: "Oppo Pad Neo",
          base: 9000,
          series: "OPPO Pad Neo",
        },
        {
          name: "Oppo Pad 2",
          base: 22000,
          series: "OPPO Pad 2",
        },
        {
          name: "Oppo Pad 3 Pro",
          base: 32000,
          series: "OPPO Pad 3 / Pro (market-dependent)",
        },
        {
          name: "Oppo Pad 3",
          base: 25000,
          series: "OPPO Pad 3 / Pro (market-dependent)",
        },
      ],
      Vivo: [
        {
          name: "Vivo Pad",
          base: 15000,
          series: "vivo Pad",
        },
        {
          name: "Vivo Pad Air",
          base: 13000,
          series: "vivo Pad Air",
        },
        {
          name: "Vivo Pad 2",
          base: 17000,
          series: "vivo Pad 2",
        },
        {
          name: "Vivo Pad 3",
          base: 22000,
          series: "vivo Pad 3",
        },
        {
          name: "Vivo Pad 3 Pro",
          base: 26000,
          series: "vivo Pad 3 Pro",
        },
        {
          name: "iQOO Pad",
          base: 18000,
          series: "iQOO Pad",
        },
        {
          name: "iQOO Pad Air",
          base: 12000,
          series: "iQOO Pad Air",
        },
      ],
      Honor: [
        {
          name: "Honor Pad 9",
          base: 12000,
          series: "HONOR Pad",
        },
        {
          name: "Honor Pad 8",
          base: 9000,
          series: "HONOR Pad",
        },
        {
          name: "Honor Pad X9",
          base: 7000,
          series: "HONOR Pad X",
        },
        {
          name: "Honor Pad X8",
          base: 4500,
          series: "HONOR Pad X",
        },
        {
          name: "Honor Pad V8 Pro",
          base: 18000,
          series: "HONOR Pad V",
        },
        {
          name: "Honor Pad GT Pro",
          base: 20000,
          series: "HONOR Pad GT",
        },
        {
          name: "Honor MagicPad 2",
          base: 32000,
          series: "HONOR MagicPad",
        },
        {
          name: "Honor Pad 5",
          base: 4000,
          series: "MediaPad legacy (Huawei-era)",
        },
      ],
      Huawei: [
        {
          name: "Huawei MatePad 11 (2023)",
          base: 16000,
          series: "MatePad",
        },
        {
          name: "Huawei MatePad 11.5",
          base: 14000,
          series: "MatePad",
        },
        {
          name: "Huawei MatePad 10.4",
          base: 9000,
          series: "MatePad",
        },
        {
          name: "Huawei MatePad Pro 13.2",
          base: 38000,
          series: "MatePad Pro",
        },
        {
          name: "Huawei MatePad Pro 11 (2024)",
          base: 32000,
          series: "MatePad Pro",
        },
        {
          name: "Huawei MatePad Pro 12.6",
          base: 25000,
          series: "MatePad Pro",
        },
        {
          name: "Huawei MatePad Air",
          base: 22000,
          series: "MatePad Air",
        },
        {
          name: "Huawei MatePad SE 11",
          base: 9000,
          series: "MatePad SE",
        },
        {
          name: "Huawei MatePad SE",
          base: 6500,
          series: "MatePad SE",
        },
        {
          name: "Huawei MatePad Paper",
          base: 15000,
          series: "MatePad Paper (e-ink)",
        },
        {
          name: "Huawei MediaPad M6",
          base: 9000,
          series: "MediaPad M (legacy)",
        },
        {
          name: "Huawei MediaPad M5",
          base: 7000,
          series: "MediaPad M (legacy)",
        },
        {
          name: "Huawei MediaPad T5",
          base: 3500,
          series: "MediaPad T (legacy)",
        },
        {
          name: "Huawei MediaPad T3 10",
          base: 2500,
          series: "MediaPad T (legacy)",
        },
      ],
      Microsoft: [
        {
          name: "Surface Pro 11",
          base: 85000,
          series: "Surface Pro",
        },
        {
          name: "Surface Pro 10",
          base: 62000,
          series: "Surface Pro",
        },
        {
          name: "Surface Pro 9",
          base: 45000,
          series: "Surface Pro",
        },
        {
          name: "Surface Pro 8",
          base: 35000,
          series: "Surface Pro",
        },
        {
          name: "Surface Pro 7",
          base: 25000,
          series: "Surface Pro",
        },
        {
          name: "Surface Go 4",
          base: 22000,
          series: "Surface Go",
        },
        {
          name: "Surface Go 3",
          base: 15000,
          series: "Surface Go",
        },
        {
          name: "Surface Go 2",
          base: 10000,
          series: "Surface Go",
        },
        {
          name: "Surface Pro X",
          base: 30000,
          series: "Surface Pro X (legacy branding)",
        },
        {
          name: "Surface 3",
          base: 5000,
          series: "Surface 3 (legacy)",
        },
        {
          name: "Surface 2",
          base: 2500,
          series: "Surface RT / 2 (legacy)",
        },
        {
          name: "Surface RT",
          base: 1500,
          series: "Surface RT / 2 (legacy)",
        },
      ],
      Nokia: [
        {
          name: "Nokia T21",
          base: 6500,
          series: "Nokia T Series",
        },
        {
          name: "Nokia T20",
          base: 5000,
          series: "Nokia T Series",
        },
        {
          name: "Nokia T10",
          base: 3000,
          series: "Nokia T Series",
        },
        {
          name: "Nokia N1",
          base: 2500,
          series: "N1 (legacy)",
        },
        {
          name: "Nokia Lumia 2520",
          base: 2500,
          series: "Lumia 2520 (legacy Windows tablet)",
        },
      ],
      Amazon: [
        {
          name: "Amazon Fire HD 8 Plus",
          base: 4500,
          series: "Fire HD 8",
        },
        {
          name: "Amazon Fire HD 8",
          base: 3500,
          series: "Fire HD 8",
        },
        {
          name: "Amazon Fire HD 10 Plus",
          base: 7000,
          series: "Fire HD 10",
        },
        {
          name: "Amazon Fire HD 10 (13th Gen)",
          base: 6000,
          series: "Fire HD 10",
        },
        {
          name: "Amazon Fire Max 11",
          base: 9000,
          series: "Fire Max 11",
        },
        {
          name: "Amazon Fire 7",
          base: 2000,
          series: "Fire 7 (legacy / availability varies)",
        },
        {
          name: "Amazon Kindle Fire HDX 8.9",
          base: 1500,
          series: "Kindle Fire (legacy name)",
        },
        {
          name: "Amazon Kindle Fire HD",
          base: 1000,
          series: "Kindle Fire (legacy name)",
        },
        {
          name: "Amazon Fire HD 10 Kids",
          base: 6000,
          series: "Fire Kids",
        },
        {
          name: "Amazon Fire HD 8 Kids",
          base: 4000,
          series: "Fire Kids",
        },
        {
          name: "Amazon Fire 7 Kids",
          base: 2500,
          series: "Fire Kids",
        },
        {
          name: "Amazon Fire HD 10 Kids Pro",
          base: 6500,
          series: "Fire Kids Pro",
        },
        {
          name: "Amazon Fire HD 8 Kids Pro",
          base: 4500,
          series: "Fire Kids Pro",
        },
        {
          name: "Amazon Fire 7 Kids Pro",
          base: 3000,
          series: "Fire Kids Pro",
        },
      ],
      Google: [
        {
          name: "Google Pixel Tablet",
          base: 25000,
          series: "Pixel Tablet",
        },
        {
          name: "Google Nexus 7 (2013)",
          base: 2000,
          series: "Nexus 7 (legacy)",
        },
        {
          name: "Google Nexus 7 (2012)",
          base: 1200,
          series: "Nexus 7 (legacy)",
        },
        {
          name: "Google Nexus 9",
          base: 3000,
          series: "Nexus 9 (legacy)",
        },
        {
          name: "Google Pixel Slate",
          base: 12000,
          series: "Pixel Slate (ChromeOS legacy)",
        },
        {
          name: "Google Pixel C",
          base: 5000,
          series: "Pixel C (legacy)",
        },
      ],
      Asus: [
        {
          name: "Asus ZenPad 3S 10",
          base: 4500,
          series: "ZenPad (legacy)",
        },
        {
          name: "Asus ZenPad 10",
          base: 3000,
          series: "ZenPad (legacy)",
        },
        {
          name: "Asus Transformer Pad Infinity",
          base: 2000,
          series: "Transformer Pad (legacy)",
        },
        {
          name: "Asus Transformer Pad TF300T",
          base: 1500,
          series: "Transformer Pad (legacy)",
        },
        {
          name: "Asus Transformer Mini",
          base: 4000,
          series: "Transformer Mini (legacy)",
        },
        {
          name: "Asus ROG Flow Z13",
          base: 70000,
          series: "ROG Flow Z13 (Windows tablet/laptop hybrid)",
        },
        {
          name: "Asus VivoTab Note 8",
          base: 2000,
          series: "VivoTab (legacy)",
        },
        {
          name: "Asus VivoTab RT",
          base: 1500,
          series: "VivoTab (legacy)",
        },
        {
          name: "Asus MeMO Pad HD 7",
          base: 1000,
          series: "MeMO Pad (legacy)",
        },
        {
          name: "Asus MeMO Pad 7",
          base: 1000,
          series: "MeMO Pad (legacy)",
        },
      ],
      Acer: [
        {
          name: "Acer Iconia Tab P10",
          base: 9000,
          series: "Iconia Tab",
        },
        {
          name: "Acer Iconia Tab M10",
          base: 7000,
          series: "Iconia Tab",
        },
        {
          name: "Acer Iconia One 10",
          base: 3000,
          series: "Iconia One (legacy)",
        },
        {
          name: "Acer Iconia One 8",
          base: 2000,
          series: "Iconia One (legacy)",
        },
        {
          name: "Acer Iconia A3",
          base: 1800,
          series: "Iconia A (legacy)",
        },
        {
          name: "Acer Iconia A1",
          base: 1500,
          series: "Iconia A (legacy)",
        },
        {
          name: "Acer Switch 5",
          base: 9000,
          series: "Switch (Windows 2-in-1)",
        },
        {
          name: "Acer Switch Alpha 12",
          base: 8000,
          series: "Switch (Windows 2-in-1)",
        },
        {
          name: "Acer Enduro Urban T3",
          base: 10000,
          series: "Enduro Urban T (rugged)",
        },
        {
          name: "Acer Predator 8",
          base: 4000,
          series: "Predator 8 (legacy gaming)",
        },
      ],
      TCL: [
        {
          name: "TCL Tab 8 4G",
          base: 5000,
          series: "TAB",
        },
        {
          name: "TCL Tab 10 Gen 2",
          base: 7000,
          series: "TAB 10",
        },
        {
          name: "TCL Tab 10L",
          base: 4500,
          series: "TAB 10",
        },
        {
          name: "TCL Tab 11",
          base: 9000,
          series: "TAB 11",
        },
        {
          name: "TCL NXTPAPER 14",
          base: 18000,
          series: "NXTPAPER tablets",
        },
        {
          name: "TCL NXTPAPER 11",
          base: 12000,
          series: "NXTPAPER tablets",
        },
        {
          name: "Alcatel 3T 10",
          base: 3000,
          series: "MOVE / Alcatel tablet lines (legacy / related)",
        },
        {
          name: "Alcatel 1T 10",
          base: 2000,
          series: "MOVE / Alcatel tablet lines (legacy / related)",
        },
      ],
      Blackview: [
        {
          name: "Blackview Tab 16 Pro",
          base: 12000,
          series: "Tab Series",
        },
        {
          name: "Blackview Tab 15 Pro",
          base: 10000,
          series: "Tab Series",
        },
        {
          name: "Blackview Tab 8",
          base: 5000,
          series: "Tab Series",
        },
        {
          name: "Blackview Active 8 Pro",
          base: 18000,
          series: "Active Tab (rugged)",
        },
        {
          name: "Blackview Active 6",
          base: 12000,
          series: "Active Tab (rugged)",
        },
        {
          name: "Blackview Mega 1",
          base: 15000,
          series: "Mega Tab",
        },
        {
          name: "Oscal Pad 15",
          base: 10000,
          series: "Oscal Pad (related brand)",
        },
        {
          name: "Oscal Pad 13",
          base: 9000,
          series: "Oscal Pad (related brand)",
        },
      ],
      Ulefone: [
        {
          name: "Ulefone Armor Pad 2",
          base: 18000,
          series: "Armor Pad",
        },
        {
          name: "Ulefone Armor Pad",
          base: 12000,
          series: "Armor Pad",
        },
        {
          name: "Ulefone Armor Pad Pro",
          base: 22000,
          series: "Armor Pad Pro",
        },
        {
          name: "Ulefone Tab A8",
          base: 6000,
          series: "Tab Series (regional naming)",
        },
        {
          name: "Ulefone Tab A7",
          base: 4500,
          series: "Tab Series (regional naming)",
        },
      ],
      Doogee: [
        {
          name: "Doogee T30 Pro",
          base: 12000,
          series: "T Series",
        },
        {
          name: "Doogee T20",
          base: 8000,
          series: "T Series",
        },
        {
          name: "Doogee T10",
          base: 6000,
          series: "T Series",
        },
        {
          name: "Doogee U10",
          base: 4000,
          series: "U Series",
        },
        {
          name: "Doogee U9",
          base: 3500,
          series: "U Series",
        },
        {
          name: "Doogee R10",
          base: 15000,
          series: "Rugged tablet families",
        },
      ],
    },
  },
  smartwatch: {
    brands: [
      "Apple",
      "Samsung",
      "OnePlus",
      "Xiaomi",
      "Redmi",
      "Huawei",
      "FireBoltt",
      "Fastrack",
      "Titan",
      "Google",
      "Fitbit",
      "Garmin",
      "Amazfit",
      "boAt",
      "Noise",
    ],
    models: {
      Apple: [
        {
          name: "Apple Watch Ultra 2",
          base: 44000,
        },
        {
          name: "Apple Watch Series 10",
          base: 30000,
        },
        {
          name: "Apple Watch Series 9",
          base: 25000,
        },
        {
          name: "Apple Watch Series 8",
          base: 19000,
        },
        {
          name: "Apple Watch SE 2nd Gen",
          base: 14500,
        },
      ],
      Samsung: [
        {
          name: "Galaxy Watch Ultra",
          base: 30000,
        },
        {
          name: "Galaxy Watch 7",
          base: 17000,
        },
        {
          name: "Galaxy Watch 6 Classic",
          base: 16500,
        },
        {
          name: "Galaxy Watch 5 Pro",
          base: 13000,
        },
        {
          name: "Galaxy Watch FE",
          base: 9000,
        },
      ],
      OnePlus: [
        {
          name: "OnePlus Watch 2",
          base: 13500,
        },
        {
          name: "OnePlus Watch 2R",
          base: 9500,
        },
        {
          name: "OnePlus Nord Watch",
          base: 2000,
        },
      ],
      Xiaomi: [
        {
          name: "Xiaomi Watch S3",
          base: 7000,
        },
        {
          name: "Xiaomi Watch 2 Pro",
          base: 9000,
        },
        {
          name: "Xiaomi Smart Band 9",
          base: 2000,
        },
      ],
      Redmi: [
        {
          name: "Redmi Watch 5 Active",
          base: 1500,
        },
        {
          name: "Redmi Watch 3 Active",
          base: 1200,
        },
        {
          name: "Redmi Smart Band 2",
          base: 800,
        },
      ],
      Huawei: [
        {
          name: "Huawei Watch GT 4",
          base: 9500,
        },
        {
          name: "Huawei Watch Fit 3",
          base: 5000,
        },
        {
          name: "Huawei Band 9",
          base: 1800,
        },
      ],
      FireBoltt: [
        {
          name: "Fire-Boltt Invincible Plus",
          base: 1500,
        },
        {
          name: "Fire-Boltt Phoenix Ultra",
          base: 1000,
        },
        {
          name: "Fire-Boltt Ninja Call Pro Plus",
          base: 600,
        },
      ],
      Fastrack: [
        {
          name: "Fastrack Limitless FS1 Pro",
          base: 1200,
        },
        {
          name: "Fastrack Optimus Pro",
          base: 900,
        },
        {
          name: "Fastrack Revoltt FS1",
          base: 600,
        },
      ],
      Titan: [
        {
          name: "Titan Celestor",
          base: 3500,
        },
        {
          name: "Titan Crest",
          base: 3000,
        },
        {
          name: "Titan Talk S",
          base: 2000,
        },
      ],
      Google: [
        {
          name: "Google Pixel Watch 3",
          base: 22000,
        },
        {
          name: "Google Pixel Watch 2",
          base: 14000,
        },
        {
          name: "Google Pixel Watch",
          base: 9000,
        },
      ],
      Fitbit: [
        {
          name: "Fitbit Sense 2",
          base: 8500,
        },
        {
          name: "Fitbit Versa 4",
          base: 7000,
        },
        {
          name: "Fitbit Charge 6",
          base: 5000,
        },
        {
          name: "Fitbit Inspire 3",
          base: 2500,
        },
      ],
      Garmin: [
        {
          name: "Garmin Fenix 7 Solar",
          base: 36000,
        },
        {
          name: "Garmin Epix Pro (Gen 2)",
          base: 40000,
        },
        {
          name: "Garmin Forerunner 965",
          base: 28000,
        },
        {
          name: "Garmin Venu 3",
          base: 22000,
        },
        {
          name: "Garmin Forerunner 265",
          base: 20000,
        },
      ],
      Amazfit: [
        {
          name: "Amazfit T-Rex 3",
          base: 8500,
        },
        {
          name: "Amazfit Balance",
          base: 7500,
        },
        {
          name: "Amazfit GTR 4",
          base: 5500,
        },
        {
          name: "Amazfit Bip 5",
          base: 2500,
        },
      ],
      boAt: [
        {
          name: "boAt Lunar Discovery",
          base: 1200,
        },
        {
          name: "boAt Wave Sigma 3",
          base: 700,
        },
        {
          name: "boAt Storm Call 3",
          base: 600,
        },
      ],
      Noise: [
        {
          name: "NoiseFit Halo 2",
          base: 1800,
        },
        {
          name: "Noise ColorFit Pro 5",
          base: 1300,
        },
        {
          name: "Noise ColorFit Icon 4",
          base: 800,
        },
      ],
    },
  },
  earbuds: {
    brands: [
      "Apple",
      "Samsung",
      "Sony",
      "OnePlus",
      "JBL",
      "Bose",
      "Sennheiser",
      "Nothing",
      "CMF",
      "Xiaomi",
      "Redmi",
      "Realme",
      "Oppo",
      "Vivo",
      "Soundcore",
      "Skullcandy",
      "FireBoltt",
      "Noise",
      "boAt",
    ],
    models: {
      Apple: [
        {
          name: "AirPods Max",
          base: 26000,
        },
        {
          name: "AirPods Pro 2nd Gen (USB-C)",
          base: 14200,
        },
        {
          name: "AirPods 4 (ANC)",
          base: 9500,
        },
        {
          name: "AirPods 3rd Gen",
          base: 8500,
        },
        {
          name: "AirPods 2nd Gen",
          base: 4500,
        },
      ],
      Samsung: [
        {
          name: "Galaxy Buds 3 Pro",
          base: 11000,
        },
        {
          name: "Galaxy Buds 2 Pro",
          base: 7800,
        },
        {
          name: "Galaxy Buds FE",
          base: 3800,
        },
      ],
      Sony: [
        {
          name: "Sony WH-1000XM5 Headphones",
          base: 18000,
        },
        {
          name: "Sony WF-1000XM5",
          base: 12500,
        },
        {
          name: "Sony WF-1000XM4",
          base: 8000,
        },
        {
          name: "Sony WF-C700N",
          base: 3500,
        },
      ],
      OnePlus: [
        {
          name: "OnePlus Buds Pro 3",
          base: 6500,
        },
        {
          name: "OnePlus Buds Pro 2",
          base: 4800,
        },
        {
          name: "OnePlus Nord Buds 3 Pro",
          base: 1600,
        },
      ],
      JBL: [
        {
          name: "JBL Tour One M2 Headphones",
          base: 11000,
        },
        {
          name: "JBL Tour Pro 2",
          base: 9000,
        },
        {
          name: "JBL Live Pro 2",
          base: 4500,
        },
        {
          name: "JBL Wave Beam",
          base: 1500,
        },
      ],
      Bose: [
        {
          name: "Bose QuietComfort Ultra Headphones",
          base: 20000,
        },
        {
          name: "Bose QuietComfort Ultra Earbuds",
          base: 15000,
        },
        {
          name: "Bose QuietComfort Earbuds II",
          base: 11000,
        },
      ],
      Sennheiser: [
        {
          name: "Sennheiser Momentum 4 Wireless",
          base: 15000,
        },
        {
          name: "Sennheiser Momentum True Wireless 4",
          base: 13000,
        },
        {
          name: "Sennheiser Accentum Plus",
          base: 6000,
        },
      ],
      Nothing: [
        {
          name: "Nothing Ear",
          base: 5500,
        },
        {
          name: "Nothing Ear (2)",
          base: 4500,
        },
        {
          name: "Nothing Ear (a)",
          base: 3500,
        },
      ],
      CMF: [
        {
          name: "CMF Buds Pro 2",
          base: 2000,
        },
        {
          name: "CMF Buds",
          base: 1100,
        },
        {
          name: "CMF Neckband Pro",
          base: 700,
        },
      ],
      Xiaomi: [
        {
          name: "Xiaomi Buds 5 Pro",
          base: 6000,
        },
        {
          name: "Xiaomi Buds 4 Pro",
          base: 4000,
        },
      ],
      Redmi: [
        {
          name: "Redmi Buds 6 Pro",
          base: 2400,
        },
        {
          name: "Redmi Buds 5 Pro",
          base: 2000,
        },
        {
          name: "Redmi Buds 5",
          base: 1200,
        },
      ],
      Realme: [
        {
          name: "Realme Buds Air 6 Pro",
          base: 2200,
        },
        {
          name: "Realme Buds Air 6",
          base: 1500,
        },
        {
          name: "Realme Buds T300",
          base: 900,
        },
      ],
      Oppo: [
        {
          name: "Oppo Enco X2",
          base: 4000,
        },
        {
          name: "Oppo Enco Air 4 Pro",
          base: 1700,
        },
        {
          name: "Oppo Enco Buds 2",
          base: 700,
        },
      ],
      Vivo: [
        {
          name: "Vivo TWS 3 Pro",
          base: 2500,
        },
        {
          name: "Vivo TWS Air 2",
          base: 1000,
        },
      ],
      Soundcore: [
        {
          name: "Soundcore Liberty 4 Pro",
          base: 5000,
        },
        {
          name: "Soundcore Space Q45 Headphones",
          base: 3800,
        },
        {
          name: "Soundcore Life P3",
          base: 1800,
        },
        {
          name: "Soundcore R50i",
          base: 600,
        },
      ],
      Skullcandy: [
        {
          name: "Skullcandy Crusher ANC 2",
          base: 7000,
        },
        {
          name: "Skullcandy Rail ANC",
          base: 3000,
        },
        {
          name: "Skullcandy Dime 3",
          base: 900,
        },
      ],
      FireBoltt: [
        {
          name: "Fire-Boltt Fire Pods Atlas",
          base: 600,
        },
        {
          name: "Fire-Boltt Fire Pods Ninja 601",
          base: 400,
        },
      ],
      Noise: [
        {
          name: "Noise Master Buds",
          base: 2500,
        },
        {
          name: "Noise Two Wireless Headphones",
          base: 700,
        },
        {
          name: "Noise Buds N1 Pro",
          base: 600,
        },
      ],
      boAt: [
        {
          name: "boAt Nirvana Ion ANC",
          base: 1000,
        },
        {
          name: "boAt Rockerz 550 Headphones",
          base: 600,
        },
        {
          name: "boAt Airdopes 141",
          base: 450,
        },
      ],
    },
  },
  console: {
    brands: [
      "PlayStation",
      "Xbox",
      "Nintendo",
      "SteamDeck",
      "ROGAlly",
      "LegionGo",
      "MSIClaw",
      "Atari",
      "Sega",
    ],
    models: {
      PlayStation: [
        {
          name: "PlayStation 5 Pro",
          base: 38000,
        },
        {
          name: "PlayStation 5 Disc Edition",
          base: 34500,
        },
        {
          name: "PlayStation 5 Slim Disc",
          base: 33000,
        },
        {
          name: "PlayStation 5 Digital",
          base: 29000,
        },
        {
          name: "PlayStation 4 Pro 1TB",
          base: 16000,
        },
        {
          name: "PlayStation 4 Slim 500GB",
          base: 11000,
        },
        {
          name: "PlayStation Portal",
          base: 12000,
        },
      ],
      Xbox: [
        {
          name: "Xbox Series X 1TB",
          base: 32000,
        },
        {
          name: "Xbox Series X Digital",
          base: 29000,
        },
        {
          name: "Xbox Series S 1TB",
          base: 21000,
        },
        {
          name: "Xbox Series S",
          base: 17500,
        },
        {
          name: "Xbox One X 1TB",
          base: 11000,
        },
      ],
      Nintendo: [
        {
          name: "Nintendo Switch OLED",
          base: 19500,
        },
        {
          name: "Nintendo Switch V2",
          base: 13500,
        },
        {
          name: "Nintendo Switch Lite",
          base: 9500,
        },
      ],
      SteamDeck: [
        {
          name: "Steam Deck OLED 1TB",
          base: 36000,
        },
        {
          name: "Steam Deck OLED 512GB",
          base: 31000,
        },
        {
          name: "Steam Deck LCD 512GB",
          base: 24000,
        },
        {
          name: "Steam Deck LCD 256GB",
          base: 20000,
        },
      ],
      ROGAlly: [
        {
          name: "ASUS ROG Ally X",
          base: 36000,
        },
        {
          name: "ASUS ROG Ally Z1 Extreme",
          base: 30000,
        },
        {
          name: "ASUS ROG Ally Z1",
          base: 22000,
        },
      ],
      LegionGo: [
        {
          name: "Lenovo Legion Go 1TB",
          base: 35000,
        },
        {
          name: "Lenovo Legion Go 512GB",
          base: 31000,
        },
      ],
      MSIClaw: [
        {
          name: "MSI Claw 8 AI+",
          base: 37000,
        },
        {
          name: "MSI Claw A1M Ultra 7",
          base: 30000,
        },
        {
          name: "MSI Claw A1M Ultra 5",
          base: 24000,
        },
      ],
      Atari: [
        {
          name: "Atari VCS 800",
          base: 9000,
        },
        {
          name: "Atari 2600+",
          base: 6000,
        },
      ],
      Sega: [
        {
          name: "Sega Genesis Mini 2",
          base: 4500,
        },
        {
          name: "Sega Mega Drive Mini",
          base: 3500,
        },
        {
          name: "Sega Game Gear Micro",
          base: 2500,
        },
      ],
    },
  },
  camera: {
    brands: [
      "Canon",
      "Sony",
      "Nikon",
      "Fujifilm",
      "Panasonic",
      "GoPro",
      "OMSystem",
      "Leica",
      "Hasselblad",
      "DJI",
      "Kodak",
      "Insta360",
      "Polaroid",
      "Blackmagic",
    ],
    models: {
      Canon: [
        {
          name: "Canon EOS R5",
          base: 135000,
        },
        {
          name: "Canon EOS R6 Mark II",
          base: 88000,
        },
        {
          name: "Canon EOS R8",
          base: 62000,
        },
        {
          name: "Canon EOS R10",
          base: 41000,
        },
        {
          name: "Canon EOS 90D",
          base: 38000,
        },
        {
          name: "Canon EOS 200D II",
          base: 24000,
        },
      ],
      Sony: [
        {
          name: "Sony Alpha A7R V (Body)",
          base: 175000,
        },
        {
          name: "Sony Alpha A7 IV (Body)",
          base: 82000,
        },
        {
          name: "Sony ZV-E10 II",
          base: 42000,
        },
        {
          name: "Sony A6400 Mirrorless",
          base: 36000,
        },
        {
          name: "Sony ZV-1 II",
          base: 32000,
        },
      ],
      Nikon: [
        {
          name: "Nikon Z8",
          base: 165000,
        },
        {
          name: "Nikon Z6 III",
          base: 110000,
        },
        {
          name: "Nikon Zf",
          base: 82000,
        },
        {
          name: "Nikon Z50 II",
          base: 45000,
        },
        {
          name: "Nikon D7500",
          base: 32000,
        },
      ],
      Fujifilm: [
        {
          name: "Fujifilm X-H2S",
          base: 120000,
        },
        {
          name: "Fujifilm X100VI",
          base: 95000,
        },
        {
          name: "Fujifilm X-T5 Mirrorless",
          base: 72000,
        },
        {
          name: "Fujifilm X-S20",
          base: 58000,
        },
        {
          name: "Fujifilm Instax Mini 12",
          base: 3000,
        },
      ],
      Panasonic: [
        {
          name: "Panasonic Lumix S5 II",
          base: 85000,
        },
        {
          name: "Panasonic Lumix GH6",
          base: 80000,
        },
        {
          name: "Panasonic Lumix G9 II",
          base: 72000,
        },
        {
          name: "Panasonic Lumix G85",
          base: 30000,
        },
      ],
      GoPro: [
        {
          name: "GoPro Hero 13 Black",
          base: 28000,
        },
        {
          name: "GoPro Hero 12 Black",
          base: 22000,
        },
        {
          name: "GoPro Hero 11 Black",
          base: 17000,
        },
        {
          name: "GoPro Max 360",
          base: 16000,
        },
      ],
      OMSystem: [
        {
          name: "OM System OM-1 Mark II",
          base: 110000,
        },
        {
          name: "OM System OM-5",
          base: 62000,
        },
        {
          name: "Olympus OM-D E-M10 Mark IV",
          base: 32000,
        },
      ],
      Leica: [
        {
          name: "Leica M11",
          base: 480000,
        },
        {
          name: "Leica Q3",
          base: 360000,
        },
        {
          name: "Leica SL2-S",
          base: 230000,
        },
        {
          name: "Leica D-Lux 8",
          base: 85000,
        },
      ],
      Hasselblad: [
        {
          name: "Hasselblad X2D 100C",
          base: 520000,
        },
        {
          name: "Hasselblad 907X & CFV 100C",
          base: 450000,
        },
        {
          name: "Hasselblad X1D II 50C",
          base: 240000,
        },
      ],
      DJI: [
        {
          name: "DJI Ronin 4D",
          base: 330000,
        },
        {
          name: "DJI Osmo Pocket 3",
          base: 34000,
        },
        {
          name: "DJI Osmo Action 5 Pro",
          base: 26000,
        },
        {
          name: "DJI Osmo 360",
          base: 30000,
        },
      ],
      Kodak: [
        {
          name: "Kodak PixPro AZ528",
          base: 12000,
        },
        {
          name: "Kodak PixPro FZ55",
          base: 4500,
        },
        {
          name: "Kodak Smile+ Instant",
          base: 3500,
        },
      ],
      Insta360: [
        {
          name: "Insta360 X4",
          base: 32000,
        },
        {
          name: "Insta360 Ace Pro 2",
          base: 28000,
        },
        {
          name: "Insta360 X3",
          base: 22000,
        },
        {
          name: "Insta360 GO 3S",
          base: 17000,
        },
      ],
      Polaroid: [
        {
          name: "Polaroid I-2",
          base: 28000,
        },
        {
          name: "Polaroid Now+ Gen 2",
          base: 7000,
        },
        {
          name: "Polaroid Go Gen 2",
          base: 4500,
        },
      ],
      Blackmagic: [
        {
          name: "Blackmagic Pocket Cinema Camera 6K Pro",
          base: 105000,
        },
        {
          name: "Blackmagic Cinema Camera 6K",
          base: 95000,
        },
        {
          name: "Blackmagic Pocket Cinema Camera 4K",
          base: 55000,
        },
      ],
    },
  },
};

// The phone lineup (series + models) for the brands in the catalogue HTML replaces the hand-written lists.
Object.assign(SELL_CATALOG.phone.models, PHONE_LINEUP.models);

// Cashify prices (phonePrices.js): each listed phone gets that base price and its RAM/storage variant prices.
for (const [brand, list] of Object.entries(SELL_CATALOG.phone.models)) {
  for (const m of list) {
    const p = PHONE_PRICES[brand]?.[m.name];
    if (p) {
      m.base = p.base;
      m.cashify = true;
      if (p.variants) {
        m.variants = p.variants.map(([ram, storage, price]) => ({
          ram,
          storage,
          price,
        }));
      }
      if (p.extraStorage) {
        m.extraStorage = p.extraStorage;
      }
    }
  }
}

// Models from the missing-models price list (phoneMissing.js): each goes after the
// last model of its series (or at the end of its brand), with its variant prices.
for (const [brand, list] of Object.entries(MISSING_PHONE_MODELS)) {
  const models = (SELL_CATALOG.phone.models[brand] ||= []);
  for (const { name, series, base, variants } of list) {
    if (models.some((m) => m.name.toLowerCase() === name.toLowerCase())) {
      continue;
    }
    const m = {
      name,
      base,
      cashify: true,
      variants: variants.map(([ram, storage, price]) => ({ ram, storage, price })),
      ...(series && { series }),
    };
    const at = series ? models.findLastIndex((x) => x.series === series) : -1;
    if (at >= 0) {
      models.splice(at + 1, 0, m);
    } else {
      models.push(m);
    }
  }
}

// RAM/storage versions added from the full variant price list (phoneVariantsAdded.js).
// Versions are sorted by storage, then RAM; the "up to" price is the highest version.
const sizeGB = (label) => {
  const n = parseFloat(label) || 0;
  return /TB/i.test(label) ? n * 1024 : n;
};
{
  const byName = new Map();
  for (const list of Object.values(SELL_CATALOG.phone.models)) {
    for (const m of list) {
      byName.set(m.name.toLowerCase(), m);
    }
  }
  for (const [name, added] of Object.entries(ADDED_PHONE_VARIANTS)) {
    const m = byName.get(name.toLowerCase());
    if (!m) {
      continue;
    }
    const variants = [...(m.variants || [])];
    for (const [ram, storage, price] of added) {
      if (!variants.some((v) => v.ram === ram && v.storage === storage)) {
        variants.push({ ram, storage, price });
      }
    }
    variants.sort(
      (a, b) =>
        sizeGB(a.storage) - sizeGB(b.storage) || sizeGB(a.ram) - sizeGB(b.ram),
    );
    m.variants = variants;
    m.base = Math.max(...variants.map((v) => v.price));
    m.cashify = true;
  }
}

// Resale variants skip the initial reference-price cap, but still receive the used-device adjustment.
export const RESALE_BRANDS = ["Apple", "Samsung", "OnePlus", "Xiaomi", "Redmi", "Realme"];
export function resaleVariants(category, brand, model) {
  if (model?.book) return model.book.mode === "resale" ? model.variants || [] : [];
  if (category !== "phone" || !RESALE_BRANDS.includes(brand) || !model?.cashify) return [];
  return model.variants || [];
}

export function maximumEstimate(category, brand, model) {
  const variants = resaleVariants(category, brand, model);
  const quote = variants.length ? Math.max(...variants.map(v => v.price)) : offerLimit(model.base);
  return checkedOffer(quote);
}

// The listed price of a phone's RAM/storage variant ("8 GB", "256 GB"): the exact
// pair, else the same storage. Null when there is none. Published prices are applied to variants before lookup.
export function variantPrice(model, ram, storage) {
  const v = model?.variants;
  if (!v?.length) {
    return null;
  }
  const hit =
    v.find((x) => x.ram === ram && x.storage === storage) ||
    v.find((x) => x.storage === storage);
  return hit ? hit.price : null;
}

export const SELL_CATEGORIES = [
  {
    key: "phone",
    short: "Phone",
    tile: "Sell Phone",
    label: "Phones",
    upTo: "₹92,000",
    image: phoneImg,
    icon: "fa-mobile-screen",
  },
  {
    key: "laptop",
    short: "Laptop",
    tile: "Sell Laptop",
    label: "Laptops",
    upTo: "₹1,40,000",
    image: laptopImg,
    icon: "fa-laptop",
  },
  {
    key: "tablet",
    short: "Tablet",
    tile: "Sell Tablet",
    label: "Tablets",
    upTo: "₹65,000",
    image: tabletImg,
    icon: "fa-tablet-screen-button",
  },
  {
    key: "smartwatch",
    short: "Smartwatch",
    tile: "Smartwatch",
    label: "Smartwatches",
    upTo: "₹45,000",
    image: smartwatchImg,
    icon: "fa-clock",
  },
  {
    key: "earbuds",
    short: "Earbuds",
    tile: "Earbuds",
    label: "Earbuds & Audio",
    upTo: "₹18,000",
    image: earbudsImg,
    icon: "fa-headphones",
  },
  {
    key: "console",
    short: "Console",
    tile: "Consoles",
    label: "Gaming Consoles",
    upTo: "₹38,000",
    image: consoleImg,
    icon: "fa-gamepad",
  },
  {
    key: "camera",
    short: "Camera",
    tile: "Cameras",
    label: "Cameras",
    upTo: "₹85,000",
    image: cameraImg,
    icon: "fa-camera",
  },
];

export const sellCategory = (A) => SELL_CATEGORIES.find((e) => e.key === A);

export const VARIANT_OPTIONS = {
  phone: {
    storage: {
      opts: ["64 GB", "128 GB", "256 GB", "512 GB", "1 TB"],
      def: 1,
      step: 0.06,
    },
    ram: {
      opts: ["4 GB", "6 GB", "8 GB", "12 GB", "16 GB"],
      def: 2,
      step: 0.04,
    },
  },
  tablet: {
    storage: {
      opts: ["64 GB", "128 GB", "256 GB", "512 GB", "1 TB"],
      def: 1,
      step: 0.06,
    },
    ram: {
      opts: ["4 GB", "6 GB", "8 GB", "12 GB", "16 GB"],
      def: 2,
      step: 0.04,
    },
  },
  laptop: {
    storage: {
      opts: ["256 GB SSD", "512 GB SSD", "1 TB SSD", "2 TB SSD"],
      def: 1,
      step: 0.07,
    },
    ram: {
      opts: ["8 GB", "16 GB", "32 GB", "64 GB"],
      def: 1,
      step: 0.08,
    },
  },
  smartwatch: {
    storage: {
      opts: ["16 GB", "32 GB", "64 GB"],
      def: 1,
      step: 0.04,
    },
    ram: null,
  },
  console: {
    storage: {
      opts: ["512 GB", "825 GB", "1 TB", "2 TB"],
      def: 2,
      step: 0.05,
    },
    ram: null,
  },
  earbuds: {
    storage: null,
    ram: null,
  },
  camera: {
    storage: null,
    ram: null,
  },
};

export const CONDITIONS = [
  {
    value: "flawless",
    title: "Flawless",
    hint: "Like new, zero scratches",
    label: "Flawless condition",
    multiplier: 1,
  },
  {
    value: "good",
    title: "Good",
    hint: "Minor normal signs of use",
    label: "Good condition",
    multiplier: 0.88,
  },
  {
    value: "average",
    title: "Average",
    hint: "Dent or scuffs on body",
    label: "Average condition",
    multiplier: 0.72,
  },
];

export const ACCESSORY_BONUSES = [
  {
    key: "box",
    label: "Original Box",
    bonus: 400,
  },
  {
    key: "charger",
    label: "Original charger",
    bonus: 600,
  },
  {
    key: "bill",
    label: "Purchase bill",
    bonus: 500,
  },
];



// Variant price factor for the chosen storage/RAM option indexes (null when not applicable).
// The storage/RAM choices for a model: its category's lists, with any extra storage
// sizes the model has (phonePrices.js "extraStorage", e.g. Redmi 9A's 32 GB) in front.
// The default stays the same size, so prices work out as before.
export function variantOptions(category, model) {
  const U = VARIANT_OPTIONS[category] || {};
  const extra = model?.extraStorage;
  if (!extra?.length || !U.storage) {
    return U;
  }
  return {
    ...U,
    storage: {
      ...U.storage,
      opts: [...extra, ...U.storage.opts],
      def: U.storage.def + extra.length,
    },
  };
}

export function variantFactor(category, storage, ram, model) {
  const U = variantOptions(category, model);
  let d = 1;
  if (U.storage) {
    d *= 1 + (storage - U.storage.def) * U.storage.step;
  }
  if (U.ram) {
    d *= 1 + (ram - U.ram.def) * U.ram.step;
  }
  return Math.max(d, 0.6);
}

export const quotePrice = (base, factor, multiplier, accessoryBonus) =>
  Math.floor(base * factor * multiplier + accessoryBonus);

export function findModel(A, quickModel, t) {
  const r = String(quickModel || "").toLowerCase();
  const a = Object.keys(SELL_CATALOG).sort((n, i) => (i === t) - (n === t));
  for (const n of [true, false]) {
    for (const i of a) {
      const f = SELL_CATALOG[i].models[A] || [];
      const index = f.findIndex((x) => {
        if (n) {
          return x.name.toLowerCase() === r;
        }
        return x.name.toLowerCase().includes(r);
      });
      if (index >= 0) {
        return {
          category: i,
          brand: A,
          index,
          model: f[index],
        };
      }
    }
  }
  return null;
}

export function searchModels(A) {
  const e = A.toLowerCase().trim();
  const t = [];
  for (const [category, r] of Object.entries(SELL_CATALOG)) {
    for (const [a, n] of Object.entries(r.models)) {
      for (const i of n) {
        if (i.name.toLowerCase().includes(e)) {
          t.push({
            category,
            brand: a,
            name: i.name,
            price: maximumEstimate(category, a, i),
          });
        }
      }
    }
  }
  return t;
}
