// Calendar IDs verified against the provider's public booking pages.
export const bookingCalendars: Record<string, string> = {
  'Silver Package': 'r4lsguTj3bXURRxdgYiI',
  'Gold Package': 'Rfhzo7ioDWXsWoSIQ0Gg',
  'Exterior Polish + Rim Cleaning': 'kdgJLAyjnuWRyl3k5Qns',
  'Platinum Full Detailing (Cars)': 'tuCBDrwL8MVQ1tkT1QZ0',
  'Platinum Full Detailing (SUVs & Pickups)': 'wOC5IqnBYDQPbHM94Zba',
  // The shared ceramic calendar currently charges $900; do not route the $700 car package here.
  'Exterior Ceramic Coating (Pickups)': 'H61BqRqt0puMDMOcBS7A',
};
export const bookingBaseUrl = 'https://api.gstf.us/widget/booking/';
