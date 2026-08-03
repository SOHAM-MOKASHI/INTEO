import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { pools, gi } from "./pools";
import {
  bungalowsSegments,
  royalPalacesSegments,
  mountainChaletsSegments,
  beachHousesSegments,
  privateYachtsSegments,
  restaurantsSegments,
  storesSegments
} from "./additionalSegments";

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  subCategory?: string;
  parentCategory?: string;
};

type CartItem = Product & {
  quantity: number;
};

const lightingImages = [
  "https://images.unsplash.com/photo-1515948725-edac7b5bb0fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1627306411131-358d6d0fd2cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1540932239986-30128078f3c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1772611506094-52f20d62d8e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1531749086006-778f081e9fd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1606170033648-5d55a3edf314?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1553095066-5014bc7b7f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1711107796112-e5b4fe9aa075?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1608128947626-09e25f109c59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1633489640522-cf9dbc63bd12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1636405188904-bc706f07aa37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1692153142524-60285a93c249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1653821355736-0c2598d0a63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  "https://images.unsplash.com/photo-1626006846694-f0852fa032f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
];

type ServiceSubcategory = {
  name: string;
  description: string;
  images: string[];
  items?: string[];
};

type ServiceSegment = {
  id: string;
  name: string;
  description: string;
  image: string;
  productIds: string[];
  subcategories?: ServiceSubcategory[];
};

