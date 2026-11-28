# CRM preview and remaining GHL configuration

The website embeds GHL Contact Form `P5mUANiK6pMMZty6HaCt` on Home and Booking. Missing calendar selections and membership inquiries open this form. Production has not been deployed.

## Required inside the SpaCar GHL subaccount

The public form and all six active calendar pages were inspected on November 28, 2026. None exposed the three requested consent disclosures. It currently exposes Full Name, Phone, Email, Address, Postal Code, Important Notes and Service Type. It does not yet expose separate first/last names, Vehicle type, three communication consent fields, or hidden source/UTM contact fields. A2P readiness is therefore **pending**, not verified.

1. Replace Full Name with First name and Last name. Keep Mobile phone and Email. Add Vehicle type options Sedan / SUV / Pickup / 3-row SUV. Keep the eight Service Type choices and add Essential, Plus and Elite (or make Service Type optional for membership inquiries). The current required service radio field has only detailing packages; membership inquiries cannot be submitted accurately until this is adjusted. ZIP code should be required; Message optional.
2. Add a hidden field with query key `source`, default `website`. Add hidden fields with query keys `utm_source` and `utm_campaign` mapped to the intended contact fields. The parent page forwards those query parameters, but receiving and storing them requires these mappings in GHL.
3. Add the three separate, optional, unchecked consent checkboxes below. Save them as independent contact fields; record submission timestamp, form/source URL and disclosure version alongside consent records. Do not infer marketing consent from providing a phone number or email, selecting a service, or submitting an inquiry.
4. Place clickable Privacy Policy and Terms links immediately below the consent choices in the GHL form. Use the final public `/privacy/` and `/terms/` URLs. Add the same three independent choices and links to the assigned forms for all booking calendars.
5. Save/publish the GHL form and calendar-form changes only after confirming the subaccount and disclosure copy. GHL controls iframe content; parent-site checkboxes or CSS cannot change its stored consent.

### Exact consent copy

- `sms_service_consent`: I agree to receive appointment reminders and service updates by SMS from Spa Car Detailing LLC. Msg & data rates may apply. Reply STOP to opt out, HELP for help.
- `sms_marketing_consent`: I agree to receive promotional offers by SMS from Spa Car Detailing LLC. Msg frequency varies. Msg & data rates may apply. Reply STOP to opt out.
- `email_marketing_consent`: I agree to receive emails with offers and updates. Unsubscribe anytime.

## Current website routing

| Selection | Destination |
| --- | --- |
| Silver, Gold, Exterior Polish, Platinum Cars, Platinum SUVs/Pickups, Ceramic Pickups | Existing verified GHL calendar |
| Ceramic Cars, Platinum 3-row SUVs | GHL contact form |
| Essential, Plus, Elite | GHL contact form with membership inquiry in Important Notes |

Plus exists on the local and currently published memberships page; its existing link now targets `/book/?membership=Plus#contact-form`. No plan has been removed. Gold remains $200 in the source, pending the owner's final confirmation. Existing telephone/SMS links remain +1 (843) 246-7487 pending LC Phone migration.

## Attribution

`src/lib/crm-attribution.ts` captures only `utm_source` and `utm_campaign`, persists them within the browser tab session across internal navigation and enforces `source=website`. Both form and calendar iframe URLs receive these parameters. The service field uses the current GHL query key `tipo_de_servicio` (including its existing `Silver package` capitalization); membership inquiries use `important_notes`. No personal information is forwarded in attribution parameters.

## Owner acceptance test

1. Open the preview Home with `?utm_source=crm_test&utm_campaign=prelaunch` and navigate to Booking. Verify the attribution parameters remain on the embedded form URL.
2. Submit a clearly labelled test contact using a phone/email you control. Check the new/updated GHL contact, form submission, Vehicle type, Service, ZIP, Message, `source=website`, UTM fields and three separate consent values.
3. Test with all three consent boxes unchecked; the inquiry should still submit. Then use distinct test contacts to confirm each checkbox records only its own consent. Confirm no unsolicited SMS/email workflow runs for unchecked options.
4. Select Essential, Elite, Plus, Ceramic Cars and Platinum 3-row SUVs. Each must show the GHL contact form rather than an unrelated calendar or a dead telephone-only fallback.
5. Open a booking calendar and inspect the three consent choices and legal links. Make a test reservation only with an owner-approved appointment and deposit/payment arrangement; current public calendars may require real payments. Do not use a fictitious phone number or trigger messages to someone else.
6. Verify the reservation and contact in GHL. Actual CRM receipt, opt-in persistence, workflows and booking confirmation cannot be certified from the public iframe alone.
7. Review Privacy and Terms, then explicitly authorize production deployment. This preview does not alter the production site.

## Blocker

The GHL editor at `https://app.gstf.us/` currently shows a login screen in the available browser. No authenticated GHL API connector is available. The account-side fields, checkboxes, workflows and CRM receipt remain pending an authenticated session or configuration by the GHL administrator.

Reference: [HighLevel A2P opt-in guidance](https://help.gohighlevel.com/support/solutions/articles/155000007237).
