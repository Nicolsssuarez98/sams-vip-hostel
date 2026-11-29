
export const circuits = [
  // =====================================
  // 1. CIRCUIT YELLOW
  // =====================================
  {
    id: 1,
    slug: "circuit-yellow",

    name: {
      es: "Circuito Yellow",
      en: "Yellow Circuit"
    },

    price: 110000,
    currency: "COP",

    challengeCount: 38,

    duration: {
      es: "3 horas",
      en: "3 hours"
    },

    age: {
      es: "8 años en adelante",
      en: "8 years and older"
    },

    transportationIncluded: false,

    includes: {
      es: ["Hidratación"],
      en: ["Drinking water"]
    },

    challenges: {
      es: [
        "Tirolina de 180 metros",
        "Pasarela con cuerdas",
        "Línea de tren",
        "Placas fijas 2",
        "Puente tibetano 2",
        "Rappel (por confirmar)",
        "Troncos fijos",
        "Alfombra voladora",
        "El equilibrio",
        "Salto de Tarzán",
        "Puente suspendido",
        "Pasarela china",
        "Troncos de telaraña",
        "Troncos verticales",
        "Puente colgante 2",
        "Súper tirolina",
        "Puente Xplorer",
        "Telaraña vertical",
        "Placas fijas",
        "Telaraña",
        "Tronco de equilibrio",
        "Camino de la serpiente",
        "Puente nepalí",
        "Puente tibetano",
        "Tabla de obstáculos",
        "Pasarela de troncos",
        "Tabla de escalada",
        "Troncos flotantes",
        "Escalada horizontal",
        "Palitos flotantes",
        "Túnel colgante",
        "Línea de tren",
        "Telaraña 2",
        "Puente delgado",
        "Escalera del vértigo",
        "Tronco de equilibrio",
        "Pasarela de troncos",
        "Vía ferrata"
      ],

      en: [
        "180-meter zipline",
        "Rope walkway",
        "Train line",
        "Fixed plates 2",
        "Tibetan bridge 2",
        "Rappel (to be confirmed)",
        "Fixed logs",
        "Flying carpet",
        "The Balance",
        "Tarzan jump",
        "Suspension bridge",
        "Chinese catwalk",
        "Cobweb trunks",
        "Vertical trunks",
        "Hanging bridge 2",
        "Super zipline",
        "Xplorer bridge",
        "Vertical spider web",
        "Fixed plates",
        "Spider web",
        "Balance trunk",
        "Path of the Serpent",
        "Nepalese bridge",
        "Tibetan bridge",
        "Obstacle plank",
        "Log walkway",
        "Climbing plank",
        "Floating logs",
        "Horizontal climbing",
        "Floating popsicles",
        "Hanging tunnel",
        "Train line",
        "Spider web 2",
        "Thin bridge",
        "Vertigo staircase",
        "Balance trunk",
        "Log walkway",
        "Via ferrata"
      ]
    },

    contact: "3102497400"
  },

  // =====================================
  // 2. CIRCUIT BLUE
  // =====================================
  
{
  id: 2,
  slug: "circuit-blue",

  name: {
    es: "Circuito Blue",
    en: "Blue Circuit"
  },

  price: 95000,
  currency: "COP",

  challengeCount: 16,

  duration: {
    es: "2 horas",
    en: "2 hours"
  },

  age: {
    es: "8 años en adelante",
    en: "8 years and older"
  },

  transportationIncluded: false,

  includes: {
    es: [],
    en: []
  },

  challenges: {
    es: [
      "Tirolina de 180 metros",
      "Pasarela con cuerdas",
      "Línea de tren",
      "Placas fijas 2",
      "Puente tibetano 2",
      "Reminder (pendiente de identificar)",
      "Troncos fijos",
      "Alfombra voladora",
      "Rocker (balancín, por confirmar)",
      "Salto de Tarzán",
      "Puente suspendido",
      "Pasarela china",
      "Troncos de telaraña",
      "Troncos verticales",
      "Puente suspendido 2",
      "Súper tirolina"
    ],

    en: [
      "180-meter zipline",
      "Walkway with ropes",
      "Train line",
      "Fixed plates 2",
      "Tibetan bridge 2",
      "Reminder (to be identified)",
      "Fixed logs",
      "Flying carpet",
      "Rocker (to be confirmed)",
      "Tarzan jump",
      "Suspension bridge",
      "Chinese walkway",
      "Cobweb trunks",
      "Vertical logs",
      "Suspension bridge 2",
      "Super zipline"
    ]
  },

  contact: "3102497400"
},

  // =====================================
  // 3. CIRCUIT GREEN
  // =====================================
  {
    id: 3,
    slug: "circuit-green",

    name: {
      es: "Circuito Green",
      en: "Green Circuit"
    },

    price: 75000,
    currency: "COP",

    challengeCount: 7,

    duration: {
      es: "1 hora y 30 minutos",
      en: "1 hour and 30 minutes"
    },

    age: {
      es: "8 años en adelante",
      en: "8 years and older"
    },

    transportationIncluded: false,

    includes: {
      es: [],
      en: []
    },

    contact: "3102497400"
  },

  // =====================================
  // 4. CHILDREN'S CIRCUIT
  // =====================================
  {
    id: 4,
    slug: "childrens-circuit",

    name: {
      es: "Circuito Infantil",
      en: "Children's Circuit"
    },

    price: 60000,
    currency: "COP",

    challengeCount: null,

    duration: {
      es: "30 minutos",
      en: "30 minutes"
    },

    age: {
      es: "De 4 a 8 años",
      en: "Ages 4 to 8"
    },

    transportationIncluded: false,

    includes: {
      es: [],
      en: []
    },

    contact: "3102497400"
  }
];

// =====================================
// CONDICIONES GENERALES
// =====================================

export const circuitConditions = {
  minimumPeople: 2,

  transportationIncluded: false,

  extraTimePossible: true,

  extraTimeConditions: {
    es: "En temporada media y alta puede requerirse una hora adicional debido a la congestión en la vía de acceso, la cantidad de aventureros y los protocolos de seguridad.",
    en: "During mid and high seasons, an additional hour may be required due to access road congestion, the number of participants and safety protocols."
  },

  contact: "3102497400"
};