// --- Luxury Apartments Segments ---
const luxuryApartmentsSegments: ServiceSegment[] = [
  {
    id: "la-foyer",
    name: "Entrance & Foyer",
    description: "A commanding arrival sequence tailored for high-rise living: private elevator lobby access, book-matched marble portals, custom console niches, and statement chandeliers that establish urban elegance.",
    image: pools.foyer[1] || pools.foyer[0],
    productIds: ["ch1", "rm1", "am1", "light-0-3-0", "gm3"],
    subcategories: [
      {
        name: "Console Tables",
        description: "Bespoke floating marble, fluted wood, and hand-forged brass console tables for entry surfaces.",
        images: gi(pools.foyer)
      },
      {
        name: "Wall Mirrors",
        description: "Statement antiqued Venetian, backlit bronze, and floor-to-ceiling mirror installations.",
        images: gi(pools.mirror)
      },
      {
        name: "Chandeliers & Lighting",
        description: "Sculptural crystal drop chandeliers, architectural cove illumination, and ambient wall sconces.",
        images: gi(pools.chandelier)
      },
      {
        name: "Marble Flooring",
        description: "High-honed Calacatta Gold slabs, Nero Marquina perimeter borders, and geometric onyx floor medallions.",
        images: gi(pools.marble)
      },
      {
        name: "Artwork & Sculptures",
        description: "Curated museum-grade gallery walls, illuminated alcove niches, and pedestaled bronze sculptures.",
        images: gi(pools.gallery)
      },
      {
        name: "Coat Closets & Storage",
        description: "Concealed Macassar ebony wardrobe joinery, integrated key valets, and hidden shoe storage.",
        images: gi(pools.closet)
      },
      {
        name: "Elevator Portals",
        description: "Exclusive lift lobby portals clad in book-matched marble with gilded access panels.",
        images: gi(pools.stairs)
      },
      {
        name: "Seating & Benches",
        description: "Tufted velvet entryway benches, low-slung ottomans, and integrated leather sitting nooks.",
        images: gi(pools.living)
      }
    ]
  },
  {
    id: "la-living",
    name: "Urban Luxury Living Room",
    description: "High-floor principal living volumes framed by floor-to-ceiling city skyline views, bespoke upholstery, architectural media walls, and feature linear fireplaces.",
    image: pools.living[1] || pools.living[0],
    productIds: ["rm2", "mi1", "sg2", "light-6-2-0", "ht2"],
    subcategories: [
      {
        name: "Modular Sofas & Sectionals",
        description: "Custom deep-seat sectionals, chaises, and curved sofas in Italian velvet and bouclé.",
        images: gi(pools.living)
      },
      {
        name: "Accent Chairs & Recliners",
        description: "Swivel armchairs, sculptured lounge seats, and leather club chairs designed for urban comfort.",
        images: gi(pools.living)
      },
      {
        name: "Coffee & Side Tables",
        description: "Tiered marble coffee tables, smoked glass accents, and bronze side pedestals.",
        images: gi(pools.mirror)
      },
      {
        name: "Fireplace & Feature Walls",
        description: "Integrated bioethanol fireplaces housed in book-matched quartzite feature walls.",
        images: gi(pools.marble)
      },
      {
        name: "Chandeliers & Pendants",
        description: "Oversized contemporary chandeliers and linear LED installations scaling the principal living space.",
        images: gi(pools.chandelier)
      },
      {
        name: "Area Rugs & Carpets",
        description: "Hand-knotted silk-wool area rugs, custom geometric carpets, and plush acoustic floor coverings.",
        images: gi(pools.textile)
      },
      {
        name: "Media Consoles & TV Units",
        description: "Architectural TV wall joinery, concealed AV equipment cabinets, and floating display shelves.",
        images: gi(pools.gallery)
      },
      {
        name: "Window Drapery & Blinds",
        description: "Motorized sheer and blackout drapery systems integrated with smart home Lutron scenes.",
        images: gi(pools.cityview)
      }
    ]
  },
  {
    id: "la-dining",
    name: "Formal Dining Room",
    description: "An opulent setting for hosting intimate suppers or formal dinner parties — cascading crystal chandeliers above bespoke dining tables set against panoramic urban views.",
    image: pools.dining[1] || pools.dining[0],
    productIds: ["ch4", "eh2", "gm2", "am2", "rm1"],
    subcategories: [
      {
        name: "Dining Tables",
        description: "Extendable marble-top, solid quartz, and smoked eucalyptus dining tables scaling up to fourteen guests.",
        images: gi(pools.dining)
      },
      {
        name: "Dining Chairs",
        description: "Hand-stitched leather and mohair velvet dining chairs engineered for maximum dining comfort.",
        images: gi(pools.textile)
      },
      {
        name: "Crystal Chandeliers",
        description: "Bohemian crystal clusters and modern brass branch chandeliers suspended directly over the dining table.",
        images: gi(pools.chandelier)
      },
      {
        name: "Wine Display Cabinets",
        description: "Backlit bronze-and-glass wine display cabinets with temperature-controlled cellaring.",
        images: gi(pools.wine)
      },
      {
        name: "Sideboards & Credenzas",
        description: "Fluted timber sideboards with marble tops for elegant buffet service and dinnerware storage.",
        images: gi(pools.dining)
      },
      {
        name: "Hardwood & Marble Flooring",
        description: "Herringbone parquet flooring with brass inlay borders and marble threshold transitions.",
        images: gi(pools.marble)
      },
      {
        name: "Wall Paneling & Art",
        description: "Fluted timber panelling, Venetian plaster finish, and hand-painted silk wallcoverings.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "la-kitchen",
    name: "Chef's Kitchen & Island Suite",
    description: "A culinary showcase where professional Gaggenau and Sub-Zero appliances pair with continuous waterfall quartzite islands, fluted joinery, and concealed pantry suites.",
    image: pools.kitchen[1] || pools.kitchen[0],
    productIds: ["eh3", "rm3", "sh2", "light-2-0-0", "ds1"],
    subcategories: [
      {
        name: "Waterfall Island Counters",
        description: "Double-depth quartzite and Calacatta Viola islands with continuous mitered waterfall edges.",
        images: gi(pools.kitchen)
      },
      {
        name: "Kitchen Cabinets & Drawers",
        description: "Matte lacquered cabinetry with solid brass, gunmetal, or knurled handles and soft-close hardware.",
        images: gi(pools.kitchen)
      },
      {
        name: "Built-In Appliances",
        description: "Concealed Sub-Zero refrigeration, Gaggenau induction cooktops, dual ovens, and wine preservation.",
        images: gi(pools.kitchen)
      },
      {
        name: "Island Bar Stools",
        description: "Ergonomic counter-height bar stools in leather and brushed brass to complement the island counter.",
        images: gi(pools.bar)
      },
      {
        name: "Pendant Lighting",
        description: "Hand-blown glass pendants and brushed brass tube clusters highlighting the island workstation.",
        images: gi(pools.chandelier)
      },
      {
        name: "Stone Backsplashes",
        description: "Book-matched slab stone backsplashes with integrated LED task lighting and brass shelving.",
        images: gi(pools.marble)
      },
      {
        name: "Butler's Pantry & Storage",
        description: "Full-height pocket-door pantries equipped with secondary prep sinks and coffee stations.",
        images: gi(pools.closet)
      }
    ]
  },
  {
    id: "la-bar",
    name: "Private Bar & Lounge",
    description: "A sophisticated cocktail lounge designed for evening entertaining — hand-crafted marble bar counters, backlit onyx shelving, and plush velvet lounge seating.",
    image: pools.bar[1] || pools.bar[0],
    productIds: ["ds2", "gm2", "sh3", "light-7-2-0", "ht1"],
    subcategories: [
      {
        name: "Marble Bar Counters",
        description: "Custom curved bar counter with fluted wood base, marble top, and integrated brass footrail.",
        images: gi(pools.bar)
      },
      {
        name: "Bar Stools & Seating",
        description: "Leather bar stools, low-slung cocktail sofas, and tufted velvet banquettes for guests.",
        images: gi(pools.textile)
      },
      {
        name: "Backlit Display Shelving",
        description: "Translucent onyx panels with addressable LED backlighting for premium bottle display.",
        images: gi(pools.bar)
      },
      {
        name: "Wine Vaults & Cellars",
        description: "Glass-enclosed, climate-controlled wine cellars integrated into the lounge architecture.",
        images: gi(pools.wine)
      },
      {
        name: "Lounge Sofas & Banquettes",
        description: "Low-slung cocktail sofas, tufted velvet banquettes, and plush leather lounge seating.",
        images: gi(pools.living)
      },
      {
        name: "Glassware & Bar Accessories",
        description: "Crystal decanters, ice wells, and unlacquered brass barware accessories.",
        images: gi(pools.mirror)
      }
    ]
  },
  {
    id: "la-master",
    name: "Master Sanctuary Suite",
    description: "A tranquil sanctuary set high above the city — featuring floor-to-ceiling headboard upholstery, panoramic views, motorized blackout drapery, and fine cashmere textiles.",
    image: pools.bedroom[1] || pools.bedroom[0],
    productIds: ["ht3", "eh1", "am3", "light-1-0-2", "rm2"],
    subcategories: [
      {
        name: "Luxury Beds & Headboards",
        description: "Custom King beds with floor-to-ceiling velvet or silk padded headboard wall panels.",
        images: gi(pools.bedroom)
      },
      {
        name: "Bedside Tables & Nightstands",
        description: "Floating marble-topped bedside tables integrated with reading lamps and charging stations.",
        images: gi(pools.bedroom)
      },
      {
        name: "Lounge Chairs & Sitting Nooks",
        description: "Private master lounge nook with swivel armchairs positioned for sunrise and sunset views.",
        images: gi(pools.cityview)
      },
      {
        name: "Bedroom Lighting & Pendants",
        description: "Soft cove illumination, bedside crystal drop pendants, and warm reading sconces.",
        images: gi(pools.chandelier)
      },
      {
        name: "Motorized Drapery & Shades",
        description: "Whisper-quiet motorized sheer and blackout curtains integrated with Lutron smart scenes.",
        images: gi(pools.textile)
      },
      {
        name: "Vanity Dressing Tables",
        description: "Discreet dressing table with illuminated vanity mirror, velvet stool, and curated art walls.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "la-closet",
    name: "Couture Dressing Room & Walk-in Closet",
    description: "A boutique-inspired dressing room featuring glass-front wardrobes, island jewelry drawers, velvet shoe displays, and an atelier vanity mirror.",
    image: pools.closet[1] || pools.closet[0],
    productIds: ["eh4", "sh2", "light-2-1-0", "am4"],
    subcategories: [
      {
        name: "Glass-Front Wardrobes",
        description: "Smoked glass and macassar ebony wardrobe doors with integrated internal sensor lighting.",
        images: gi(pools.closet)
      },
      {
        name: "Jewelry & Watch Islands",
        description: "Leather-wrapped island dresser with glass display top, watch winders, and velvet drawers.",
        images: gi(pools.closet)
      },
      {
        name: "Shoe & Handbag Shelves",
        description: "Dedicated shelving bays with warm LED strip lighting and angled mirror backings.",
        images: gi(pools.mirror)
      },
      {
        name: "Atelier Vanity Mirrors",
        description: "Dimmable halo-lit vanity mirror with integrated touch controls and velvet stool.",
        images: gi(pools.mirror)
      },
      {
        name: "Dressing Benches & Poufs",
        description: "Tufted silk ottomans and circular plush seating for complete dressing comfort.",
        images: gi(pools.textile)
      }
    ]
  },
  {
    id: "la-bathroom",
    name: "Spa En-suite Bathroom",
    description: "A high-rise wellness sanctuary wrapped in rare natural stone — featuring freestanding soaking tubs overlooking the skyline, glass rain showers, and heated floors.",
    image: pools.bathroom[1] || pools.bathroom[0],
    productIds: ["ds3", "sh3", "hct1", "gm3", "light-3-0-0"],
    subcategories: [
      {
        name: "Freestanding Soaking Tubs",
        description: "Sculptural marble or cast-stone soaking tub positioned against panoramic window vistas.",
        images: gi(pools.bathroom)
      },
      {
        name: "Dual Stone Vanities & Sinks",
        description: "Floating vanity units with cantilevered stone sinks and polished nickel or gold tapware.",
        images: gi(pools.marble)
      },
      {
        name: "Glass Rain Showers",
        description: "Frameless glass shower suite with overhead rain showerhead, body jets, and steam functions.",
        images: gi(pools.bathroom)
      },
      {
        name: "Backlit Vanity Mirrors",
        description: "Architectural anti-fog backlit vanity mirrors with adjustable warmth temperature controls.",
        images: gi(pools.mirror)
      },
      {
        name: "Heated Towel Bars & Fixtures",
        description: "Radiant underfloor marble heating and wall-mounted heated towel bars in brushed brass.",
        images: gi(pools.marble)
      },
      {
        name: "Steam Rooms & Saunas",
        description: "Integrated glass-enclosed steam shower with aromatherapy and chromotherapy lighting.",
        images: gi(pools.gym)
      }
    ]
  },
  {
    id: "la-office",
    name: "Executive Home Office & Study",
    description: "A commanding workspace designed for focus and authority — full-height walnut library walls, leather executive desk, acoustic panelling, and integrated smart technology.",
    image: pools.library[1] || pools.library[0],
    productIds: ["eh2", "gm3", "sh4", "light-1-2-0", "am3"],
    subcategories: [
      {
        name: "Executive Desks",
        description: "Leather-inset hardwood desk with integrated wireless charging and concealed cable management.",
        images: gi(pools.library)
      },
      {
        name: "Office & Ergonomic Chairs",
        description: "Hand-stitched leather executive chairs and comfortable reader armchairs for long working sessions.",
        images: gi(pools.textile)
      },
      {
        name: "Full-Height Bookcases",
        description: "Custom walnut or stained oak shelving walls with concealed LED strip accent lighting.",
        images: gi(pools.library)
      },
      {
        name: "Desk Lamps & Task Lighting",
        description: "Precision LED desk task lighting, recessed spots, and indirect ceiling washes.",
        images: gi(pools.chandelier)
      },
      {
        name: "Acoustic Wall Panels",
        description: "Upholstered fabric or timber slat acoustic wall coverings for video conferencing privacy.",
        images: gi(pools.theater)
      },
      {
        name: "Trophy & Art Display Niches",
        description: "Illuminated display niches for trophy collections, fine art, and rare editions.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "la-cinema",
    name: "Private Home Cinema & Media Room",
    description: "An immersive entertainment haven — custom tiered leather recliners, acoustic velvet wall coverings, Dolby Atmos surround sound, and dimmable starry ceiling panels.",
    image: pools.theater[1] || pools.theater[0],
    productIds: ["ht1", "light-4-0-0", "eh3"],
    subcategories: [
      {
        name: "Tiered Cinema Recliners",
        description: "Motorized recliners with cup holders, USB ports, and lumbar support on raised tiers.",
        images: gi(pools.theater)
      },
      {
        name: "Projection Screens & Speakers",
        description: "Micro-perforated acoustic screens paired with 9.2.4 Dolby Atmos speaker systems.",
        images: gi(pools.theater)
      },
      {
        name: "Acoustic Wall Padding",
        description: "Bespoke acoustic wall padding in deep charcoal and navy mohair velvet.",
        images: gi(pools.theater)
      },
      {
        name: "Starry Ceiling & Cove Lights",
        description: "Fiber-optic star ceiling effects and automated step and aisle safety lighting.",
        images: gi(pools.chandelier)
      },
      {
        name: "Media Bar & Refreshments",
        description: "Integrated popcorn maker, beverage fridge, and snack drawers built into joinery.",
        images: gi(pools.bar)
      }
    ]
  },
  {
    id: "la-terrace",
    name: "Sky Terrace & Outdoor Lounge",
    description: "An elevated outdoor haven — weather-resistant luxury sofas, outdoor kitchen, bioethanol fire table, and vertical gardens overlooking the city skyline.",
    image: pools.outdoor[1] || pools.outdoor[0],
    productIds: ["hct4", "light-8-0-0", "sh1", "rm3", "ds3"],
    subcategories: [
      {
        name: "Outdoor Lounge Sofas",
        description: "Teak, powder-coated aluminum, and quick-dry outdoor cushion sectional sofas.",
        images: gi(pools.outdoor)
      },
      {
        name: "Bioethanol Fire Tables",
        description: "Sculptural fire pits and linear gas fire tables providing warmth and nighttime ambience.",
        images: gi(pools.outdoor)
      },
      {
        name: "Outdoor Kitchen & Sky Bar",
        description: "Stainless steel grill, stone counter bar, and outdoor beverage refrigeration.",
        images: gi(pools.bar)
      },
      {
        name: "Terrace Dining Sets",
        description: "Weatherproof dining tables and armchairs for alfresco dining under the stars.",
        images: gi(pools.outdoor)
      },
      {
        name: "Vertical Plant Walls",
        description: "Irrigated living plant walls and architectural ceramic planters for outdoor tranquility.",
        images: gi(pools.outdoor)
      },
      {
        name: "Glass Balustrades & Views",
        description: "Low-iron glass balustrades framing unobstructed skyline and sunset vistas.",
        images: gi(pools.cityview)
      }
    ]
  },
  {
    id: "la-wellness",
    name: "In-Residence Wellness & Fitness Studio",
    description: "A private high-floor fitness studio — floor-to-ceiling mirrored walls, Technogym equipment facing skyline views, yoga zone, and hydrotherapy recovery room.",
    image: pools.gym[1] || pools.gym[0],
    productIds: ["light-4-2-0", "ds3", "sh3", "rm2"],
    subcategories: [
      {
        name: "Fitness & Gym Equipment",
        description: "State-of-the-art Technogym cardio and strength equipment positioned toward skyline views.",
        images: gi(pools.gym)
      },
      {
        name: "Mirrored Workout Walls",
        description: "Full-wall mirror panels with integrated LED strip lighting for technique alignment.",
        images: gi(pools.gym)
      },
      {
        name: "Yoga & Meditation Mats",
        description: "Quiet padded floor area with acoustic ceiling treatment and serene lighting.",
        images: gi(pools.outdoor)
      },
      {
        name: "Infrared Saunas & Cold Plunges",
        description: "Custom infrared cedar sauna and compact cold plunge tub for post-workout recovery.",
        images: gi(pools.bathroom)
      },
      {
        name: "Hydration & Towel Bar",
        description: "Built-in joinery with water dispenser, chilled towel fridge, and audio controls.",
        images: gi(pools.bar)
      }
    ]
  }
];

// --- Villa Estates Segments ---
const villaEstatesSegments: ServiceSegment[] = [
  {
    id: "ve-foyer",
    name: "Entrance & Foyer",
    description: "A commanding arrival sequence: soaring double-height ceilings, book-matched marble floors, and statement chandeliers announce the estate's character from the very first step.",
    image: pools.foyer[0],
    productIds: ["ch4", "rm1", "am1", "gm2", "light-0-3-0"],
    subcategories: [
      { name: "Grand Staircases", description: "Grand curved and straight staircases crafted in marble, bronze, and exotic hardwood.", images: gi(pools.stairs) },
      { name: "Console Tables", description: "Hand-silvered Venetian mirrors and gilded console tables as focal entry pieces.", images: gi(pools.foyer) },
      { name: "Statement Chandeliers", description: "Statement overhead lighting from hand-cut crystal classics to contemporary sculptural pieces.", images: gi(pools.chandelier) },
      { name: "Marble Flooring", description: "Book-matched Calacatta, Nero Marquina, and Verde Alpi stone throughout the entrance.", images: gi(pools.marble) },
      { name: "Wall Mirrors", description: "Bespoke floor-to-ceiling and antiqued Venetian entry mirrors.", images: gi(pools.mirror) },
      { name: "Sculptures & Art", description: "Gallery-quality sculptures and oil paintings that establish the estate's artistic identity.", images: gi(pools.gallery) }
    ]
  },
  {
    id: "ve-living",
    name: "Living Room",
    description: "High-ceilinged principal rooms orchestrated around feature fireplaces, bespoke upholstery, and floor-to-ceiling apertures that frame the estate grounds.",
    image: pools.living[0],
    productIds: ["rm2", "sg2", "ht2", "light-6-2-0", "mi1"],
    subcategories: [
      { name: "High-Ceiling Sofas", description: "Custom sectionals, chaises, and club chairs in heritage silks and velvets.", images: gi(pools.living) },
      { name: "Accent Chairs", description: "Hand-crafted armchairs and reader loungers in premium European fabrics.", images: gi(pools.living) },
      { name: "Feature Fireplaces", description: "Marble-surround fireplaces as sculptural focal anchors in the principal room.", images: gi(pools.marble) },
      { name: "Overhead Chandeliers", description: "Oversized pendants, gallery lighting, and commissioned artwork for the living space.", images: gi(pools.chandelier) },
      { name: "Panoramic Windows", description: "Full-height glazing connecting interior volumes to landscaped gardens and vistas.", images: gi(pools.outdoor) },
      { name: "Heritage Rugs", description: "Aubusson rugs, Venetian damasks, and hand-loomed silks layered for depth.", images: gi(pools.textile) }
    ]
  },
  {
    id: "ve-dining",
    name: "Dining Room",
    description: "Formal dining rooms conceived for grand entertaining — crystal chandeliers cascading above bespoke dining tables set in richly panelled chambers.",
    image: pools.dining[0],
    productIds: ["ch4", "eh2", "gm2", "am2", "rm1"],
    subcategories: [
      { name: "Dining Tables", description: "Custom stone-top and exotic hardwood dining tables scaled for twelve to twenty guests.", images: gi(pools.dining) },
      { name: "Upholstered Chairs", description: "Bespoke dining chairs in heritage velvet, silk damask, and hand-stitched leather.", images: gi(pools.textile) },
      { name: "Crystal Chandeliers", description: "Cascading Bohemian crystal and Murano glass chandeliers centred above the dining table.", images: gi(pools.chandelier) },
      { name: "Wine Storage", description: "Integrated wine storage in architectural joinery with ambient bottle lighting.", images: gi(pools.wine) },
      { name: "Sideboards & Credenzas", description: "Hardwood and marble inlaid buffets for formal dining service.", images: gi(pools.dining) },
      { name: "Wall Paneling & Art", description: "Wainscotting, parquet flooring, and marble insets that elevate the dining environment.", images: gi(pools.gallery) }
    ]
  },
  {
    id: "ve-kitchen",
    name: "Contemporary Kitchen",
    description: "A culinary centrepiece where professional-grade appliances meet waterfall-edge stone islands and bespoke cabinetry in rare materials.",
    image: pools.kitchen[0],
    productIds: ["rm3", "sh2", "light-2-0-0", "ds1", "eh3"],
    subcategories: [
      { name: "Waterfall Stone Islands", description: "Dramatic stone islands with continuous waterfall edges in Calacatta Oro and quartzite.", images: gi(pools.kitchen) },
      { name: "Kitchen Cabinets", description: "Hand-painted lacquered cabinetry with unlacquered brass and burnished gold hardware.", images: gi(pools.kitchen) },
      { name: "Premium Appliances", description: "Professional sub-zero refrigeration, La Cornue ranges, and integrated steam ovens.", images: gi(pools.kitchen) },
      { name: "Island Bar Stools", description: "Bespoke leather and timber bar stools for kitchen counter seating.", images: gi(pools.bar) },
      { name: "Island Pendant Lights", description: "Sculptural pendant clusters above the island — blown glass, beaten brass, and crystal.", images: gi(pools.chandelier) },
      { name: "Stone Backsplashes", description: "Rare stone backsplashes, countertops, and flooring throughout the kitchen suite.", images: gi(pools.marble) },
      { name: "Pantry Storage", description: "Full-height integrated pantries with concealed appliance garages and bespoke organisation.", images: gi(pools.closet) }
    ]
  },
  {
    id: "ve-bar",
    name: "Home Bar & Lounge",
    description: "A private lounge conceived as a destination — hand-crafted bar counters in marble and brass, premium bottle displays, and ambient lighting for intimate gatherings.",
    image: pools.bar[0],
    productIds: ["ds2", "gm2", "sh3", "light-7-2-0", "ht1"],
    subcategories: [
      { name: "Bar Counters", description: "Bespoke bar counters with stone tops, brass rail, and integrated bottle wells.", images: gi(pools.bar) },
      { name: "Bar Stools", description: "Bespoke bar stools and banquette seating in plush velvets and leathers.", images: gi(pools.textile) },
      { name: "Wine Cellars", description: "Temperature-controlled wine storage integrated into the lounge architecture.", images: gi(pools.wine) },
      { name: "Liquor Displays", description: "Backlit glass shelving and curated bottle arrangements as visual focal points.", images: gi(pools.bar) },
      { name: "Ambient Lighting", description: "Warm dimmed pendants, backlit onyx panels, and neon accents for evening atmosphere.", images: gi(pools.chandelier) }
    ]
  },
  {
    id: "ve-master",
    name: "Master Suite",
    description: "A sovereign private retreat — a layered sanctuary of upholstered walls, panoramic windows, soft ambient lighting, and the finest heritage bedding.",
    image: pools.bedroom[0],
    productIds: ["ht3", "eh1", "am3", "light-1-0-2", "rm2"],
    subcategories: [
      { name: "Luxury Beds", description: "Statement beds with carved hardwood frames, upholstered headboards, and gilded detailing.", images: gi(pools.bedroom) },
      { name: "Upholstered Headboards", description: "Floor-to-ceiling fabric headboards in heritage silk, velvet, and brocade.", images: gi(pools.textile) },
      { name: "Sitting Nooks & Armchairs", description: "Intimate sitting rooms within the master suite for private reading and relaxation.", images: gi(pools.living) },
      { name: "Bedside Lamps & Pendants", description: "Layered bedside pendants, cove lighting, and architectural accent illumination.", images: gi(pools.chandelier) },
      { name: "Dressing Tables & Mirrors", description: "Curated gallery wall, statement mirrors, and bespoke vanity tables in the master.", images: gi(pools.mirror) }
    ]
  },
  {
    id: "ve-closet",
    name: "Walk-in Closet & Dressing Room",
    description: "A couture dressing room with island jewellery drawers, velvet-lined shoe displays, and a vanity mirror lit like a Parisian atelier.",
    image: pools.closet[0],
    productIds: ["eh4", "sh2", "light-2-1-0", "am4"],
    subcategories: [
      { name: "Glass-Front Wardrobes", description: "Hand-crafted wardrobes in lacquered oak, walnut, and ebony with velvet-lined interiors.", images: gi(pools.closet) },
      { name: "Jewelry & Watch Islands", description: "Central islands with glass display tops, watch winders, and velvet drawers.", images: gi(pools.closet) },
      { name: "Vanity Mirrors", description: "Hollywood-style and backlit vanity mirrors with integrated storage and seating.", images: gi(pools.mirror) },
      { name: "Dressing Benches", description: "Tufted ottomans, chaises, and pouffes in silk and velvet for dressing comfort.", images: gi(pools.textile) },
      { name: "Shoe & Accessory Racks", description: "Dedicated shelving bays with warm LED strip lighting and angled mirror backings.", images: gi(pools.closet) }
    ]
  },
  {
    id: "ve-bathroom",
    name: "Spa Bathroom Suite",
    description: "A private wellness sanctuary featuring freestanding soaking tubs, steam showers, heated stone floors, and dual vanities in rare natural stone.",
    image: pools.bathroom[0],
    productIds: ["ds3", "sh3", "hct1", "gm3", "light-3-0-0"],
    subcategories: [
      { name: "Freestanding Soaking Tubs", description: "Sculptural stone-resin and cast-iron freestanding baths as bathroom centrepieces.", images: gi(pools.bathroom) },
      { name: "Walk-In Rain Showers", description: "Frameless glass rain showers with body jets, natural stone tiles, and teak detailing.", images: gi(pools.bathroom) },
      { name: "Dual Stone Vanities", description: "Bespoke vanity units with book-matched stone tops and unlacquered brass fixtures.", images: gi(pools.marble) },
      { name: "Heated Marble Floors", description: "Hydronic underfloor heating and electric heated chrome and gold towel rails.", images: gi(pools.marble) },
      { name: "Backlit Mirrors", description: "Layered mirror lighting, ceiling pendants, and cove illumination for spa ambience.", images: gi(pools.mirror) }
    ]
  },
  {
    id: "ve-gym",
    name: "Home Gym & Wellness",
    description: "A professional fitness studio designed for performance and serenity — mirrored walls, studio-grade equipment, yoga zones, and recovery rooms.",
    image: pools.gym[0],
    productIds: ["light-4-2-0", "ds3", "sh3"],
    subcategories: [
      { name: "Fitness Equipment", description: "Technogym and Life Fitness equipment integrated into a refined architectural setting.", images: gi(pools.gym) },
      { name: "Mirrored Workout Walls", description: "Full-wall mirror panels with LED studio lighting for optimal training visibility.", images: gi(pools.gym) },
      { name: "Yoga & Meditation Mats", description: "Serene zones with natural materials, cantilevered platforms, and acoustic ceilings.", images: gi(pools.outdoor) },
      { name: "Steam Rooms & Saunas", description: "Aromatic steam rooms and Harvia Finnish saunas adjacent to the fitness studio.", images: gi(pools.bathroom) },
      { name: "Hydration & Towel Bar", description: "Private treatment rooms with hydraulic massage tables and spa-quality fixtures.", images: gi(pools.bar) }
    ]
  },
  {
    id:"ve-theater", name:"Home Theater", description:"A private cinema with tiered seating, Dolby Atmos acoustics, velvet upholstery, and a dramatic lighting scheme that rivals the finest commercial theaters.",
    image: pools.theater[0], productIds:["ht1","light-4-0-0","eh3"],
    subcategories:[
      {name:"Tiered Luxury Seating",description:"Hand-crafted recliners and loveseats in premium leather and mohair on raked tiers.",images:gi(pools.theater)},
      {name:"Acoustic Paneling",description:"Fabric-wrapped acoustic panels and diffusers in geometric patterns for optimal sound.",images:gi(pools.theater)},
      {name:"State-of-the-Art AV Equipment",description:"4K laser projectors, 180-inch screens, and Dolby Atmos speaker configurations.",images:gi(pools.theater)},
      {name:"Dramatic Theater Lighting",description:"Aisle lighting, star-ceiling effects, and dimmable ambient lighting systems.",images:gi(pools.chandelier)},
      {name:"Soundproof Construction",description:"Mass-loaded vinyl, resilient channels, and acoustic isolation for true silence.",images:gi(pools.theater)},
      {name:"Concession Counters",description:"Built-in popcorn stations, beverage bars, and illuminated snack displays.",images:gi(pools.bar)},
      {name:"Premium Seat Upholstery",description:"Cashmere velvet, Loro Piana bouclé, and hand-stitched Italian leather options.",images:gi(pools.textile)},
    ]
  },
  {
    id:"ve-library", name:"Library & Study", description:"A sanctuary of intellect and craft — floor-to-ceiling bookshelves in rich dark wood, a fireplace with marble surround, and a bespoke executive desk at the room's centre.",
    image: pools.library[0], productIds:["eh2","gm3","sh4","light-1-2-0","am3"],
    subcategories:[
      {name:"Floor-to-Ceiling Bookshelves",description:"Custom library shelving in macassar ebony, walnut, and painted oak with rolling ladders.",images:gi(pools.library)},
      {name:"Custom Desks",description:"Bespoke executive desks in leather-inset hardwood with integrated technology.",images:gi(pools.library)},
      {name:"Reading Nooks with Windows",description:"Window-seat reading alcoves with built-in cushioning and task lighting.",images:gi(pools.living)},
      {name:"Warm Lighting Design",description:"Antique brass table lamps, task lights, and fireplace-adjacent atmospheric lighting.",images:gi(pools.chandelier)},
      {name:"Fireplaces with Marble",description:"Statement fireplaces with carved marble mantels and antique cast-iron grates.",images:gi(pools.marble)},
      {name:"Heritage Artwork",description:"Oil paintings, antique prints, and sculptural objects curated for the study.",images:gi(pools.gallery)},
      {name:"Premium Flooring",description:"Herringbone parquet, Persian rugs, and stone threshold details.",images:gi(pools.marble)},
    ]
  },
  {
    id:"ve-outdoor", name:"Outdoor Living & Patio", description:"Seamless indoor-outdoor living across stone-paved terraces, pergola-shaded lounges, outdoor kitchens, and fire pits framed by manicured landscaping.",
    image: pools.outdoor[0], productIds:["hct4","light-8-0-0","sh1","rm3"],
    subcategories:[
      {name:"Large Terrace Pavers",description:"Limestone, basalt, and travertine paving in large-format slabs for expansive terraces.",images:gi(pools.outdoor)},
      {name:"Pergolas & Shade Structures",description:"Bespoke timber and steel pergolas with motorised louvre and retractable canvas.",images:gi(pools.outdoor)},
      {name:"Outdoor Kitchen & Bar",description:"Fully equipped outdoor cooking stations with stone counters, grills, and pizza ovens.",images:gi(pools.bar)},
      {name:"Luxury Outdoor Seating",description:"Teak, wicker, and powder-coated steel furniture with weatherproof cushioning.",images:gi(pools.outdoor)},
      {name:"Fire Pits & Water Features",description:"Architectural fire bowls, bioethanol fireplaces, and sculpted water features.",images:gi(pools.outdoor)},
      {name:"Landscape Lighting",description:"Path lighting, uplighting for specimen trees, and underwater pool illumination.",images:gi(pools.chandelier)},
      {name:"Privacy Screening",description:"Living green walls, stone boundary walls, and slatted timber privacy screens.",images:gi(pools.outdoor)},
    ]
  },
];

// --- Grand Mansions Segments ---
const grandMansionsSegments: ServiceSegment[] = [
  {
    id:"gm-foyer", name:"Grand Foyer & Rotunda", description:"The arrival experience at its most theatrical — triple-height rotundas, dome ceilings with gilded plasterwork, and sweeping staircases crowned by monumental chandeliers.",
    image: pools.ballroom[0], productIds:["ch4","rm1","mi1","gm2","light-0-3-0"],
    subcategories:[
      {name:"Double/Triple-Height Ceilings",description:"Soaring foyer volumes with ornate cornicing, friezes, and gilded architectural detailing.",images:gi(pools.ballroom)},
      {name:"Ornate Chandeliers",description:"Heritage bronze and crystal chandeliers scaled to grand mansion proportions.",images:gi(pools.chandelier)},
      {name:"Grand Sweeping Staircases",description:"Curved marble staircases with wrought-iron balustrades and hardwood handrails.",images:gi(pools.stairs)},
      {name:"Marble Flooring",description:"Grand-scale marble floors in book-matched patterns and inlaid medallions.",images:gi(pools.marble)},
      {name:"Dome Ceilings & Plasterwork",description:"Hand-crafted plaster friezes, coffers, and painted trompe l'oeil dome ceilings.",images:gi(pools.gallery)},
      {name:"Coat Rooms & Powder Rooms",description:"Elegantly appointed guest cloakrooms and powder rooms adjacent to the foyer.",images:gi(pools.closet)},
      {name:"Elevator Integration",description:"Artisan-crafted lift cabins in lacquered panels, brass fittings, and polished stone.",images:gi(pools.foyer)},
      {name:"Dramatic Mirrors & Artwork",description:"Oversized statement mirrors and large-format oil paintings lining the foyer walls.",images:gi(pools.mirror)},
    ]
  },
  {
    id:"gm-ballroom", name:"Ballroom", description:"A grande salle designed for receptions of two hundred guests — polished hardwood floors, crown moulded ceilings at 20ft, and multiple crystal chandeliers casting their brilliance across the room.",
    image: pools.ballroom[2], productIds:["ch4","rm1","gm1","ht2","light-0-1-0"],
    subcategories:[
      {name:"Soaring Ceilings 16-20ft+",description:"Grand ballroom volumes with painted ceilings and architectural crown moulding.",images:gi(pools.ballroom)},
      {name:"Ornate Crown Molding",description:"Hand-cast plaster cornices, egg-and-dart mouldings, and gilded ceiling roses.",images:gi(pools.gallery)},
      {name:"Multiple Crystal Chandeliers",description:"Grand runs of Baccarat and Swarovski crystal chandeliers illuminating the ballroom.",images:gi(pools.chandelier)},
      {name:"Polished Hardwood Flooring",description:"Sprung maple and herringbone parquet floors for dancing and formal occasions.",images:gi(pools.library)},
      {name:"Dramatic Wall Treatments",description:"Silk brocade wallcoverings, carved panelling, and painted fresco wall panels.",images:gi(pools.textile)},
      {name:"Built-in Seating Alcoves",description:"Gilded banquettes and alcove seating recessed into the ballroom perimeter walls.",images:gi(pools.living)},
      {name:"Large-Scale Drapes",description:"Hand-sewn silk taffeta and velvet curtains with braided tassels and pelmets.",images:gi(pools.textile)},
      {name:"200+ Guest Capacity Design",description:"Traffic flow, table arrangement, and service corridor planning for formal events.",images:gi(pools.ballroom)},
    ]
  },
  {
    id:"gm-library", name:"Gentleman's Library", description:"Dark panelled rooms steeped in heritage — floor-to-ceiling bookshelves, leather club chairs, and a marble fireplace beneath oil paintings of ancestors.",
    image: pools.library[1], productIds:["eh2","gm3","sh4","am3","light-1-2-0"],
    subcategories:[
      {name:"Dark Wood Paneling",description:"Macassar ebony, wenge, and dark walnut full-height panelled walls and wainscoting.",images:gi(pools.library)},
      {name:"Floor-to-Ceiling Bookshelves",description:"Built-in library walls with brass library ladders and integrated display niches.",images:gi(pools.library)},
      {name:"Leather Furniture",description:"Hand-stitched Chesterfield sofas, club chairs, and wing chairs in aged leather.",images:gi(pools.textile)},
      {name:"Fireplaces with Marble Mantels",description:"Grand marble fireplaces with carved overmantels and antique brass fire accessories.",images:gi(pools.marble)},
      {name:"Antique Desks",description:"Period writing desks in leather-inset mahogany, walnut, and rosewood.",images:gi(pools.library)},
      {name:"Library Ladders",description:"Rolling brass library ladders on custom rail systems for upper shelf access.",images:gi(pools.closet)},
      {name:"Oil Paintings & Artwork",description:"Heritage portraiture, landscape oil paintings, and antique prints lining the walls.",images:gi(pools.gallery)},
      {name:"Warm Lighting Design",description:"Banker's lamps, wall sconces, and fireplace-light ambience for evening reading.",images:gi(pools.chandelier)},
    ]
  },
  {
    id:"gm-parlor", name:"Parlor & Reception Hall", description:"The formal receiving room — architectural columns, grand fireplaces, and multiple conversation groupings beneath crystal chandeliers in a room designed to impress.",
    image: pools.living[2], productIds:["ch4","sg1","mi1","rm1","gm2"],
    subcategories:[
      {name:"Multiple Seating Areas",description:"Orchestrated conversation groupings of sofas, armchairs, and settees in silk and velvet.",images:gi(pools.living)},
      {name:"Architectural Columns",description:"Fluted limestone and marble columns creating interior colonnades and room divisions.",images:gi(pools.marble)},
      {name:"Grand Fireplaces",description:"Monumental marble fireplaces with carved figurative overmantels and grates.",images:gi(pools.foyer)},
      {name:"Crystal Chandeliers",description:"Room-scaled crystal chandeliers with multiple tiers and thousands of hand-cut drops.",images:gi(pools.chandelier)},
      {name:"Marble & Ornate Flooring",description:"Inlaid marble medallions, geometric patterns, and parquet insets across the floor.",images:gi(pools.marble)},
      {name:"Heritage Furniture & Art",description:"Antique period furniture, ancestral portraits, and collector sculptures placed with precision.",images:gi(pools.gallery)},
      {name:"Large Windows with Drapes",description:"Arched and Palladian windows dressed with silk taffeta and velvet drape systems.",images:gi(pools.textile)},
      {name:"Opulent Accessories",description:"Silver candelabra, crystal decanters, and decorative objects on console tables.",images:gi(pools.mirror)},
    ]
  },
  {
    id:"gm-dining", name:"Dining Salon", description:"A formal dining room of palatial proportions — long mahogany tables, crystal candelabra, silk wall panels, and a fireplace with carved marble surround.",
    image: pools.dining[1], productIds:["ch4","eh2","gm2","ht2","rm1"],
    subcategories:[
      {name:"Long Formal Dining Tables",description:"Bespoke mahogany and walnut dining tables extending to seat twenty-four.",images:gi(pools.dining)},
      {name:"Statement Chandeliers",description:"Grand crystal chandeliers positioned above the dining table as the room's centrepiece.",images:gi(pools.chandelier)},
      {name:"Paneled Walls & Wallpaper",description:"Silk-covered boiserie panels, de Gournay hand-painted wallpapers, and painted wood panelling.",images:gi(pools.textile)},
      {name:"Art & Mirrors",description:"Oversized gilt-framed mirrors and large-format oil paintings flanking the dining room.",images:gi(pools.mirror)},
      {name:"Formal Place Settings",description:"Bespoke china, crystal glassware, and silver cutlery arranged for formal occasions.",images:gi(pools.gallery)},
      {name:"Wine Display & Pantry",description:"Integrated butler's pantry and wine cooler systems adjacent to the dining room.",images:gi(pools.wine)},
      {name:"Formal Curtains & Tassels",description:"Floor-to-ceiling silk drapes with hand-braided trimmings and carved pelmets.",images:gi(pools.textile)},
      {name:"Marble Fireplaces",description:"Siena marble fireplaces with gilded overmantels creating warmth in the dining salon.",images:gi(pools.marble)},
    ]
  },
  {
    id:"gm-music", name:"Music Room", description:"A performance hall within the home — a grand piano on a raised stage, audience seating, hand-crafted acoustic panelling, and perfect resonance engineered into every surface.",
    image: pools.music[0], productIds:["ch2","sg3","ht2","am1","gm3"],
    subcategories:[
      {name:"Grand Pianos",description:"Steinway and Bösendorfer concert grands positioned as both instruments and sculptures.",images:gi(pools.music)},
      {name:"Acoustic Ceiling Treatments",description:"Coffered and curved acoustic ceilings with hidden diffuser panels for perfect resonance.",images:gi(pools.theater)},
      {name:"Performance Raised Areas",description:"Raised hardwood performance platforms with adjustable stage lighting systems.",images:gi(pools.ballroom)},
      {name:"Audience Seating",description:"Gilded ballroom chairs and upholstered audience seating in rows or salon groupings.",images:gi(pools.textile)},
      {name:"Sheet Music Storage",description:"Custom cabinetry for score libraries, instrument storage, and recording equipment.",images:gi(pools.library)},
      {name:"Antique Instruments Display",description:"Display niches and wall mounts for heritage instruments as decorative sculptural objects.",images:gi(pools.gallery)},
      {name:"Performance Lighting",description:"Theatrical follow-spots, stage wash, and ambient room lighting for recital events.",images:gi(pools.chandelier)},
      {name:"Oil Paintings & Sculptures",description:"Composer portraits, musical themed sculptures, and heritage artwork for the room.",images:gi(pools.gallery)},
    ]
  },
  {
    id:"gm-gallery", name:"Art Gallery & Exhibition Space", description:"A museum-quality private gallery with neutral walls, track lighting designed to conservation standards, climate control, and rotating exhibition capability.",
    image: pools.gallery[0], productIds:["mi1","sg3","gm1","am1","light-8-1-0"],
    subcategories:[
      {name:"Museum-Quality Track Lighting",description:"Tunable white track lighting at precise angles to eliminate glare and reveal colour.",images:gi(pools.chandelier)},
      {name:"Neutral Gallery Walls",description:"Museum-white and warm-grey walls with perfect texture for artwork presentation.",images:gi(pools.gallery)},
      {name:"Climate Control Systems",description:"Humidity and temperature-controlled environments for artwork preservation.",images:gi(pools.gym)},
      {name:"Custom Gallery Frames",description:"Conservation-grade gilded and natural wood frames to curated specifications.",images:gi(pools.gallery)},
      {name:"Pedestals & Display Systems",description:"Marble and stone plinths for sculptures and three-dimensional works.",images:gi(pools.marble)},
      {name:"Rotating Art Display",description:"Salon-hung arrangement systems for changing the exhibition layout seasonally.",images:gi(pools.gallery)},
      {name:"Marble & Polished Flooring",description:"Honed marble and polished concrete gallery floors for works on paper and canvas.",images:gi(pools.marble)},
      {name:"Security Features",description:"Concealed security systems, UV-filtering glass, and discreet surveillance integration.",images:gi(pools.library)},
    ]
  },
  {
    id:"gm-master", name:"Master Suite", description:"A sovereign private apartment within the mansion — separate sitting room, four-poster canopy bed, marble fireplace, walk-in closets, and an ensuite spa.",
    image: pools.bedroom[3], productIds:["ht3","am3","rm2","light-1-0-2","gm3"],
    subcategories:[
      {name:"Sitting Room/Parlor Areas",description:"Separate parlour rooms within the master suite for private entertaining and relaxation.",images:gi(pools.living)},
      {name:"Four-Poster Canopy Beds",description:"Bespoke carved four-poster beds with silk canopies and heritage textile hangings.",images:gi(pools.bedroom)},
      {name:"Marble Fireplaces",description:"Intimate bedroom fireplaces in white Carrara and Siena marble with brass accessories.",images:gi(pools.marble)},
      {name:"Walk-in Closets",description:"Dressing suites with island units, velvet-lined drawers, and chandelier lighting.",images:gi(pools.closet)},
      {name:"Ensuite Spa Bathrooms",description:"Master ensuite with soaking tub, steam shower, and dual stone vanities.",images:gi(pools.bathroom)},
      {name:"Panoramic Windows & Views",description:"Full-height casement windows overlooking the mansion's grounds and garden vistas.",images:gi(pools.outdoor)},
      {name:"Heritage Textiles",description:"Antique tapestries, hand-embroidered silks, and historic textile reproductions.",images:gi(pools.textile)},
      {name:"Reading Nooks",description:"Window-seat alcoves with built-in bookshelves and tufted cushioning.",images:gi(pools.library)},
    ]
  },
  {
    id:"gm-guest", name:"Guest Wing — Multiple Suites", description:"A private guest wing with individually designed suites, each with ensuite bathrooms, separate entrances, and distinct character to welcome distinguished guests.",
    image: pools.bedroom[5], productIds:["ht3","rm3","sh3","light-3-0-0","am2"],
    subcategories:[
      {name:"Individual Ensuite Bathrooms",description:"Distinct ensuite designs per suite with bespoke stone selections and fixtures.",images:gi(pools.bathroom)},
      {name:"Separate Seating Areas",description:"In-room sitting areas with armchairs, writing desks, and guest amenities.",images:gi(pools.living)},
      {name:"Separate Wing Entrances",description:"Discreet guest wing entrances with covered porticos and private stair access.",images:gi(pools.foyer)},
      {name:"Coordinated Distinct Designs",description:"Each suite with its own colour story and design character within the house aesthetic.",images:gi(pools.bedroom)},
      {name:"Premium Linens & Furnishings",description:"Hotel-grade mattresses, five-star bedding, and curated in-room accessories.",images:gi(pools.textile)},
      {name:"Multiple Bed Sizes",description:"King, queen, and twin configurations available across the guest wing.",images:gi(pools.bedroom)},
      {name:"Individual Climate Control",description:"Suite-by-suite climate control systems for guest comfort and privacy.",images:gi(pools.gym)},
      {name:"Doorbell & Call Systems",description:"Discrete butler call systems and smart room technology for guest services.",images:gi(pools.library)},
    ]
  },
  {
    id:"gm-conservatory", name:"Conservatory", description:"A glass-roofed botanical sanctuary where the mansion meets the garden — lush tropical plantings, stone fountains, and comfortable seating in a climate-controlled glass pavilion.",
    image: pools.outdoor[2], productIds:["hct4","rm3","sh3","light-3-1-0","ds3"],
    subcategories:[
      {name:"Glass Ceiling & Walls",description:"Cast-iron and steel Victorian-style conservatory structures with hand-rolled glass.",images:gi(pools.outdoor)},
      {name:"Lush Plant Displays",description:"Rare palms, orchid collections, and tropical specimen plants in ornate planters.",images:gi(pools.outdoor)},
      {name:"Stone & Marble Flooring",description:"Aged limestone and terracotta tiles for the conservatory garden floor.",images:gi(pools.marble)},
      {name:"Comfortable Seating",description:"Wicker and rattan conversation sets with weather-resistant cushioning in botanical prints.",images:gi(pools.living)},
      {name:"Water Features & Fountains",description:"Cast-stone tiered fountains and glazed ceramic water features as focal points.",images:gi(pools.outdoor)},
      {name:"Tropical & Botanical Themes",description:"Fern walls, moss panels, and curated botanical art integrating nature into the space.",images:gi(pools.gallery)},
      {name:"Natural Light Optimization",description:"Retractable shading, diffusing glass types, and ventilation skylights.",images:gi(pools.outdoor)},
      {name:"Temperature Control",description:"Geothermal heating, misting systems, and automated ventilation for plant health.",images:gi(pools.gym)},
    ]
  },
  {
    id:"gm-wine", name:"Wine Cellar & Tasting Room", description:"A connoisseur's cellar with climate-controlled racking for five thousand bottles, a mahogany tasting table, and lighting designed to reveal a wine's true colour.",
    image: pools.wine[0], productIds:["ds2","rm3","gm2","sh2","light-7-1-0"],
    subcategories:[
      {name:"Climate-Controlled Storage",description:"Precision temperature and humidity systems for long-term wine preservation.",images:gi(pools.wine)},
      {name:"Custom Wine Racking",description:"Bespoke mahogany, wrought iron, and stone wine racks designed to exact bottle counts.",images:gi(pools.library)},
      {name:"Tasting Counters & Bars",description:"Marble-top tasting islands with integrated decanters and glassware storage.",images:gi(pools.bar)},
      {name:"Wine Tasting Seating",description:"Bar stools and tasting chairs in cognac leather and brass detailing.",images:gi(pools.textile)},
      {name:"Appreciation Lighting",description:"CRI 95+ lighting at precise angles to reveal wine colour and label detail.",images:gi(pools.chandelier)},
      {name:"Humidity Control Systems",description:"Ultrasonic humidifiers and dehumidifiers maintaining optimal cellar atmosphere.",images:gi(pools.gym)},
      {name:"Catalog Display",description:"Bespoke cabinet systems for wine books, tasting notes, and provenance records.",images:gi(pools.library)},
      {name:"Decorative Bottles",description:"Statement magnums and jeroboams displayed as sculptural objects in the cellar.",images:gi(pools.wine)},
    ]
  },
  {
    id:"gm-game", name:"Game Room & Billiards", description:"A private leisure room centred on a full-size billiards table, card tables, and a bar counter — designed for informal entertaining with warm dimmable lighting.",
    image: pools.bar[2], productIds:["eh3","sh2","gm3","light-7-0-0","ht3"],
    subcategories:[
      {name:"Billiards Table Setup",description:"Full-size and oversized billiards tables with slate beds and custom baize cloth.",images:gi(pools.library)},
      {name:"Game Seating Areas",description:"Club chairs, gaming chairs, and banquettes for spectators and card table players.",images:gi(pools.bar)},
      {name:"Bar Counters",description:"Built-in bars with stone tops, brass fixtures, and illuminated bottle displays.",images:gi(pools.bar)},
      {name:"Card Table Areas",description:"Dedicated felt-top card tables with surrounding leather seating for private games.",images:gi(pools.library)},
      {name:"Dart Board Walls",description:"Feature wall panels with integrated dart equipment and scoring display systems.",images:gi(pools.gallery)},
      {name:"Gaming Equipment Display",description:"Display cases for trophies, vintage gaming equipment, and memorabilia.",images:gi(pools.gallery)},
      {name:"Warm Dimmable Lighting",description:"Pool table pendants, cove lighting, and warm-tone dimmer systems for atmosphere.",images:gi(pools.chandelier)},
      {name:"Sound Systems",description:"Integrated ceiling speakers and vinyl/streaming systems for the game room.",images:gi(pools.theater)},
    ]
  },
];

// --- Penthouses Segments ---
const penthouseSegments: ServiceSegment[] = [
  {
    id:"ph-foyer", name:"Entrance Foyer", description:"A sky-high first impression — private elevator entries opening to floor-to-ceiling city views, minimalist art, and high-gloss stone floors that reflect the skyline.",
    image: pools.cityview[0], productIds:["ch1","rm2","gm3","am3","light-6-0-0"],
    subcategories:[
      {name:"Floor-to-Ceiling Windows",description:"Panoramic glazing framing the city skyline as art in the penthouse foyer.",images:gi(pools.cityview)},
      {name:"City View Showcases",description:"Interior layouts designed to maximise the visual impact of high-rise views.",images:gi(pools.cityview)},
      {name:"Modern Sculptural Lighting",description:"Contemporary pendant and installation lighting as statement art objects.",images:gi(pools.chandelier)},
      {name:"Minimalist or Contemporary Art",description:"Abstract canvases, sculptural installations, and photography in clean white spaces.",images:gi(pools.gallery)},
      {name:"High-Gloss & Polished Floors",description:"Polished concrete, large-format porcelain, and honed marble in minimal palettes.",images:gi(pools.marble)},
      {name:"Statement Mirrors",description:"Oversized and frameless mirrors amplifying city views and natural light.",images:gi(pools.mirror)},
      {name:"Private Elevator Entry",description:"Bespoke lift cabins with smoked glass, brushed steel, and stone flooring.",images:gi(pools.foyer)},
      {name:"Tech-Integrated Entry",description:"Smart home panels, biometric entry, and automated environmental controls.",images:gi(pools.library)},
    ]
  },
  {
    id:"ph-living", name:"Living Room", description:"Open-plan sky pavilions with floor-to-ceiling glass on three sides, sculptural contemporary furniture, and abstract installations above the city.",
    image: pools.cityview[1], productIds:["rm2","gm3","ds1","light-6-2-0","am4"],
    subcategories:[
      {name:"Floor-to-Ceiling Glass Walls",description:"Structural glass curtain walls delivering uninterrupted skyline panoramas.",images:gi(pools.cityview)},
      {name:"Panoramic Skyline Views",description:"Interior arrangements optimised to frame and celebrate the surrounding cityscape.",images:gi(pools.cityview)},
      {name:"Minimalist Seating",description:"Modular sofas, low-profile daybeds, and custom pieces in neutral luxury fabrics.",images:gi(pools.living)},
      {name:"Statement Modern Lighting",description:"Artist-made chandeliers, sculptural pendants, and architectural LED installations.",images:gi(pools.chandelier)},
      {name:"Abstract Art Installations",description:"Site-specific art commissions and large-format abstract photography collections.",images:gi(pools.gallery)},
      {name:"Built-in Entertainment",description:"Recessed media walls, motorised television systems, and acoustic architecture.",images:gi(pools.theater)},
      {name:"Open Floor Plans",description:"Flowing open-plan layouts connecting living, dining, and kitchen as one visual field.",images:gi(pools.living)},
      {name:"Bold Accent Palettes",description:"Jewel-toned upholstery, lacquered cabinetry, and statement rugs as colour punctuation.",images:gi(pools.textile)},
    ]
  },
  {
    id:"ph-kitchen", name:"Kitchen", description:"Architect-designed kitchens integrated seamlessly into the penthouse open plan — waterfall stone islands, luxury appliances, and city views from every prep position.",
    image: pools.kitchen[0], productIds:["rm2","sh2","ds1","light-2-0-0","eh3"],
    subcategories:[
      {name:"Luxury Appliances",description:"Gaggenau, Miele, and Subzero appliances fully integrated into bespoke cabinetry.",images:gi(pools.kitchen)},
      {name:"Waterfall Islands",description:"Dramatic stone islands with waterfall edges in Calacatta Gold and Paonazzo marble.",images:gi(pools.kitchen)},
      {name:"Marble & Quartz Countertops",description:"Engineered quartz and natural stone work surfaces in bold vein patterns.",images:gi(pools.marble)},
      {name:"Open Shelving Display",description:"Floating shelves in brushed steel and travertine for curated ceramics and glassware.",images:gi(pools.closet)},
      {name:"Hidden Ventilation",description:"Ceiling-integrated and downdraft ventilation systems invisible to the eye.",images:gi(pools.kitchen)},
      {name:"Integrated Wine/Beverage",description:"Under-counter wine climate zones and beverage drawers built into the island.",images:gi(pools.wine)},
      {name:"Smart Appliance Controls",description:"Touch-screen and app-based control of all kitchen appliances from a single interface.",images:gi(pools.library)},
      {name:"Island Pendant Fixtures",description:"Sculptural glass and metal pendants hovering above the kitchen island.",images:gi(pools.chandelier)},
    ]
  },
  {
    id:"ph-dining", name:"Dining", description:"Sky-high dining rooms with glass tables, modern designer chairs, and a city panorama that transforms every meal into a theatrical event.",
    image: pools.dining[2], productIds:["ch1","rm2","gm3","am4","light-1-2-0"],
    subcategories:[
      {name:"Glass Dining Tables",description:"Structural glass and stone dining tables with architectural bases in steel and brass.",images:gi(pools.dining)},
      {name:"Modern Contemporary Designs",description:"Designer dining chairs and tables from Cassina, B&B Italia, and bespoke commissions.",images:gi(pools.living)},
      {name:"Modern Chandeliers",description:"Contemporary pendant clusters and sculptural chandeliers above the dining area.",images:gi(pools.chandelier)},
      {name:"Artwork & Skyline Views",description:"Large canvases and skyline panoramas as the dining backdrop.",images:gi(pools.cityview)},
      {name:"Custom Upholstered Chairs",description:"Contemporary dining chairs in bouclé, leather, and bespoke fabric collections.",images:gi(pools.textile)},
      {name:"Wine/Beverage Display",description:"Floating wine racks, temperature cabinets, and bar units integrated into the dining zone.",images:gi(pools.wine)},
      {name:"Seamless Terrace Connection",description:"Bi-fold and pivot doors connecting dining to an outdoor terrace for alfresco service.",images:gi(pools.outdoor)},
      {name:"Minimalist Decor",description:"Sculptural centrepieces, curated tableware, and restraint in decorative accessories.",images:gi(pools.gallery)},
    ]
  },
  {
    id:"ph-bedroom", name:"Master Bedroom Sanctuary", description:"A floating bedroom sanctuary with panoramic window beds, neutral luxury palettes, and spa-quality ensuites opening to city or waterfront views.",
    image: pools.bedroom[2], productIds:["ht3","am3","rm2","light-1-0-2","gm3"],
    subcategories:[
      {name:"Panoramic Window Beds",description:"Beds positioned to wake with the city or ocean as the first and last view each day.",images:gi(pools.cityview)},
      {name:"Neutral Luxury Palettes",description:"Cashmere, ivory, and taupe palettes layered with texture across surfaces.",images:gi(pools.bedroom)},
      {name:"Modern Pendant Lighting",description:"Blown glass and brushed metal pendants flanking the bed as bedside lighting.",images:gi(pools.chandelier)},
      {name:"Upholstered Headboards",description:"Floor-to-ceiling fabric headboards in boucle, linen, and cashmere for the master.",images:gi(pools.textile)},
      {name:"Minimalist Furniture",description:"Floating bedside units, low-profile dressers, and clean-line wardrobes.",images:gi(pools.bedroom)},
      {name:"Spa-Quality Ensuites",description:"En-suite bathrooms with soaking tubs, rainfall showers, and heated stone floors.",images:gi(pools.bathroom)},
      {name:"Area Rugs & Textiles",description:"Hand-knotted rugs, cashmere throws, and tactile layer bedding in the suite.",images:gi(pools.textile)},
      {name:"Personal Art Collections",description:"Curated photography, abstract prints, and sculptural objects chosen for the bedroom.",images:gi(pools.gallery)},
    ]
  },
  {
    id:"ph-bathroom", name:"Luxury Ensuite Bathroom", description:"Sky-level spa bathrooms with modern freestanding tubs framing city views, double rainfall showers, high-tech mirrors, and seamless stone surfaces.",
    image: pools.bathroom[1], productIds:["ds3","sh3","rm2","gm3","light-3-0-0"],
    subcategories:[
      {name:"Modern Freestanding Tubs",description:"Contemporary stone-resin tubs positioned against floor-to-ceiling glazing.",images:gi(pools.bathroom)},
      {name:"Rainfall Shower Systems",description:"Overhead and body-spray rainfall systems with digital temperature control.",images:gi(pools.bathroom)},
      {name:"Dual Vanities",description:"Floating stone vanities with vessel sinks and custom brushed-metal fixtures.",images:gi(pools.marble)},
      {name:"High-Tech Mirrors",description:"Backlit smart mirrors with integrated displays, demisters, and mood lighting.",images:gi(pools.mirror)},
      {name:"Heated Floors",description:"Electric and hydronic underfloor heating with programmable smart controls.",images:gi(pools.marble)},
      {name:"Marble & Stone Surfaces",description:"Large-format Bianco and Arabescato marble through floors, walls, and ceilings.",images:gi(pools.marble)},
      {name:"Sauna & Steam Showers",description:"Glass-enclosed dry saunas and steam cabinets integrated into the ensuite.",images:gi(pools.gym)},
      {name:"Luxury Bath Accessories",description:"Aesop, Hermès, and bespoke accessory collections on stone vanity trays.",images:gi(pools.closet)},
    ]
  },
  {
    id:"ph-office", name:"Home Office & Study", description:"Sky-view home offices designed for executives — ergonomic seating, integrated technology, soundproofing, and a view that inspires clarity.",
    image: pools.library[2], productIds:["eh2","gm3","sh4","light-1-2-0","am4"],
    subcategories:[
      {name:"Skyline View Desks",description:"Bespoke desks positioned flush against the penthouse's panoramic glazing.",images:gi(pools.cityview)},
      {name:"Ergonomic Seating",description:"Herman Miller, Humanscale, and bespoke executive chairs for extended work sessions.",images:gi(pools.library)},
      {name:"Built-in Shelving & Storage",description:"Integrated shelving, filing, and display storage in a clean, architectural language.",images:gi(pools.closet)},
      {name:"Modern Task Lighting",description:"Articulated task lamps, ceiling-wash LED, and circadian-rhythm lighting systems.",images:gi(pools.chandelier)},
      {name:"Video Conference Setup",description:"Background lighting, acoustic panels, and integrated camera systems for remote work.",images:gi(pools.theater)},
      {name:"Soundproof Construction",description:"Acoustic glass panels, floating floor systems, and wall treatments for silent focus.",images:gi(pools.theater)},
      {name:"Minimalist Decor",description:"Curated objects, single statement artwork, and clean surfaces for mental clarity.",images:gi(pools.gallery)},
      {name:"Smart Storage Solutions",description:"Pull-out printer drawers, cable management, and touch-open hidden storage.",images:gi(pools.closet)},
    ]
  },
  {
    id:"ph-theater", name:"Home Theater & Entertainment", description:"A penthouse cinema with tiered recliners, concealed projectors, atmospheric lighting, and an integrated beverage bar — all in a dark, enveloping acoustic environment.",
    image: pools.theater[0], productIds:["ht1","light-4-0-0","eh3","ds1"],
    subcategories:[
      {name:"Tiered Seating Recliners",description:"Electric power recliners in leather and bouclé on a gently raked timber platform.",images:gi(pools.theater)},
      {name:"Hidden Projectors",description:"Ceiling-recess laser projectors on motorised lifts with 150-inch acoustic screens.",images:gi(pools.theater)},
      {name:"Acoustic Soundproofing",description:"Decoupled walls, resilient ceiling mounts, and mass-loaded vinyl for cinema isolation.",images:gi(pools.theater)},
      {name:"Subtle Lighting Design",description:"Aisle lights, star-effect ceiling, and Lutron dimmable scenes for film atmosphere.",images:gi(pools.chandelier)},
      {name:"Beverage Bar Setup",description:"Integrated cocktail bar, beverage fridges, and popcorn station within the cinema.",images:gi(pools.bar)},
      {name:"App-Based Controls",description:"Single-app control of projection, sound, lighting, and climate from the seat.",images:gi(pools.library)},
      {name:"Dark Color Palettes",description:"Deep navy, charcoal, and black material selections throughout the cinema space.",images:gi(pools.theater)},
      {name:"Premium Materials",description:"Acoustic fabric walls, leather seating, and walnut trim in a theatrical palette.",images:gi(pools.textile)},
    ]
  },
  {
    id:"ph-gym", name:"Fitness & Wellness", description:"A high-altitude wellness facility with floor-to-ceiling mirrors, premium equipment facing the skyline, and spa recovery rooms for a complete wellbeing routine.",
    image: pools.gym[0], productIds:["light-4-2-0","ds3","sh3","rm2"],
    subcategories:[
      {name:"State-of-the-Art Equipment",description:"Technogym Excite and Artis equipment configured against the skyline panorama.",images:gi(pools.gym)},
      {name:"Mirrored Walls & LED",description:"Full-wall mirrors with LED strip lighting and smart-dim controls for training.",images:gi(pools.gym)},
      {name:"Yoga & Meditation Space",description:"A dedicated quiet zone with natural materials, mood lighting, and views of the city.",images:gi(pools.outdoor)},
      {name:"Sauna & Steam Rooms",description:"Compact glass-walled saunas and steam rooms integrated into the gym suite.",images:gi(pools.bathroom)},
      {name:"Massage Areas",description:"Private treatment areas with professional hydraulic tables and soft lighting.",images:gi(pools.bathroom)},
      {name:"Natural Light Optimization",description:"Floor-to-ceiling glazing maximising natural light for the fitness environment.",images:gi(pools.cityview)},
      {name:"Ventilation Systems",description:"High-capacity air exchange with HEPA filtration and climate control for exercise.",images:gi(pools.gym)},
      {name:"Motivational Elements",description:"Curated photography, typographic installations, and skyline art for focus.",images:gi(pools.gallery)},
    ]
  },
  {
    id:"ph-terrace", name:"Outdoor Terrace & Lounge", description:"A sky terrace offering panoramic city and water views — luxury weather-resistant furnishings, an outdoor kitchen, vertical gardens, and fire features for year-round outdoor living.",
    image: pools.outdoor[0], productIds:["hct4","light-8-0-0","sh1","rm3","ds3"],
    subcategories:[
      {name:"Panoramic City/Water Views",description:"Terrace arrangements optimised for 270–360 degree skyline and waterfront views.",images:gi(pools.cityview)},
      {name:"Weather-Resistant Furniture",description:"Dedon, Gandia Blasco, and Gloster seating in marine-grade fabrics and teak.",images:gi(pools.outdoor)},
      {name:"Vertical Gardens & Planters",description:"Living walls, planter boxes, and espaliered trees creating privacy and greenery.",images:gi(pools.outdoor)},
      {name:"Outdoor Climate Systems",description:"Infrared heating panels, misting systems, and glass wind screens for year-round use.",images:gi(pools.gym)},
      {name:"LED Mood Lighting",description:"Addressable LED strips, solar-powered path lights, and candle lanterns for evenings.",images:gi(pools.chandelier)},
      {name:"Outdoor Kitchen/Bar",description:"Stone-top outdoor kitchens with BBQ, pizza oven, and bar counter overlooking the view.",images:gi(pools.bar)},
      {name:"Retractable Shading",description:"Motorised awnings, louvre pergolas, and custom shade sails for sun control.",images:gi(pools.outdoor)},
      {name:"Fire Features",description:"Bioethanol fire tables, built-in fire pits, and flue-less fireplaces for outdoor warmth.",images:gi(pools.outdoor)},
    ]
  },
];

export const marbleHierarchy = [
  { title: "Italian Whites", subcategories: ["Calacatta", "Statuario", "Carrara"] },
  { title: "Dark Exotics", subcategories: ["Nero Marquina", "Portoro", "Black Gold"] },
  { title: "Colored & Veined", subcategories: ["Verde Alpi", "Rosso Levanto", "Breccia"] }
];

export const mosaicHierarchy = [
  { title: "Pietra Dura", subcategories: ["Florentine", "Floral", "Geometric"] },
  { title: "Zellige", subcategories: ["Moroccan", "Star", "Hexagon"] },
  { title: "Glass & Shell", subcategories: ["Byzantine Glass", "Mother of Pearl", "Gold Leaf"] }
];

export const glassHierarchy = [
  { title: "Gothic Tracery", subcategories: ["Rose Window", "Lancet", "Cathedral"] },
  { title: "Art Nouveau", subcategories: ["Floral", "Tiffany Style", "Leaded"] },
  { title: "Lattices", subcategories: ["Mughal Jali", "Islamic Geometric", "Modernist"] }
];

export const woodHierarchy = [
  { title: "African Timbers", subcategories: ["Wenge", "Zebrawood", "Mahogany"] },
  { title: "South American", subcategories: ["Rosewood", "Purpleheart", "Bocote"] },
  { title: "Asian Exotics", subcategories: ["Teak", "Macassar Ebony", "Bamboo"] }
];

export const metalHierarchy = [
  { title: "Leaf & Gilding", subcategories: ["24K Gold Leaf", "Silver Leaf", "Copper"] },
  { title: "Brass & Bronze", subcategories: ["Repoussé Brass", "Patinated Bronze", "Oxidised"] },
  { title: "Architectural", subcategories: ["Cast Iron", "Brushed Steel", "Wrought Iron"] }
];

export const textileHierarchy = [
  { title: "Silks & Brocades", subcategories: ["Kanchipuram", "Damask", "Ikat"] },
  { title: "Tapestries", subcategories: ["Aubusson", "Gobelin", "Flemish"] },
  { title: "Rugs", subcategories: ["Hand-Knotted", "Persian", "Modern Wool"] }
];

export const stoneHierarchy = [
  { title: "Translucent", subcategories: ["Backlit Onyx", "Alabaster", "Quartz"] },
  { title: "Semi-Precious", subcategories: ["Lapis Lazuli", "Malachite", "Amethyst"] },
  { title: "Earthy", subcategories: ["Travertine", "Limestone", "Sandstone"] }
];

export const hardwareHierarchy = [
  { title: "Door Furniture", subcategories: ["Lever Handles", "Knockers", "Hinges"] },
  { title: "Cabinetry", subcategories: ["Pulls", "Knobs", "Backplates"] },
  { title: "Bathroom", subcategories: ["Faucets", "Showerheads", "Towel Bars"] }
];

export const mirrorHierarchy = [
  { title: "Antiqued", subcategories: ["Foxed", "Mercury Glass", "Distressed"] },
  { title: "Decorative", subcategories: ["Convex", "Venetian Elaborate", "Etched"] },
  { title: "Modern", subcategories: ["Smoked", "Tinted", "Frameless"] }
];

export const tileHierarchy = [
  { title: "Cement & Clay", subcategories: ["Encaustic", "Terracotta", "Saltillo"] },
  { title: "Painted Ceramic", subcategories: ["Talavera", "Iznik", "Delft"] },
  { title: "Porcelain", subcategories: ["Large Format", "Textured", "Wood-Look"] }
];

const generateProducts = (hierarchy: any[], categoryTitle: string, baseId: string, imagePool: string[], basePrice: number): Product[] => {
  return hierarchy.flatMap((mainCat, i) => 
    mainCat.subcategories.flatMap((sub: string, j: number) => 
      Array.from({ length: 15 }).map((_, k) => ({
        id: `${baseId}-${i}-${j}-${k}`,
        name: `${sub} Premium ${categoryTitle.split(" ")[0]} ${String(k + 1).padStart(2, '0')}`,
        description: `Exquisite ${sub.toLowerCase()} craftsmanship for sophisticated spaces. Features high-end materials and finish.`,
        price: basePrice + (i * 2500) + (j * 1500) + (k * 450),
        image: imagePool[(i + j + k) % imagePool.length],
        category: categoryTitle,
        subCategory: sub,
        parentCategory: mainCat.title
      }))
    )
  );
};

export const lightingHierarchy = [
  {
    title: "Chandeliers",
    subcategories: ["Classic", "Crystal", "Modern", "Large Feature"]
  },
  {
    title: "Pendant Lights",
    subcategories: ["Single", "Cluster", "Linear"]
  },
  {
    title: "Ceiling Lights",
    subcategories: ["Flush Mount", "Semi Flush", "Designer"]
  },
  {
    title: "Wall Lights",
    subcategories: ["Sconces", "Accent Wall"]
  },
  {
    title: "Architectural Lighting",
    subcategories: ["Cove", "Recessed", "Linear LED"]
  },
  {
    title: "Decorative Feature Lighting",
    subcategories: ["Artistic", "Custom Installations"]
  },
  {
    title: "Modern LED Lighting",
    subcategories: ["Ring", "Geometric", "Contemporary"]
  },
  {
    title: "Hospitality Commercial",
    subcategories: ["Hotels", "Restaurants", "Retail"]
  },
  {
    title: "Outdoor Special Installations",
    subcategories: ["Architectural", "Event Lighting"]
  }
];

const generatedLightingProducts: Product[] = lightingHierarchy.flatMap((mainCat, i) => 
  mainCat.subcategories.flatMap((sub, j) => 
    Array.from({ length: 20 }).map((_, k) => ({
      id: `light-${i}-${j}-${k}`,
      name: `${sub} Premium Fixture ${String(k + 1).padStart(2, '0')}`,
      description: `Exquisite ${sub.toLowerCase()} lighting design for sophisticated spaces. Features precision craftsmanship and high-end materials.`,
      price: 15000 + (i * 1000) + (j * 500) + (k * 250),
      image: lightingImages[(i + j + k) % lightingImages.length],
      category: "Chandeliers",
      subCategory: sub,
      parentCategory: mainCat.title
    }))
  )
);

const categories = [
  {
    number: "01",
    icon: "🕯",
    title: "Chandeliers",
    desc: "Cascading crystal, hand-blown Murano glass, and antique brass — light as sculpture.",
    tags: ["Crystal", "Murano Glass", "Wrought Iron", "Art Deco", "Empire", "Rococo"],
    image: "https://images.unsplash.com/photo-1763688654785-d3c321eb2bbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "02",
    icon: "🪨",
    title: "Rare Marbles",
    desc: "Quarried from the world's most coveted geological wonders — raw, eternal, unmatched.",
    tags: ["Calacatta", "Statuario", "Nero Marquina", "Breccia", "Verde Alpi", "Onyx"],
    image: "https://images.unsplash.com/photo-1694378061101-bf38a2fcc596?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "03",
    icon: "🏺",
    title: "Mosaic & Inlay Art",
    desc: "Millennia-old traditions of pietra dura, Zellige, and Roman mosaic revived for modern interiors.",
    tags: ["Pietra Dura", "Zellige Moroccan", "Byzantine", "Florentine Scagliola", "Mother of Pearl"],
    image: "https://images.unsplash.com/photo-1762380371817-04ec7f348923?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "04",
    icon: "🪟",
    title: "Stained Glass & Lattices",
    desc: "Jali screens, Gothic tracery, and Art Nouveau panels — translucent stories told in light.",
    tags: ["Mughal Jali", "Gothic Lead", "Tiffany Style", "Mashrabiya", "Arabesque"],
    image: "https://images.unsplash.com/photo-1583524547940-f63d80daca69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "05",
    icon: "🌿",
    title: "Exotic Hardwoods",
    desc: "Sustainably sourced rare timbers — ebony, zebrawood, wenge — for panelling and flooring.",
    tags: ["Macassar Ebony", "Zebrawood", "Wenge", "Rosewood", "Amboyna Burl"],
    image: "https://images.unsplash.com/photo-1724918108497-160360dbedfe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "06",
    icon: "✦",
    title: "Gilded & Metalwork",
    desc: "Gold leaf, repoussé brass, and patinated bronze surfaces that command reverence.",
    tags: ["22K Gold Leaf", "Repoussé Brass", "Oxidised Bronze", "Silver Leaf", "Champlevé"],
    image: "https://images.unsplash.com/photo-1773363187241-f34288b69bfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "07",
    icon: "🧵",
    title: "Heritage Textiles",
    desc: "Hand-loomed silks, Aubusson tapestries, and brocades woven in centuries-old traditions.",
    tags: ["Kanchipuram Silk", "Aubusson Tapestry", "Venetian Damask", "Ikat", "Suzani"],
    image: "https://images.unsplash.com/photo-1771098206750-6be5aef4f503?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "08",
    icon: "🏛",
    title: "Decorative Stone & Onyx",
    desc: "Backlit onyx panels, lapis lazuli insets, and travertine surfaces with otherworldly depth.",
    tags: ["Honey Onyx", "Lapis Lazuli", "Travertine", "Alabaster", "Quartzite", "Malachite"],
    image: "https://images.unsplash.com/photo-1636444149943-9286e3229878?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "09",
    icon: "💎",
    title: "Statement Hardware",
    desc: "Door handles, cabinet pulls, and fixtures as jewellery — hand-cast, hand-finished.",
    tags: ["Antique Brass", "Unlacquered Brass", "Polished Nickel", "Burnished Gold", "Gun Metal"],
    image: "https://images.unsplash.com/photo-1760085160766-ed473efe941e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "10",
    icon: "🪞",
    title: "Antique Mirrors & Glass",
    desc: "Mercury glass, foxed mirrors, and hand-silvered Venetian panels that age with grace.",
    tags: ["Mercury Glass", "Foxed Venetian", "Antiqued Bronze", "Smoked Glass", "Convex"],
    image: "https://images.unsplash.com/photo-1701687124531-c51989741387?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "11",
    icon: "🌊",
    title: "Handcrafted Tiles",
    desc: "Encaustic cement, hand-painted Talavera, and terra cotta from ancient Mediterranean kilns.",
    tags: ["Encaustic Cement", "Talavera", "Iznik", "Delft", "Terracotta", "Hispano-Moresque"],
    image: "https://images.unsplash.com/photo-1771308355129-4a0a93b055e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  }
];

const products: Product[] = [
  ...generatedLightingProducts,
  ...generateProducts(marbleHierarchy, "Rare Marbles", "rm-gen", pools.marble, 15000),
  ...generateProducts(mosaicHierarchy, "Mosaic & Inlay Art", "mi-gen", pools.marble, 8000),
  ...generateProducts(glassHierarchy, "Stained Glass & Lattices", "sg-gen", pools.foyer, 12000),
  ...generateProducts(woodHierarchy, "Exotic Hardwoods", "eh-gen", pools.library, 9000),
  ...generateProducts(metalHierarchy, "Gilded & Metalwork", "gm-gen", pools.chandelier, 25000),
  ...generateProducts(textileHierarchy, "Heritage Textiles", "ht-gen", pools.textile, 5000),
  ...generateProducts(stoneHierarchy, "Decorative Stone & Onyx", "ds-gen", pools.marble, 18000),
  ...generateProducts(hardwareHierarchy, "Statement Hardware", "sh-gen", pools.kitchen, 1200),
  ...generateProducts(mirrorHierarchy, "Antique Mirrors & Glass", "am-gen", pools.mirror, 6000),
  ...generateProducts(tileHierarchy, "Handcrafted Tiles", "hct-gen", pools.bathroom, 2000),
  // Original Chandeliers (retained for backward compatibility with Service Requirements)
  { id: "ch1", name: "Versailles Crystal Chandelier", description: "Hand-cut Bohemian crystal with 24k gold plating, 48 lights", price: 145000, image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Chandeliers", parentCategory: "Chandeliers", subCategory: "Crystal" },
  { id: "ch2", name: "Murano Glass Teardrop", description: "Venetian mouth-blown glass in amber and gold tones", price: 89500, image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Chandeliers", parentCategory: "Chandeliers", subCategory: "Classic" },
  { id: "ch3", name: "Art Deco Empire Fixture", description: "Bronze and frosted glass, inspired by 1920s Paris", price: 67000, image: "https://images.unsplash.com/photo-1566302653346-a05d94ce1e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Chandeliers", parentCategory: "Chandeliers", subCategory: "Modern" },
  { id: "ch4", name: "Rococo Cascading Masterpiece", description: "Gilded bronze with over 200 hand-placed crystals", price: 198000, image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Chandeliers", parentCategory: "Chandeliers", subCategory: "Large Feature" },

  // Rare Marbles
  { id: "rm1", name: "Calacatta Oro Slab", description: "Italian white marble with bold gold veining, 3m × 1.5m", price: 42000, image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Rare Marbles" },
  { id: "rm2", name: "Statuario Venato Block", description: "Premium grade with delicate grey veins, 2.8m × 1.4m", price: 38500, image: "https://images.unsplash.com/photo-1588282578991-6f5c6b3ff462?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Rare Marbles" },
  { id: "rm3", name: "Nero Marquina Tiles", description: "Spanish black marble with white calcite veining, set of 20", price: 15600, image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Rare Marbles" },
  { id: "rm4", name: "Verde Alpi Vanity Top", description: "Rare green Italian marble with dramatic patterns", price: 28000, image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Rare Marbles" },

  // Mosaic & Inlay Art
  { id: "mi1", name: "Pietra Dura Medallion", description: "Florentine stone inlay with lapis and malachite, 90cm diameter", price: 52000, image: "https://images.unsplash.com/photo-1582582621959-48d27397dc69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Mosaic & Inlay Art" },
  { id: "mi2", name: "Zellige Moroccan Panel", description: "Hand-cut ceramic tiles in cobalt and turquoise, 2m × 2m", price: 18500, image: "https://images.unsplash.com/photo-1604871000636-074fa5117945?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Mosaic & Inlay Art" },
  { id: "mi3", name: "Byzantine Gold Mosaic", description: "Glass tesserae with 23k gold leaf backing, 1.5m × 1m", price: 75000, image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Mosaic & Inlay Art" },
  { id: "mi4", name: "Mother of Pearl Inlay Table", description: "Syrian walnut with intricate shell patterns", price: 34000, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Mosaic & Inlay Art" },

  // Stained Glass & Lattices
  { id: "sg1", name: "Gothic Rose Window", description: "Lead-lined cathedral glass with ruby and sapphire hues, 2m diameter", price: 95000, image: "https://images.unsplash.com/photo-1523279922958-d8a0e596ae88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Stained Glass & Lattices" },
  { id: "sg2", name: "Mughal Jali Screen", description: "Carved white marble lattice with geometric patterns", price: 68000, image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Stained Glass & Lattices" },
  { id: "sg3", name: "Tiffany Wisteria Panel", description: "Hand-cut opalescent glass in Art Nouveau style", price: 125000, image: "https://images.unsplash.com/photo-1541140134513-85a161dc4a00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Stained Glass & Lattices" },
  { id: "sg4", name: "Mashrabiya Cedar Partition", description: "Egyptian turned wood screen with intricate joinery", price: 42000, image: "https://images.unsplash.com/photo-1545241047-6963e35abb47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Stained Glass & Lattices" },

  // Exotic Hardwoods
  { id: "eh1", name: "Macassar Ebony Planks", description: "Indonesian striped ebony for flooring, 20 sq meters", price: 48000, image: "https://images.unsplash.com/photo-1606744888344-493238951221?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Exotic Hardwoods" },
  { id: "eh2", name: "Zebrawood Wall Paneling", description: "West African timber with dramatic grain, 15 panels", price: 36500, image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Exotic Hardwoods" },
  { id: "eh3", name: "Wenge Coffee Table", description: "Solid dark wenge with live edge, 2.4m × 1.1m", price: 28000, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Exotic Hardwoods" },
  { id: "eh4", name: "Rosewood Burl Veneer", description: "Brazilian rosewood with exceptional figuring, 10 sheets", price: 52000, image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Exotic Hardwoods" },

  // Gilded & Metalwork
  { id: "gm1", name: "24K Gold Leaf Ceiling Kit", description: "Italian gold leaf with sizing and adhesive, covers 25 sq meters", price: 85000, image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Gilded & Metalwork" },
  { id: "gm2", name: "Repoussé Brass Doors", description: "Hand-hammered brass with peacock motifs, pair", price: 112000, image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Gilded & Metalwork" },
  { id: "gm3", name: "Oxidised Bronze Mirror Frame", description: "Patinated bronze with Art Deco geometry, 1.8m × 1.2m", price: 38000, image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Gilded & Metalwork" },
  { id: "gm4", name: "Silver Leaf Console", description: "Hand-applied silver leaf on carved walnut base", price: 67000, image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Gilded & Metalwork" },

  // Heritage Textiles
  { id: "ht1", name: "Kanchipuram Silk Drapes", description: "South Indian silk with gold zari work, 4m × 3m pair", price: 24000, image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Heritage Textiles" },
  { id: "ht2", name: "Aubusson Tapestry", description: "French woven wall hanging depicting pastoral scene, 18th century style", price: 156000, image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Heritage Textiles" },
  { id: "ht3", name: "Venetian Damask Upholstery", description: "Silk and linen blend with floral damask, 20 meters", price: 18500, image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Heritage Textiles" },
  { id: "ht4", name: "Uzbek Suzani Bedcover", description: "Hand-embroidered silk on cotton with pomegranate motifs", price: 32000, image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Heritage Textiles" },

  // Decorative Stone & Onyx
  { id: "ds1", name: "Backlit Honey Onyx Wall", description: "Translucent onyx panels with LED system, 3m × 2.5m", price: 78000, image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Decorative Stone & Onyx" },
  { id: "ds2", name: "Lapis Lazuli Inlay Bar", description: "Afghan lapis set in black granite countertop, 3m length", price: 95000, image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Decorative Stone & Onyx" },
  { id: "ds3", name: "Travertine Bathroom Suite", description: "Italian travertine tiles and vanity top, complete set", price: 42000, image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Decorative Stone & Onyx" },
  { id: "ds4", name: "Malachite Side Table", description: "Congolese malachite with brass base, 60cm diameter", price: 58000, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Decorative Stone & Onyx" },

  // Statement Hardware
  { id: "sh1", name: "Unlacquered Brass Door Set", description: "Hand-cast lever handles and hinges, ages naturally", price: 8500, image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Statement Hardware" },
  { id: "sh2", name: "Burnished Gold Cabinet Pulls", description: "Sculptural pulls in various sizes, set of 24", price: 12000, image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Statement Hardware" },
  { id: "sh3", name: "Polished Nickel Faucet Suite", description: "Custom bathroom fixtures with cross handles", price: 18500, image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Statement Hardware" },
  { id: "sh4", name: "Gun Metal Door Knocker", description: "Oversized lion head knocker with patina finish", price: 6500, image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Statement Hardware" },

  // Antique Mirrors & Glass
  { id: "am1", name: "Foxed Venetian Mirror", description: "18th century style with aged silvering, ornate gilt frame", price: 45000, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Antique Mirrors & Glass" },
  { id: "am2", name: "Mercury Glass Panels", description: "Antiqued mirror tiles with silvered finish, set of 12", price: 28000, image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Antique Mirrors & Glass" },
  { id: "am3", name: "Convex Bull's Eye Mirror", description: "Georgian style with eagle crest, 85cm diameter", price: 38000, image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Antique Mirrors & Glass" },
  { id: "am4", name: "Smoked Glass Partition", description: "Bronze-tinted glass with brass frame, 3m × 2.5m", price: 52000, image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Antique Mirrors & Glass" },

  // Handcrafted Tiles
  { id: "hct1", name: "Encaustic Cement Tiles", description: "Cuban pattern in navy, white, and gold, 100 tiles", price: 15000, image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Handcrafted Tiles" },
  { id: "hct2", name: "Talavera Bathroom Set", description: "Mexican hand-painted tiles with floral motifs, 200 pieces", price: 22000, image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Handcrafted Tiles" },
  { id: "hct3", name: "Iznik Ceramic Panels", description: "Turkish tiles with tulip and carnation designs, 50 tiles", price: 38000, image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Handcrafted Tiles" },
  { id: "hct4", name: "Terracotta Floor Tiles", description: "Aged Mediterranean clay tiles, 50 sq meters", price: 18500, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800", category: "Handcrafted Tiles" },
];

const interiorDesignServices = [
  {
    number: "01",
    icon: "🏢",
    title: "Luxury Apartments",
    desc: "Bespoke interiors for urban residences — where modern living meets timeless elegance.",
    tags: ["Modern", "Contemporary", "Urban Luxury", "Smart Homes"],
    image: "https://images.unsplash.com/photo-1638454668466-e8dbd5462f20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "02",
    icon: "🏡",
    title: "Villa Estates",
    desc: "Complete design solutions for villas and estates — curated spaces that breathe opulence.",
    tags: ["Villa Design", "Estate Planning", "Landscaping", "Outdoor Living"],
    image: "https://images.unsplash.com/photo-1757262798623-a215e869d708?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "03",
    icon: "🏰",
    title: "Grand Mansions",
    desc: "Architectural grandeur refined — palatial interiors that honor heritage and craft.",
    tags: ["Classical", "Heritage", "Grand Foyers", "Custom Millwork"],
    image: "https://images.unsplash.com/photo-1758448755778-90ebf4d0f1e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "04",
    icon: "✨",
    title: "Penthouses",
    desc: "Sky-high sanctuaries designed for discerning tastes — where views meet visionary design.",
    tags: ["Panoramic", "Minimalist Luxury", "Skyline Views", "Bespoke"],
    image: "https://images.unsplash.com/photo-1702411200201-3061d0eea802?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "05",
    icon: "🌿",
    title: "Bungalows",
    desc: "Single-storey sanctuaries where privacy meets nature — intimate spaces of serene refinement.",
    tags: ["Tropical", "Garden Living", "Open Plan", "Vernacular Luxury"],
    image: "https://images.unsplash.com/photo-1774280954999-9758f11f3d41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "06",
    icon: "👑",
    title: "Royal Palaces",
    desc: "Interiors befitting sovereign grandeur — throne rooms, galleries, and gilded chambers of unparalleled splendour.",
    tags: ["Baroque", "Neoclassical", "Gold Leaf", "Frescoes", "Sovereign"],
    image: "https://images.unsplash.com/photo-1762328942059-da8413cf4fd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "07",
    icon: "⛰",
    title: "Mountain Chalets",
    desc: "Alpine retreats where rugged terrain meets refined warmth — timber, stone, and fireside luxury.",
    tags: ["Alpine", "Rustic Luxury", "Stone & Timber", "Ski-In", "Hygge"],
    image: "https://images.unsplash.com/photo-1761470532026-322f58233efc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "08",
    icon: "🌊",
    title: "Beach Houses",
    desc: "Coastal residences sculpted by light, tide, and horizon — where the ocean becomes part of the living space.",
    tags: ["Coastal", "Oceanfront", "Natural Materials", "Indoor-Outdoor", "Breezy"],
    image: "https://images.unsplash.com/photo-1760067538612-c0ecd3bc3d3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "09",
    icon: "⚓",
    title: "Private Yachts",
    desc: "Maritime masterpieces of floating luxury — cabins, salons, and sun decks engineered for the open sea.",
    tags: ["Nautical", "Superyacht", "Marine Grade", "Bespoke Joinery", "Deck Design"],
    image: "https://images.unsplash.com/photo-1600812703042-38e573598898?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "10",
    icon: "🍽️",
    title: "Restaurants",
    desc: "Dining spaces that elevate the culinary experience — from intimate bistros to grand dining halls.",
    tags: ["Fine Dining", "Ambiance", "Acoustic Design", "Kitchen Flow", "Statement Lighting"],
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  },
  {
    number: "11",
    icon: "🏬",
    title: "Stores",
    desc: "Retail environments designed to captivate — luxury boutiques where every detail serves the brand.",
    tags: ["Retail Design", "Display Systems", "Lighting", "Brand Experience", "Customer Journey"],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  }
];

const serviceRequirements: Record<string, string[]> = {
  "Luxury Apartments": ["ch1", "rm1", "eh3", "gm3", "am1", "sh1", "ht3"],
  "Villa Estates": ["ch2", "rm2", "ds1", "gm4", "eh1", "sg2", "am2"],
  "Grand Mansions": ["ch4", "rm1", "mi1", "sg1", "gm2", "eh2", "am1"],
  "Penthouses": ["ch1", "rm2", "gm3", "ds1", "sh2", "am3", "eh3"],
  "Bungalows": ["eh3", "rm3", "hct4", "sg4", "ht3", "sh1", "am2"],
  "Royal Palaces": ["ch4", "mi1", "sg1", "gm1", "rm1", "eh2", "am1"],
  "Mountain Chalets": ["eh1", "ds3", "sh3", "hct4", "ht3", "am2", "ch2"],
  "Beach Houses": ["eh3", "rm3", "hct1", "sh1", "ht3", "am4", "ds3"],
  "Private Yachts": ["gm3", "sh3", "ht3", "am4", "eh1", "rm4", "ds4"],
  "Restaurants": ["ch2", "hct2", "gm2", "sh2", "ht2", "am2", "ds2"],
  "Stores": ["ch1", "gm3", "am3", "sh2", "ds1", "hct1", "rm2"]
};

const serviceSegments: Record<string, ServiceSegment[]> = {
  "Luxury Apartments": luxuryApartmentsSegments,
  "Villa Estates": villaEstatesSegments,
  "Grand Mansions": grandMansionsSegments,
  "Penthouses": penthouseSegments,
  "Bungalows": bungalowsSegments,
  "Royal Palaces": royalPalacesSegments,
  "Mountain Chalets": mountainChaletsSegments,
  "Beach Houses": beachHousesSegments,
  "Private Yachts": privateYachtsSegments,
  "Restaurants": restaurantsSegments,
  "Stores": storesSegments,
};

function ARViewer({
  isOpen,
  onClose,
  product,
}: {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 400,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400
  });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let currentStream: MediaStream | null = null;

    if (isOpen) {
      // Reset position and scale when opening
      setPosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
      setScale(1);

      if (videoRef.current) {
        navigator.mediaDevices
          .getUserMedia({ video: { facingMode: "environment" }, audio: false })
          .then((mediaStream) => {
            currentStream = mediaStream;
            setStream(mediaStream);
            if (videoRef.current) {
              videoRef.current.srcObject = mediaStream;
            }
          })
          .catch((err) => {
            console.error("Error accessing camera:", err);
          });
      }
    }

    return () => {
      if (currentStream) {
        currentStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isOpen]);

  const handleClose = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
    }
    setStream(null);
    onClose();
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          {/* Camera Feed */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* AR Overlay - Product Image */}
          <div
            className="absolute cursor-move select-none"
            style={{
              left: `${position.x}px`,
              top: `${position.y}px`,
              transform: `translate(-50%, -50%) scale(${scale})`,
              width: "300px",
              height: "300px",
              filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5))",
            }}
            onMouseDown={handleMouseDown}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain"
              style={{ pointerEvents: "none" }}
            />
          </div>

          {/* Controls */}
          <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-black/70 to-transparent">
            <div className="flex items-center justify-between">
              <div>
                <h3
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "16px",
                    letterSpacing: "0.1em",
                    color: "#c8a96e",
                  }}
                >
                  {product.name}
                </h3>
                <p
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "11px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(200,170,110,0.6)",
                    marginTop: "4px",
                  }}
                >
                  AR Preview Mode
                </p>
              </div>
              <button
                onClick={handleClose}
                className="w-10 h-10 rounded-full bg-[rgba(0,0,0,0.5)] border border-[rgba(200,170,110,0.3)] flex items-center justify-center text-[rgba(200,170,110,0.8)] hover:bg-[rgba(200,170,110,0.1)] transition-colors"
                style={{ fontSize: "24px" }}
              >
                ×
              </button>
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
            <div className="flex items-center justify-center gap-6">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setScale(Math.max(0.3, scale - 0.1))}
                  className="w-12 h-12 rounded-full bg-[rgba(0,0,0,0.5)] border border-[rgba(200,170,110,0.3)] flex items-center justify-center text-[rgba(200,170,110,0.8)] hover:bg-[rgba(200,170,110,0.1)] transition-colors"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "20px",
                  }}
                >
                  −
                </button>
                <span
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "12px",
                    letterSpacing: "0.15em",
                    color: "rgba(200,170,110,0.7)",
                    minWidth: "60px",
                    textAlign: "center",
                  }}
                >
                  {Math.round(scale * 100)}%
                </span>
                <button
                  onClick={() => setScale(Math.min(3, scale + 0.1))}
                  className="w-12 h-12 rounded-full bg-[rgba(0,0,0,0.5)] border border-[rgba(200,170,110,0.3)] flex items-center justify-center text-[rgba(200,170,110,0.8)] hover:bg-[rgba(200,170,110,0.1)] transition-colors"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "20px",
                  }}
                >
                  +
                </button>
              </div>
              <button
                onClick={() => {
                  setScale(1);
                  setPosition({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
                }}
                className="px-6 py-3 rounded-lg bg-[rgba(0,0,0,0.5)] border border-[rgba(200,170,110,0.3)] hover:bg-[rgba(200,170,110,0.1)] transition-colors"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "11px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(200,170,110,0.8)",
                }}
              >
                Reset
              </button>
            </div>
            <p
              className="text-center mt-4"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.15em",
                color: "rgba(200,170,110,0.5)",
              }}
            >
              Drag to move • Use +/− to resize
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function LoginModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/70 z-40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          >
            <motion.div
              className="bg-[#0d0a07] border border-[rgba(200,170,110,0.3)] rounded-2xl p-12 max-w-md w-full relative overflow-hidden"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Decorative grain */}
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")"
                }}
              />

              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-[rgba(200,170,110,0.4)] hover:text-[rgba(200,170,110,0.8)] transition-colors text-2xl"
              >
                ×
              </button>

              <div className="relative">
                {/* Title */}
                <h2
                  className="text-center mb-2"
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "28px",
                    letterSpacing: "0.2em",
                    color: "#c8a96e"
                  }}
                >
                  WELCOME
                </h2>

                <p
                  className="text-center mb-8"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "14px",
                    fontStyle: "italic",
                    color: "rgba(200,170,110,0.5)",
                    letterSpacing: "0.1em"
                  }}
                >
                  Access your curated collections
                </p>

                {/* Divider */}
                <div className="flex items-center justify-center gap-3 mb-8">
                  <div className="w-12 h-[0.5px] bg-[rgba(200,170,110,0.3)]" />
                  <div
                    className="w-1 h-1 bg-[#c8a96e] opacity-60"
                    style={{ transform: "rotate(45deg)" }}
                  />
                  <div className="w-12 h-[0.5px] bg-[rgba(200,170,110,0.3)]" />
                </div>

                {/* Form */}
                <form className="space-y-6">
                  <div>
                    <label
                      className="block mb-2"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "10px",
                        letterSpacing: "0.3em",
                        textTransform: "uppercase",
                        color: "rgba(200,170,110,0.6)"
                      }}
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full bg-transparent border border-[rgba(200,170,110,0.25)] rounded-lg px-4 py-3 text-[rgba(200,170,110,0.8)] focus:border-[rgba(200,170,110,0.6)] focus:outline-none transition-colors"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "14px",
                        letterSpacing: "0.05em"
                      }}
                      placeholder="Enter your email"
                    />
                  </div>

                  <div>
                    <label
                      className="block mb-2"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "10px",
                        letterSpacing: "0.3em",
                        textTransform: "uppercase",
                        color: "rgba(200,170,110,0.6)"
                      }}
                    >
                      Password
                    </label>
                    <input
                      type="password"
                      className="w-full bg-transparent border border-[rgba(200,170,110,0.25)] rounded-lg px-4 py-3 text-[rgba(200,170,110,0.8)] focus:border-[rgba(200,170,110,0.6)] focus:outline-none transition-colors"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "14px",
                        letterSpacing: "0.05em"
                      }}
                      placeholder="Enter your password"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    className="w-full py-3 border-none cursor-pointer rounded-lg"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "12px",
                      fontWeight: 400,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#0d0a07",
                      background: "linear-gradient(135deg, #c8a96e 0%, #e8c98a 50%, #b8914a 100%)"
                    }}
                    whileHover={{ opacity: 0.9 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Sign In
                  </motion.button>

                  <p
                    className="text-center mt-4"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "11px",
                      color: "rgba(200,170,110,0.4)",
                      letterSpacing: "0.05em"
                    }}
                  >
                    Don't have an account?{" "}
                    <span className="text-[rgba(200,170,110,0.7)] cursor-pointer hover:text-[rgba(200,170,110,0.9)] transition-colors">
                      Request access
                    </span>
                  </p>
                </form>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function CartSidebar({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemove,
}: {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}) {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/70 z-40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0d0a07] border-l border-[rgba(200,170,110,0.3)] z-50 overflow-y-auto"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25 }}
          >
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h2
                  style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: "20px",
                    letterSpacing: "0.2em",
                    color: "#c8a96e",
                  }}
                >
                  MY CART
                </h2>
                <button
                  onClick={onClose}
                  className="text-[rgba(200,170,110,0.4)] hover:text-[rgba(200,170,110,0.8)] transition-colors text-2xl"
                >
                  ×
                </button>
              </div>

              {cartItems.length === 0 ? (
                <p
                  className="text-center py-12"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "16px",
                    fontStyle: "italic",
                    color: "rgba(200,170,110,0.4)",
                  }}
                >
                  Your cart is empty
                </p>
              ) : (
                <>
                  <div className="space-y-6 mb-8">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex gap-4 border-b border-[rgba(200,170,110,0.15)] pb-6">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-24 h-24 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3
                            className="mb-1"
                            style={{
                              fontFamily: "'Cinzel', serif",
                              fontSize: "13px",
                              letterSpacing: "0.08em",
                              color: "#c8a96e",
                            }}
                          >
                            {item.name}
                          </h3>
                          <p
                            className="mb-3"
                            style={{
                              fontFamily: "'Jost', sans-serif",
                              fontSize: "14px",
                              color: "rgba(200,170,110,0.6)",
                            }}
                          >
                            ${item.price.toLocaleString()}
                          </p>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              className="w-7 h-7 border border-[rgba(200,170,110,0.3)] flex items-center justify-center text-[rgba(200,170,110,0.6)] hover:border-[rgba(200,170,110,0.6)] hover:text-[rgba(200,170,110,0.9)] transition-colors"
                              style={{ fontFamily: "'Jost', sans-serif", fontSize: "16px" }}
                            >
                              −
                            </button>
                            <span
                              style={{
                                fontFamily: "'Jost', sans-serif",
                                fontSize: "13px",
                                color: "rgba(200,170,110,0.7)",
                              }}
                            >
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              className="w-7 h-7 border border-[rgba(200,170,110,0.3)] flex items-center justify-center text-[rgba(200,170,110,0.6)] hover:border-[rgba(200,170,110,0.6)] hover:text-[rgba(200,170,110,0.9)] transition-colors"
                              style={{ fontFamily: "'Jost', sans-serif", fontSize: "16px" }}
                            >
                              +
                            </button>
                            <button
                              onClick={() => onRemove(item.id)}
                              className="ml-auto text-[rgba(200,170,110,0.4)] hover:text-[rgba(200,170,110,0.7)] transition-colors"
                              style={{
                                fontFamily: "'Jost', sans-serif",
                                fontSize: "11px",
                                letterSpacing: "0.1em",
                              }}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[rgba(200,170,110,0.3)] pt-6">
                    <div className="flex items-center justify-between mb-6">
                      <span
                        style={{
                          fontFamily: "'Cinzel', serif",
                          fontSize: "14px",
                          letterSpacing: "0.2em",
                          color: "rgba(200,170,110,0.6)",
                        }}
                      >
                        TOTAL
                      </span>
                      <span
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: "24px",
                          color: "#c8a96e",
                        }}
                      >
                        ${total.toLocaleString()}
                      </span>
                    </div>
                    <motion.button
                      className="w-full py-4 border-none cursor-pointer rounded-lg"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "12px",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "#0d0a07",
                        background: "linear-gradient(135deg, #c8a96e 0%, #e8c98a 50%, #b8914a 100%)",
                      }}
                      whileHover={{ opacity: 0.9 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Proceed to Checkout
                    </motion.button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Room Visualizer ────────────────────────────────────────────────────────
type PlacedItem = {
  id: string;
  image: string;
  name: string;
  x: number;   // % of container width
  y: number;   // % of container height
  scale: number;
  opacity: number;
  rotation: number;
};

function RoomVisualizer({
  isOpen,
  onClose,
  roomImage,
  roomName,
}: {
  isOpen: boolean;
  onClose: () => void;
  roomImage: string;
  roomName: string;
}) {
  const [placedItems, setPlacedItems] = useState<PlacedItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [itemScale, setItemScale] = useState(30);
  const [itemOpacity, setItemOpacity] = useState(85);
  const [itemRotation, setItemRotation] = useState(0);
  const [mode, setMode] = useState<"place" | "select">("select");
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [pendingName, setPendingName] = useState<string>("");
  const containerRef = useRef<HTMLDivElement>(null);

  // Reset when closed
  useEffect(() => {
    if (!isOpen) {
      setPlacedItems([]);
      setSelectedId(null);
      setMode("select");
      setPendingImage(null);
    }
  }, [isOpen]);

  // Sync controls to selected item
  useEffect(() => {
    const sel = placedItems.find(i => i.id === selectedId);
    if (sel) {
      setItemScale(Math.round(sel.scale * 100));
      setItemOpacity(Math.round(sel.opacity * 100));
      setItemRotation(Math.round(sel.rotation));
    }
  }, [selectedId]);

  // Update selected item on slider change
  useEffect(() => {
    if (!selectedId) return;
    setPlacedItems(prev =>
      prev.map(i =>
        i.id === selectedId
          ? { ...i, scale: itemScale / 100, opacity: itemOpacity / 100, rotation: itemRotation }
          : i
      )
    );
  }, [itemScale, itemOpacity, itemRotation]);

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mode !== "place" || !pendingImage || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const newItem: PlacedItem = {
      id: `item-${Date.now()}`,
      image: pendingImage,
      name: pendingName,
      x, y,
      scale: itemScale / 100,
      opacity: itemOpacity / 100,
      rotation: itemRotation,
    };
    setPlacedItems(prev => [...prev, newItem]);
    setSelectedId(newItem.id);
    setMode("select");
    setPendingImage(null);
  };

  const handleItemMouseDown = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSelectedId(id);
    setDraggingId(id);
    const item = placedItems.find(i => i.id === id);
    if (item && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setDragOffset({
        x: e.clientX - rect.left - (item.x / 100) * rect.width,
        y: e.clientY - rect.top - (item.y / 100) * rect.height,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!draggingId || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left - dragOffset.x) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top - dragOffset.y) / rect.height) * 100));
    setPlacedItems(prev => prev.map(i => i.id === draggingId ? { ...i, x, y } : i));
  };

  const handleMouseUp = () => setDraggingId(null);

  const removeSelected = () => {
    setPlacedItems(prev => prev.filter(i => i.id !== selectedId));
    setSelectedId(null);
  };

  const selectedItem = placedItems.find(i => i.id === selectedId);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex flex-col"
          style={{ background: "#080604" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between px-8 py-4 border-b border-[rgba(200,170,110,0.15)] shrink-0"
            style={{ background: "rgba(13,10,7,0.95)", backdropFilter: "blur(12px)" }}
          >
            <div>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(200,170,110,0.45)" }}>
                Room Visualizer
              </p>
              <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "18px", letterSpacing: "0.12em", color: "#c8a96e" }}>
                {roomName}
              </h2>
            </div>

            <div className="flex items-center gap-4">
              {/* Mode indicator */}
              <div className="flex items-center gap-2 px-4 py-2 rounded" style={{ background: "rgba(200,170,110,0.06)", border: "1px solid rgba(200,170,110,0.15)" }}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: mode === "place" ? "#c8a96e" : "rgba(200,170,110,0.3)", transition: "background 0.3s" }} />
                <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: mode === "place" ? "#c8a96e" : "rgba(200,170,110,0.4)" }}>
                  {mode === "place" ? `Click to place — ${pendingName}` : "Select & drag items"}
                </span>
              </div>

              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center"
                style={{ border: "1px solid rgba(200,170,110,0.3)", color: "rgba(200,170,110,0.6)", fontSize: "20px", cursor: "pointer", background: "transparent" }}
              >
                ×
              </button>
            </div>
          </div>

          {/* Main area */}
          <div className="flex flex-1 overflow-hidden">
            {/* Canvas */}
            <div
              ref={containerRef}
              className="relative flex-1 overflow-hidden"
              style={{ cursor: mode === "place" ? "crosshair" : draggingId ? "grabbing" : "default" }}
              onClick={handleContainerClick}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              {/* Room background */}
              <img
                src={roomImage}
                alt={roomName}
                className="absolute inset-0 w-full h-full object-cover"
                draggable={false}
              />
              <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.08)" }} />

              {/* Grid overlay when in place mode */}
              {mode === "place" && (
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage: "linear-gradient(rgba(200,170,110,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(200,170,110,0.06) 1px, transparent 1px)",
                    backgroundSize: "5% 5%",
                  }}
                />
              )}

              {/* Placed items */}
              {placedItems.map(item => (
                <div
                  key={item.id}
                  onMouseDown={e => handleItemMouseDown(e, item.id)}
                  style={{
                    position: "absolute",
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                    transform: `translate(-50%, -50%) scale(${item.scale}) rotate(${item.rotation}deg)`,
                    opacity: item.opacity,
                    cursor: "grab",
                    userSelect: "none",
                    width: "200px",
                    height: "200px",
                    transition: draggingId === item.id ? "none" : "opacity 0.2s",
                    zIndex: selectedId === item.id ? 20 : 10,
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: "100%", height: "100%", objectFit: "contain", pointerEvents: "none", filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.6))" }}
                    draggable={false}
                  />
                  {/* Selection ring */}
                  {selectedId === item.id && (
                    <div
                      className="absolute inset-0 rounded-lg pointer-events-none"
                      style={{ border: "2px solid rgba(200,170,110,0.8)", boxShadow: "0 0 0 1px rgba(200,170,110,0.2), inset 0 0 0 1px rgba(200,170,110,0.1)" }}
                    />
                  )}
                </div>
              ))}

              {/* Empty state */}
              {placedItems.length === 0 && mode !== "place" && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center" style={{ background: "rgba(13,10,7,0.7)", backdropFilter: "blur(8px)", borderRadius: "12px", padding: "32px 48px", border: "1px solid rgba(200,170,110,0.15)" }}>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontStyle: "italic", color: "rgba(200,170,110,0.5)", marginBottom: "8px" }}>
                      Select an item from the right panel
                    </p>
                    <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.3)" }}>
                      Then click anywhere on the room to place it
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right panel */}
            <div
              className="w-80 shrink-0 flex flex-col overflow-hidden"
              style={{ background: "rgba(13,10,7,0.97)", borderLeft: "1px solid rgba(200,170,110,0.12)" }}
            >
              {/* Controls for selected item */}
              {selectedItem ? (
                <div className="p-6 border-b border-[rgba(200,170,110,0.1)]">
                  <div className="flex items-center gap-3 mb-5">
                    <img src={selectedItem.image} alt={selectedItem.name} className="w-12 h-12 object-cover rounded" style={{ border: "1px solid rgba(200,170,110,0.2)" }} />
                    <div>
                      <p style={{ fontFamily: "'Cinzel', serif", fontSize: "11px", letterSpacing: "0.08em", color: "#c8a96e" }}>{selectedItem.name}</p>
                      <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(200,170,110,0.35)", marginTop: "2px" }}>Selected</p>
                    </div>
                  </div>

                  {/* Size slider */}
                  <div className="mb-4">
                    <div className="flex justify-between mb-2">
                      <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>Size</span>
                      <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", color: "rgba(200,170,110,0.7)" }}>{itemScale}%</span>
                    </div>
                    <input type="range" min={10} max={200} value={itemScale} onChange={e => setItemScale(+e.target.value)}
                      className="w-full h-0.5 appearance-none cursor-pointer"
                      style={{ accentColor: "#c8a96e", background: `linear-gradient(to right, #c8a96e ${(itemScale - 10) / 1.9}%, rgba(200,170,110,0.15) ${(itemScale - 10) / 1.9}%)` }}
                    />
                  </div>

                  {/* Opacity slider */}
                  <div className="mb-4">
                    <div className="flex justify-between mb-2">
                      <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>Opacity</span>
                      <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", color: "rgba(200,170,110,0.7)" }}>{itemOpacity}%</span>
                    </div>
                    <input type="range" min={10} max={100} value={itemOpacity} onChange={e => setItemOpacity(+e.target.value)}
                      className="w-full h-0.5 appearance-none cursor-pointer"
                      style={{ accentColor: "#c8a96e", background: `linear-gradient(to right, #c8a96e ${itemOpacity - 10}%, rgba(200,170,110,0.15) ${itemOpacity - 10}%)` }}
                    />
                  </div>

                  {/* Rotation slider */}
                  <div className="mb-5">
                    <div className="flex justify-between mb-2">
                      <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>Rotation</span>
                      <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", color: "rgba(200,170,110,0.7)" }}>{itemRotation}°</span>
                    </div>
                    <input type="range" min={-180} max={180} value={itemRotation} onChange={e => setItemRotation(+e.target.value)}
                      className="w-full h-0.5 appearance-none cursor-pointer"
                      style={{ accentColor: "#c8a96e", background: `linear-gradient(to right, #c8a96e ${(itemRotation + 180) / 3.6}%, rgba(200,170,110,0.15) ${(itemRotation + 180) / 3.6}%)` }}
                    />
                  </div>

                  <button
                    onClick={removeSelected}
                    className="w-full py-2 transition-all"
                    style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,80,80,0.7)", cursor: "pointer", border: "1px solid rgba(200,80,80,0.2)", borderRadius: "2px", background: "transparent" }}
                  >
                    Remove Item
                  </button>
                </div>
              ) : (
                <div className="p-6 border-b border-[rgba(200,170,110,0.1)]">
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "14px", fontStyle: "italic", color: "rgba(200,170,110,0.4)", textAlign: "center" }}>
                    Select a placed item to adjust it
                  </p>
                </div>
              )}

              {/* Placed items list */}
              <div className="flex-1 overflow-y-auto p-6" style={{ scrollbarWidth: "none" }}>
                <p className="mb-4" style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,170,110,0.4)" }}>
                  Placed Items ({placedItems.length})
                </p>
                {placedItems.length === 0 ? (
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "13px", fontStyle: "italic", color: "rgba(200,170,110,0.25)" }}>
                    No items placed yet. Click "Place in Room" on any concept card below.
                  </p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {placedItems.map(item => (
                      <motion.div
                        key={item.id}
                        whileHover={{ borderColor: "rgba(200,170,110,0.4)" }}
                        onClick={() => setSelectedId(item.id)}
                        className="flex items-center gap-3 p-3 cursor-pointer rounded transition-all"
                        style={{
                          border: item.id === selectedId ? "1px solid rgba(200,170,110,0.6)" : "1px solid rgba(200,170,110,0.15)",
                          background: item.id === selectedId ? "rgba(200,170,110,0.05)" : "transparent",
                        }}
                      >
                        <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded" />
                        <div className="flex-1 min-w-0">
                          <p className="truncate" style={{ fontFamily: "'Cinzel', serif", fontSize: "10px", letterSpacing: "0.06em", color: "#c8a96e" }}>{item.name}</p>
                          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "8px", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(200,170,110,0.35)", marginTop: "2px" }}>
                            {Math.round(item.scale * 100)}% · {Math.round(item.opacity * 100)}% opacity
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom actions */}
              <div className="p-6 border-t border-[rgba(200,170,110,0.1)]">
                {placedItems.length > 0 && (
                  <button
                    onClick={() => { setPlacedItems([]); setSelectedId(null); }}
                    className="w-full py-2 mb-3 transition-all"
                    style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,100,80,0.6)", cursor: "pointer", border: "1px solid rgba(200,80,80,0.15)", borderRadius: "2px", background: "transparent" }}
                  >
                    Clear All
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="w-full py-2.5 transition-all"
                  style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#0d0a07", cursor: "pointer", borderRadius: "2px", background: "linear-gradient(135deg, #c8a96e 0%, #e8c98a 50%, #b8914a 100%)", border: "none" }}
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SegmentGallery({
  subcategories,
  activeSegmentId,
  activeSegmentName,
  roomImage,
  onAddToCart,
  onViewInAR,
}: {
  subcategories: ServiceSubcategory[];
  activeSegmentId: string;
  activeSegmentName: string;
  roomImage: string;
  onAddToCart: (product: any) => void;
  onViewInAR: (product: any) => void;
}) {
  const [activeSubcat, setActiveSubcat] = useState(0);
  const [visibleCount, setVisibleCount] = useState(20);
  const [visualizerOpen, setVisualizerOpen] = useState(false);
  const [visualizerItem, setVisualizerItem] = useState<{ image: string; name: string } | null>(null);
  const current = subcategories[activeSubcat];

  useEffect(() => {
    setVisibleCount(20);
  }, [activeSubcat]);

  const openVisualizer = (img: string, name: string) => {
    setVisualizerItem({ image: img, name });
    setVisualizerOpen(true);
  };

  return (
    <div>
      {/* Room Visualizer Modal */}
      <RoomVisualizerWithItem
        isOpen={visualizerOpen}
        onClose={() => setVisualizerOpen(false)}
        roomImage={roomImage}
        roomName={activeSegmentName}
        initialItem={visualizerItem}
      />

      {/* Subcategory tab strip */}
      <div className="mb-8 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
        <div className="flex gap-2 min-w-max">
          {subcategories.map((sub, i) => (
            <button
              key={sub.name}
              onClick={() => setActiveSubcat(i)}
              className="px-4 py-2 transition-all whitespace-nowrap"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                cursor: "pointer",
                borderRadius: "2px",
                border: i === activeSubcat ? "1px solid rgba(200,170,110,0.7)" : "1px solid rgba(200,170,110,0.2)",
                color: i === activeSubcat ? "#c8a96e" : "rgba(200,170,110,0.45)",
                background: i === activeSubcat ? "rgba(200,170,110,0.08)" : "transparent",
              }}
            >
              {sub.name}
            </button>
          ))}
        </div>
      </div>

      {/* Active subcategory */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSubcat}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-end justify-between mb-6">
            <div>
              <h3
                className="mb-1"
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "18px",
                  letterSpacing: "0.1em",
                  color: "#c8a96e",
                }}
              >
                {current.name}
              </h3>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "15px",
                  fontStyle: "italic",
                  color: "rgba(200,170,110,0.55)",
                  maxWidth: "600px",
                }}
              >
                {current.description}
              </p>
            </div>
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.2em",
                color: "rgba(200,170,110,0.4)",
                whiteSpace: "nowrap",
                marginLeft: "24px",
              }}
            >
              {Math.min(visibleCount, current.images.length)} / {current.images.length} concepts
            </span>
          </div>

          <div
            className="grid gap-6"
            style={{ gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}
          >
            {current.images.slice(0, visibleCount).map((img, idx) => {
              const tempProduct = {
                id: `bespoke-${activeSegmentId}-${activeSubcat}-${idx}`,
                name: `${current.name} Concept ${String(idx + 1).padStart(2, '0')}`,
                description: current.description,
                price: 35000 + ((idx * 4500) % 75000),
                image: img,
                category: activeSegmentName,
              };

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: (idx % 20) * 0.03, duration: 0.4 }}
                  className="group bg-[#0d0a07] border border-[rgba(200,170,110,0.2)] rounded-lg overflow-hidden hover:border-[rgba(200,170,110,0.5)] transition-all flex flex-col h-full"
                >
                  <div className="aspect-[4/3] overflow-hidden shrink-0 bg-[#1a1208] relative">
                    <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.4 }} className="h-full">
                      <ImageWithFallback
                        src={tempProduct.image}
                        alt={tempProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    {/* Place in Room hover badge */}
                    <motion.button
                      initial={{ opacity: 0, y: 6 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      onClick={() => openVisualizer(tempProduct.image, tempProduct.name)}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "9px",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "#0d0a07",
                        cursor: "pointer",
                        borderRadius: "2px",
                        background: "linear-gradient(135deg, #c8a96e 0%, #e8c98a 50%, #b8914a 100%)",
                        border: "none",
                        whiteSpace: "nowrap",
                        boxShadow: "0 4px 16px rgba(0,0,0,0.5)",
                      }}
                    >
                      🏠 Place in Room
                    </motion.button>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p
                      className="mb-1"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "9px",
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        color: "rgba(200,170,110,0.4)",
                      }}
                    >
                      {tempProduct.category}
                    </p>
                    <h3
                      className="mb-2"
                      style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: "13px",
                        letterSpacing: "0.08em",
                        color: "#c8a96e",
                      }}
                    >
                      {tempProduct.name}
                    </h3>
                    <p
                      className="mb-4 flex-1"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "13px",
                        color: "rgba(200,170,110,0.5)",
                        fontStyle: "italic",
                        lineHeight: 1.6,
                      }}
                    >
                      {tempProduct.description}
                    </p>
                    <div className="mb-4">
                      <span
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: "18px",
                          color: "#c8a96e",
                        }}
                      >
                        ${tempProduct.price.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex gap-2 mt-auto">
                      <motion.button
                        onClick={() => openVisualizer(tempProduct.image, tempProduct.name)}
                        className="flex-1 px-3 py-1.5 border border-[rgba(200,170,110,0.4)] transition-all"
                        style={{
                          fontFamily: "'Jost', sans-serif",
                          fontSize: "9px",
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "#c8a96e",
                          cursor: "pointer",
                          borderRadius: "2px",
                          background: "rgba(0,0,0,0)",
                        }}
                        whileHover={{
                          background: "rgba(200,170,110,0.1)",
                          borderColor: "rgba(200,170,110,0.7)",
                        }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Place in Room
                      </motion.button>
                      <motion.button
                        onClick={() => onAddToCart(tempProduct)}
                        className="flex-1 px-3 py-1.5 border-none transition-all"
                        style={{
                          fontFamily: "'Jost', sans-serif",
                          fontSize: "9px",
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "#0d0a07",
                          cursor: "pointer",
                          borderRadius: "2px",
                          background: "linear-gradient(135deg, #c8a96e 0%, #e8c98a 50%, #b8914a 100%)",
                        }}
                        whileHover={{
                          opacity: 0.9,
                        }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Add to Cart
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {visibleCount < current.images.length && (
            <div className="flex justify-center mt-10">
              <motion.button
                onClick={() => setVisibleCount((v) => Math.min(v + 20, current.images.length))}
                className="px-10 py-3 border border-[rgba(200,170,110,0.4)] transition-all"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "11px",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#c8a96e",
                  cursor: "pointer",
                  borderRadius: "2px",
                  background: "transparent",
                }}
                whileHover={{ background: "rgba(200,170,110,0.07)", borderColor: "rgba(200,170,110,0.7)" }}
                whileTap={{ scale: 0.97 }}
              >
                Load More — {current.images.length - visibleCount} remaining
              </motion.button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// Wrapper that pre-places the initial item when opening
function RoomVisualizerWithItem({
  isOpen,
  onClose,
  roomImage,
  roomName,
  initialItem,
}: {
  isOpen: boolean;
  onClose: () => void;
  roomImage: string;
  roomName: string;
  initialItem: { image: string; name: string } | null;
}) {
  const [placedItems, setPlacedItems] = useState<PlacedItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [itemScale, setItemScale] = useState(30);
  const [itemOpacity, setItemOpacity] = useState(85);
  const [itemRotation, setItemRotation] = useState(0);
  const [mode, setMode] = useState<"place" | "select">("place");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && initialItem) {
      setPlacedItems([]);
      setSelectedId(null);
      setMode("place");
      setItemScale(30);
      setItemOpacity(85);
      setItemRotation(0);
    }
  }, [isOpen, initialItem]);

  useEffect(() => {
    const sel = placedItems.find(i => i.id === selectedId);
    if (sel) {
      setItemScale(Math.round(sel.scale * 100));
      setItemOpacity(Math.round(sel.opacity * 100));
      setItemRotation(Math.round(sel.rotation));
    }
  }, [selectedId]);

  useEffect(() => {
    if (!selectedId) return;
    setPlacedItems(prev =>
      prev.map(i =>
        i.id === selectedId
          ? { ...i, scale: itemScale / 100, opacity: itemOpacity / 100, rotation: itemRotation }
          : i
      )
    );
  }, [itemScale, itemOpacity, itemRotation]);

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mode !== "place" || !initialItem || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const newItem: PlacedItem = {
      id: `item-${Date.now()}`,
      image: initialItem.image,
      name: initialItem.name,
      x, y,
      scale: itemScale / 100,
      opacity: itemOpacity / 100,
      rotation: itemRotation,
    };
    setPlacedItems(prev => [...prev, newItem]);
    setSelectedId(newItem.id);
    setMode("select");
  };

  const handleItemMouseDown = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSelectedId(id);
    setDraggingId(id);
    const item = placedItems.find(i => i.id === id);
    if (item && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setDragOffset({
        x: e.clientX - rect.left - (item.x / 100) * rect.width,
        y: e.clientY - rect.top - (item.y / 100) * rect.height,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!draggingId || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left - dragOffset.x) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top - dragOffset.y) / rect.height) * 100));
    setPlacedItems(prev => prev.map(i => i.id === draggingId ? { ...i, x, y } : i));
  };

  const handleMouseUp = () => setDraggingId(null);

  const removeSelected = () => {
    setPlacedItems(prev => prev.filter(i => i.id !== selectedId));
    setSelectedId(null);
  };

  const selectedItem = placedItems.find(i => i.id === selectedId);

  if (!isOpen || !initialItem) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[70] flex flex-col"
        style={{ background: "#080604" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-8 py-4 border-b border-[rgba(200,170,110,0.15)] shrink-0"
          style={{ background: "rgba(13,10,7,0.95)", backdropFilter: "blur(12px)" }}>
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(200,170,110,0.45)" }}>
              Room Visualizer
            </p>
            <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "18px", letterSpacing: "0.12em", color: "#c8a96e" }}>
              {roomName}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded" style={{ background: "rgba(200,170,110,0.06)", border: "1px solid rgba(200,170,110,0.15)" }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: mode === "place" ? "#c8a96e" : "rgba(200,170,110,0.3)", transition: "background 0.3s" }} />
              <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: mode === "place" ? "#c8a96e" : "rgba(200,170,110,0.4)" }}>
                {mode === "place" ? `Click room to place — ${initialItem.name}` : "Drag to reposition · Use sliders to adjust"}
              </span>
            </div>
            {mode === "select" && (
              <motion.button
                whileHover={{ borderColor: "rgba(200,170,110,0.6)", color: "#c8a96e" }}
                onClick={() => setMode("place")}
                className="px-4 py-2 transition-all"
                style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)", cursor: "pointer", border: "1px solid rgba(200,170,110,0.25)", borderRadius: "2px", background: "transparent" }}
              >
                + Place Another
              </motion.button>
            )}
            <button onClick={onClose} className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ border: "1px solid rgba(200,170,110,0.3)", color: "rgba(200,170,110,0.6)", fontSize: "20px", cursor: "pointer", background: "transparent" }}>
              ×
            </button>
          </div>
        </div>

        {/* Main area */}
        <div className="flex flex-1 overflow-hidden">
          {/* Canvas */}
          <div
            ref={containerRef}
            className="relative flex-1 overflow-hidden"
            style={{ cursor: mode === "place" ? "crosshair" : draggingId ? "grabbing" : "default" }}
            onClick={handleContainerClick}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <img src={roomImage} alt={roomName} className="absolute inset-0 w-full h-full object-cover" draggable={false} />
            <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.05)" }} />

            {/* Grid overlay when placing */}
            {mode === "place" && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{
                  backgroundImage: "linear-gradient(rgba(200,170,110,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(200,170,110,0.07) 1px, transparent 1px)",
                  backgroundSize: "5% 5%",
                }}
              />
            )}

            {/* Placed items */}
            {placedItems.map(item => (
              <div
                key={item.id}
                onMouseDown={e => handleItemMouseDown(e, item.id)}
                style={{
                  position: "absolute",
                  left: `${item.x}%`,
                  top: `${item.y}%`,
                  transform: `translate(-50%, -50%) scale(${item.scale}) rotate(${item.rotation}deg)`,
                  opacity: item.opacity,
                  cursor: draggingId === item.id ? "grabbing" : "grab",
                  userSelect: "none",
                  width: "200px",
                  height: "200px",
                  zIndex: selectedId === item.id ? 20 : 10,
                  transition: draggingId === item.id ? "none" : "opacity 0.2s",
                }}
              >
                <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "contain", pointerEvents: "none", filter: "drop-shadow(0 8px 32px rgba(0,0,0,0.7))" }} draggable={false} />
                {selectedId === item.id && (
                  <div className="absolute inset-0 rounded-lg pointer-events-none" style={{ border: "2px solid rgba(200,170,110,0.8)", boxShadow: "0 0 0 4px rgba(200,170,110,0.1)" }} />
                )}
              </div>
            ))}

            {/* Place prompt */}
            {mode === "place" && placedItems.length === 0 && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              >
                <div className="text-center px-12 py-8 rounded-xl" style={{ background: "rgba(13,10,7,0.75)", backdropFilter: "blur(12px)", border: "1px solid rgba(200,170,110,0.2)" }}>
                  <div className="text-4xl mb-4">🏠</div>
                  <p style={{ fontFamily: "'Cinzel', serif", fontSize: "16px", letterSpacing: "0.12em", color: "#c8a96e", marginBottom: "8px" }}>
                    Click anywhere to place
                  </p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", fontStyle: "italic", color: "rgba(200,170,110,0.5)", marginBottom: "4px" }}>
                    {initialItem.name}
                  </p>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.3)" }}>
                    Drag to reposition · Adjust size & opacity on the right
                  </p>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right panel */}
          <div className="w-80 shrink-0 flex flex-col overflow-hidden" style={{ background: "rgba(13,10,7,0.97)", borderLeft: "1px solid rgba(200,170,110,0.12)" }}>
            {/* Item preview */}
            <div className="p-6 border-b border-[rgba(200,170,110,0.1)]">
              <div className="flex items-center gap-3 mb-5">
                <img src={initialItem.image} alt={initialItem.name} className="w-14 h-14 object-cover rounded" style={{ border: "1px solid rgba(200,170,110,0.25)" }} />
                <div>
                  <p style={{ fontFamily: "'Cinzel', serif", fontSize: "11px", letterSpacing: "0.08em", color: "#c8a96e" }}>{initialItem.name}</p>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(200,170,110,0.35)", marginTop: "3px" }}>
                    {mode === "place" ? "Click room to place" : "Placed in room"}
                  </p>
                </div>
              </div>

              {/* Default size for placement */}
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>Default Size</span>
                  <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", color: "rgba(200,170,110,0.7)" }}>{itemScale}%</span>
                </div>
                <input type="range" min={10} max={200} value={itemScale} onChange={e => setItemScale(+e.target.value)}
                  className="w-full h-0.5 appearance-none cursor-pointer"
                  style={{ accentColor: "#c8a96e" }}
                />
              </div>
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>Default Opacity</span>
                  <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", color: "rgba(200,170,110,0.7)" }}>{itemOpacity}%</span>
                </div>
                <input type="range" min={10} max={100} value={itemOpacity} onChange={e => setItemOpacity(+e.target.value)}
                  className="w-full h-0.5 appearance-none cursor-pointer"
                  style={{ accentColor: "#c8a96e" }}
                />
              </div>
            </div>

            {/* Selected item controls */}
            {selectedItem && (
              <div className="p-6 border-b border-[rgba(200,170,110,0.1)]">
                <p className="mb-4" style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>Adjust Selected</p>
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>Size</span>
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", color: "rgba(200,170,110,0.7)" }}>{itemScale}%</span>
                  </div>
                  <input type="range" min={10} max={200} value={itemScale} onChange={e => setItemScale(+e.target.value)} className="w-full h-0.5 appearance-none cursor-pointer" style={{ accentColor: "#c8a96e" }} />
                </div>
                <div className="mb-4">
                  <div className="flex justify-between mb-2">
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>Opacity</span>
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", color: "rgba(200,170,110,0.7)" }}>{itemOpacity}%</span>
                  </div>
                  <input type="range" min={10} max={100} value={itemOpacity} onChange={e => setItemOpacity(+e.target.value)} className="w-full h-0.5 appearance-none cursor-pointer" style={{ accentColor: "#c8a96e" }} />
                </div>
                <div className="mb-5">
                  <div className="flex justify-between mb-2">
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>Rotation</span>
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", color: "rgba(200,170,110,0.7)" }}>{itemRotation}°</span>
                  </div>
                  <input type="range" min={-180} max={180} value={itemRotation} onChange={e => setItemRotation(+e.target.value)} className="w-full h-0.5 appearance-none cursor-pointer" style={{ accentColor: "#c8a96e" }} />
                </div>
                <button onClick={removeSelected} className="w-full py-2 transition-all" style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,80,80,0.7)", cursor: "pointer", border: "1px solid rgba(200,80,80,0.2)", borderRadius: "2px", background: "transparent" }}>
                  Remove
                </button>
              </div>
            )}

            {/* Placed items list */}
            <div className="flex-1 overflow-y-auto p-6" style={{ scrollbarWidth: "none" }}>
              <p className="mb-4" style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,170,110,0.4)" }}>
                Placed ({placedItems.length})
              </p>
              <div className="flex flex-col gap-2">
                {placedItems.map(item => (
                  <motion.div key={item.id} whileHover={{ borderColor: "rgba(200,170,110,0.4)" }} onClick={() => { setSelectedId(item.id); setMode("select"); }}
                    className="flex items-center gap-3 p-3 cursor-pointer rounded"
                    style={{ border: item.id === selectedId ? "1px solid rgba(200,170,110,0.6)" : "1px solid rgba(200,170,110,0.12)", background: item.id === selectedId ? "rgba(200,170,110,0.05)" : "transparent" }}>
                    <img src={item.image} alt={item.name} className="w-9 h-9 object-cover rounded" />
                    <p className="truncate flex-1" style={{ fontFamily: "'Cinzel', serif", fontSize: "10px", letterSpacing: "0.06em", color: "#c8a96e" }}>{item.name.split("Concept")[1] ? `Concept${item.name.split("Concept")[1]}` : item.name}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom actions */}
            <div className="p-6 border-t border-[rgba(200,170,110,0.1)] flex flex-col gap-3">
              {placedItems.length > 0 && (
                <button onClick={() => { setPlacedItems([]); setSelectedId(null); setMode("place"); }}
                  className="w-full py-2 transition-all"
                  style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,100,80,0.6)", cursor: "pointer", border: "1px solid rgba(200,80,80,0.15)", borderRadius: "2px", background: "transparent" }}>
                  Clear All
                </button>
              )}
              <button onClick={onClose} className="w-full py-2.5 transition-all"
                style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#0d0a07", cursor: "pointer", borderRadius: "2px", background: "linear-gradient(135deg, #c8a96e 0%, #e8c98a 50%, #b8914a 100%)", border: "none" }}>
                Done
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}


