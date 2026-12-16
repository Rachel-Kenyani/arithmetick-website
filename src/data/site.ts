/** The app's Android package name, from arithmetick-mobile app.json. */
export const ANDROID_PACKAGE = "com.rachelkenyani.arithmetick";

/** Where every "Get it on Google Play" button leads. */
export const PLAY_STORE_URL = `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}`;

/**
 * True while the app is in Play closed testing. The public listing is hidden from anyone who is not a tester,
 * so every badge becomes a "Join the beta" button that leads to /beta. Set to false at public launch.
 */
export const BETA_MODE = true;

/** Help and data requests still go by email. */
/** Rachel's portfolio, for people who want to see her other work. */
export const PORTFOLIO_URL = "https://rachelkenyani.com";

export const SUPPORT_EMAIL = "hello@arithmetick.rachelkenyani.com";

/**
 * The Google Play link the badges use. The referrer tags installs from this website,
 * so Play Console > Store performance shows how many came from here.
 */
export const PLAY_STORE_LINK = `${PLAY_STORE_URL}&referrer=${encodeURIComponent("utm_source=website&utm_medium=badge")}`;

/**
 * Cloudflare Web Analytics site token (Cloudflare dashboard > Web Analytics > the site > Manage site).
 * Empty means analytics is off. It sets no cookies and keeps no personal data, so there is no consent banner.
 */
export const CLOUDFLARE_ANALYTICS_TOKEN = "6e497d87cd4644d7b715df2e422ed457";

/** The function the /beta form sends to. It saves the address and emails our inbox. */
export const BETA_FUNCTION_URL = "https://flcjskfuxgyxoijwpuif.supabase.co/functions/v1/beta-signup";

/** The Turnstile widget's public site key, shared with the app. Its secret key lives only in Supabase. */
export const TURNSTILE_SITE_KEY = "0x4AAAAAAGPMe3_Z08l9esZk";

/** The function the "Turn off reports" button sends to. It turns reports off only when its signed link checks out. */
export const REPORTS_FUNCTION_URL = "https://flcjskfuxgyxoijwpuif.supabase.co/functions/v1/send-report";

/** Where "install" means right now: the beta page during closed testing, the store listing after launch. */
export const INSTALL_URL = BETA_MODE ? "https://arithmetick.rachelkenyani.com/beta" : PLAY_STORE_URL;
