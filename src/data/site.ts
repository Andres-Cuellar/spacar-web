export const business = {
  name: "SpaCar Detailing",
  phone: "+1 (843) 246-7487",
  call: "tel:+18432467487",
  sms: "sms:+18432467487",
  email: "spacardetailingllc@gmail.com",
  instagram: "https://www.instagram.com/spacardetailingllc_/",
  facebook: "https://www.facebook.com/profile.php?id=61578662736692",
};

export const packages = [
  {
    name: "Silver Package",
    vehicle: "Cars $150 / Pickups $180",
    price: 150,
    duration: "1.5–2 hours",
    category: "Detailing",
    details:
      "Interior cleaning and vacuuming, windows, interior sun protection, pH-neutral hand wash, rims, tire shine and hydrophobic wax.",
  },
  {
    name: "Gold Package",
    vehicle: "All vehicles · Cars $200 / Pickups $220 · Ask for SUV pricing",
    price: 200,
    duration: "2 hours",
    category: "Detailing",
    details:
      "Everything in Silver, plus deep trunk or cargo-area cleaning for any vehicle.",
  },
  {
    name: "Exterior Polish + Rim Cleaning",
    vehicle: "Cars $250 / trucks $300",
    price: 250,
    duration: "3 hours",
    category: "Polish",
    details:
      "Exterior-only decontamination wash, clay bar, paint polish, door jambs, between-door areas, rims and tires.",
  },
  {
    name: "Platinum Full Detailing (Cars)",
    vehicle: "Car",
    price: 350,
    duration: "3.5–4.5 hours",
    category: "Detailing",
    details:
      "Silver care, plus seat and headliner decontamination, a complete vehicle vacuum and engine bay cleaning.",
  },
  {
    name: "Platinum Full Detailing (SUVs & Pickups)",
    vehicle: "SUV / Pickup",
    price: 400,
    duration: "3.5–4.5 hours",
    category: "Detailing",
    details:
      "Our full Platinum interior and exterior scope, including seat and headliner decontamination and engine bay cleaning.",
  },
  {
    name: "Platinum Full Detailing (3-Row SUVs)",
    vehicle: "3-row SUV",
    price: 450,
    duration: "3.5–4.5 hours",
    category: "Detailing",
    details:
      "Complete Platinum care across all three rows, the headliner, cabin, exterior and engine bay.",
  },
  {
    name: "Exterior Ceramic Coating (Cars)",
    vehicle: "Car",
    price: 700,
    duration: "7–8 hours",
    category: "Ceramic",
    details:
      "Single-step polish, alcohol decontamination and 2–3 year exterior ceramic protection. Durability depends on conditions and care. Not full paint correction.",
  },
  {
    name: "Exterior Ceramic Coating (Pickups)",
    vehicle: "Pickup",
    price: 900,
    duration: "7–8 hours",
    category: "Ceramic",
    details:
      "The same exterior ceramic preparation and coating for pickups. At your home, completed the same day; appointment availability is confirmed separately.",
  },
];

export const services = [
  {
    slug: "mobile-full-detailing",
    label: "The complete reset",
    name: "Full detailing",
    title: "Mobile Full Detailing in Orlando & Clermont",
    price: "$150",
    duration: "1.5–4.5 hours",
    image: "/images/detailing.jpg",
    description:
      "Inside, outside. Every detail considered. From everyday maintenance to a comprehensive Platinum reset, choose the care your vehicle needs.",
    includes: [
      "Silver: interior and exterior care · Cars $150 / Pickups $180",
      "Gold: all vehicles, with deep trunk or cargo cleaning · Cars $200 / Pickups $220",
      "Platinum: seat and headliner decontamination",
      "Platinum: full vacuum and engine bay cleaning",
    ],
    category: "Detailing",
  },
  {
    slug: "ceramic-coating",
    label: "Protection, with depth",
    name: "Ceramic coating",
    title: "Mobile Ceramic Coating in Orlando & Clermont",
    price: "$700",
    duration: "7–8 hours",
    image: "/images/porsche.jpg",
    description:
      "A deeper gloss. A protective finish. Exterior ceramic coating, prepared and applied at your home in one day.",
    includes: [
      "Cars starting from $700; pickups starting from $900",
      "Single-step polish and alcohol decontamination",
      "Exterior coating with 2–3 year described protection",
      "At your home · Same day",
    ],
    category: "Ceramic",
  },
  {
    slug: "exterior-polish-rim-cleaning",
    label: "Bring back the reflection",
    name: "Exterior polish",
    title: "Exterior Polish & Rim Cleaning in Orlando & Clermont",
    price: "$250",
    duration: "3 hours",
    image: "/images/porsche.jpg",
    description:
      "Refine the finish. Bring clarity back to your paint with decontamination, clay bar treatment and exterior polishing.",
    includes: [
      "Cars starting from $250; trucks starting from $300",
      "pH-neutral decontamination wash and clay bar",
      "Paint polish, door jambs and between-door areas",
      "Rim and tire cleaning",
    ],
    category: "Polish",
  },
  {
    slug: "interior-detailing",
    label: "A better place to be",
    name: "Interior care",
    title: "Mobile Interior Detailing in Orlando & Clermont",
    price: "$150",
    duration: "Included in detailing packages",
    image: "/images/interior.jpg",
    description:
      "Make the space you spend time in feel cared for. Explore the cabin cleaning included in Silver, Gold and Platinum packages.",
    includes: [
      "Dashboard, console, doors, windows and vacuuming",
      "Interior sun-protection coating",
      "Gold: deep trunk or cargo cleaning",
      "Platinum: seat and headliner decontamination",
    ],
    category: "Interior",
  },
];

