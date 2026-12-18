const logos = new Map(
  Object.entries({
    BOS: "🧨",
    C9NY: "☁️",
    CAR: "🐦‍⬛",
    HOU: "👑",
    LAT: "🗝️",
    MIA: "🔥",
    PAR: "🗼",
    RYD: "🦅",
    TOR: "🎏",
    TX: "🟢",
    VAN: "🌊",
    VGS: "🎲",
  }),
);

export const getCdlLogo = (abbr: string) => logos.get(abbr) ?? "🎮";
