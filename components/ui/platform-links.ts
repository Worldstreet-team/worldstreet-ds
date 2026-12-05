import type { PlatformId } from "@/components/ui/platform-logos";

export const DASHBOARD_URL = "https://worldstreetgold.com/welcome";

// a platform without an address is left out of the rail and the switcher
export const PLATFORM_URLS: Partial<Record<PlatformId, string>> = {
  forex: "https://portal.worldstreetgold.com/?r=dashboard&f=dashboard_view",
  crypto: "https://crypto.worldstreetgold.com/markets",
  vsion: "https://vision.worldstreetgold.com/",
  worldhealth: "https://health.worldstreetgold.com/",
  worldwork: "https://work.worldstreetgold.com/categories",
  worldmeet: "https://meet.worldstreetgold.com/",
  arcade: "https://arcade.worldstreetgold.com/",
  shop: "https://shop.worldstreetgold.com/categories",
  prediction: "https://prediction.worldstreetgold.com/",
  academy: "https://academy.worldstreetgold.com/schools",
  xtream: "https://xtream.worldstreetgold.com/explore",
  movie: "https://movie.worldstreetgold.com/",
  tap: "https://tap.worldstreetgold.com/wallet",
  embassy: "https://embassy.worldstreetgold.com/",
};
