import { SELL_CATALOG } from "./sellCatalog";
import { PHONE_LINEUP } from "./phoneLineup";
import { slugify } from "./vehicles";
import appleLogo from "../assets/logos/apple.svg";
import samsungLogo from "../assets/logos/samsung.svg";
import oneplusLogo from "../assets/logos/oneplus.svg";
import xiaomiLogo from "../assets/logos/xiaomi.svg";
import vivoLogo from "../assets/logos/vivo.svg";
import oppoLogo from "../assets/logos/oppo.svg";
import motorolaLogo from "../assets/logos/motorola.svg";
import nokiaLogo from "../assets/logos/nokia.svg";
import honorLogo from "../assets/logos/honor.svg";
import asusLogo from "../assets/logos/asus.svg";
import sonyLogo from "../assets/logos/sony.svg";
import lgLogo from "../assets/logos/lg.svg";
import googleLogo from "../assets/logos/google.png";
import dellLogo from "../assets/logos/dell.svg";
import hpLogo from "../assets/logos/hp.svg";
import lenovoLogo from "../assets/logos/lenovo.svg";
import acerLogo from "../assets/logos/acer.svg";
import microsoftLogo from "../assets/logos/microsoft.svg";
import msiLogo from "../assets/logos/msi.svg";
import alienwareLogo from "../assets/logos/alienware.svg";
import razerLogo from "../assets/logos/razer.svg";
import toshibaLogo from "../assets/logos/toshiba.svg";
import huaweiLogo from "../assets/logos/huawei.svg";
import amazonLogo from "../assets/logos/amazon.svg";
import fitbitLogo from "../assets/logos/fitbit.svg";
import garminLogo from "../assets/logos/garmin.svg";
import boatLogo from "../assets/logos/boat.svg";
import jblLogo from "../assets/logos/jbl.svg";
import boseLogo from "../assets/logos/bose.svg";
import sennheiserLogo from "../assets/logos/sennheiser.svg";
import playstationLogo from "../assets/logos/playstation.svg";
import nintendoLogo from "../assets/logos/nintendo.svg";
import steamdeckLogo from "../assets/logos/steamdeck.svg";
import rogallyLogo from "../assets/logos/rogally.svg";
import atariLogo from "../assets/logos/atari.svg";
import segaLogo from "../assets/logos/sega.svg";
import nikonLogo from "../assets/logos/nikon.svg";
import fujifilmLogo from "../assets/logos/fujifilm.svg";
import panasonicLogo from "../assets/logos/panasonic.svg";
import leicaLogo from "../assets/logos/leica.svg";
import djiLogo from "../assets/logos/dji.svg";
import kodakLogo from "../assets/logos/kodak.svg";
import insta360Logo from "../assets/logos/insta360.svg";

