# Google Ads confirmation tracking

Checked December 5, 2026. Status: implemented locally; publication and end-to-end booking remain pending.

## Implemented

- `/reserva-confirmada/` and `/contacto-confirmado/` use the shared layout and `noindex`.
- Both run the requested top-window navigation script before loading Google. Other routes do not run it.
- One delegated click listener in the global layout sends Call clicks to `AW-18475050637/efiyCPPhlMYdEI3Ny-lE` and Text clicks to `AW-18475050637/dFmnCPbhlMYdEI3Ny-lE`.
- Both confirmation routes are excluded from the sitemap.
- No new booking/contact conversion label was supplied or invented. Base Google tag detection alone is not proof that a booking/contact conversion action is configured correctly in Google Ads.

## Verification

The isolated production build passed. Automated checks passed for HTML head order, noindex, simulated top-level/framed navigation, exact conversion destinations, a single delegated listener, ignoring unrelated clicks, and sitemap exclusions. These mocked click checks did not send live Google conversions.

Google Tag Assistant connected to the local built site and detected `AW-18475050637` on both confirmation pages opened directly in the principal window. It reported insufficient account access for full container inspection. This was not a completed reservation or a real cross-origin iframe redirect test.

## Remaining acceptance steps

1. Publish the verified build after Cloudflare authentication. The current production `/contacto-confirmado/` returned 404 during this check.
2. Access the correct SpaCar GHL subaccount. The available agency search returned no match for `spacar`.
3. Configure/verify GHL contact redirect to the published `/contacto-confirmado/` and Silver calendar redirect to `/reserva-confirmada/` on the same website host used for the booking landing page.
4. Duplicate Silver with Stripe test mode; use a test contact and one mobile test booking. Do not replace the production Silver calendar with a test calendar for other visitors.
5. With Tag Assistant connected before booking, verify the final principal-window URL and Google tag/conversion activity. Record the test booking ID and cancel the test appointment as appropriate. No booking, payment, refund or outbound customer message was performed during this run.

A cross-origin iframe may be prevented from navigating its parent by browser restrictions. The requested script is an attempt, not a guarantee. See [MDN iframe navigation restrictions](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#top_navigation_in_cross-origin_frames). If blocked, configure a supported top-level redirect in GHL rather than claiming success from a direct page load.

## Build limitation

The workspace build is blocked when copying `public/certificate.pem` (restricted access). Its contents were not accessed. The verification copy excluded all `.pem` and `.key` files. Certificates/private keys must not be shipped as public website assets; resolve the placement before the normal production build.
