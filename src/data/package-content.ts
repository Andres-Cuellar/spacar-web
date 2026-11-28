// Website descriptions from the supplied Services Spec, section 3.
const silver = [
  "Dashboard, steering wheel, center console and doors",
  "Seat, upholstery and trunk vacuuming",
  "Door jambs and between-door areas",
  "Window cleaning and interior sun-protection coating",
  "pH-neutral hand wash, rim cleaning and tire shine",
  "Hydrophobic wax",
];
const platinum = [
  ...silver,
  "Seat and headliner decontamination",
  "Full vehicle vacuum",
  "Engine bay cleaning",
];
const ceramic = [
  "Single-step polish (not full paint correction)",
  "Alcohol decontamination before coating",
  "pH-neutral cleaning of doors and between-door areas",
  "Rim cleaning",
  "Exterior ceramic coating with 2–3 year described protection",
  "At your home · Same day (7–8 hours)",
];
export const packageContent: Record<
  string,
  { description: string; includes: string[] }
> = {
  "Silver Package": {
    description:
      "Your sedan looking brand new, without leaving home. Inside, we deep clean the dashboard, steering wheel, center console, doors, door jambs, and the areas between the doors. We vacuum the seats, upholstery, and trunk, leave every window spotless, and finish with an interior sun-protection coating so the Florida sun doesn't wear down your cabin. Outside, we hand wash with pH-neutral soap that's safe for your paint, clean the rims, shine the tires, and seal it all with a hydrophobic wax that repels water and leaves a shine you'll notice. The perfect maintenance detail to keep your car always looking its best.",
    includes: silver,
  },
  "Gold Package": {
    description:
      "Everything in the Silver Package, built for bigger vehicles. You get the full interior and exterior clean, interior sun protection, a pH-neutral hand wash, and hydrophobic wax, plus a deep cleaning of the trunk or cargo area, where pickups and family SUVs collect the most. Ideal if you drive your truck or SUV every day and want it ready without losing an afternoon at the car wash.",
    includes: [...silver, "Deep trunk / cargo-area cleaning"],
  },
  "Exterior Polish + Rim Cleaning": {
    description:
      "Bring the shine back to your paint. We start with a pH-neutral decontamination wash and a clay bar treatment to lift the bonded dirt a regular wash leaves behind. Then we polish the paint to a mirror finish and finish with the door jambs, the areas between the doors, the rims, and the tires. The result is a car that reflects everything around it and looks years newer.",
    includes: [
      "Exterior only",
      "pH-neutral decontamination wash",
      "Clay bar treatment",
      "Mirror-finish paint polish",
      "Door jambs and between-door areas",
      "Rims and tires",
    ],
  },
  "Platinum Full Detailing (Cars)": {
    description:
      "Our most complete detail. It includes everything in the Silver Package and goes further: we decontaminate the seats and headliner to remove built-up stains and odors, vacuum every corner of the vehicle, and clean the engine bay. The service for when you want your car to look like the day you drove it off the lot, or when you're selling and want it worth more.",
    includes: platinum,
  },
  "Platinum Full Detailing (SUVs & Pickups)": {
    description:
      "The same complete Platinum detail, built for SUVs and pickups: full interior and exterior, seat and headliner decontamination, a vacuum of every corner, and engine bay cleaning. More space, more work, and the same showroom result.",
    includes: platinum,
  },
  "Platinum Full Detailing (3-Row SUVs)": {
    description:
      "For the family haulers that need it most. All three rows of seats, the headliner, and every corner come out clean and decontaminated, with no crumbs, stains, or odors. Outside it's spotless, engine bay included. Perfect for families who practically live in their car.",
    includes: platinum,
  },
  "Exterior Ceramic Coating (Cars)": {
    description:
      "2–3 years of protection, applied at your home and done the same day. We prep the paint with a single-step polish that removes as many light scratches as possible in the first pass, decontaminate with an alcohol wipe so the coating bonds properly, and clean the doors, door jambs, and rims with pH-neutral shampoo. Then we apply the ceramic coating, which repels water and dirt, protects against the Florida sun, and leaves a deep gloss that lasts for years. This is not a full paint correction. It's the best protection for a car that's already in good shape.",
    includes: ceramic,
  },
  "Exterior Ceramic Coating (Pickups)": {
    description:
      "The same 2–3 year ceramic coating, sized for your pickup: single-step polish, alcohol decontamination, a pH-neutral clean of the doors, door jambs, and rims, and a protective layer that makes washing your truck far easier. All done at your home, with no drop-off at a shop.",
    includes: ceramic,
  },
};