export const SELL_PAGES = {
  phone: {
    path: "/sell-phone",
    noun: "phone",
    crumb: "Sell Phone",
    icon: "fa-mobile-screen-button",
    searchHint: "e.g. iPhone 15",
    brands: [
      {
        key: "Apple",
        name: "Apple",
        tagline: "iPhone 16, 15, 14 & older",
        logo: appleLogo,
        series: [
          "iPhone (numbered standard)",
          "iPhone Plus",
          "iPhone Pro",
          "iPhone Pro Max",
          "iPhone mini (legacy)",
          "iPhone Air",
          "iPhone e / SE (budget line)",
        ],
      },
      {
        key: "Samsung",
        name: "Samsung",
        tagline: "Galaxy S, Z Fold & Flip, A, M",
        logo: samsungLogo,
        wide: true,
        // Brands with a series list get a "Select Series" step before the models.
        series: [
          "Galaxy S",
          "Galaxy Z Fold",
          "Galaxy Z Flip",
          "Galaxy A",
          "Galaxy M",
          "Galaxy F",
          "Galaxy XCover",
          "Galaxy Note (legacy)",
          "Galaxy J (legacy)",
          "Galaxy C (legacy/regional)",
          "Galaxy On (legacy)",
          "Galaxy Core (legacy)",
          "Galaxy Grand (legacy)",
          "Galaxy Ace (legacy)",
          "Galaxy Mega (legacy)",
          "Galaxy Y (legacy)",
        ],
      },
      {
        key: "OnePlus",
        name: "OnePlus",
        tagline: "Number series & Nord",
        logo: oneplusLogo,
        series: [
          "Number Series",
          "R Series",
          "T Series (legacy)",
          "Nord",
          "Nord CE",
          "Nord N (regional)",
          "Nord 2T / CE Lite sub-lines",
          "Open (foldable)",
          "Ace (mainly China)",
          "Ace Pro (regional naming)",
        ],
      },
      {
        key: "Xiaomi",
        name: "Xiaomi",
        tagline: "Xiaomi 14, 13 & T series",
        logo: xiaomiLogo,
        series: [
          "Xiaomi Number Series",
          "Xiaomi T Series",
          "Xiaomi MIX",
          "Xiaomi Civi",
          "Xiaomi Fold / MIX Fold (regional/legacy)",
          "Xiaomi A (Android One, legacy)",
        ],
      },
      {
        key: "Redmi",
        name: "Redmi",
        tagline: "Redmi Note & number series",
        wordmark: {
          text: "Redmi",
          className: "text-[#E1251B] font-bold tracking-tight",
        },
        series: [
          "Redmi Note",
          "Redmi Number",
          "Redmi A",
          "Redmi K",
          "Redmi Turbo",
          "Redmi C",
          "Redmi Y (legacy/regional)",
        ],
      },
      {
        key: "POCO",
        name: "POCO",
        tagline: "F, X, M & C series",
        wordmark: {
          text: "POCO",
          className:
            "bg-[#FFD100] text-black font-black italic px-2.5 py-0.5 rounded-md",
        },
        series: [
          "POCO F",
          "POCO X",
          "POCO M",
          "POCO C",
        ],
      },
      {
        key: "Vivo",
        name: "Vivo",
        tagline: "X, V, T & Y series",
        logo: vivoLogo,
        wide: true,
        series: [
          "X",
          "V",
          "Y",
          "T",
          "S",
          "X Fold",
          "NEX (legacy)",
          "U (legacy/regional)",
          "Z (legacy/regional)",
        ],
      },
      {
        key: "Oppo",
        name: "Oppo",
        tagline: "Find, Reno & A series",
        logo: oppoLogo,
        wide: true,
        series: [
          "Find X",
          "Find N (foldables)",
          "Reno",
          "A",
          "F",
          "K",
          "R (legacy/regional)",
          "Ace (legacy / revived in some markets)",
          "N (legacy camera-focused)",
          "Neo (legacy/regional)",
          "Mirror (legacy/regional)",
          "Joy (legacy/regional)",
          "U (legacy/regional)",
        ],
      },
      {
        key: "Realme",
        name: "realme",
        tagline: "GT, Number, Narzo & C series",
        wordmark: {
          text: "realme",
          className:
            "bg-[#FFC915] text-black font-extrabold px-2.5 py-0.5 rounded-md",
        },
        series: [
          "GT",
          "Number Series",
          "Pro / Pro+",
          "P Series",
          "Narzo",
          "C Series",
          "V Series (China)",
          "Q Series (China)",
          "X Series (legacy)",
          "U Series (legacy)",
          "XT (legacy)",
          "N Series (regional/legacy)",
        ],
      },
      {
        key: "Motorola",
        name: "Motorola",
        tagline: "Razr, Edge & Moto G",
        logo: motorolaLogo,
        series: [
          "Razr",
          "Edge",
          "Moto G",
          "Moto E",
          "Moto X (legacy / selective revival)",
          "Moto Z (legacy)",
          "Moto One (legacy)",
          "Moto C (legacy)",
          "Moto M (legacy)",
          "Moto P (regional/legacy)",
          "ThinkPhone",
          "Defy (rugged, selective releases)",
        ],
      },
      {
        key: "Nothing",
        name: "Nothing",
        tagline: "Phone (2), (2a), (1) & CMF",
        wordmark: {
          text: "NOTHING",
          className: "font-mono font-bold tracking-[0.2em] text-black",
        },
      },
      {
        key: "Nokia",
        name: "Nokia",
        tagline: "X, G & C series",
        logo: nokiaLogo,
        wide: true,
      },
      {
        key: "Infinix",
        name: "Infinix",
        tagline: "GT, Zero, Note & Hot",
        wordmark: {
          text: "Infinix",
          className: "text-black font-extrabold italic tracking-tight",
        },
      },
      {
        key: "Tecno",
        name: "Tecno",
        tagline: "Phantom, Camon, Pova & Spark",
        wordmark: {
          text: "TECNO",
          className: "text-[#0055B8] font-black tracking-wide",
        },
      },
      {
        key: "Honor",
        name: "Honor",
        tagline: "Magic, Number & X series",
        logo: honorLogo,
        wide: true,
      },
      {
        key: "iQOO",
        name: "iQOO",
        tagline: "Number, Neo & Z series",
        wordmark: {
          text: "iQOO",
          className: "text-black font-black italic tracking-tight",
        },
      },
      {
        key: "Asus",
        name: "Asus",
        tagline: "ROG Phone & Zenfone",
        logo: asusLogo,
        wide: true,
      },
      {
        key: "Sony",
        name: "Sony",
        tagline: "Xperia 1, 5 & 10",
        logo: sonyLogo,
        wide: true,
      },
      {
        key: "LG",
        name: "LG",
        tagline: "Wing, Velvet & G series",
        logo: lgLogo,
        wide: true,
      },
      {
        key: "Lenovo",
        name: "Lenovo",
        tagline: "K Note, A & Z series",
        logo: lenovoLogo,
        wide: true,
      },
      {
        key: "Ai+",
        name: "Ai+",
        tagline: "NovaFlip & Pulse",
        wordmark: {
          text: "Ai+",
          className: "text-black font-black tracking-tight",
        },
      },
      {
        key: "Google",
        name: "Google Pixel",
        tagline: "Pixel 8 & 7 series",
        logo: googleLogo,
        wide: true,
        series: [
          "Pixel (number series)",
          "Pixel Pro",
          "Pixel Pro XL",
          "Pixel a Series",
          "Pixel Fold",
          "Pixel Pro Fold",
          "Pixel XL (legacy)",
          "Pixel 3a / 4a / 5a (legacy a generations)",
        ],
      },
      {
        key: "Huawei",
        name: "Huawei",
        tagline: "Mate, Pura, P & nova",
        logo: huaweiLogo,
        series: [
          "Mate",
          "Pura",
          "P (legacy naming)",
          "nova",
          "Enjoy",
          "Mate X (foldables)",
          "Pocket",
          "P Smart (legacy/regional)",
          "Y (legacy/regional)",
        ],
      },
    ],
  },
  laptop: {
    path: "/sell-laptop",
    noun: "laptop",
    crumb: "Sell Laptop",
    icon: "fa-laptop",
    searchHint: "e.g. MacBook Air",
    brands: [
      {
        key: "Apple",
        name: "Apple",
        tagline: "MacBook Air & MacBook Pro",
        logo: appleLogo,
        series: [
          "MacBook Neo",
          "MacBook Air",
          "MacBook Pro",
          "MacBook (legacy)",
          "PowerBook (legacy)",
          "iBook (legacy)",
        ],
      },
      {
        key: "Dell",
        name: "Dell",
        tagline: "XPS, Latitude, Inspiron & Vostro",
        logo: dellLogo,
        series: [
          "Dell",
          "Dell Plus",
          "Dell Pro",
          "Dell Pro Plus",
          "Dell Pro Premium",
          "Dell Pro Max",
          "Dell Pro Precision",
          "XPS (current/returning line)",
          "Inspiron (legacy name)",
          "Latitude (legacy name)",
          "Vostro (legacy)",
          "Precision (legacy name)",
          "G Series (legacy gaming)",
          "Chromebook (legacy/select)",
        ],
      },
      {
        key: "HP",
        name: "HP",
        tagline: "Spectre, Omen, Envy, Victus & Pavilion",
        logo: hpLogo,
        series: [
          "OmniBook",
          "Pavilion",
          "Envy (legacy / select models)",
          "Spectre (legacy / select models)",
          "EliteBook",
          "ProBook",
          "ZBook",
          "OMEN",
          "Victus",
          "HP Essential / Notebook",
          "Stream (legacy)",
          "Chromebook",
          "Dragonfly (legacy / select models)",
        ],
      },
      {
        key: "Lenovo",
        name: "Lenovo",
        tagline: "ThinkPad, Legion, Yoga & IdeaPad",
        logo: lenovoLogo,
        wide: true,
        series: [
          "ThinkPad (T, X, E, L, P, Z, X1)",
          "ThinkBook",
          "IdeaPad (1, 3, 5, Pro, Slim, Flex)",
          "Yoga",
          "Legion (5, 7, 9, Pro, Slim)",
          "LOQ",
          "V Series",
          "Chromebook",
          "Essential (legacy)",
          "Miix (legacy 2-in-1)",
        ],
      },
      {
        key: "Asus",
        name: "Asus",
        tagline: "ROG, ZenBook, TUF & VivoBook",
        logo: asusLogo,
        wide: true,
        series: [
          "Zenbook",
          "Vivobook",
          "ProArt",
          "ExpertBook",
          "ROG Zephyrus",
          "ROG Strix",
          "ROG Flow",
          "TUF Gaming",
          "Chromebook",
          "Eee PC / EeeBook (legacy)",
          "Transformer (legacy)",
        ],
      },
      {
        key: "Acer",
        name: "Acer",
        tagline: "Predator, Nitro, Swift & Aspire",
        logo: acerLogo,
        wide: true,
        series: [
          "Aspire",
          "Swift",
          "Spin",
          "Switch (legacy 2-in-1)",
          "Extensa",
          "TravelMate",
          "Nitro",
          "Predator Helios",
          "Predator Triton (legacy/select)",
          "ConceptD (legacy)",
          "Enduro (rugged)",
          "Chromebook",
          "Aspire One (legacy)",
        ],
      },
      {
        key: "Microsoft",
        name: "Microsoft Surface",
        tagline: "Surface Laptop & Surface Pro",
        logo: microsoftLogo,
        series: [
          "Surface Laptop",
          "Surface Laptop Studio",
          "Surface Pro (2-in-1)",
          "Surface Book (legacy)",
          "Surface Go (tablet/2-in-1)",
        ],
      },
      {
        key: "MSI",
        name: "MSI",
        tagline: "Raider, Stealth, Katana & Modern",
        logo: msiLogo,
        series: [
          "Titan",
          "Raider",
          "Stealth",
          "Vector",
          "Crosshair",
          "Pulse",
          "Katana",
          "Cyborg",
          "Thin",
          "Modern",
          "Prestige",
          "Summit",
          "Creator",
          "Commercial",
          "Bravo (legacy/select)",
          "Alpha (legacy)",
        ],
      },
      {
        key: "Alienware",
        name: "Alienware",
        tagline: "m-series & x-series gaming",
        logo: alienwareLogo,
      },
      {
        key: "Razer",
        name: "Razer",
        tagline: "Razer Blade 14, 15 & 16",
        logo: razerLogo,
        series: [
          "Blade 14",
          "Blade 15",
          "Blade 16",
          "Blade 17 (legacy)",
          "Blade 18",
          "Blade Stealth (legacy)",
        ],
      },
      {
        key: "LG",
        name: "LG",
        tagline: "LG gram",
        logo: lgLogo,
        wide: true,
        series: [
          "Gram",
          "Gram Pro",
          "Gram Style",
          "Gram 2-in-1",
          "Ultra PC (legacy)",
          "LG R / P Series (legacy)",
        ],
      },
      {
        key: "Samsung",
        name: "Samsung",
        tagline: "Galaxy Book Pro & 360",
        logo: samsungLogo,
        wide: true,
        series: [
          "Galaxy Book",
          "Galaxy Book Pro",
          "Galaxy Book Ultra",
          "Galaxy Book 360",
          "Galaxy Book Edge",
          "Galaxy Chromebook (select markets)",
          "Notebook 9 (legacy)",
          "Notebook 7 (legacy)",
          "Notebook Odyssey (legacy)",
        ],
      },
      {
        key: "Toshiba",
        name: "Toshiba / Dynabook",
        tagline: "Satellite Pro & Portégé",
        logo: toshibaLogo,
        wide: true,
        series: [
          "Portégé",
          "Tecra",
          "Satellite Pro",
          "Satellite (legacy Toshiba)",
          "Dynabook G",
          "Dynabook X",
          "Chromebook (select markets)",
        ],
      },
      {
        key: "VAIO",
        name: "VAIO",
        tagline: "SX14, FE & E series",
        wordmark: {
          text: "VAIO",
          className: "text-black font-light tracking-[0.3em]",
        },
        series: [
          "VAIO SX",
          "VAIO S",
          "VAIO FE",
          "VAIO F",
          "VAIO Z (premium / legacy)",
          "VAIO C (legacy)",
        ],
      },
      {
        key: "Huawei",
        name: "Huawei",
        tagline: "MateBook X Pro, 14 & D",
        logo: huaweiLogo,
        series: [
          "MateBook X",
          "MateBook X Pro",
          "MateBook",
          "MateBook D",
          "MateBook 14",
          "MateBook 16",
          "MateBook E (2-in-1)",
        ],
      },
      {
        key: "Honor",
        name: "Honor",
        tagline: "MagicBook Pro, X & 15",
        logo: honorLogo,
        wide: true,
        series: [
          "MagicBook",
          "MagicBook X",
          "MagicBook Pro",
          "MagicBook Art",
          "MagicBook View (regional naming)",
        ],
      },
      {
        key: "Gigabyte",
        name: "GIGABYTE",
        tagline: "AORUS, AERO & G series",
        wordmark: {
          text: "GIGABYTE",
          className: "font-black tracking-tight text-slate-900",
        },
        series: [
          "AORUS",
          "AERO",
          "G Series",
          "U Series (select models)",
          "Gaming (legacy/regional)",
        ],
      },
      {
        key: "Fujitsu",
        name: "Fujitsu",
        tagline: "LIFEBOOK, CELSIUS & STYLISTIC",
        wordmark: {
          text: "Fujitsu",
          className: "font-extrabold text-[#E60012] tracking-tight",
        },
        series: [
          "LIFEBOOK U",
          "LIFEBOOK E",
          "LIFEBOOK A (legacy/select)",
          "LIFEBOOK S (legacy)",
          "CELSIUS mobile workstation",
          "STYLISTIC (tablet/2-in-1)",
        ],
      },
      {
        key: "Framework",
        name: "Framework",
        tagline: "Laptop 13 & 16",
        wordmark: {
          text: "Framework",
          className: "font-extrabold text-slate-900 tracking-tight",
        },
        series: [
          "Laptop 13",
          "Laptop 16",
          "Laptop Chromebook Edition (13-inch family)",
        ],
      },
      {
        key: "Chuwi",
        name: "CHUWI",
        tagline: "CoreBook, GemiBook & MiniBook",
        wordmark: {
          text: "CHUWI",
          className: "font-black text-[#1E6FD9] tracking-wide",
        },
        series: [
          "CoreBook",
          "CoreBook X",
          "GemiBook",
          "MiniBook",
          "FreeBook",
          "HeroBook",
          "UBook (2-in-1)",
        ],
      },
      {
        key: "Medion",
        name: "MEDION",
        tagline: "ERAZER & AKOYA",
        wordmark: {
          text: "MEDION",
          className: "font-black text-[#0058A3] tracking-wide",
        },
        series: [
          "ERAZER (gaming)",
          "AKOYA",
          "S-series",
          "E-series",
          "Convertible / 2-in-1 lines",
        ],
      },
    ],
  },
  tablet: {
    path: "/sell-tablet",
    noun: "tablet",
    crumb: "Sell Tablet",
    icon: "fa-tablet-screen-button",
    searchHint: "e.g. iPad Air",
    brands: [
      {
        key: "Apple",
        name: "Apple",
        tagline: "iPad Pro, Air, Mini & iPad",
        logo: appleLogo,
        series: [
          "iPad",
          "iPad mini",
          "iPad Air",
          "iPad Pro",
          "iPad (numbered generations)",
          "iPad 2 / 3 / 4 (legacy)",
        ],
      },
      {
        key: "Samsung",
        name: "Samsung",
        tagline: "Galaxy Tab S9 & A9 series",
        logo: samsungLogo,
        wide: true,
        series: [
          "Galaxy Tab S",
          "Galaxy Tab S FE",
          "Galaxy Tab A",
          "Galaxy Tab A Lite / A Kids (regional)",
          "Galaxy Tab Active",
          "Galaxy Tab Active Pro",
          "Galaxy Tab E (legacy)",
          "Galaxy Tab 3 / 4 (legacy)",
          "Galaxy Note 10.1 (legacy)",
        ],
      },
      {
        key: "Lenovo",
        name: "Lenovo",
        tagline: "Tab P12 & Tab M series",
        logo: lenovoLogo,
        wide: true,
        series: [
          "Lenovo Tab",
          "Tab M",
          "Tab P",
          "Tab K (regional/legacy)",
          "Yoga Tab",
          "Yoga Book",
          "Legion Tab / Y700",
          "ThinkPad X Tablet (legacy)",
          "IdeaPad Duet Chromebook",
        ],
      },
      {
        key: "Xiaomi",
        name: "Xiaomi",
        tagline: "Xiaomi Pad & Redmi Pad",
        logo: xiaomiLogo,
        series: [
          "Xiaomi Pad",
          "Xiaomi Pad Pro",
          "Xiaomi Pad SE",
          "Mi Pad (legacy)",
          "Redmi Pad",
          "Redmi Pad SE",
          "Redmi Pad Pro",
        ],
      },
      {
        key: "OnePlus",
        name: "OnePlus",
        tagline: "OnePlus Pad, Pad 2 & Pad Go",
        logo: oneplusLogo,
        series: [
          "OnePlus Pad",
          "OnePlus Pad Go",
          "OnePlus Pad Pro",
          "OnePlus Pad 2",
          "OnePlus Pad Lite",
        ],
      },
      {
        key: "Realme",
        name: "realme",
        tagline: "realme Pad 2, X & Mini",
        wordmark: {
          text: "realme",
          className:
            "bg-[#FFC915] text-black font-extrabold px-2.5 py-0.5 rounded-md",
        },
      },
      {
        key: "Oppo",
        name: "Oppo",
        tagline: "Oppo Pad 2 & Pad Air",
        logo: oppoLogo,
        wide: true,
        series: [
          "OPPO Pad",
          "OPPO Pad Air",
          "OPPO Pad Neo",
          "OPPO Pad 2",
          "OPPO Pad 3 / Pro (market-dependent)",
        ],
      },
      {
        key: "Vivo",
        name: "Vivo",
        tagline: "Vivo Pad 3 Pro, Pad 2 & Air",
        logo: vivoLogo,
        wide: true,
        series: [
          "vivo Pad",
          "vivo Pad Air",
          "vivo Pad 2",
          "vivo Pad 3",
          "vivo Pad 3 Pro",
          "iQOO Pad",
          "iQOO Pad Air",
        ],
      },
      {
        key: "Honor",
        name: "Honor",
        tagline: "Honor Pad 9 & Pad X series",
        logo: honorLogo,
        wide: true,
        series: [
          "HONOR Pad",
          "HONOR Pad X",
          "HONOR Pad V",
          "HONOR Pad GT",
          "HONOR MagicPad",
          "MediaPad legacy (Huawei-era)",
        ],
      },
      {
        key: "Huawei",
        name: "Huawei",
        tagline: "MatePad Pro, 11.5 & SE",
        logo: huaweiLogo,
        series: [
          "MatePad",
          "MatePad Pro",
          "MatePad Air",
          "MatePad SE",
          "MatePad Paper (e-ink)",
          "MediaPad M (legacy)",
          "MediaPad T (legacy)",
        ],
      },
      {
        key: "Microsoft",
        name: "Microsoft Surface",
        tagline: "Surface Pro & Surface Go",
        logo: microsoftLogo,
        series: [
          "Surface Pro",
          "Surface Go",
          "Surface Pro X (legacy branding)",
          "Surface 3 (legacy)",
          "Surface RT / 2 (legacy)",
        ],
      },
      {
        key: "Nokia",
        name: "Nokia",
        tagline: "Nokia T21, T20 & T10",
        logo: nokiaLogo,
        wide: true,
        series: [
          "Nokia T Series",
          "N1 (legacy)",
          "Lumia 2520 (legacy Windows tablet)",
        ],
      },
      {
        key: "Amazon",
        name: "Amazon",
        tagline: "Fire Max 11 & Fire HD",
        logo: amazonLogo,
        series: [
          "Fire HD 8",
          "Fire HD 10",
          "Fire Max 11",
          "Fire 7 (legacy / availability varies)",
          "Kindle Fire (legacy name)",
          "Fire Kids",
          "Fire Kids Pro",
        ],
      },
      {
        key: "Google",
        name: "Google Pixel",
        tagline: "Pixel Tablet, Nexus & Pixel C",
        logo: googleLogo,
        wide: true,
        series: [
          "Pixel Tablet",
          "Nexus 7 (legacy)",
          "Nexus 9 (legacy)",
          "Pixel Slate (ChromeOS legacy)",
          "Pixel C (legacy)",
        ],
      },
      {
        key: "Asus",
        name: "Asus",
        tagline: "ZenPad, Transformer & ROG Flow Z13",
        logo: asusLogo,
        wide: true,
        series: [
          "ZenPad (legacy)",
          "Transformer Pad (legacy)",
          "Transformer Mini (legacy)",
          "ROG Flow Z13 (Windows tablet/laptop hybrid)",
          "VivoTab (legacy)",
          "MeMO Pad (legacy)",
        ],
      },
      {
        key: "Acer",
        name: "Acer",
        tagline: "Iconia, Switch & Enduro",
        logo: acerLogo,
        wide: true,
        series: [
          "Iconia Tab",
          "Iconia One (legacy)",
          "Iconia A (legacy)",
          "Switch (Windows 2-in-1)",
          "Enduro Urban T (rugged)",
          "Predator 8 (legacy gaming)",
        ],
      },
      {
        key: "TCL",
        name: "TCL",
        tagline: "TAB & NXTPAPER",
        wordmark: {
          text: "TCL",
          className: "font-black text-[#E4002B] tracking-wide",
        },
        series: [
          "TAB",
          "TAB 10",
          "TAB 11",
          "TAB 12",
          "NXTPAPER tablets",
          "MOVE / Alcatel tablet lines (legacy / related)",
        ],
      },
      {
        key: "Blackview",
        name: "Blackview",
        tagline: "Tab, Active & Mega",
        wordmark: {
          text: "Blackview",
          className: "font-extrabold text-slate-900 tracking-tight",
        },
        series: [
          "Tab Series",
          "Active Tab (rugged)",
          "Mega Tab",
          "Oscal Pad (related brand)",
        ],
      },
      {
        key: "Ulefone",
        name: "Ulefone",
        tagline: "Armor Pad & Tab",
        wordmark: {
          text: "Ulefone",
          className: "font-extrabold text-[#F15A22] tracking-tight",
        },
        series: [
          "Armor Pad",
          "Armor Pad Pro",
          "Tab Series (regional naming)",
        ],
      },
      {
        key: "Doogee",
        name: "DOOGEE",
        tagline: "T, U & rugged tablets",
        wordmark: {
          text: "DOOGEE",
          className: "font-black text-slate-900 tracking-wide",
        },
        series: [
          "T Series",
          "U Series",
          "Rugged tablet families",
          "Anywise (select regional products)",
        ],
      },
    ],
  },
  smartwatch: {
    path: "/sell-smartwatch",
    noun: "smartwatch",
    crumb: "Sell Smartwatch",
    icon: "fa-clock",
    searchHint: "e.g. Apple Watch",
    brands: [
      {
        key: "Apple",
        name: "Apple",
        tagline: "Apple Watch Ultra, Series & SE",
        logo: appleLogo,
      },
      {
        key: "Samsung",
        name: "Samsung",
        tagline: "Galaxy Watch Ultra, 7, 6 & FE",
        logo: samsungLogo,
        wide: true,
      },
      {
        key: "OnePlus",
        name: "OnePlus",
        tagline: "OnePlus Watch 2, 2R & Nord",
        logo: oneplusLogo,
      },
      {
        key: "Xiaomi",
        name: "Xiaomi",
        tagline: "Xiaomi Watch & Smart Band",
        logo: xiaomiLogo,
      },
      {
        key: "Redmi",
        name: "Redmi",
        tagline: "Redmi Watch & Smart Band",
        wordmark: {
          text: "Redmi",
          className: "text-[#E1251B] font-bold tracking-tight",
        },
      },
      {
        key: "Huawei",
        name: "Huawei",
        tagline: "Watch GT, Watch Fit & Band",
        logo: huaweiLogo,
      },
      {
        key: "FireBoltt",
        name: "Fire-Boltt",
        tagline: "Invincible, Phoenix & Ninja",
        wordmark: {
          text: "FIRE-BOLTT",
          className: "text-[#E4202A] font-black italic tracking-tight",
        },
      },
      {
        key: "Fastrack",
        name: "Fastrack",
        tagline: "Limitless, Optimus & Revoltt",
        wordmark: {
          text: "fastrack",
          className:
            "bg-black text-white font-black italic lowercase px-2.5 py-0.5 rounded-md",
        },
      },
      {
        key: "Titan",
        name: "Titan",
        tagline: "Celestor, Crest & Talk",
        wordmark: {
          text: "TITAN",
          className:
            "text-[#7A5C2E] font-serif font-semibold tracking-[0.25em]",
        },
      },
      {
        key: "Google",
        name: "Google Pixel Watch",
        tagline: "Pixel Watch 3, 2 & 1",
        logo: googleLogo,
        wide: true,
      },
      {
        key: "Fitbit",
        name: "Fitbit",
        tagline: "Sense, Versa, Charge & Inspire",
        logo: fitbitLogo,
      },
      {
        key: "Garmin",
        name: "Garmin",
        tagline: "Fenix, Epix, Forerunner & Venu",
        logo: garminLogo,
        wide: true,
      },
      {
        key: "Amazfit",
        name: "Amazfit",
        tagline: "T-Rex, Balance, GTR & Bip",
        wordmark: {
          text: "AMAZFIT",
          className: "text-black font-extrabold tracking-[0.12em]",
        },
      },
      {
        key: "boAt",
        name: "boAt",
        tagline: "Lunar, Wave & Storm",
        logo: boatLogo,
      },
      {
        key: "Noise",
        name: "Noise",
        tagline: "NoiseFit Halo & ColorFit",
        wordmark: {
          text: "noise",
          className: "text-black font-black lowercase tracking-tight",
        },
      },
    ],
  },
  earbuds: {
    path: "/sell-earbuds",
    noun: "earbuds",
    crumb: "Sell Earbuds",
    icon: "fa-headphones",
    searchHint: "e.g. AirPods Pro",
    brands: [
      {
        key: "Apple",
        name: "Apple",
        tagline: "AirPods Pro, AirPods & Max",
        logo: appleLogo,
      },
      {
        key: "Samsung",
        name: "Samsung",
        tagline: "Galaxy Buds 3 Pro, 2 Pro & FE",
        logo: samsungLogo,
        wide: true,
      },
      {
        key: "Sony",
        name: "Sony",
        tagline: "WF-1000XM, WH-1000XM & WF-C",
        logo: sonyLogo,
        wide: true,
      },
      {
        key: "OnePlus",
        name: "OnePlus",
        tagline: "Buds Pro & Nord Buds",
        logo: oneplusLogo,
      },
      {
        key: "JBL",
        name: "JBL",
        tagline: "Tour, Live & Wave",
        logo: jblLogo,
        wide: true,
      },
      {
        key: "Bose",
        name: "Bose",
        tagline: "QuietComfort Ultra & Earbuds II",
        logo: boseLogo,
        wide: true,
      },
      {
        key: "Sennheiser",
        name: "Sennheiser",
        tagline: "Momentum & Accentum",
        logo: sennheiserLogo,
      },
      {
        key: "Nothing",
        name: "Nothing",
        tagline: "Ear, Ear (2) & Ear (a)",
        wordmark: {
          text: "NOTHING",
          className: "font-mono font-bold tracking-[0.2em] text-black",
        },
      },
      {
        key: "CMF",
        name: "CMF by Nothing",
        tagline: "CMF Buds Pro 2, Buds & Neckband",
        wordmark: {
          text: "CMF",
          className:
            "bg-[#FF5A00] text-black font-mono font-black tracking-widest px-2.5 py-0.5 rounded-md",
        },
      },
      {
        key: "Xiaomi",
        name: "Xiaomi",
        tagline: "Xiaomi Buds 5 Pro & 4 Pro",
        logo: xiaomiLogo,
      },
      {
        key: "Redmi",
        name: "Redmi",
        tagline: "Redmi Buds 6 Pro, 5 Pro & 5",
        wordmark: {
          text: "Redmi",
          className: "text-[#E1251B] font-bold tracking-tight",
        },
      },
      {
        key: "Realme",
        name: "realme",
        tagline: "Buds Air 6 Pro, Air 6 & T300",
        wordmark: {
          text: "realme",
          className:
            "bg-[#FFC915] text-black font-extrabold px-2.5 py-0.5 rounded-md",
        },
      },
      {
        key: "Oppo",
        name: "Oppo",
        tagline: "Enco X2, Air 4 Pro & Buds 2",
        logo: oppoLogo,
        wide: true,
      },
      {
        key: "Vivo",
        name: "Vivo",
        tagline: "Vivo TWS 3 Pro & Air 2",
        logo: vivoLogo,
        wide: true,
      },
      {
        key: "Soundcore",
        name: "Anker Soundcore",
        tagline: "Liberty, Space, Life & R series",
        wordmark: {
          text: "soundcore",
          className: "text-[#00A7E1] font-bold tracking-tight",
        },
      },
      {
        key: "Skullcandy",
        name: "Skullcandy",
        tagline: "Crusher, Rail & Dime",
        wordmark: {
          text: "Skullcandy",
          className: "text-black font-black tracking-tight",
        },
      },
      {
        key: "FireBoltt",
        name: "Fire-Boltt",
        tagline: "Fire Pods Atlas & Ninja",
        wordmark: {
          text: "FIRE-BOLTT",
          className: "text-[#E4202A] font-black italic tracking-tight",
        },
      },
      {
        key: "Noise",
        name: "Noise",
        tagline: "Master Buds, Buds N1 & Two",
        wordmark: {
          text: "noise",
          className: "text-black font-black lowercase tracking-tight",
        },
      },
      {
        key: "boAt",
        name: "boAt",
        tagline: "Nirvana, Airdopes & Rockerz",
        logo: boatLogo,
      },
    ],
  },
  console: {
    path: "/sell-console",
    noun: "console",
    crumb: "Sell Console",
    icon: "fa-gamepad",
    searchHint: "e.g. PS5 or Switch",
    brands: [
      {
        key: "PlayStation",
        name: "PlayStation",
        tagline: "PS5 Pro, PS5, PS4 & Portal",
        logo: playstationLogo,
      },
      {
        key: "Xbox",
        name: "Xbox",
        tagline: "Series X, Series S & One X",
        wordmark: {
          text: "XBOX",
          icon: "fa-brands fa-xbox",
          className: "text-[#107C10] font-black tracking-[0.15em]",
        },
      },
      {
        key: "Nintendo",
        name: "Nintendo",
        tagline: "Switch OLED, Switch & Lite",
        logo: nintendoLogo,
        wide: true,
      },
      {
        key: "SteamDeck",
        name: "Steam Deck",
        tagline: "Steam Deck OLED & LCD",
        logo: steamdeckLogo,
      },
      {
        key: "ROGAlly",
        name: "ASUS ROG Ally",
        tagline: "ROG Ally X, Z1 Extreme & Z1",
        logo: rogallyLogo,
      },
      {
        key: "LegionGo",
        name: "Lenovo Legion Go",
        tagline: "Legion Go 1TB & 512GB",
        wordmark: {
          text: "LEGION GO",
          className: "text-black font-black italic tracking-[0.08em]",
        },
      },
      {
        key: "MSIClaw",
        name: "MSI Claw",
        tagline: "Claw 8 AI+ & Claw A1M",
        logo: msiLogo,
      },
      {
        key: "Atari",
        name: "Atari",
        tagline: "Atari VCS & 2600+",
        logo: atariLogo,
      },
      {
        key: "Sega",
        name: "Sega",
        tagline: "Genesis Mini, Mega Drive & Game Gear",
        logo: segaLogo,
      },
    ],
  },
  camera: {
    path: "/sell-camera",
    noun: "camera",
    crumb: "Sell Camera",
    icon: "fa-camera",
    searchHint: "e.g. EOS R6 or GoPro",
    brands: [
      {
        key: "Canon",
        name: "Canon",
        tagline: "EOS R mirrorless & EOS DSLR",
        wordmark: {
          text: "Canon",
          className: "text-[#CC0000] font-black italic tracking-tight",
        },
      },
      {
        key: "Sony",
        name: "Sony",
        tagline: "Alpha, ZV & Cyber-shot",
        logo: sonyLogo,
        wide: true,
      },
      {
        key: "Nikon",
        name: "Nikon",
        tagline: "Z mirrorless & D-series DSLR",
        logo: nikonLogo,
        wide: true,
      },
      {
        key: "Fujifilm",
        name: "Fujifilm",
        tagline: "X-H, X-T, X100 & Instax",
        logo: fujifilmLogo,
        wide: true,
      },
      {
        key: "Panasonic",
        name: "Panasonic Lumix",
        tagline: "Lumix S, GH & G series",
        logo: panasonicLogo,
        wide: true,
      },
      {
        key: "GoPro",
        name: "GoPro",
        tagline: "Hero 13, 12, 11 & Max",
        wordmark: {
          text: "GoPro",
          className: "text-black font-black tracking-tight",
        },
      },
      {
        key: "OMSystem",
        name: "OM System",
        tagline: "OM-1, OM-5 & Olympus OM-D",
        wordmark: {
          text: "OM SYSTEM",
          className: "text-black font-semibold tracking-[0.12em]",
        },
      },
      {
        key: "Leica",
        name: "Leica",
        tagline: "M11, Q3, SL2 & D-Lux",
        logo: leicaLogo,
      },
      {
        key: "Hasselblad",
        name: "Hasselblad",
        tagline: "X2D, 907X & X1D",
        wordmark: {
          text: "HASSELBLAD",
          className: "text-black font-light tracking-[0.18em]",
        },
      },
      {
        key: "DJI",
        name: "DJI",
        tagline: "Osmo Pocket, Action, 360 & Ronin",
        logo: djiLogo,
      },
      {
        key: "Kodak",
        name: "Kodak",
        tagline: "PixPro & Smile instant",
        logo: kodakLogo,
      },
      {
        key: "Insta360",
        name: "Insta360",
        tagline: "X4, Ace Pro & GO",
        logo: insta360Logo,
      },
      {
        key: "Polaroid",
        name: "Polaroid",
        tagline: "I-2, Now+ & Go",
        wordmark: {
          text: "Polaroid",
          className: "text-black font-bold tracking-tight",
        },
      },
      {
        key: "Blackmagic",
        name: "Blackmagic Design",
        tagline: "Pocket Cinema & Cinema Camera",
        wordmark: {
          text: "Blackmagic",
          className: "text-black font-semibold tracking-tight",
        },
      },
    ],
  },
};