export const cities = [
  {
    slug: "clermont-fl",
    name: "Clermont",
    context:
      "From the US-27 and SR-50 corridors to the Clermont Chain of Lakes, plan mobile care around your day.",
    focus: "Our Clermont home base",
    copy: "Sedan maintenance, family SUVs and pickup care all start with the right package. Silver starts at $150 for cars and $180 for pickups. Gold is available for all vehicles, starting at $200 for cars and $220 for pickups; contact us for SUV pricing. Platinum offers a more complete reset.",
    detail:
      "Share your location and any gate instructions when requesting an appointment. We confirm address coverage and setup before your visit.",
  },
  {
    slug: "orlando-fl",
    name: "Orlando",
    context:
      "At-home detailing for Orlando drivers, with address-dependent scheduling across the city.",
    focus: "More care. Less driving.",
    copy: "Skip the shop drop-off. Choose interior and exterior detailing, exterior polish or same-day ceramic service for eligible cars and pickups. We bring the service to your driveway.",
    detail:
      "Orlando covers a large area. Send your address first so the team can confirm the route, access and an appointment that works.",
  },
  {
    slug: "windermere-fl",
    name: "Windermere",
    context:
      "Thoughtful driveway care around Windermere and the Butler Chain of Lakes.",
    focus: "Care for the finish you love",
    copy: "Platinum detailing combines a comprehensive interior reset with exterior care. For eligible cars and pickups, ceramic coating adds gloss and protective exterior coverage after a single-step polish.",
    detail:
      "For gated communities, please provide access instructions and confirm permission for driveway detailing before your appointment. Community access is not assumed.",
  },
  {
    slug: "winter-garden-fl",
    name: "Winter Garden",
    context:
      "Mobile detailing for Winter Garden, from the Plant Street area to neighborhoods around the West Orange Trail.",
    focus: "Room for the whole family",
    copy: "Three-row SUVs need a package that accounts for their space. Gold includes deep cargo cleaning; contact us for SUV pricing. Three-row Platinum starts at $450 with seat and headliner decontamination and engine bay cleaning.",
    detail:
      "Tell us your vehicle model and number of seating rows. The team will confirm the right package and address coverage before scheduling.",
  },
  {
    slug: "dr-phillips-fl",
    name: "Dr. Phillips & Bay Hill",
    context:
      "Driveway detailing around Dr. Phillips, Sand Lake Road and Bay Hill, with scheduling confirmed for your address.",
    focus: "A polished part of your day",
    copy: "Keep your sedan or SUV cared for with package-based interior and exterior service. Exterior polish starts from $250 for cars and $300 for trucks, while ceramic options are available for confirmed car and pickup categories.",
    detail:
      "Let us know about parking arrangements and community access. We will confirm the package, working space and timing directly with you.",
  },
  {
    slug: "horizon-west-fl",
    name: "Horizon West",
    context:
      "Plan at-home detailing around Horizon West, including the Hamlin, Independence and Summerlake areas.",
    focus: "Built around everyday life",
    copy: "Family pickups and three-row SUVs can choose Gold for maintenance care or Platinum for deeper interior work. Platinum includes seat and headliner decontamination, full vacuuming and engine bay cleaning.",
    detail:
      "HOA rules and driveway access vary. Please confirm community permission and provide gate instructions with your request.",
  },
  {
    slug: "winter-park-fl",
    name: "Winter Park",
    context:
      "Explore mobile detailing around Park Avenue and the Winter Park Chain of Lakes.",
    focus: "Fresh cabin. Clear reflections.",
    copy: "Choose full detailing for interior and exterior care, or an exterior polish for paint clarity. Ceramic preparation includes a single-step polish rather than full paint correction; the team can discuss your vehicle’s condition before booking.",
    detail:
      "Mention visible paint contamination, parking constraints and your exact location. Service scope and address coverage are confirmed before the visit.",
  },
];

export const faqs = [
  {
    q: "How much does mobile detailing cost?",
    a: "Silver starts at $150 for cars and $180 for pickups. Gold is available for all vehicles, starting at $200 for cars and $220 for pickups. Contact us for SUV pricing. Platinum starts at $350 for cars, $400 for SUVs and pickups, and $450 for 3-row SUVs. Exterior polish starts at $250 for cars and $300 for trucks.",
  },
  {
    q: "Can ceramic coating be done at my home?",
    a: "Yes. The exterior ceramic packages are performed at your home and take approximately 7–8 hours. Cars start at $700 and pickups at $900. Same-day describes service completion, not guaranteed same-day appointment availability.",
  },
  {
    q: "Is paint correction included in ceramic coating?",
    a: "No. These packages include a single-step polish and alcohol decontamination before the coating. They are not full paint correction and do not promise removal of every scratch.",
  },
  {
    q: "How long does a detailing appointment take?",
    a: "Silver takes approximately 1.5–2 hours, Gold 2 hours, exterior polish 3 hours, and Platinum 3.5–4.5 hours. Ceramic coating takes approximately 7–8 hours.",
  },
  {
    q: "Do you offer interior-only detailing?",
    a: "Interior care is available through our Silver, Gold and Platinum packages. Contact us to discuss the right package for your vehicle.",
  },
  {
    q: "Where do you provide mobile detailing?",
    a: "We serve the Clermont and Orlando area, including Windermere, Winter Garden, Dr. Phillips, Horizon West and Winter Park, subject to address and route confirmation. Send us your address to check coverage.",
  },
  {
    q: "What should I share when requesting an appointment?",
    a: "Send your vehicle type, desired package, service address, preferred day and any gate or parking instructions. We will confirm coverage, access and scheduling directly.",
  },
  {
    q: "How do I plan for weather or community access?",
    a: "Ask the team to confirm setup needs, weather arrangements and water or power requirements when scheduling. For gated or HOA communities, confirm driveway service permission and provide access instructions.",
  },
];
