// Owner, 4 Dec: Google Play links of the two mobile apps, kept in ONE place.
// PLACEHOLDERS: these are demo links (the package ids are guesses). Replace them with the live
// Play Store links once the apps are published; every button and footer link reads from here.
export const PLAY_STORE_LINKS = {
  /** Mr Facility Client Portal (facility owners / managers) */
  client: "https://play.google.com/store/apps/details?id=in.mrfacility.client",
  /** Mr Facility Employee Portal (employees, executives, supervisors) */
  employee: "https://play.google.com/store/apps/details?id=in.mrfacility.employee",
} as const;

export const APP_NAMES = {
  client: "Mr Facility Client Portal",
  employee: "Mr Facility Employee Portal",
} as const;