// Phone brands use the exact series names from the catalogue HTML (see phoneLineup.js).
for (const b of SELL_PAGES.phone.brands) {
  if (PHONE_LINEUP.series[b.key]) {
    b.series = PHONE_LINEUP.series[b.key];
  }
}

export const sellPage = (category) => SELL_PAGES[category];

export const findSellBrand = (category, brand) =>
  SELL_PAGES[category].brands.find((t) =>
    [t.key, t.name].some(
      (n) => n.toLowerCase() === String(brand).trim().toLowerCase(),
    ),
  );

// Brand from the URL: a listed brand (/sell-phone/apple) or one the user typed (/sell-phone/other?brand=Lava).
export function resolveSellBrand(category, brand, search) {
  if (brand !== OTHER_BRAND) {
    return findSellBrand(category, brand);
  }
  const name = (search.get("brand") || "").trim();
  if (!name) {
    return null;
  }
  const known = findSellBrand(category, name);
  if (known) {
    return known;
  }
  return {
    key:
      Object.keys(SELL_CATALOG[category].models).find(
        (k) => k.toLowerCase() === name.toLowerCase(),
      ) || name,
    name,
    custom: true,
    tagline: "",
    wordmark: {
      text: name,
      className: "font-extrabold text-slate-900 tracking-tight",
    },
  };
}

