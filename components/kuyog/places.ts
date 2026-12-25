// The places in the Kuyog app that come with a real photo, and who took each one.
// Photos are in public/kuyog/places: <photo>.jpg, <photo>-drawing.jpg and thumb/<photo>.jpg.
export type Place = { name: string; where: string; nicknames: string[]; photo: string; by: string; license: string; licenseUrl: string; page: string };

export const places: Place[] = [
  {
    "name": "Siargao",
    "where": "Surigao del Norte",
    "nicknames": [
      "general luna",
      "cloud 9"
    ],
    "photo": "siargao",
    "by": "Michael Angelo Luna",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Picturesque_Guyam_Island,_Siargao.jpg"
  },
  {
    "name": "Boracay",
    "where": "Aklan",
    "nicknames": [
      "bora"
    ],
    "photo": "boracay",
    "by": "Angelo Juan Ramos",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "page": "https://commons.wikimedia.org/wiki/File:Boracay_White_Beach_in_day_(985286231).jpg"
  },
  {
    "name": "El Nido",
    "where": "Palawan",
    "nicknames": [
      "elnido"
    ],
    "photo": "el-nido",
    "by": "Vyacheslav Argenberg",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Limestone_islands_in_Bacuit_Bay,_El_Nido,_Palawan,_Philippines.jpg"
  },
  {
    "name": "Coron",
    "where": "Palawan",
    "nicknames": [
      "busuanga"
    ],
    "photo": "coron",
    "by": "Theglennpalacio",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Kayangan_Lake,_Coron_-_Palawan.jpg"
  },
  {
    "name": "Baguio",
    "where": "Benguet",
    "nicknames": [
      "bagyo",
      "summer capital"
    ],
    "photo": "baguio",
    "by": "Jb Lardizabal",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Mountains_And_Mist_(118676755).jpeg"
  },
  {
    "name": "Samal",
    "where": "Davao del Norte",
    "nicknames": [
      "igacos",
      "island garden city"
    ],
    "photo": "samal",
    "by": "Michael E. Peligro",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Samal_beach_1.jpg"
  },
  {
    "name": "Sagada",
    "where": "Mountain Province",
    "nicknames": [],
    "photo": "sagada",
    "by": "Athena Lei Bada",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:A_Cafe_above_the_Clouds.jpg"
  },
  {
    "name": "La Union",
    "where": "Ilocos Region",
    "nicknames": [
      "elyu",
      "lu"
    ],
    "photo": "la-union",
    "by": "Psalm91st",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Surf%E2%80%99s_up.jpg"
  },
  {
    "name": "Bohol",
    "where": "Central Visayas",
    "nicknames": [
      "chocolate hills"
    ],
    "photo": "bohol",
    "by": "P199",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Chocolate_Hills_overview.JPG"
  },
  {
    "name": "Batanes",
    "where": "Cagayan Valley",
    "nicknames": [
      "basco"
    ],
    "photo": "batanes",
    "by": "Luceen",
    "license": "Public domain",
    "licenseUrl": "",
    "page": "https://commons.wikimedia.org/wiki/File:Naidi_Lighthouse.jpg"
  },
  {
    "name": "Tagaytay",
    "where": "Cavite",
    "nicknames": [
      "taal"
    ],
    "photo": "tagaytay",
    "by": "Losthornet",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Taal_Volcano_from_Starbucks_Tagaytay_Philippines_20220613_155332.jpg"
  },
  {
    "name": "Puerto Princesa",
    "where": "Palawan",
    "nicknames": [
      "pps",
      "underground river"
    ],
    "photo": "puerto-princesa",
    "by": "Mike Gonzalez",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Puerto_Princesa_Underground_River.jpg"
  },
  {
    "name": "Cebu City",
    "where": "Cebu",
    "nicknames": [
      "sugbo"
    ],
    "photo": "cebu-city",
    "by": "DisRaptor18",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "page": "https://commons.wikimedia.org/wiki/File:Cebu_city_skyline_2025.jpg"
  },
  {
    "name": "Davao City",
    "where": "Davao Region",
    "nicknames": [
      "dvo"
    ],
    "photo": "davao-city",
    "by": "Teemu Väisänen",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Davao_City_skyline_01.jpg"
  },
  {
    "name": "Manila",
    "where": "Metro Manila",
    "nicknames": [
      "mnl",
      "maynila",
      "intramuros"
    ],
    "photo": "manila",
    "by": "Patrick Roque",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Metro_Manila_view_from_Manila_Bay_-_Makati_and_Pasay_(Fort_San_Felipe,_Cavite_City;_2017-04-03).jpeg"
  },
  {
    "name": "Vigan",
    "where": "Ilocos Sur",
    "nicknames": [
      "calle crisologo"
    ],
    "photo": "vigan",
    "by": "Hydztemple",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Calle_Crisologo,_Vigan_Ilocos_Sur_October,_2025.jpg"
  },
  {
    "name": "Banaue",
    "where": "Ifugao",
    "nicknames": [
      "rice terraces",
      "batad"
    ],
    "photo": "banaue",
    "by": "Ori~",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "page": "https://commons.wikimedia.org/wiki/File:Pana_Banaue_Rice_Terraces_(Cropped).jpg"
  },
  {
    "name": "Puerto Galera",
    "where": "Oriental Mindoro",
    "nicknames": [
      "pg",
      "white beach",
      "sabang"
    ],
    "photo": "puerto-galera",
    "by": "Paolobon140",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Puerto_Galera_Beach_(Philippines).jpg"
  },
  {
    "name": "Moalboal",
    "where": "Cebu",
    "nicknames": [
      "sardine run"
    ],
    "photo": "moalboal",
    "by": "Matt Kieffer",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "page": "https://commons.wikimedia.org/wiki/File:Moalboal,_Cebu_(49537777631).jpg"
  },
  {
    "name": "Mati",
    "where": "Davao Oriental",
    "nicknames": [
      "dahican"
    ],
    "photo": "mati",
    "by": "Joyfulwandering",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Dahican_Beach_Mati_Davao_Oriental.jpg"
  },
  {
    "name": "Camiguin",
    "where": "Northern Mindanao",
    "nicknames": [
      "white island"
    ],
    "photo": "camiguin",
    "by": "Allan Jay Quesada",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "page": "https://commons.wikimedia.org/wiki/File:Timpoong_and_Hibok-Hibok_Natural_Monument_in_Camiguin_-_Allan_Jay_Quesada.jpg"
  }
];
