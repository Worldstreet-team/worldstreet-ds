export const PLATFORM_THEME_KEY = "ws-platform";
export const HOUSE_THEME = "worldstreet";

export const PLATFORM_THEMES = [
  { id: HOUSE_THEME, label: "WorldStreet" },
  { id: "forex", label: "Forex" },
  { id: "crypto", label: "Crypto" },
  { id: "vsion", label: "VSion" },
  { id: "worldhealth", label: "WorldHealth" },
  { id: "worldwork", label: "WorldWork" },
  { id: "worldmeet", label: "WorldMeet" },
  { id: "studio", label: "Studio" },
  { id: "arcade", label: "Arcade" },
  { id: "prediction", label: "Prediction" },
  { id: "worldspace", label: "WorldSpace" },
  { id: "xtream", label: "Xtream" },
  { id: "shop", label: "WorldStore" },
  { id: "academy", label: "Academy" },
  { id: "tap", label: "Tap" },
  { id: "movie", label: "Movie" },
  { id: "embassy", label: "E-Embassy" },
];

// runs before first paint; the storage event carries the choice into open preview frames
export const platformThemeScript = `(function(){var k="${PLATFORM_THEME_KEY}";function a(v){var d=document.documentElement;v?d.setAttribute("data-platform",v):d.removeAttribute("data-platform")}try{a(localStorage.getItem(k))}catch(e){}addEventListener("storage",function(e){if(e.key===k)a(e.newValue)})})()`;