export const brandModels = (category, key) =>
  SELL_CATALOG[category].models[key] || [];

// "Apple iPhone 16 Pro" -> { family: "apple iphone", gen: 16 }; null when the name has no number.
const modelGen = (name) => {
  const hit = name.replace(/\s*\(.*?\)/g, "").match(/^(.*?)\s*(\d+)/);
  return hit && { family: hit[1].toLowerCase(), gen: Number(hit[2]) };
};

// Latest to oldest. The catalog has no release dates; it lists each series newest first and current
// series before legacy ones. Series numbered like the brand's flagship ("iPhone 18 Pro Max",
// "iPhone 17e") are merged by generation; the rest keep catalog order after them.
export function newestFirst(models) {
  const family = models[0] && modelGen(models[0].name)?.family;
  if (!family) {
    return models;
  }
  // A series joins the merge when its newest (first-listed) model is in the flagship family.
  const merged = new Set();
  const seen = new Set();
  for (const m of models) {
    const s = m.series || "";
    if (!seen.has(s)) {
      seen.add(s);
      if (modelGen(m.name)?.family === family) {
        merged.add(s);
      }
    }
  }
  const gens = [
    ...new Set(
      models
        .filter((m) => merged.has(m.series || ""))
        .map((m) => modelGen(m.name))
        .filter((g) => g?.family === family)
        .map((g) => g.gen),
    ),
  ].sort((a, b) => b - a);
  // Numberless models in a merged series ("iPhone Air") take the age of the model listed before them.
  const prev = {};
  const age = models.map((m) => {
    const s = m.series || "";
    if (!merged.has(s)) {
      return Infinity;
    }
    const g = modelGen(m.name);
    return (prev[s] =
      g?.family === family ? gens.indexOf(g.gen) : (prev[s] ?? 0));
  });
  return models
    .map((m, i) => [m, age[i], i])
    .sort((a, b) => a[1] - b[1] || a[2] - b[2])
    .map(([m]) => m);
}