// ─── AI Decorator ────────────────────────────────────────────────────────────
type AIRecommendation = {
  subcategoryName: string;
  priority: "Essential" | "Recommended" | "Optional";
  reason: string;
  designTip: string;
};

type AIDecoratorResult = {
  overallAssessment: string;
  styleProfile: string;
  colorPalette: string;
  recommendations: AIRecommendation[];
};

const LOADING_PHRASES = [
  "Analyzing spatial composition…",
  "Consulting Vitruvian proportions…",
  "Evaluating light & shadow dynamics…",
  "Curating bespoke recommendations…",
  "Aligning with luxury design principles…",
  "Finalizing your design brief…",
];

function AIDecoratorModal({
  isOpen,
  onClose,
  segmentName,
  segmentDescription,
  segmentImage,
  subcategories,
}: {
  isOpen: boolean;
  onClose: () => void;
  segmentName: string;
  segmentDescription: string;
  segmentImage: string;
  subcategories: ServiceSubcategory[];
}) {
  const [step, setStep] = useState<"setup" | "upload" | "analyzing" | "results">("upload");
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("gemini_api_key") || "");
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [showKeySetup, setShowKeySetup] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [loadingPhrase, setLoadingPhrase] = useState(0);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [result, setResult] = useState<AIDecoratorResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const loadingIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setStep("upload");
      setUploadedImage(null);
      setUploadedFile(null);
      setResult(null);
      setError(null);
      setLoadingProgress(0);
      setLoadingPhrase(0);
      setShowKeySetup(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (step === "analyzing") {
      let phraseIdx = 0;
      let progress = 0;
      loadingIntervalRef.current = window.setInterval(() => {
        progress = Math.min(progress + Math.random() * 12 + 3, 92);
        setLoadingProgress(progress);
        phraseIdx = (phraseIdx + 1) % LOADING_PHRASES.length;
        setLoadingPhrase(phraseIdx);
      }, 900);
    } else {
      if (loadingIntervalRef.current) {
        clearInterval(loadingIntervalRef.current);
      }
    }
    return () => {
      if (loadingIntervalRef.current) clearInterval(loadingIntervalRef.current);
    };
  }, [step]);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setUploadedFile(file);
    const reader = new FileReader();
    reader.onload = e => setUploadedImage(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const useDefaultImage = async () => {
    try {
      const response = await fetch(segmentImage);
      const blob = await response.blob();
      const file = new File([blob], "room.jpg", { type: blob.type });
      handleFile(file);
    } catch {
      // If cross-origin, just set the URL directly and use URL method
      setUploadedImage(segmentImage);
    }
  };

  const saveApiKey = () => {
    localStorage.setItem("gemini_api_key", apiKeyInput);
    setApiKey(apiKeyInput);
    setShowKeySetup(false);
  };

  const imageToBase64 = (dataUrl: string): string => {
    return dataUrl.split(",")[1];
  };

  const analyzeRoom = async () => {
    const effectiveKey = apiKey || localStorage.getItem("gemini_api_key");
    if (!effectiveKey) {
      setShowKeySetup(true);
      return;
    }
    if (!uploadedImage) return;

    setStep("analyzing");
    setError(null);

    const subcatList = subcategories
      .map((s, i) => `${i + 1}. ${s.name}: ${s.description}`)
      .join("\n");

    const prompt = `You are a world-class luxury interior designer with expertise in high-end residential spaces. 

A client has shared a photo of their ${segmentName} and wants your professional recommendations.

Context about this space: ${segmentDescription}

Available design elements for this space:
${subcatList}

Please analyze the uploaded room photo and provide:
1. A concise overall assessment of the current space (2-3 sentences)
2. The style profile you detect (e.g., "Contemporary Minimalist", "Classic European", "Modern Transitional")
3. The dominant color palette you observe
4. Specific recommendations from the available design elements above

IMPORTANT: Respond ONLY with a valid JSON object in exactly this format (no markdown, no extra text):
{
  "overallAssessment": "2-3 sentence assessment of the current space",
  "styleProfile": "detected style name",
  "colorPalette": "brief description of colors observed",
  "recommendations": [
    {
      "subcategoryName": "exact name from the list above",
      "priority": "Essential",
      "reason": "1-2 sentences explaining why this element suits this specific room",
      "designTip": "1 actionable design tip for implementing this element"
    }
  ]
}

Priority must be one of: "Essential", "Recommended", or "Optional".
Include 3-5 recommendations ordered by priority. Only use subcategory names exactly as listed above.`;

    try {
      // Convert image to base64 if it's a data URL
      let imageData: string;
      let mimeType = "image/jpeg";

      if (uploadedImage.startsWith("data:")) {
        imageData = imageToBase64(uploadedImage);
        mimeType = uploadedImage.split(";")[0].split(":")[1] || "image/jpeg";
      } else {
        // It's a URL - fetch it
        const res = await fetch(uploadedImage);
        const blob = await res.blob();
        mimeType = blob.type || "image/jpeg";
        const arrayBuffer = await blob.arrayBuffer();
        const uint8Array = new Uint8Array(arrayBuffer);
        let binary = "";
        uint8Array.forEach(byte => binary += String.fromCharCode(byte));
        imageData = btoa(binary);
      }

      // Try modern Gemini models with fallback
      const modelsToTry = [
        "gemini-2.5-flash",
        "gemini-2.0-flash",
        "gemini-1.5-flash-latest",
        "gemini-1.5-flash"
      ];

      let response: Response | null = null;
      let lastErrorMessage = "";

      for (const modelName of modelsToTry) {
        try {
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${effectiveKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [{
                  parts: [
                    { text: prompt },
                    { inline_data: { mime_type: mimeType, data: imageData } },
                  ],
                }],
                generationConfig: {
                  temperature: 0.7,
                  maxOutputTokens: 1500,
                },
              }),
            }
          );
          if (res.ok) {
            response = res;
            break;
          } else {
            const errData = await res.json().catch(() => ({}));
            lastErrorMessage = errData?.error?.message || `API error ${res.status}`;
          }
        } catch (e: any) {
          lastErrorMessage = e?.message || "Network request failed";
        }
      }

      if (!response) {
        throw new Error(lastErrorMessage || "Failed to analyze image with available Gemini models");
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

      // Extract JSON from the response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Could not parse AI response");

      const parsed: AIDecoratorResult = JSON.parse(jsonMatch[0]);
      setLoadingProgress(100);
      setTimeout(() => {
        setResult(parsed);
        setStep("results");
      }, 600);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please check your API key and try again.");
      setStep("upload");
    }
  };

  const priorityColor = (p: string) => {
    if (p === "Essential") return { bg: "rgba(200,170,110,0.12)", border: "rgba(200,170,110,0.6)", badge: "#c8a96e", text: "#c8a96e" };
    if (p === "Recommended") return { bg: "rgba(200,170,110,0.06)", border: "rgba(200,170,110,0.35)", badge: "rgba(200,170,110,0.7)", text: "rgba(200,170,110,0.85)" };
    return { bg: "transparent", border: "rgba(200,170,110,0.2)", badge: "rgba(200,170,110,0.4)", text: "rgba(200,170,110,0.65)" };
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[80] flex items-center justify-center"
        style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          className="relative flex flex-col w-full max-w-5xl mx-4 overflow-hidden"
          style={{
            background: "#0d0a07",
            border: "1px solid rgba(200,170,110,0.2)",
            borderRadius: "16px",
            maxHeight: "90vh",
            boxShadow: "0 40px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(200,170,110,0.08)",
          }}
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Decorative top bar */}
          <div style={{ height: "2px", background: "linear-gradient(90deg, transparent, #c8a96e 40%, #e8c98a 60%, transparent)", opacity: 0.8 }} />

          {/* Header */}
          <div className="flex items-start justify-between px-8 pt-6 pb-4 shrink-0">
            <div className="flex items-center gap-4">
              {/* AI Icon */}
              <div className="relative w-12 h-12 shrink-0">
                <div className="absolute inset-0 rounded-full" style={{ background: "linear-gradient(135deg, rgba(200,170,110,0.15), rgba(200,170,110,0.05))", border: "1px solid rgba(200,170,110,0.3)" }} />
                <div className="absolute inset-0 flex items-center justify-center text-xl">✦</div>
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ border: "1px solid rgba(200,170,110,0.4)" }}
                  animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>
                    AI-Powered
                  </p>
                  <div style={{ height: "1px", width: "24px", background: "rgba(200,170,110,0.25)" }} />
                  <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>
                    Gemini Vision
                  </p>
                </div>
                <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: "22px", letterSpacing: "0.15em", color: "#c8a96e", textTransform: "uppercase" }}>
                  AI Decorator
                </h2>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "14px", fontStyle: "italic", color: "rgba(200,170,110,0.5)", marginTop: "2px" }}>
                  {segmentName} — Bespoke Design Intelligence
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ color: "rgba(200,170,110,0.7)" }}
                onClick={() => setShowKeySetup(v => !v)}
                className="flex items-center gap-2 px-3 py-1.5 transition-all"
                style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: apiKey ? "rgba(200,170,110,0.45)" : "rgba(200,100,80,0.7)", cursor: "pointer", border: `1px solid ${apiKey ? "rgba(200,170,110,0.2)" : "rgba(200,100,80,0.3)"}`, borderRadius: "2px", background: "transparent" }}
              >
                {apiKey ? "✓ API Key Set" : "⚠ Set API Key"}
              </motion.button>
              <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full transition-all"
                style={{ border: "1px solid rgba(200,170,110,0.25)", color: "rgba(200,170,110,0.5)", fontSize: "18px", cursor: "pointer", background: "transparent" }}>
                ×
              </button>
            </div>
          </div>

          {/* API Key Setup Panel */}
          <AnimatePresence>
            {showKeySetup && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden shrink-0"
              >
                <div className="mx-8 mb-4 p-4 rounded-lg" style={{ background: "rgba(200,170,110,0.05)", border: "1px solid rgba(200,170,110,0.2)" }}>
                  <p className="mb-3" style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "0.15em", color: "rgba(200,170,110,0.7)" }}>
                    Enter your Google Gemini API key to unlock AI analysis. Get one free at{" "}
                    <span style={{ color: "#c8a96e", textDecoration: "underline", cursor: "pointer" }} onClick={() => window.open("https://aistudio.google.com/app/apikey", "_blank")}>
                      aistudio.google.com
                    </span>
                  </p>
                  <div className="flex gap-3">
                    <input
                      type="password"
                      value={apiKeyInput}
                      onChange={e => setApiKeyInput(e.target.value)}
                      placeholder="AIza..."
                      className="flex-1 px-3 py-2 outline-none"
                      style={{
                        fontFamily: "'Jost', sans-serif", fontSize: "12px", letterSpacing: "0.05em",
                        background: "rgba(0,0,0,0.3)", border: "1px solid rgba(200,170,110,0.25)",
                        borderRadius: "4px", color: "#c8a96e",
                      }}
                      onKeyDown={e => e.key === "Enter" && saveApiKey()}
                    />
                    <button onClick={saveApiKey} className="px-4 py-2 transition-all"
                      style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "#0d0a07", cursor: "pointer", borderRadius: "4px", background: "linear-gradient(135deg, #c8a96e, #e8c98a)", border: "none" }}>
                      Save
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div style={{ height: "1px", background: "rgba(200,170,110,0.1)", margin: "0 32px" }} />

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
            <AnimatePresence mode="wait">

              {/* ── UPLOAD STEP ── */}
              {step === "upload" && (
                <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-8">
                  {error && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 rounded-lg flex items-start gap-3"
                      style={{ background: "rgba(200,60,60,0.08)", border: "1px solid rgba(200,60,60,0.25)" }}>
                      <span style={{ color: "rgba(220,80,80,0.9)", fontSize: "16px" }}>⚠</span>
                      <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", letterSpacing: "0.05em", color: "rgba(220,100,100,0.85)", lineHeight: 1.5 }}>{error}</p>
                    </motion.div>
                  )}

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Upload Area */}
                    <div>
                      <p className="mb-4" style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>
                        Upload Your Room Photo
                      </p>
                      <motion.div
                        className="relative flex flex-col items-center justify-center rounded-xl cursor-pointer transition-all"
                        style={{
                          height: "240px",
                          border: isDragging ? "2px dashed rgba(200,170,110,0.7)" : "2px dashed rgba(200,170,110,0.25)",
                          background: isDragging ? "rgba(200,170,110,0.05)" : "rgba(0,0,0,0.2)",
                          borderRadius: "12px",
                        }}
                        onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        whileHover={{ borderColor: "rgba(200,170,110,0.5)", background: "rgba(200,170,110,0.03)" }}
                      >
                        {uploadedImage ? (
                          <>
                            <img src={uploadedImage} alt="Uploaded room" className="absolute inset-0 w-full h-full object-cover rounded-xl" style={{ opacity: 0.85 }} />
                            <div className="absolute inset-0 rounded-xl" style={{ background: "rgba(13,10,7,0.4)", backdropFilter: "blur(2px)" }} />
                            <div className="relative z-10 text-center">
                              <div className="text-3xl mb-2">✓</div>
                              <p style={{ fontFamily: "'Cinzel', serif", fontSize: "13px", letterSpacing: "0.1em", color: "#c8a96e" }}>Photo Ready</p>
                              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.6)", marginTop: "4px" }}>Click to change</p>
                            </div>
                          </>
                        ) : (
                          <div className="text-center px-8">
                            <motion.div className="text-4xl mb-4" animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                              📷
                            </motion.div>
                            <p style={{ fontFamily: "'Cinzel', serif", fontSize: "15px", letterSpacing: "0.1em", color: "rgba(200,170,110,0.7)", marginBottom: "8px" }}>
                              Drop Your Photo Here
                            </p>
                            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.35)" }}>
                              or click to browse
                            </p>
                          </div>
                        )}
                        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && handleFile(e.target.files[0])} />
                      </motion.div>
                    </div>

                    {/* Default Room Preview */}
                    <div>
                      <p className="mb-4" style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>
                        Or Analyze This Space
                      </p>
                      <div className="relative h-[240px] rounded-xl overflow-hidden cursor-pointer group" style={{ border: "1px solid rgba(200,170,110,0.2)" }} onClick={useDefaultImage}>
                        <img src={segmentImage} alt={segmentName} className="absolute inset-0 w-full h-full object-cover" />
                        <div className="absolute inset-0" style={{ background: "rgba(13,10,7,0.3)" }} />
                        <motion.div
                          className="absolute inset-0 flex items-center justify-center"
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                          style={{ background: "rgba(13,10,7,0.6)", backdropFilter: "blur(4px)" }}
                        >
                          <div className="text-center">
                            <p style={{ fontFamily: "'Cinzel', serif", fontSize: "14px", letterSpacing: "0.1em", color: "#c8a96e", marginBottom: "4px" }}>
                              Use This Image
                            </p>
                            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.6)" }}>
                              Analyze the reference space
                            </p>
                          </div>
                        </motion.div>
                        <div className="absolute bottom-4 left-4">
                          <p style={{ fontFamily: "'Cinzel', serif", fontSize: "13px", letterSpacing: "0.1em", color: "#c8a96e", textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>{segmentName}</p>
                          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "8px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>Reference Photo</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* What AI will do */}
                  <div className="mt-8 p-6 rounded-xl" style={{ background: "rgba(200,170,110,0.04)", border: "1px solid rgba(200,170,110,0.1)" }}>
                    <p className="mb-4" style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,170,110,0.5)" }}>
                      What AI Will Analyze
                    </p>
                    <div className="grid grid-cols-3 gap-4">
                      {["Space & Proportions", "Color Palette", "Style DNA"].map((item, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "rgba(200,170,110,0.5)" }} />
                          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "14px", fontStyle: "italic", color: "rgba(200,170,110,0.65)" }}>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Analyze Button */}
                  <div className="mt-8 flex justify-end">
                    <motion.button
                      onClick={analyzeRoom}
                      disabled={!uploadedImage}
                      className="px-10 py-3.5 flex items-center gap-3 transition-all"
                      style={{
                        fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "0.25em", textTransform: "uppercase",
                        color: uploadedImage ? "#0d0a07" : "rgba(200,170,110,0.3)",
                        cursor: uploadedImage ? "pointer" : "not-allowed",
                        borderRadius: "4px",
                        background: uploadedImage ? "linear-gradient(135deg, #c8a96e 0%, #e8c98a 50%, #b8914a 100%)" : "rgba(200,170,110,0.08)",
                        border: uploadedImage ? "none" : "1px solid rgba(200,170,110,0.2)",
                      }}
                      whileHover={uploadedImage ? { opacity: 0.9, scale: 1.02 } : {}}
                      whileTap={uploadedImage ? { scale: 0.97 } : {}}
                    >
                      <span>✦</span>
                      Analyze with AI
                    </motion.button>
                  </div>
                </motion.div>
              )}

              {/* ── ANALYZING STEP ── */}
              {step === "analyzing" && (
                <motion.div key="analyzing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-8 flex flex-col items-center justify-center" style={{ minHeight: "400px" }}>
                  {/* Room preview */}
                  {uploadedImage && (
                    <div className="relative w-full max-w-md h-48 rounded-xl overflow-hidden mb-10" style={{ border: "1px solid rgba(200,170,110,0.2)" }}>
                      <img src={uploadedImage} alt="Room" className="w-full h-full object-cover" style={{ filter: "brightness(0.6) saturate(0.8)" }} />
                      <motion.div
                        className="absolute inset-0"
                        style={{ background: "linear-gradient(135deg, transparent 40%, rgba(200,170,110,0.12))" }}
                        animate={{ opacity: [0.4, 0.8, 0.4] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                      {/* Scanning line */}
                      <motion.div
                        className="absolute left-0 right-0 h-0.5"
                        style={{ background: "linear-gradient(90deg, transparent, rgba(200,170,110,0.8), transparent)" }}
                        animate={{ top: ["0%", "100%", "0%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <p style={{ fontFamily: "'Cinzel', serif", fontSize: "14px", letterSpacing: "0.15em", color: "#c8a96e", textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}>
                          Analyzing…
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Loading phrase */}
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={loadingPhrase}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontStyle: "italic", color: "rgba(200,170,110,0.7)", marginBottom: "24px", textAlign: "center" }}
                    >
                      {LOADING_PHRASES[loadingPhrase]}
                    </motion.p>
                  </AnimatePresence>

                  {/* Progress bar */}
                  <div className="w-full max-w-md">
                    <div className="flex justify-between mb-2">
                      <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.4)" }}>Progress</p>
                      <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", color: "rgba(200,170,110,0.5)" }}>{Math.round(loadingProgress)}%</p>
                    </div>
                    <div className="w-full h-0.5 rounded-full" style={{ background: "rgba(200,170,110,0.1)" }}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: "linear-gradient(90deg, #c8a96e, #e8c98a)" }}
                        animate={{ width: `${loadingProgress}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ── RESULTS STEP ── */}
              {step === "results" && result && (
                <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-8">
                  {/* Top: photo + assessment */}
                  <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-8">
                    {/* Photo */}
                    <div className="lg:col-span-2">
                      {uploadedImage && (
                        <div className="relative h-56 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(200,170,110,0.2)" }}>
                          <img src={uploadedImage} alt="Analyzed room" className="w-full h-full object-cover" />
                          <div className="absolute top-3 left-3 px-3 py-1 rounded" style={{ background: "rgba(13,10,7,0.85)", backdropFilter: "blur(8px)", border: "1px solid rgba(200,170,110,0.25)" }}>
                            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "8px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#c8a96e" }}>AI Analyzed ✦</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Assessment */}
                    <div className="lg:col-span-3 flex flex-col justify-between">
                      <div>
                        <p className="mb-3" style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(200,170,110,0.45)" }}>
                          AI Assessment
                        </p>
                        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "17px", color: "rgba(200,170,110,0.8)", fontStyle: "italic", lineHeight: 1.7 }}>
                          {result.overallAssessment}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mt-5">
                        <div className="p-4 rounded-lg" style={{ background: "rgba(200,170,110,0.05)", border: "1px solid rgba(200,170,110,0.12)" }}>
                          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "8px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,170,110,0.4)", marginBottom: "6px" }}>Style Profile</p>
                          <p style={{ fontFamily: "'Cinzel', serif", fontSize: "13px", letterSpacing: "0.06em", color: "#c8a96e" }}>{result.styleProfile}</p>
                        </div>
                        <div className="p-4 rounded-lg" style={{ background: "rgba(200,170,110,0.05)", border: "1px solid rgba(200,170,110,0.12)" }}>
                          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "8px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(200,170,110,0.4)", marginBottom: "6px" }}>Color Palette</p>
                          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "13px", fontStyle: "italic", color: "rgba(200,170,110,0.75)" }}>{result.colorPalette}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Separator */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex-1 h-[1px]" style={{ background: "rgba(200,170,110,0.12)" }} />
                    <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(200,170,110,0.4)" }}>
                      Designer Recommendations
                    </p>
                    <div className="flex-1 h-[1px]" style={{ background: "rgba(200,170,110,0.12)" }} />
                  </div>

                  {/* Recommendations */}
                  <div className="flex flex-col gap-4">
                    {result.recommendations.map((rec, i) => {
                      const colors = priorityColor(rec.priority);
                      return (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.08 }}
                          className="p-5 rounded-xl"
                          style={{ background: colors.bg, border: `1px solid ${colors.border}` }}
                        >
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <div className="flex items-center gap-3">
                              <span style={{ fontFamily: "'Cinzel', serif", fontSize: "11px", letterSpacing: "0.08em", color: colors.text, lineHeight: 1 }}>
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <h4 style={{ fontFamily: "'Cinzel', serif", fontSize: "14px", letterSpacing: "0.08em", color: colors.text }}>
                                {rec.subcategoryName}
                              </h4>
                            </div>
                            <span
                              className="shrink-0 px-3 py-1 rounded-sm"
                              style={{
                                fontFamily: "'Jost', sans-serif", fontSize: "8px", letterSpacing: "0.2em", textTransform: "uppercase",
                                color: colors.badge,
                                border: `1px solid ${colors.badge}`,
                                background: "transparent",
                              }}
                            >
                              {rec.priority}
                            </span>
                          </div>
                          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", fontStyle: "italic", color: "rgba(200,170,110,0.7)", lineHeight: 1.6, marginBottom: "10px" }}>
                            {rec.reason}
                          </p>
                          <div className="flex items-start gap-2">
                            <span style={{ color: "rgba(200,170,110,0.5)", fontSize: "12px", lineHeight: 1.5 }}>✦</span>
                            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "0.03em", color: "rgba(200,170,110,0.55)", lineHeight: 1.5 }}>
                              {rec.designTip}
                            </p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 mt-8">
                    <motion.button
                      onClick={() => { setStep("upload"); setResult(null); }}
                      className="flex-1 py-3 transition-all"
                      style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(200,170,110,0.6)", cursor: "pointer", border: "1px solid rgba(200,170,110,0.25)", borderRadius: "4px", background: "transparent" }}
                      whileHover={{ borderColor: "rgba(200,170,110,0.5)", color: "#c8a96e" }}
                    >
                      Analyze Another Photo
                    </motion.button>
                    <motion.button
                      onClick={onClose}
                      className="flex-1 py-3 transition-all"
                      style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "#0d0a07", cursor: "pointer", borderRadius: "4px", background: "linear-gradient(135deg, #c8a96e 0%, #e8c98a 50%, #b8914a 100%)", border: "none" }}
                      whileHover={{ opacity: 0.9 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Apply Suggestions
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ServiceRequirementsView({

  service,
  onBack,
  onAddToCart,
  onViewInAR,
}: {
  service: typeof interiorDesignServices[0];
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  onViewInAR: (product: Product) => void;
}) {
  const segments = serviceSegments[service.title];
  const [activeSegmentId, setActiveSegmentId] = useState<string | null>(segments ? segments[0].id : null);
  const [aiDecoratorOpen, setAiDecoratorOpen] = useState(false);
  const [aiDecoratorSegment, setAiDecoratorSegment] = useState<typeof segments[0] | null>(null);
  
  const requiredProductIds = serviceRequirements[service.title] || [];
  const requiredProducts = products.filter((p) => requiredProductIds.includes(p.id));

  const openAIDecorator = (seg: typeof segments[0]) => {
    setAiDecoratorSegment(seg);
    setAiDecoratorOpen(true);
  };

  const ProductCard = ({ product, index }: { product: Product; index: number }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.8, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-[#0d0a07] border border-[rgba(200,170,110,0.15)] rounded-sm overflow-hidden hover:border-[rgba(200,170,110,0.6)] hover:shadow-[0_8px_30px_rgba(200,170,110,0.15)] transition-all duration-500 flex flex-col h-full"
    >
      <div className="aspect-[4/5] overflow-hidden shrink-0 relative">
        <motion.div 
          whileHover={{ scale: 1.08 }} 
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }} 
          className="h-full w-full"
        >
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a07]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </motion.div>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <p
          className="mb-1"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "9px",
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "rgba(200,170,110,0.4)",
          }}
        >
          {product.category}
        </p>
        <h3
          className="mb-2"
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "14px",
            letterSpacing: "0.08em",
            color: "#c8a96e",
          }}
        >
          {product.name}
        </h3>
        <p
          className="mb-4 flex-1"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "13px",
            color: "rgba(200,170,110,0.5)",
            fontStyle: "italic",
            lineHeight: 1.6,
          }}
        >
          {product.description}
        </p>
        <div className="mb-4">
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "20px",
              color: "#c8a96e",
            }}
          >
            ${product.price.toLocaleString()}
          </span>
        </div>
        <div className="flex gap-2 mt-auto">
          <motion.button
            onClick={() => onViewInAR(product)}
            className="flex-1 px-4 py-2 border border-[rgba(200,170,110,0.4)] transition-all"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "10px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#c8a96e",
              cursor: "pointer",
              borderRadius: "2px",
              background: "rgba(0,0,0,0)",
            }}
            whileHover={{
              background: "rgba(200,170,110,0.1)",
              borderColor: "rgba(200,170,110,0.7)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            View in AR
          </motion.button>
          <AddToCartButton onAdd={() => onAddToCart(product)} />
        </div>
      </div>
    </motion.div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pb-24"
    >
      {/* AI Decorator Modal */}
      {aiDecoratorSegment && (
        <AIDecoratorModal
          isOpen={aiDecoratorOpen}
          onClose={() => setAiDecoratorOpen(false)}
          segmentName={aiDecoratorSegment.name}
          segmentDescription={aiDecoratorSegment.description}
          segmentImage={aiDecoratorSegment.image}
          subcategories={aiDecoratorSegment.subcategories || []}
        />
      )}

      <div className="px-13 py-12">
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-[rgba(200,170,110,0.6)] hover:text-[rgba(200,170,110,0.9)] transition-colors"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "11px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          ← Back to Services
        </button>

        <div className="mb-12">
          <span className="block mb-4 text-4xl filter sepia saturate-50 brightness-75">
            {service.icon}
          </span>
          <h1
            className="mb-3"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "32px",
              letterSpacing: "0.15em",
              color: "#c8a96e",
              textTransform: "uppercase",
            }}
          >
            {service.title}
          </h1>
          <p
            className="mb-6"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "16px",
              color: "rgba(200,170,110,0.6)",
              fontStyle: "italic",
              maxWidth: "600px",
            }}
          >
            {service.desc}
          </p>
        </div>

        {segments ? (
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start relative w-full overflow-hidden lg:overflow-visible">
            {/* Interactive Sidebar Navigation for Segments */}
            <div className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24">
              <h3
                className="mb-6"
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "14px",
                  letterSpacing: "0.1em",
                  color: "rgba(200,170,110,0.8)",
                  textTransform: "uppercase",
                  borderBottom: "1px solid rgba(200,170,110,0.2)",
                  paddingBottom: "12px"
                }}
              >
                Curated Spaces
              </h3>
              <div className="flex flex-col gap-3">
                {segments.map((segment) => (
                  <button
                    key={segment.id}
                    onClick={() => setActiveSegmentId(segment.id)}
                    className="block text-left w-full transition-all"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "12px",
                      letterSpacing: "0.1em",
                      color: activeSegmentId === segment.id ? "#c8a96e" : "rgba(200,170,110,0.4)",
                      textTransform: "uppercase",
                      paddingLeft: activeSegmentId === segment.id ? "12px" : "0",
                      borderLeft: activeSegmentId === segment.id ? "2px solid #c8a96e" : "2px solid transparent",
                    }}
                  >
                    {segment.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Content Area for Active Segment - min-w-0 prevents right side cut off */}
            <div className="flex-1 min-w-0 w-full min-h-[800px]">
              <AnimatePresence mode="wait">
                {segments
                  .filter((s) => s.id === activeSegmentId)
                  .map((activeSegment) => {
                    const segmentProducts = products.filter((p) => activeSegment.productIds.includes(p.id));
                    return (
                      <motion.div
                        key={activeSegment.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4 }}
                        className="w-full min-w-0"
                      >
                        <div className="mb-12">
                          {/* Hero image wrapper — responsive aspect ratio & bounds */}
                          <div className="relative mb-8 w-full h-[320px] sm:h-[380px] lg:h-[400px]">
                            <div className="absolute inset-0 rounded-xl overflow-hidden border border-[rgba(200,170,110,0.2)]">
                              <ImageWithFallback
                                src={activeSegment.image}
                                alt={activeSegment.name}
                                className="w-full h-full object-cover object-center"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a07] via-[#0d0a07]/30 to-transparent opacity-90" />
                              <div className="absolute top-6 left-6 px-3 py-1.5 rounded-full" style={{ background: "rgba(13,10,7,0.75)", backdropFilter: "blur(8px)", border: "1px solid rgba(200,170,110,0.3)" }}>
                                <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "#c8a96e" }}>
                                  ✦ Curated Sanctuary
                                </span>
                              </div>
                              <h2
                                className="absolute bottom-6 left-6 md:bottom-8 md:left-8 max-w-[calc(100%-220px)]"
                                style={{
                                  fontFamily: "'Cinzel', serif",
                                  fontSize: "28px",
                                  letterSpacing: "0.1em",
                                  color: "#c8a96e",
                                  textShadow: "0 4px 20px rgba(0,0,0,0.9)",
                                  lineHeight: 1.25,
                                }}
                              >
                                {activeSegment.name}
                              </h2>
                            </div>

                            {/* AI Decorator Button — positioned within container bounds */}
                            <div className="absolute bottom-6 right-6" style={{ zIndex: 30 }}>
                              <motion.button
                                onClick={() => openAIDecorator(activeSegment)}
                                className="flex items-center gap-2 px-5 py-3"
                                style={{
                                  fontFamily: "'Jost', sans-serif",
                                  fontSize: "10px",
                                  letterSpacing: "0.2em",
                                  textTransform: "uppercase",
                                  color: "#0d0a07",
                                  cursor: "pointer",
                                  borderRadius: "4px",
                                  background: "linear-gradient(135deg, #c8a96e 0%, #e8c98a 50%, #b8914a 100%)",
                                  border: "none",
                                  boxShadow: "0 4px 24px rgba(200,170,110,0.6), 0 0 0 1px rgba(200,170,110,0.4)",
                                  fontWeight: 700,
                                }}
                                whileHover={{ scale: 1.06, boxShadow: "0 8px 32px rgba(200,170,110,0.8)" }}
                                whileTap={{ scale: 0.97 }}
                              >
                                <motion.span
                                  animate={{ rotate: [0, 360] }}
                                  transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
                                  style={{ display: "inline-block", fontSize: "13px" }}
                                >
                                  ✦
                                </motion.span>
                                AI Decorator
                              </motion.button>
                            </div>
                          </div>

                          <p
                            style={{
                              fontFamily: "'Cormorant Garamond', serif",
                              fontSize: "18px",
                              color: "rgba(200,170,110,0.65)",
                              fontStyle: "italic",
                              lineHeight: 1.6,
                              maxWidth: "800px",
                            }}
                          >
                            {activeSegment.description}
                          </p>
                        </div>
                        
                        {activeSegment.subcategories && activeSegment.subcategories.length > 0 ? (
                          <SegmentGallery
                            subcategories={activeSegment.subcategories}
                            activeSegmentId={activeSegment.id}
                            activeSegmentName={activeSegment.name}
                            roomImage={activeSegment.image}
                            onAddToCart={onAddToCart}
                            onViewInAR={onViewInAR}
                          />
                        ) : (
                          segmentProducts.length > 0 && (
                            <>
                              <div className="flex items-center gap-4 mb-8">
                                <div className="flex-1 h-[1px] bg-[rgba(200,170,110,0.15)]" />
                                <p
                                  style={{
                                    fontFamily: "'Jost', sans-serif",
                                    fontSize: "10px",
                                    letterSpacing: "0.3em",
                                    textTransform: "uppercase",
                                    color: "rgba(200,170,110,0.5)",
                                  }}
                                >
                                  Materials Featured in this Space
                                </p>
                                <div className="flex-1 h-[1px] bg-[rgba(200,170,110,0.15)]" />
                              </div>
                              <div className="grid gap-6 mb-12" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))" }}>
                                <AnimatePresence mode="popLayout">
                                  {segmentProducts.map((product, index) => (
                                    <ProductCard key={product.id} product={product} index={index} />
                                  ))}
                                </AnimatePresence>
                              </div>
                            </>
                          )
                        )}
                      </motion.div>
                    );
                  })}
              </AnimatePresence>
            </div>
          </div>
        ) : (
          <>
            <p
              className="mb-6"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "11px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "rgba(200,170,110,0.5)",
              }}
            >
              Required Materials & Furnishings
            </p>
            <div className="grid gap-8" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
              {requiredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}

const getCategoryHierarchy = (title: string) => {
  switch (title) {
    case "Chandeliers": return { title: "Lighting Collections", hierarchy: lightingHierarchy };
    case "Rare Marbles": return { title: "Marble Collections", hierarchy: marbleHierarchy };
    case "Mosaic & Inlay Art": return { title: "Mosaic Collections", hierarchy: mosaicHierarchy };
    case "Stained Glass & Lattices": return { title: "Glass Collections", hierarchy: glassHierarchy };
    case "Exotic Hardwoods": return { title: "Wood Collections", hierarchy: woodHierarchy };
    case "Gilded & Metalwork": return { title: "Metal Collections", hierarchy: metalHierarchy };
    case "Heritage Textiles": return { title: "Textile Collections", hierarchy: textileHierarchy };
    case "Decorative Stone & Onyx": return { title: "Stone Collections", hierarchy: stoneHierarchy };
    case "Statement Hardware": return { title: "Hardware Collections", hierarchy: hardwareHierarchy };
    case "Antique Mirrors & Glass": return { title: "Mirror Collections", hierarchy: mirrorHierarchy };
    case "Handcrafted Tiles": return { title: "Tile Collections", hierarchy: tileHierarchy };
    default: return null;
  }
};

function ProductListing({
  category,
  onBack,
  onAddToCart,
  onViewInAR,
}: {
  category: typeof categories[0];
  onBack: () => void;
  onAddToCart: (product: Product) => void;
  onViewInAR: (product: Product) => void;
}) {
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const categoryData = getCategoryHierarchy(category.title);

  const categoryProducts = products.filter((p) => {
    if (p.category !== category.title) return false;
    if (categoryData && selectedSubCategory) {
      return p.subCategory === selectedSubCategory || p.parentCategory === selectedSubCategory;
    }
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      <div className="px-13 py-12">
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-[rgba(200,170,110,0.6)] hover:text-[rgba(200,170,110,0.9)] transition-colors"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "11px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          ← Back to Store
        </button>

        <div className="mb-12">
          <span className="block mb-4 text-4xl filter sepia saturate-50 brightness-75">
            {category.icon}
          </span>
          <h1
            className="mb-3"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "32px",
              letterSpacing: "0.15em",
              color: "#c8a96e",
              textTransform: "uppercase",
            }}
          >
            {category.title}
          </h1>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "16px",
              color: "rgba(200,170,110,0.6)",
              fontStyle: "italic",
              maxWidth: "600px",
            }}
          >
            {category.desc}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {categoryData && (
            <div className="w-full lg:w-64 shrink-0">
              <h3
                className="mb-6"
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "14px",
                  letterSpacing: "0.1em",
                  color: "rgba(200,170,110,0.8)",
                  textTransform: "uppercase",
                  borderBottom: "1px solid rgba(200,170,110,0.2)",
                  paddingBottom: "12px"
                }}
              >
                {categoryData.title}
              </h3>
              <div className="space-y-6">
                <button
                   onClick={() => setSelectedSubCategory(null)}
                   className="block text-left w-full transition-colors"
                   style={{
                     fontFamily: "'Jost', sans-serif",
                     fontSize: "12px",
                     letterSpacing: "0.1em",
                     color: selectedSubCategory === null ? "#c8a96e" : "rgba(200,170,110,0.6)",
                     textTransform: "uppercase",
                     marginBottom: "16px"
                   }}
                >
                  All {category.title}
                </button>
                {categoryData.hierarchy.map((mainCat) => (
                  <div key={mainCat.title} className="mb-4">
                    <button
                      onClick={() => setSelectedSubCategory(mainCat.title)}
                      className="block text-left w-full mb-3 hover:text-[#c8a96e] transition-colors"
                      style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: "13px",
                        letterSpacing: "0.05em",
                        color: selectedSubCategory === mainCat.title ? "#c8a96e" : "rgba(200,170,110,0.9)",
                      }}
                    >
                      {mainCat.title}
                    </button>
                    <div className="flex flex-col gap-2 pl-4 border-l border-[rgba(200,170,110,0.15)]">
                      {mainCat.subcategories.map((sub: string) => (
                        <button
                          key={sub}
                          onClick={() => setSelectedSubCategory(sub)}
                          className="block text-left w-full hover:text-[rgba(200,170,110,1)] transition-colors"
                          style={{
                            fontFamily: "'Jost', sans-serif",
                            fontSize: "11px",
                            letterSpacing: "0.05em",
                            color: selectedSubCategory === sub ? "#c8a96e" : "rgba(200,170,110,0.5)",
                          }}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex-1 grid gap-8" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", alignContent: "start" }}>
            <AnimatePresence mode="popLayout">
              {categoryProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="group bg-[#0d0a07] border border-[rgba(200,170,110,0.15)] rounded-sm overflow-hidden hover:border-[rgba(200,170,110,0.6)] hover:shadow-[0_8px_30px_rgba(200,170,110,0.15)] transition-all duration-500 flex flex-col h-full"
                >
                  <div className="aspect-[4/5] overflow-hidden shrink-0 relative">
                    <motion.div 
                      whileHover={{ scale: 1.08 }} 
                      transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }} 
                      className="h-full w-full"
                    >
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a07]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    </motion.div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p
                      className="mb-1"
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "9px",
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                        color: "rgba(200,170,110,0.4)",
                      }}
                    >
                      {product.subCategory ? `${product.parentCategory} / ${product.subCategory}` : product.category}
                    </p>
                    <h3
                      className="mb-2"
                      style={{
                        fontFamily: "'Cinzel', serif",
                        fontSize: "14px",
                        letterSpacing: "0.08em",
                        color: "#c8a96e",
                      }}
                    >
                      {product.name}
                    </h3>
                    <p
                      className="mb-4 flex-1"
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "13px",
                        color: "rgba(200,170,110,0.5)",
                        fontStyle: "italic",
                        lineHeight: 1.6,
                      }}
                    >
                      {product.description}
                    </p>
                    <div className="mb-4">
                      <span
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          fontSize: "20px",
                          color: "#c8a96e",
                        }}
                      >
                        ${product.price.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex gap-2 mt-auto">
                      <motion.button
                        onClick={() => onViewInAR(product)}
                        className="flex-1 px-4 py-2 border border-[rgba(200,170,110,0.4)] transition-all"
                        style={{
                          fontFamily: "'Jost', sans-serif",
                          fontSize: "10px",
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "#c8a96e",
                          cursor: "pointer",
                          borderRadius: "2px",
                          background: "rgba(0,0,0,0)",
                        }}
                        whileHover={{
                          background: "rgba(200,170,110,0.1)",
                          borderColor: "rgba(200,170,110,0.7)",
                        }}
                        whileTap={{ scale: 0.95 }}
                      >
                        View in AR
                      </motion.button>
                      <AddToCartButton onAdd={() => onAddToCart(product)} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CategoryCard({ category, index, onClick }: { category: typeof categories[0]; index: number; onClick?: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-[#0d0a07] overflow-hidden cursor-pointer rounded-sm border border-[rgba(200,170,110,0.1)] hover:border-[rgba(200,170,110,0.4)] transition-all duration-700 shadow-lg hover:shadow-[0_10px_40px_rgba(200,170,110,0.12)]"
      onClick={onClick}
    >
      {/* Image background with overlay */}
      <div className="absolute inset-0">
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <ImageWithFallback
            src={category.image}
            alt={category.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0a07]/85 via-[#0d0a07]/70 to-[#0d0a07]/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a07] via-transparent to-transparent opacity-90" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-[#c8a96e]/0 to-[#c8a96e]/5"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Top accent line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#c8a96e] to-transparent"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      {/* Content */}
      <div className="relative p-10">
        <span
          className="block mb-4 opacity-30"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "11px",
            letterSpacing: "0.3em",
            color: "rgba(200,170,110,1)"
          }}
        >
          {category.number}
        </span>

        <span className="block mb-4 text-3xl filter sepia saturate-50 brightness-75">
          {category.icon}
        </span>

        <h3
          className="mb-2"
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "15px",
            fontWeight: 400,
            letterSpacing: "0.12em",
            color: "#c8a96e",
            textTransform: "uppercase"
          }}
        >
          {category.title}
        </h3>

        <p
          className="mb-4"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "15.5px",
            color: "rgba(225, 200, 150, 0.95)",
            lineHeight: 1.6,
            fontStyle: "italic",
            textShadow: "0 2px 8px rgba(0,0,0,0.95), 0 1px 2px rgba(0,0,0,0.8)",
            letterSpacing: "0.02em"
          }}
        >
          {category.desc}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {category.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "9px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(210,180,120,0.9)",
                border: "1px solid rgba(200,170,110,0.4)",
                background: "rgba(10, 8, 5, 0.6)",
                backdropFilter: "blur(2px)",
                textShadow: "0 1px 4px rgba(0,0,0,1)"
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Arrow */}
        <motion.div
          className="absolute right-7 bottom-7"
          initial={{ x: 0, opacity: 0.2 }}
          whileHover={{ x: 4, opacity: 0.7 }}
          transition={{ duration: 0.3 }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "18px",
            color: "rgba(200,170,110,1)"
          }}
        >
          →
        </motion.div>
      </div>
    </motion.div>
  );
}

function AddToCartButton({ onAdd }: { onAdd: () => void }) {
  const [isAdded, setIsAdded] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAdded) return;
    onAdd();
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.button
      onClick={handleClick}
      className="flex-1 px-4 py-2 transition-all relative overflow-hidden flex items-center justify-center"
      style={{
        fontFamily: "'Jost', sans-serif",
        fontSize: "10px",
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: isAdded ? "#c8a96e" : "#0d0a07",
        cursor: isAdded ? "default" : "pointer",
        borderRadius: "2px",
        background: isAdded ? "rgba(200,170,110,0.15)" : "linear-gradient(135deg, #c8a96e 0%, #e8c98a 50%, #b8914a 100%)",
        border: isAdded ? "1px solid rgba(200,170,110,0.5)" : "1px solid transparent",
      }}
      whileHover={!isAdded ? { opacity: 0.9 } : {}}
      whileTap={!isAdded ? { scale: 0.95 } : {}}
      animate={isAdded ? { scale: [1, 1.05, 1] } : {}}
      transition={{ duration: 0.3 }}
    >
      <AnimatePresence mode="wait">
        {isAdded ? (
          <motion.span
            key="added"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center justify-center gap-2"
          >
            <span style={{ fontSize: "12px" }}>✓</span> Added
          </motion.span>
        ) : (
          <motion.span
            key="add"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            Add to Cart
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function AboutUs({ onBack }: { onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen"
    >
      <div className="px-13 py-12">
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-[rgba(200,170,110,0.6)] hover:text-[rgba(200,170,110,0.9)] transition-colors"
          style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase" }}
        >
          ← Back to Home
        </button>

        <div className="mb-16 text-center max-w-4xl mx-auto">
          <span className="block mb-6 text-4xl filter sepia saturate-50 brightness-75">
            🏛
          </span>
          <h1
            className="mb-8"
            style={{ fontFamily: "'Cinzel', serif", fontSize: "42px", letterSpacing: "0.15em", color: "#c8a96e", textTransform: "uppercase" }}
          >
            Our Legacy
          </h1>
          <div className="relative w-full h-[400px] mb-12 rounded-xl overflow-hidden border border-[rgba(200,170,110,0.2)]">
            <ImageWithFallback src={pools.gallery[0]} alt="Inteo Architecture" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a07] via-[#0d0a07]/30 to-transparent opacity-90" />
          </div>
          
          <div className="space-y-8 text-left max-w-3xl mx-auto">
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", color: "rgba(225, 200, 150, 0.95)", fontStyle: "italic", lineHeight: 1.8 }}>
              At Inteo, we believe that true luxury resides in the intersection of architectural heritage and uncompromising craftsmanship. For over two decades, our maison has been dedicated to curating the most extraordinary materials and furnishings from across the globe.
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", color: "rgba(225, 200, 150, 0.95)", fontStyle: "italic", lineHeight: 1.8 }}>
              Whether it is the rare Italian calacatta marble sourced from the storied quarries of Carrara, or bespoke hand-forged bronze fixtures from Parisian ateliers, every element in our collection is selected to command reverence and stand the test of time.
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", color: "rgba(225, 200, 150, 0.95)", fontStyle: "italic", lineHeight: 1.8 }}>
              We do not merely design spaces; we craft enduring legacies. Welcome to Inteo.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isStoreOpen, setIsStoreOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<typeof categories[0] | null>(null);
  const [selectedService, setSelectedService] = useState<typeof interiorDesignServices[0] | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAROpen, setIsAROpen] = useState(false);
  const [arProduct, setArProduct] = useState<Product | null>(null);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0);
    });
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCategoryClick = (category: typeof categories[0]) => {
    setSelectedCategory(category);
    setIsStoreOpen(false);
  };

  const handleBackToStore = () => {
    setSelectedCategory(null);
    setIsStoreOpen(true);
  };

  const handleStoreClick = () => {
    setIsStoreOpen(true);
    setSelectedCategory(null);
  };

  const handleServiceClick = (service: typeof interiorDesignServices[0]) => {
    setSelectedService(service);
  };

  const handleBackToHome = () => {
    setSelectedService(null);
  };

  const handleViewInAR = (product: Product) => {
    setArProduct(product);
    setIsAROpen(true);
  };

  const handleAboutClick = () => {
    setIsAboutOpen(true);
    setIsStoreOpen(false);
    setSelectedCategory(null);
    setSelectedService(null);
  };

  const handleBackFromAbout = () => {
    setIsAboutOpen(false);
  };

  return (
    <div
      className="min-h-screen relative overflow-x-hidden"
      style={{ background: "#0d0a07", fontFamily: "'Jost', sans-serif" }}
    >
      {/* Login Modal */}
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />

      {/* Cart Sidebar */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemove={handleRemoveItem}
      />

      {/* AR Viewer */}
      <ARViewer
        isOpen={isAROpen}
        onClose={() => setIsAROpen(false)}
        product={arProduct}
      />

      {/* Background textures */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, #2a1f12 0%, transparent 65%), radial-gradient(ellipse 40% 30% at 80% 80%, #1a100a 0%, transparent 60%), #0d0a07"
          }}
        />
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")"
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <motion.nav
          className="flex items-center justify-between px-13 py-7 border-b border-[rgba(180,150,90,0.18)]"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <button
            onClick={handleAboutClick}
            className="transition-colors hover:text-[#e8c98a]"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "13px",
              letterSpacing: "0.35em",
              color: "rgba(200,170,110,0.5)",
              textTransform: "uppercase",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: 0
            }}
          >
            Inteo &nbsp;·&nbsp; Maison de Luxe
          </button>
          <div className="flex items-center gap-3">
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative px-5 py-2.5 transition-all hover:bg-[rgba(200,170,110,0.06)]"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "12px",
                fontWeight: 400,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#c8a96e",
                border: "1px solid rgba(200,170,110,0.35)",
                borderRadius: "1px",
                cursor: "pointer",
                background: "rgba(0,0,0,0)"
              }}
            >
              My Cart
              {cartItemCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{
                    background: "linear-gradient(135deg, #c8a96e 0%, #e8c98a 50%, #b8914a 100%)",
                    fontSize: "10px",
                    color: "#0d0a07",
                    fontFamily: "'Jost', sans-serif",
                  }}
                >
                  {cartItemCount}
                </span>
              )}
            </button>
            {/* Log In — outlined ghost button */}
            <button
              onClick={() => setIsLoginOpen(true)}
              className="px-7 py-2.5 transition-all hover:bg-[rgba(200,170,110,0.06)]"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "12px",
                fontWeight: 400,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#c8a96e",
                border: "1px solid rgba(200,170,110,0.35)",
                borderRadius: "1px",
                cursor: "pointer",
                background: "rgba(0,0,0,0)"
              }}
            >
              Log In
            </button>
            {/* Sign In — solid gold button */}
            <button
              onClick={() => setIsLoginOpen(true)}
              className="px-7 py-2.5 border-none transition-opacity hover:opacity-85"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "12px",
                fontWeight: 400,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#0d0a07",
                background: "linear-gradient(135deg, #c8a96e 0%, #e8c98a 50%, #b8914a 100%)",
                borderRadius: "1px",
                cursor: "pointer"
              }}
            >
              Sign In
            </button>
          </div>
        </motion.nav>

        {/* About Us View */}
        {isAboutOpen && (
          <AboutUs onBack={handleBackFromAbout} />
        )}

        {/* Hero */}
        {!isAboutOpen && !isStoreOpen && !selectedCategory && !selectedService && (
          <motion.div
            ref={heroRef}
            className="text-center px-10 py-18"
            style={{ opacity, scale }}
          >
          <motion.p
            className="mb-6"
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "10px",
              letterSpacing: "0.5em",
              textTransform: "uppercase",
              color: "rgba(200,170,110,0.55)"
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Curated Interiors of the World
          </motion.p>

          <motion.div
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(72px, 14vw, 130px)",
              fontWeight: 400,
              letterSpacing: "0.18em",
              lineHeight: 1,
              background: "linear-gradient(180deg, #e8c98a 0%, #c8a96e 45%, #8a6530 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              marginBottom: "20px"
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            INTEO
          </motion.div>

          <motion.p
            className="mb-13"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "18px",
              fontStyle: "italic",
              color: "rgba(200,170,110,0.45)",
              letterSpacing: "0.12em"
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Where architecture meets antiquity
          </motion.p>

          <motion.div
            className="flex items-center justify-center gap-4 mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <div className="w-20 h-[0.5px] bg-[rgba(200,170,110,0.3)]" />
            <div
              className="w-1.5 h-1.5 bg-[#c8a96e] opacity-60"
              style={{ transform: "rotate(45deg)" }}
            />
            <div className="w-20 h-[0.5px] bg-[rgba(200,170,110,0.3)]" />
          </motion.div>
        </motion.div>
        )}

        {/* Store Button */}
        {!isAboutOpen && !isStoreOpen && !selectedCategory && !selectedService && (
          <motion.div
            className="flex items-center justify-center px-10 mb-24"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.button
              onClick={handleStoreClick}
              className="px-16 py-5 border border-[rgba(200,170,110,0.4)] transition-all relative overflow-hidden group"
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "14px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#c8a96e",
                cursor: "pointer",
                borderRadius: "2px",
                background: "rgba(0,0,0,0)",
              }}
              whileHover={{
                background: "rgba(200,170,110,0.08)",
                borderColor: "rgba(200,170,110,0.8)"
              }}
              transition={{ duration: 0.25 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(200,170,110,0.1)] to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
              <span className="relative">Store</span>
            </motion.button>
          </motion.div>
        )}

        {/* Store View */}
        {!isAboutOpen && isStoreOpen && !selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="px-13 py-8">
              <button
                onClick={() => setIsStoreOpen(false)}
                className="mb-4 flex items-center gap-2 text-[rgba(200,170,110,0.6)] hover:text-[rgba(200,170,110,0.9)] transition-colors"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "11px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                ← Back to Home
              </button>
            </div>

            <motion.p
              className="text-center px-10 mb-12"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.5em",
                textTransform: "uppercase",
                color: "rgba(200,170,110,0.4)"
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              Browse our collections
            </motion.p>

            <div
              className="grid gap-6 px-13 mb-24"
              style={{
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))"
              }}
            >
              {categories.map((category, index) => (
                <CategoryCard
                  key={category.number}
                  category={category}
                  index={index}
                  onClick={() => handleCategoryClick(category)}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Product Listing View */}
        {!isAboutOpen && selectedCategory && (
          <ProductListing
            category={selectedCategory}
            onBack={handleBackToStore}
            onAddToCart={handleAddToCart}
            onViewInAR={handleViewInAR}
          />
        )}

        {/* Service Requirements View */}
        {!isAboutOpen && selectedService && (
          <ServiceRequirementsView
            service={selectedService}
            onBack={handleBackToHome}
            onAddToCart={handleAddToCart}
            onViewInAR={handleViewInAR}
          />
        )}

        {/* Interior Design Services Section */}
        {!isAboutOpen && !isStoreOpen && !selectedCategory && !selectedService && (
          <>
            <motion.p
              className="text-center px-10 mb-12"
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.5em",
                textTransform: "uppercase",
                color: "rgba(200,170,110,0.4)"
              }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Interior Design Services
            </motion.p>

            {/* Interior Design Services Grid */}
            <div
              className="grid gap-6 px-13 mb-24"
              style={{
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))"
              }}
            >
              {interiorDesignServices.map((service, index) => (
                <CategoryCard
                  key={service.number}
                  category={service}
                  index={index}
                  onClick={() => handleServiceClick(service)}
                />
              ))}
            </div>

            {/* Featured Banner */}
            <motion.div
              className="flex items-center justify-between px-13 py-13 border-b border-[rgba(200,170,110,0.1)] flex-wrap gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <p
                  className="mb-2"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "9px",
                    letterSpacing: "0.45em",
                    textTransform: "uppercase",
                    color: "rgba(200,170,110,0.35)"
                  }}
                >
                  Current focus
                </p>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "32px",
                    color: "rgba(200,170,110,0.8)",
                    fontStyle: "italic"
                  }}
                >
                  The Persian Marble Collection — Spring 2026
                </p>
              </div>
              <motion.button
                className="px-8 py-3 border border-[rgba(200,170,110,0.4)] transition-all"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "10px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#c8a96e",
                  cursor: "pointer",
                  background: "rgba(0,0,0,0)",
                }}
                whileHover={{
                  background: "rgba(200,170,110,0.06)",
                  borderColor: "rgba(200,170,110,0.7)"
                }}
                transition={{ duration: 0.25 }}
              >
                Explore Collection
              </motion.button>
            </motion.div>

            {/* Footer */}
            <div className="flex items-center justify-between px-13 py-9 flex-wrap gap-4">
              <div
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "11px",
                  letterSpacing: "0.3em",
                  color: "rgba(200,170,110,0.25)"
                }}
              >
                INTEO
              </div>
              <div
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "11px",
                  color: "rgba(200,170,110,0.2)",
                  letterSpacing: "0.1em"
                }}
              >
                By appointment · Mumbai · Milan · London
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}