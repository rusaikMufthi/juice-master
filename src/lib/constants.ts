export const BRAND = {
  name: "JUICE MASTER LK",
  shortName: "Juice Master",
  domain: "juicemaster.lk",
  tagline: "Your Daily Dose of Freshness, Flavour & Happiness.",
  addressLines: [
    "57B, W.A Silva Mawatha,",
    "Wellawatta, Colombo,",
    "Sri Lanka.",
  ],
  fullAddress: "57B, W.A Silva Mawatha, Wellawatta, Colombo, Sri Lanka",
  hours: {
    daily: "7:00 AM – 11:00 PM",
    days: "Monday – Sunday",
    statusLabel: "Open Daily",
    friedRiceWindow: "12:00 PM – 9:30 PM ONLY",
  },
  services: ["Dine-in", "Takeaway", "Uber Eats", "PickMe"],
  whatsapp: {
    display: "+94 71 122 8796",
    number: "94711228796",
    prefill: "Hello Juice Master! I would like to know more about your menu.",
    url: "https://wa.me/94711228796?text=Hello%20Juice%20Master!%20I%20would%20like%20to%20know%20more%20about%20your%20menu.",
  },
  ordering: {
    uberEats:
      "https://www.ubereats.com/lk/store/juice-master/2Wl5tl3IUkyHmQ3ryZlZpQ",
    pickMe: "https://pickme-app-sl.onelink.me/Fore/k3chj9mr",
  },
  social: {
    instagram: "https://www.instagram.com/juice_master24?cnvx=OXBpNm40YmRlM2l2",
    tiktok: "https://www.tiktok.com/@juice_master04?_r=1&_t=ZS-9CDKn3pccAa",
    facebook: "https://www.facebook.com/profile.php?id=61588944839351",
  },
  maps: {
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=57B%2C+W.A+Silva+Mawatha%2C+Wellawatta%2C+Colombo%2C+Sri+Lanka",
    embedUrl:
      "https://maps.google.com/maps?q=57B%20W.A%20Silva%20Mawatha%2C%20Wellawatta%2C%20Colombo%2C%20Sri%20Lanka&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
} as const;