export const brandName = (A, e) =>
  SELL_PAGES[A]?.brands.find((a) => a.key === e)?.name || e;

const brandSegment = (category, e) =>
  `${SELL_PAGES[category].path}/${e.custom ? OTHER_BRAND : e.key.toLowerCase()}`;

const brandQuery = (e) =>
  e.custom ? `?${new URLSearchParams({ brand: e.name })}` : "";

export const sellBrandPath = (category, e) =>
  `${brandSegment(category, e)}${brandQuery(e)}`;

export const customBrandPath = (category, name) =>
  sellBrandPath(category, { custom: true, name: name.trim() });

export const sellModelPath = (category, e, name) =>
  `${brandSegment(category, e)}/${slugify(name)}${brandQuery(e)}`;

// Details page for a model the user typed in (/sell-phone/apple/other?model=...).
export const customModelPath = (category, e, model) =>
  `${brandSegment(category, e)}/${OTHER_BRAND}?${new URLSearchParams({
    ...(e.custom && { brand: e.name }),
    model: model.trim(),
  })}`;

export const findSellModel = (category, key, slug) =>
  brandModels(category, key).find((m) => slugify(m.name) === slug);

export const OTHER_BRAND = "other";

// "Galaxy Note (legacy)" -> "Galaxy Note": the part model names start with.
const seriesPrefix = (label) => label.replace(/\s*\(.*\)$/, "");

export const seriesSlug = (label) => slugify(seriesPrefix(label));

// Catalog models can name their series; otherwise match by name prefix (Samsung).
const inSeries = (e, label, { name, series }) => {
  if (series) {
    return series === label;
  }
  const n = name.toLowerCase().startsWith(`${e.name.toLowerCase()} `)
    ? name.slice(e.name.length + 1)
    : name;
  const p = seriesPrefix(label).toLowerCase();
  // "Galaxy S" matches "Galaxy S24" and "Galaxy S 5G", not "Galaxy Star".
  return n.toLowerCase().startsWith(p) && /^(\d|\s|$)/.test(n.slice(p.length));
};

// Models in one of a brand's series; OTHER_BRAND gives the models that fit no listed series.
export function seriesModels(category, e, slug) {
  const all = brandModels(category, e.key);
  if (slug === OTHER_BRAND) {
    return all.filter((m) => !e.series.some((s) => inSeries(e, s, m)));
  }
  const label = e.series.find((s) => seriesSlug(s) === slug);
  return label ? all.filter((m) => inSeries(e, label, m)) : null;
}

export const sellSeriesPath = (category, e, slug) =>
  `${brandSegment(category, e)}?${new URLSearchParams({ series: slug })}`;

export const otherDeviceSellUrl = (category, e = "", t = "") =>
  `/sell?${new URLSearchParams({
    cat: category,
    brand: OTHER_BRAND,
    otherBrand: e.trim(),
    otherModel: t.trim(),
  })}`;

export const sellCategoryPath = (A) => SELL_PAGES[A]?.path || `/sell?cat=${A}`;
