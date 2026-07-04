import { pools, gi } from "./pools";

type ServiceSubcategory = {
  name: string;
  description: string;
  images: string[];
};

export type ServiceSegment = {
  id: string;
  name: string;
  description: string;
  image: string;
  productIds: string[];
  subcategories?: ServiceSubcategory[];
};

// --- Bungalows ---
export const bungalowsSegments: ServiceSegment[] = [
  {
    id: "bu-foyer",
    name: "Grand Entrance & Foyer",
    description: "A welcoming single-story entrance crafted with natural elements, showcasing open-sky lanterns, hand-carved teak columns, and rich stone thresholds.",
    image: pools.foyer[0],
    productIds: ["ch1", "sh1", "am2", "light-0-3-0"],
    subcategories: [
      {
        name: "Single-Story Entry Designs",
        description: "Bespoke macassar ebony joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Artistic Entry Installations",
        description: "Bespoke brushed brass panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Open Entrance Galleries",
        description: "Bespoke polished copper lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Heritage Architectural Entries",
        description: "Bespoke honed travertine flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.stairs)
      },
      {
        name: "Contemporary Minimalist Entries",
        description: "Bespoke Belgian linen upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Statement Foyer Lighting",
        description: "Bespoke Bianco Carrara marble architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      }
    ]
  },
  {
    id: "bu-living",
    name: "Primary Formal Living Room",
    description: "Intimate and flowing living rooms centered around custom floor hearths, low-profile seating, and seamless glass transitions to lush garden verandas.",
    image: pools.living[1],
    productIds: ["rm3", "sg4", "light-6-2-0", "am2"],
    subcategories: [
      {
        name: "Double-Height Living Spaces",
        description: "Bespoke brushed brass lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Feature Wall Installations",
        description: "Bespoke polished copper flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Custom Statement Lighting",
        description: "Bespoke honed travertine upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Modular Seating Arrangements",
        description: "Bespoke Belgian linen architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Large Format Rugs & Textiles",
        description: "Bespoke Bianco Carrara marble hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Fireplace Focal Points",
        description: "Bespoke textured walnut screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Connection to Outdoor Spaces",
        description: "Bespoke oxidized bronze fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      }
    ]
  },
  {
    id: "bu-kitchen",
    name: "Open Kitchen & Dining",
    description: "An open-concept culinary hub showcasing waterfall stone prep islands, custom oak millwork, and a warm dining space framing outdoor gardens.",
    image: pools.kitchen[2],
    productIds: ["eh3", "rm3", "sh2", "ds1"],
    subcategories: [
      {
        name: "Large Island Kitchens",
        description: "Bespoke polished copper upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Marble & Stone Countertops",
        description: "Bespoke honed travertine architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Open Kitchen-to-Dining Flow",
        description: "Bespoke Belgian linen hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Premium Appliances",
        description: "Bespoke Bianco Carrara marble screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Custom Cabinetry & Storage",
        description: "Bespoke textured walnut fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Island Pendant Lighting",
        description: "Bespoke oxidized bronze display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Dining Table Settings",
        description: "Bespoke Italian terrazzo ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Kitchen-Dining Ambiance",
        description: "Bespoke Venetian plaster shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      }
    ]
  },
  {
    id: "bu-master",
    name: "Master Bedroom Suite",
    description: "A ground-floor sanctuary draped in linen, warm indirect lighting, and opening to a private garden patio with outdoor plunge bath.",
    image: pools.bedroom[3],
    productIds: ["ht3", "am3", "eh1", "light-1-0-2"],
    subcategories: [
      {
        name: "Ground-Floor Master Suites",
        description: "Bespoke honed travertine hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Comfortable Bed Designs",
        description: "Bespoke Belgian linen screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Seating Niches & Reading Areas",
        description: "Bespoke Bianco Carrara marble fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Warm Ambient Lighting",
        description: "Bespoke textured walnut display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Connection to Private Outdoor",
        description: "Bespoke oxidized bronze ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Custom Headboard Walls",
        description: "Bespoke Italian terrazzo shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Layered Textiles & Rugs",
        description: "Bespoke Venetian plaster joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Personal Art Collections",
        description: "Bespoke aged teak wood panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "bu-bathroom",
    name: "Spa-Inspired Bathrooms",
    description: "A retreat for replenishment, adorned with freestanding stone soaking tubs, dual floating vanities, and frameless glass rain showers.",
    image: pools.bathroom[4],
    productIds: ["ds3", "sh3", "hct1", "light-3-0-0"],
    subcategories: [
      {
        name: "Freestanding Soaking Tubs",
        description: "Bespoke Belgian linen fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Walk-In Shower Systems",
        description: "Bespoke Bianco Carrara marble display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Dual Vanity Designs",
        description: "Bespoke textured walnut ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Natural Stone Finishes",
        description: "Bespoke oxidized bronze shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Heated Flooring Systems",
        description: "Bespoke Italian terrazzo joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gym)
      },
      {
        name: "Wellness Lighting",
        description: "Bespoke Venetian plaster panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Steam Rooms & Saunas",
        description: "Bespoke aged teak wood lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gym)
      },
      {
        name: "Spa Accessories & Details",
        description: "Bespoke silk velvet flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      }
    ]
  },
  {
    id: "bu-guest",
    name: "Guest Bedrooms",
    description: "Airy and inviting sleeping chambers for visitors, complete with private ensuite shower zones and cozy window daybeds.",
    image: pools.bedroom[5],
    productIds: ["ht3", "am2", "eh3", "light-1-2-0"],
    subcategories: [
      {
        name: "Comfortable Guest Beds",
        description: "Bespoke Bianco Carrara marble ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Ensuite Bathroom Guest Rooms",
        description: "Bespoke textured walnut shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Guest Room Ambiance",
        description: "Bespoke oxidized bronze joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Multi-Functional Furniture",
        description: "Bespoke Italian terrazzo panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Quality Linens & Textiles",
        description: "Bespoke Venetian plaster lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Soft Accent Lighting",
        description: "Bespoke aged teak wood flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Guest Amenities Display",
        description: "Bespoke silk velvet upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Private Sitting Areas",
        description: "Bespoke macassar ebony architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      }
    ]
  },
  {
    id: "bu-office",
    name: "Home Office & Study",
    description: "A quiet work retreat focused on natural daylight, featuring built-in oak bookshelves, ergonomic seating, and low-glare task setups.",
    image: pools.library[6],
    productIds: ["eh2", "gm3", "sh4", "light-1-2-0"],
    subcategories: [
      {
        name: "Dedicated Office Spaces",
        description: "Bespoke textured walnut joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Custom Desks & Workstations",
        description: "Bespoke oxidized bronze panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Built-in Shelving & Storage",
        description: "Bespoke Italian terrazzo lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Task & Ambient Lighting",
        description: "Bespoke Venetian plaster flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Video Conference Setup",
        description: "Bespoke aged teak wood upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.theater)
      },
      {
        name: "Comfort Seating",
        description: "Bespoke silk velvet architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Acoustic Treatments",
        description: "Bespoke macassar ebony hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.theater)
      },
      {
        name: "Organized Office Design",
        description: "Bespoke brushed brass screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      }
    ]
  },
  {
    id: "bu-recreation",
    name: "Recreation & Entertainment",
    description: "A dedicated home games parlor and cinema zone featuring comfortable leather sofas, bar counters, and dynamic display shelving.",
    image: pools.theater[7],
    productIds: ["ht1", "light-4-0-0", "eh3", "ds2"],
    subcategories: [
      {
        name: "Home Theater Spaces",
        description: "Bespoke oxidized bronze lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.theater)
      },
      {
        name: "Game Room Setups",
        description: "Bespoke Italian terrazzo flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gym)
      },
      {
        name: "Casual Seating Areas",
        description: "Bespoke Venetian plaster upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Entertainment Lighting",
        description: "Bespoke aged teak wood architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Audio/Visual Integration",
        description: "Bespoke silk velvet hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.theater)
      },
      {
        name: "Bar Counter Areas",
        description: "Bespoke macassar ebony screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bar)
      },
      {
        name: "Billiards & Gaming Tables",
        description: "Bespoke brushed brass fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gym)
      },
      {
        name: "Recreation Room Decor",
        description: "Bespoke polished copper display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "bu-outdoor",
    name: "Outdoor Living & Verandas",
    description: "Shaded verandas, stone-paved dining pergolas, and structural fireplaces overlooking landscaped pools and specimen greenery.",
    image: pools.outdoor[8],
    productIds: ["hct4", "sh1", "rm3", "light-8-0-0"],
    subcategories: [
      {
        name: "Large Covered Verandas",
        description: "Bespoke Italian terrazzo upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Terrace & Patio Designs",
        description: "Bespoke Venetian plaster architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Outdoor Lounge Furniture",
        description: "Bespoke aged teak wood hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Landscape Lighting",
        description: "Bespoke silk velvet screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Garden Integration",
        description: "Bespoke macassar ebony fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Fire Pits & Heating",
        description: "Bespoke brushed brass display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Dining Pergolas",
        description: "Bespoke polished copper ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Natural Material Finishes",
        description: "Bespoke honed travertine shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      }
    ]
  }
];

// --- Royalpalaces ---
export const royalPalacesSegments: ServiceSegment[] = [
  {
    id: "rp-throne",
    name: "Throne Room & State Hall",
    description: "Palatial state chambers defined by monumental gilded domes, hand-cut crystal chandeliers, marble columns, and velvet throne daises.",
    image: pools.ballroom[0],
    productIds: ["ch4", "mi1", "sg1", "gm1"],
    subcategories: [
      {
        name: "Grand Throne Configurations",
        description: "Bespoke macassar ebony joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.ballroom)
      },
      {
        name: "Ceremonial Staging",
        description: "Bespoke brushed brass panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.ballroom)
      },
      {
        name: "Ornate Wall Treatments",
        description: "Bespoke polished copper lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Dramatic Chandeliers",
        description: "Bespoke honed travertine flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Gold & Precious Finishes",
        description: "Bespoke Belgian linen upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Marble Flooring",
        description: "Bespoke Bianco Carrara marble architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Grand Scale Design",
        description: "Bespoke textured walnut hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.ballroom)
      },
      {
        name: "Throne Dais & Platform",
        description: "Bespoke oxidized bronze screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.stairs)
      },
      {
        name: "State Portrait Galleries",
        description: "Bespoke Italian terrazzo fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "rp-reception",
    name: "Grand State Reception Hall",
    description: "Soaring multi-story halls detailed with majestic columns, monumental frescoes, and formal seating arrays designed for state visitors.",
    image: pools.ballroom[1],
    productIds: ["ch4", "mi1", "gm2", "am1"],
    subcategories: [
      {
        name: "Multi-Story Reception Spaces",
        description: "Bespoke brushed brass lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.ballroom)
      },
      {
        name: "Ornate Ceiling Details",
        description: "Bespoke polished copper flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Architectural Columns",
        description: "Bespoke honed travertine upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Grand Chandeliers",
        description: "Bespoke Belgian linen architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Formal Seating Arrangements",
        description: "Bespoke Bianco Carrara marble hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Royal Carpet & Rugs",
        description: "Bespoke textured walnut screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Heritage Artwork",
        description: "Bespoke oxidized bronze fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Diplomatic Reception Layout",
        description: "Bespoke Italian terrazzo display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "State Reception Decor",
        description: "Bespoke Venetian plaster ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "rp-ballroom",
    name: "Royal Ballroom",
    description: "A monumental double-height ballroom designed for grand state dinners and receptions, reflecting light through towering mirrors and double crystal runs.",
    image: pools.ballroom[2],
    productIds: ["ch4", "rm1", "gm2", "ht2"],
    subcategories: [
      {
        name: "Massive Dance Floors",
        description: "Bespoke polished copper upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.ballroom)
      },
      {
        name: "Crystal Chandeliers",
        description: "Bespoke honed travertine architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Ornate Crown Molding",
        description: "Bespoke Belgian linen hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Formal Ballroom Seating",
        description: "Bespoke Bianco Carrara marble screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Musician Platforms",
        description: "Bespoke textured walnut fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.stairs)
      },
      {
        name: "Dramatic Drapery",
        description: "Bespoke oxidized bronze display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Ballroom Lighting Design",
        description: "Bespoke Italian terrazzo ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Grand Staircases",
        description: "Bespoke Venetian plaster shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.stairs)
      },
      {
        name: "Formal Ball Setup",
        description: "Bespoke aged teak wood joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.ballroom)
      }
    ]
  },
  {
    id: "rp-private",
    name: "Royal Private Quarters",
    description: "The sovereign's personal apartments, featuring four-poster canopy beds, gold wainscoting, and warm fireplace lounges.",
    image: pools.bedroom[3],
    productIds: ["ht3", "rm1", "am3", "eh2"],
    subcategories: [
      {
        name: "Private Bedroom Suites",
        description: "Bespoke honed travertine hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Royal Four-Poster Beds",
        description: "Bespoke Belgian linen screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Sitting Rooms & Parlors",
        description: "Bespoke Bianco Carrara marble fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Private Fireplaces",
        description: "Bespoke textured walnut display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Personal Art Collections",
        description: "Bespoke oxidized bronze ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Warm Intimate Lighting",
        description: "Bespoke Italian terrazzo shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Heritage Textiles",
        description: "Bespoke Venetian plaster joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Private Balconies",
        description: "Bespoke aged teak wood panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Royal Suite Dressing Rooms",
        description: "Bespoke silk velvet lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      }
    ]
  },
  {
    id: "rp-dining",
    name: "State Dining Hall",
    description: "An awe-inspiring setting for official banquets, structured around a massive solid mahogany dining table, gilded walls, and historical portrait galleries.",
    image: pools.dining[4],
    productIds: ["ch4", "gm2", "rm1", "eh2"],
    subcategories: [
      {
        name: "Long Formal Dining Tables",
        description: "Bespoke Belgian linen fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Grand State Chandeliers",
        description: "Bespoke Bianco Carrara marble display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Ornate Paneling",
        description: "Bespoke textured walnut ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "State Dinnerware Display",
        description: "Bespoke oxidized bronze shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Wine Cellar & Display",
        description: "Bespoke Italian terrazzo joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.wine)
      },
      {
        name: "Formal Place Settings",
        description: "Bespoke Venetian plaster panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "State Portrait Galleries",
        description: "Bespoke aged teak wood lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Formal Curtains & Drapes",
        description: "Bespoke silk velvet flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Ceremonial Dining Setup",
        description: "Bespoke macassar ebony upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      }
    ]
  },
  {
    id: "rp-library",
    name: "Library & Study",
    description: "A monumental archive of knowledge featuring soaring mahogany bookshelves, leather study chairs, and brass rolling ladders.",
    image: pools.library[5],
    productIds: ["eh2", "gm3", "sh4", "am3"],
    subcategories: [
      {
        name: "Extensive Book Collections",
        description: "Bespoke Bianco Carrara marble ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Dark Wood Paneling",
        description: "Bespoke textured walnut shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Leather Furniture",
        description: "Bespoke oxidized bronze joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Royal Fireplaces",
        description: "Bespoke Italian terrazzo panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Heritage Desks",
        description: "Bespoke Venetian plaster lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Warm Lighting",
        description: "Bespoke aged teak wood flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Rare Manuscripts Display",
        description: "Bespoke silk velvet upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Library Ladders",
        description: "Bespoke macassar ebony architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Academic Collections",
        description: "Bespoke brushed brass hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      }
    ]
  },
  {
    id: "rp-gallery",
    name: "Art Gallery & Museum",
    description: "A museum-grade showcase of royal art and sculpture, detailed with directional spotlighting, marble floors, and humidity control systems.",
    image: pools.gallery[6],
    productIds: ["ch1", "gm3", "am1", "sh4"],
    subcategories: [
      {
        name: "Museum-Quality Track Lighting",
        description: "Bespoke textured walnut joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Gallery Wall Systems",
        description: "Bespoke oxidized bronze panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Climate Control",
        description: "Bespoke Italian terrazzo lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Pedestal Display Systems",
        description: "Bespoke Venetian plaster flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Marble Gallery Flooring",
        description: "Bespoke aged teak wood upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Royal Art Collections",
        description: "Bespoke silk velvet architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Sculpture Display Areas",
        description: "Bespoke macassar ebony hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Custom Gallery Frames",
        description: "Bespoke brushed brass screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Rotating Exhibition Space",
        description: "Bespoke polished copper fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "rp-music",
    name: "Royal Music Room",
    description: "A grand salon optimized with custom acoustic timber paneling, hosting concert grand pianos and custom-made period instruments.",
    image: pools.music[7],
    productIds: ["ch2", "gm2", "sh2", "ht2"],
    subcategories: [
      {
        name: "Grand Piano Installations",
        description: "Bespoke oxidized bronze lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.music)
      },
      {
        name: "Acoustic Design",
        description: "Bespoke Italian terrazzo flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.theater)
      },
      {
        name: "Performance Stages",
        description: "Bespoke Venetian plaster upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.stairs)
      },
      {
        name: "Royal Seating",
        description: "Bespoke aged teak wood architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Instrument Display",
        description: "Bespoke silk velvet hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Ornate Ceiling",
        description: "Bespoke macassar ebony screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Formal Lighting",
        description: "Bespoke brushed brass fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Heritage Instruments",
        description: "Bespoke polished copper display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.music)
      },
      {
        name: "Concert Hall Setup",
        description: "Bespoke honed travertine ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.music)
      }
    ]
  },
  {
    id: "rp-ceremonial",
    name: "Ceremonial Chambers",
    description: "Highly secure vaulted halls designed to display crown jewels and historical royal artifacts in dramatic custom display settings.",
    image: pools.ballroom[8],
    productIds: ["ch4", "mi1", "sg1", "gm1"],
    subcategories: [
      {
        name: "Crown Jewel Displays",
        description: "Bespoke Italian terrazzo upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Ceremonial Artifact Storage",
        description: "Bespoke Venetian plaster architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Security Features",
        description: "Bespoke aged teak wood hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Formal Display Cases",
        description: "Bespoke silk velvet screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Dramatic Lighting",
        description: "Bespoke macassar ebony fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Gold & Precious Finishes",
        description: "Bespoke brushed brass display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Ornate Architecture",
        description: "Bespoke polished copper ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.ballroom)
      },
      {
        name: "Historic Ceremony Setups",
        description: "Bespoke honed travertine shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.ballroom)
      },
      {
        name: "Regal Display",
        description: "Bespoke Belgian linen joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "rp-kitchen",
    name: "Royal Kitchen & Pantry",
    description: "Commercial-scale kitchens equipped to prep royal banquets, featuring heavy stainless steel islands and massive cold storage.",
    image: pools.kitchen[9],
    productIds: ["eh3", "rm3", "sh2", "ds1"],
    subcategories: [
      {
        name: "Commercial Kitchen Equipment",
        description: "Bespoke Venetian plaster hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Staff Kitchen Areas",
        description: "Bespoke aged teak wood screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Formal Pantry Design",
        description: "Bespoke silk velvet fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Food Preparation Stations",
        description: "Bespoke macassar ebony display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Storage & Organization",
        description: "Bespoke brushed brass ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Service Areas",
        description: "Bespoke polished copper shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Kitchen Lighting",
        description: "Bespoke honed travertine joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Equipment Display",
        description: "Bespoke Belgian linen panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Formal Serving Stations",
        description: "Bespoke Bianco Carrara marble lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      }
    ]
  },
  {
    id: "rp-bathhouse",
    name: "Royal Bathhouse",
    description: "A majestic bathhouse designed in marble mosaic, featuring thermal spa pools, aromatic saunas, and gold plumbing fixtures.",
    image: pools.bathroom[0],
    productIds: ["ds3", "sh3", "hct1", "gm3"],
    subcategories: [
      {
        name: "Spa Pools & Baths",
        description: "Bespoke aged teak wood fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Ornate Tile Work",
        description: "Bespoke silk velvet display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Steam & Sauna Rooms",
        description: "Bespoke macassar ebony ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gym)
      },
      {
        name: "Marble Surfaces",
        description: "Bespoke brushed brass shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Luxury Fixtures",
        description: "Bespoke polished copper joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Formal Dressing Rooms",
        description: "Bespoke honed travertine panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Wellness Features",
        description: "Bespoke Belgian linen lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Heated Floors",
        description: "Bespoke Bianco Carrara marble flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Formal Bathing Chambers",
        description: "Bespoke textured walnut upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      }
    ]
  },
  {
    id: "rp-gardens",
    name: "Courtyard & Gardens",
    description: "Immaculately manicured parterre gardens and ornamental fountains arranged in symmetrical alignments with the palace facade.",
    image: pools.outdoor[1],
    productIds: ["hct4", "sh1", "rm3", "light-8-0-0"],
    subcategories: [
      {
        name: "Formal Palace Courtyards",
        description: "Bespoke silk velvet ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Ornamental Fountains",
        description: "Bespoke macassar ebony shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Formal Landscape Design",
        description: "Bespoke brushed brass joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Sculpture Gardens",
        description: "Bespoke polished copper panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Ornamental Plantings",
        description: "Bespoke honed travertine lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Formal Walkways",
        description: "Bespoke Belgian linen flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Water Features",
        description: "Bespoke Bianco Carrara marble upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Evening Lighting Design",
        description: "Bespoke textured walnut architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Ceremonial Garden Spaces",
        description: "Bespoke oxidized bronze hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      }
    ]
  },
  {
    id: "rp-security",
    name: "Guard Halls & Security",
    description: "Discreet yet secure rooms hosting modern surveillance hubs, safe storage vaults, and tactical monitoring setups.",
    image: pools.library[2],
    productIds: ["eh2", "gm3", "sh4", "am3"],
    subcategories: [
      {
        name: "Royal Guard Stations",
        description: "Bespoke macassar ebony joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Formal Security Design",
        description: "Bespoke brushed brass panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Discreet Security Features",
        description: "Bespoke polished copper lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Guard Room Seating",
        description: "Bespoke honed travertine flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Communication Systems",
        description: "Bespoke Belgian linen upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Strategic Viewing Areas",
        description: "Bespoke Bianco Carrara marble architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Secret Passage Design",
        description: "Bespoke textured walnut hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.stairs)
      },
      {
        name: "Secure Entry Points",
        description: "Bespoke oxidized bronze screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Formal Guard Decor",
        description: "Bespoke Italian terrazzo fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "rp-chapel",
    name: "Royal Chapel",
    description: "A private chapel featuring towering stained glass windows, carved mahogany pews, and hand-painted plaster ribbed vaults.",
    image: pools.foyer[3],
    productIds: ["ch4", "mi1", "sg1", "am1"],
    subcategories: [
      {
        name: "Ornate Chapel Interiors",
        description: "Bespoke brushed brass lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.ballroom)
      },
      {
        name: "Altar Designs",
        description: "Bespoke polished copper flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Religious Artwork",
        description: "Bespoke honed travertine upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Chapel Seating",
        description: "Bespoke Belgian linen architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Stained Glass",
        description: "Bespoke Bianco Carrara marble hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Ornate Chandeliers",
        description: "Bespoke textured walnut screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Sacred Decor",
        description: "Bespoke oxidized bronze fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Formal Lighting",
        description: "Bespoke Italian terrazzo display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Ceremonial Setup",
        description: "Bespoke Venetian plaster ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.ballroom)
      }
    ]
  }
];

// --- Mountainchalets ---
export const mountainChaletsSegments: ServiceSegment[] = [
  {
    id: "mc-entry",
    name: "Alpine Entry & Foyer",
    description: "A warm refuge from the cold, welcoming guests with exposed reclaimed pine beams, a massive double-sided stone fireplace, and custom heated slate boot racks.",
    image: pools.foyer[0],
    productIds: ["eh1", "sh3", "hct4", "ch2"],
    subcategories: [
      {
        name: "Stone Entry Walls",
        description: "Bespoke macassar ebony joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Wood Beam Entries",
        description: "Bespoke brushed brass panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Mountain View Entries",
        description: "Bespoke polished copper lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Fireplace Focal Points",
        description: "Bespoke honed travertine flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Rustic Luxury Entries",
        description: "Bespoke Belgian linen upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Boot & Gear Areas",
        description: "Bespoke Bianco Carrara marble architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Warming Seating",
        description: "Bespoke textured walnut hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      }
    ]
  },
  {
    id: "mc-living",
    name: "Grand Rustic Living Room",
    description: "A double-height fireside lounge framing snowy peaks through expansive structural glazing, decorated with cozy Loro Piana fabrics and log hearths.",
    image: pools.living[1],
    productIds: ["rm3", "ds3", "ht3", "am2"],
    subcategories: [
      {
        name: "Stone Feature Walls",
        description: "Bespoke brushed brass lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Large Fireplaces",
        description: "Bespoke polished copper flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Exposed Wooden Beams",
        description: "Bespoke honed travertine upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Cozy Seating Arrangements",
        description: "Bespoke Belgian linen architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Mountain View Windows",
        description: "Bespoke Bianco Carrara marble hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Warm Ambient Lighting",
        description: "Bespoke textured walnut screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Layered Textiles & Rugs",
        description: "Bespoke oxidized bronze fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Heritage Artwork",
        description: "Bespoke Italian terrazzo display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "mc-kitchen",
    name: "Chef's Kitchen & Dining",
    description: "A rustic culinary hub highlighting raw oak cabinetry, thick granite slab prep islands, and a heavy wooden dining table with fireside views.",
    image: pools.kitchen[2],
    productIds: ["eh3", "rm3", "sh2", "ds1"],
    subcategories: [
      {
        name: "Professional Kitchen Setup",
        description: "Bespoke polished copper upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Large Dining Tables",
        description: "Bespoke honed travertine architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Stone Countertops",
        description: "Bespoke Belgian linen hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Wood Finishes",
        description: "Bespoke Bianco Carrara marble screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Mountain View Dining",
        description: "Bespoke textured walnut fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Open Kitchen Layout",
        description: "Bespoke oxidized bronze display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Rustic Ambiance",
        description: "Bespoke Italian terrazzo ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Formal Place Settings",
        description: "Bespoke Venetian plaster shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      }
    ]
  },
  {
    id: "mc-master",
    name: "Master Mountain Suite",
    description: "A cozy bedroom loft wrapped in textured log cladding, featuring custom fireplaces, thick blankets, and wide windows facing pine forests.",
    image: pools.bedroom[3],
    productIds: ["ht3", "am3", "eh1", "light-1-0-2"],
    subcategories: [
      {
        name: "Rustic Bed Designs",
        description: "Bespoke honed travertine hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Stone Fireplaces",
        description: "Bespoke Belgian linen screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Mountain View Windows",
        description: "Bespoke Bianco Carrara marble fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Wood Paneling",
        description: "Bespoke textured walnut display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Cozy Textiles",
        description: "Bespoke oxidized bronze ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Warm Lighting Design",
        description: "Bespoke Italian terrazzo shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Private Seating Areas",
        description: "Bespoke Venetian plaster joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Nature Connection",
        description: "Bespoke aged teak wood panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      }
    ]
  },
  {
    id: "mc-spa",
    name: "Spa Bathroom & Wellness",
    description: "An alpine spa sanctuary featuring cedar-lined dry saunas, natural stone hot tubs framing mountain views, and radiant-heated slate floors.",
    image: pools.bathroom[4],
    productIds: ["ds3", "sh3", "ht3", "am2"],
    subcategories: [
      {
        name: "Stone & Marble Bathrooms",
        description: "Bespoke Belgian linen fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Soaking Tubs",
        description: "Bespoke Bianco Carrara marble display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Sauna & Steam Rooms",
        description: "Bespoke textured walnut ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gym)
      },
      {
        name: "Natural Materials",
        description: "Bespoke oxidized bronze shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Mountain View Bathrooms",
        description: "Bespoke Italian terrazzo joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Warm Lighting",
        description: "Bespoke Venetian plaster panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Heated Floors",
        description: "Bespoke aged teak wood lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Wellness Features",
        description: "Bespoke silk velvet flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      }
    ]
  },
  {
    id: "mc-guest",
    name: "Guest Bedrooms",
    description: "Inviting guest quarters featuring rustic details, soft flannel bedding, ensuite stone shower heads, and warm wooden ceilings.",
    image: pools.bedroom[5],
    productIds: ["ht3", "am2", "eh3", "light-1-2-0"],
    subcategories: [
      {
        name: "Rustic Comfort Beds",
        description: "Bespoke Bianco Carrara marble ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Stone & Wood Details",
        description: "Bespoke textured walnut shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Ensuite Bathrooms",
        description: "Bespoke oxidized bronze joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Mountain View Rooms",
        description: "Bespoke Italian terrazzo panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Warm Furnishings",
        description: "Bespoke Venetian plaster lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Cozy Lighting",
        description: "Bespoke aged teak wood flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Heritage Textiles",
        description: "Bespoke silk velvet upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Guest Comfort Features",
        description: "Bespoke macassar ebony architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      }
    ]
  },
  {
    id: "mc-lounge",
    name: "Ski Lodge Lounge",
    description: "An après-ski bar lounge built from log paneling, featuring warm lighting, rich timber stools, and historical skiing trophies.",
    image: pools.bar[6],
    productIds: ["ds2", "bar", "eh3", "light-6-2-0"],
    subcategories: [
      {
        name: "Large Fireplaces",
        description: "Bespoke textured walnut joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Casual Seating",
        description: "Bespoke oxidized bronze panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Après-Ski Bars",
        description: "Bespoke Italian terrazzo lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bar)
      },
      {
        name: "Warming Areas",
        description: "Bespoke Venetian plaster flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Stone & Wood Design",
        description: "Bespoke aged teak wood upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Rustic Decor",
        description: "Bespoke silk velvet architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Ambient Lighting",
        description: "Bespoke macassar ebony hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Mountain Memorabilia",
        description: "Bespoke brushed brass screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "mc-library",
    name: "Library & Study",
    description: "A timber-wrapped reading nook hosting leather executive desks, reading lamps, and direct window views of snowy pines.",
    image: pools.library[7],
    productIds: ["eh2", "gm3", "sh4", "am3"],
    subcategories: [
      {
        name: "Dark Wood Paneling",
        description: "Bespoke oxidized bronze lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Book Collections",
        description: "Bespoke Italian terrazzo flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Fireplace Seating",
        description: "Bespoke Venetian plaster upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Custom Desks",
        description: "Bespoke aged teak wood architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Warm Lighting",
        description: "Bespoke silk velvet hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Mountain Views",
        description: "Bespoke macassar ebony screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Heritage Artwork",
        description: "Bespoke brushed brass fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Intellectual Retreat",
        description: "Bespoke polished copper display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      }
    ]
  },
  {
    id: "mc-recreation",
    name: "Mountain Recreation",
    description: "A recreational space featuring custom billiards tables, dart setups, and cozy cinema seating for snowy afternoons.",
    image: pools.theater[8],
    productIds: ["ht1", "light-4-0-0", "eh3", "ds2"],
    subcategories: [
      {
        name: "Game Rooms",
        description: "Bespoke Italian terrazzo upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gym)
      },
      {
        name: "Billiards & Dart Boards",
        description: "Bespoke Venetian plaster architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gym)
      },
      {
        name: "Home Theaters",
        description: "Bespoke aged teak wood hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.theater)
      },
      {
        name: "Entertainment Bars",
        description: "Bespoke silk velvet screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bar)
      },
      {
        name: "Casual Seating",
        description: "Bespoke macassar ebony fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Ambient Lighting",
        description: "Bespoke brushed brass display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Sport Equipment Display",
        description: "Bespoke polished copper ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Recreation Ambiance",
        description: "Bespoke honed travertine shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.theater)
      }
    ]
  },
  {
    id: "mc-outdoor",
    name: "Outdoor Terraces & Views",
    description: "Expansive heated timber decks with built-in stone fire bowls, outdoor hot tubs, and thick fur-covered loungers overlooking Alpine ski slopes.",
    image: pools.outdoor[9],
    productIds: ["hct4", "sh1", "rm3", "light-8-0-0"],
    subcategories: [
      {
        name: "Large Stone Terraces",
        description: "Bespoke Venetian plaster hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Mountain View Decks",
        description: "Bespoke aged teak wood screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Outdoor Fireplaces",
        description: "Bespoke silk velvet fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Heated Outdoor Spaces",
        description: "Bespoke macassar ebony display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gym)
      },
      {
        name: "Stone & Wood Railings",
        description: "Bespoke brushed brass ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Landscape Lighting",
        description: "Bespoke polished copper shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Alpine Gardens",
        description: "Bespoke honed travertine joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Sunset Viewing Areas",
        description: "Bespoke Belgian linen panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      }
    ]
  }
];

// --- Beachhouses ---
export const beachHousesSegments: ServiceSegment[] = [
  {
    id: "bh-entry",
    name: "Beachfront Entry & Foyer",
    description: "Bright, high-ceilinged entries showcasing driftwood benches, sea-grass rugs, and sandy limestone tiles designed to capture ocean breezes.",
    image: pools.foyer[0],
    productIds: ["eh3", "rm3", "hct1", "sh1"],
    subcategories: [
      {
        name: "Open & Airy Entries",
        description: "Bespoke macassar ebony joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Coastal Material Entries",
        description: "Bespoke brushed brass panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Ocean View Foyers",
        description: "Bespoke polished copper lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Bright Lighting Design",
        description: "Bespoke honed travertine flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Sand-Free Entry Areas",
        description: "Bespoke Belgian linen upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Coastal Decor",
        description: "Bespoke Bianco Carrara marble architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "View Optimization",
        description: "Bespoke textured walnut hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      }
    ]
  },
  {
    id: "bh-living",
    name: "Living Room with Ocean Views",
    description: "Light-filled coastal salons showcasing floor-to-ceiling sliding glass walls, whitewashed oak floors, and casual-chic linen furnishings.",
    image: pools.living[1],
    productIds: ["rm3", "sh1", "ht3", "am4"],
    subcategories: [
      {
        name: "Floor-to-Ceiling Windows",
        description: "Bespoke brushed brass lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Panoramic Ocean Views",
        description: "Bespoke polished copper flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Light & Airy Seating",
        description: "Bespoke honed travertine upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Coastal Color Palettes",
        description: "Bespoke Belgian linen architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Natural Light Maximization",
        description: "Bespoke Bianco Carrara marble hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Waterproof Furnishings",
        description: "Bespoke textured walnut screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Relaxed Elegance",
        description: "Bespoke oxidized bronze fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Ocean Breeze Connection",
        description: "Bespoke Italian terrazzo display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      }
    ]
  },
  {
    id: "bh-kitchen",
    name: "Coastal Kitchen & Dining",
    description: "An open-concept beachside kitchen showing light terrazzo islands, bleached pine cabinets, and a dining space washed in sea breeze.",
    image: pools.kitchen[2],
    productIds: ["eh3", "rm3", "sh1", "ds3"],
    subcategories: [
      {
        name: "Open Kitchen Designs",
        description: "Bespoke polished copper upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Island Countertops",
        description: "Bespoke honed travertine architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Light Materials",
        description: "Bespoke Belgian linen hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Dining with Ocean Views",
        description: "Bespoke Bianco Carrara marble screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Casual Elegance",
        description: "Bespoke textured walnut fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Bright Lighting",
        description: "Bespoke oxidized bronze display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Easy-Clean Finishes",
        description: "Bespoke Italian terrazzo ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Beachside Ambiance",
        description: "Bespoke Venetian plaster shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      }
    ]
  },
  {
    id: "bh-master",
    name: "Master Bedroom Retreat",
    description: "A serene oceanfront suite designed with platform beds, linen canopies, soft sky blue textiles, and panoramic views of crashing waves.",
    image: pools.bedroom[3],
    productIds: ["ht3", "am4", "eh3", "light-1-0-2"],
    subcategories: [
      {
        name: "Ocean View Beds",
        description: "Bespoke honed travertine hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Light & Breezy Designs",
        description: "Bespoke Belgian linen screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Coastal Textiles",
        description: "Bespoke Bianco Carrara marble fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Window Seating Nooks",
        description: "Bespoke textured walnut display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Relaxation Focus",
        description: "Bespoke oxidized bronze ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Natural Color Palettes",
        description: "Bespoke Italian terrazzo shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.textile)
      },
      {
        name: "Sound of Ocean Features",
        description: "Bespoke Venetian plaster joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Beach Bedroom Ambiance",
        description: "Bespoke aged teak wood panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      }
    ]
  },
  {
    id: "bh-spa",
    name: "Spa-Style Bathrooms",
    description: "Bright, airy master baths showcasing outdoor teak shower enclosures, organic white resin tubs, and sand-textured marble walls.",
    image: pools.bathroom[4],
    productIds: ["ds3", "sh3", "hct1", "am4"],
    subcategories: [
      {
        name: "Open Shower Designs",
        description: "Bespoke Belgian linen fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Outdoor Shower Areas",
        description: "Bespoke Bianco Carrara marble display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Light & Natural Materials",
        description: "Bespoke textured walnut ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Ocean View Bathrooms",
        description: "Bespoke oxidized bronze shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Waterproof Finishes",
        description: "Bespoke Italian terrazzo joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Soaking Tubs",
        description: "Bespoke Venetian plaster panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Bright Lighting",
        description: "Bespoke aged teak wood lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Beach Bathroom Spa",
        description: "Bespoke silk velvet flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      }
    ]
  },
  {
    id: "bh-guest",
    name: "Guest Bedrooms",
    description: "Comfortable coastal suites finished in sandy tones, soft accent lighting, and large windows that invite morning sunlight.",
    image: pools.bedroom[5],
    productIds: ["ht3", "am2", "eh3", "light-1-2-0"],
    subcategories: [
      {
        name: "Casual Comfort Beds",
        description: "Bespoke Bianco Carrara marble ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Light & Airy Rooms",
        description: "Bespoke textured walnut shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Ocean View Guest Rooms",
        description: "Bespoke oxidized bronze joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Ensuite Bathrooms",
        description: "Bespoke Italian terrazzo panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Coastal Furnishings",
        description: "Bespoke Venetian plaster lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Natural Lighting",
        description: "Bespoke aged teak wood flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Relaxed Elegance",
        description: "Bespoke silk velvet upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Beach House Comfort",
        description: "Bespoke macassar ebony architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      }
    ]
  },
  {
    id: "bh-casual",
    name: "Casual Living Spaces",
    description: "A relaxed lounge zone featuring modular canvas sofas, built-in library nooks, and sliding screens for family downtime.",
    image: pools.living[6],
    productIds: ["rm3", "sh1", "ht3", "am4"],
    subcategories: [
      {
        name: "Family Room Designs",
        description: "Bespoke textured walnut joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Casual Seating",
        description: "Bespoke oxidized bronze panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Entertainment Areas",
        description: "Bespoke Italian terrazzo lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.theater)
      },
      {
        name: "Game Spaces",
        description: "Bespoke Venetian plaster flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gym)
      },
      {
        name: "Relaxed Furnishings",
        description: "Bespoke aged teak wood upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Natural Light",
        description: "Bespoke silk velvet architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Casual Ambiance",
        description: "Bespoke macassar ebony hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Beach House Leisure",
        description: "Bespoke brushed brass screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      }
    ]
  },
  {
    id: "bh-deck",
    name: "Deck & Patio Areas",
    description: "Spacious oceanfront decks lined with weathered teak flooring, shaded sun loungers, outdoor kitchens, and direct dune walkway access.",
    image: pools.outdoor[7],
    productIds: ["hct4", "sh1", "rm3", "light-8-0-0"],
    subcategories: [
      {
        name: "Large Ocean Decks",
        description: "Bespoke oxidized bronze lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Dining Decks",
        description: "Bespoke Italian terrazzo flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Lounge Areas",
        description: "Bespoke Venetian plaster upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Weather-Resistant Furniture",
        description: "Bespoke aged teak wood architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Ocean Breeze Seating",
        description: "Bespoke silk velvet hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Shade Structures",
        description: "Bespoke macassar ebony screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Evening Lighting",
        description: "Bespoke brushed brass fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Coastal Living Spaces",
        description: "Bespoke polished copper display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      }
    ]
  },
  {
    id: "bh-access",
    name: "Beach Access Features",
    description: "Elevated timber walkways crossing sand dunes, fitted with foot showers and clean storage for paddleboards and sea gear.",
    image: pools.outdoor[8],
    productIds: ["hct4", "sh1", "rm3", "light-8-0-0"],
    subcategories: [
      {
        name: "Beach Entry Pathways",
        description: "Bespoke Italian terrazzo upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Outdoor Shower Stations",
        description: "Bespoke Venetian plaster architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Gear Storage Areas",
        description: "Bespoke aged teak wood hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Beach Equipment Display",
        description: "Bespoke silk velvet screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Sand Management",
        description: "Bespoke macassar ebony fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Weatherproof Design",
        description: "Bespoke brushed brass display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Functional Beach Access",
        description: "Bespoke polished copper ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Beachside Convenience",
        description: "Bespoke honed travertine shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      }
    ]
  },
  {
    id: "bh-observation",
    name: "Waterfront Observation Spaces",
    description: "Elevated lookout points fitted with built-in window seating, brass binoculars, and wide-angle architectural glazing.",
    image: pools.cityview[9],
    productIds: ["am4", "sh1", "eh3", "light-6-0-0"],
    subcategories: [
      {
        name: "Large Window Installations",
        description: "Bespoke Venetian plaster hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Window Seat Niches",
        description: "Bespoke aged teak wood screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Observation Decks",
        description: "Bespoke silk velvet fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Binocular Stations",
        description: "Bespoke macassar ebony display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "View Maximization",
        description: "Bespoke brushed brass ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Natural Light Optimization",
        description: "Bespoke polished copper shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Sunset Viewing Areas",
        description: "Bespoke honed travertine joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Ocean Connection Spaces",
        description: "Bespoke Belgian linen panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      }
    ]
  }
];

// --- Privateyachts ---
export const privateYachtsSegments: ServiceSegment[] = [
  {
    id: "py-master",
    name: "Master Cabin Suite",
    description: "A maritime master stateroom featuring custom leather-trimmed walk-around berths, rounded gloss mahogany joinery, and private hull observation windows.",
    image: pools.bedroom[0],
    productIds: ["gm3", "sh3", "ht3", "am4"],
    subcategories: [
      {
        name: "King Bed Configurations",
        description: "Bespoke macassar ebony joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Built-in Sleeping Areas",
        description: "Bespoke brushed brass panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Compact Luxury Design",
        description: "Bespoke polished copper lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Window Portholes",
        description: "Bespoke honed travertine flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Marine Finishes",
        description: "Bespoke Belgian linen upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Lighting Solutions",
        description: "Bespoke Bianco Carrara marble architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Storage Integration",
        description: "Bespoke textured walnut hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Ocean View Bedrooms",
        description: "Bespoke oxidized bronze screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      }
    ]
  },
  {
    id: "py-guest",
    name: "Guest Cabins",
    description: "Double and twin staterooms featuring polished hardwood finishes, built-in storage closets, and private ensuite marine heads.",
    image: pools.bedroom[1],
    productIds: ["sh3", "ht3", "am4", "eh1"],
    subcategories: [
      {
        name: "Multiple Guest Staterooms",
        description: "Bespoke brushed brass lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Bunk Bed Configurations",
        description: "Bespoke polished copper flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Ensuite Marine Bathrooms",
        description: "Bespoke honed travertine upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Compact Guest Spaces",
        description: "Bespoke Belgian linen architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Marine Materials",
        description: "Bespoke Bianco Carrara marble hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Cabin Lighting",
        description: "Bespoke textured walnut screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Storage Solutions",
        description: "Bespoke oxidized bronze fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Guest Comfort",
        description: "Bespoke Italian terrazzo display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      }
    ]
  },
  {
    id: "py-saloon",
    name: "Main Saloon & Lounge",
    description: "An elegant superyacht living room framed by panoramic hull glazing, custom-fitted low sectionals, macassar ebony tables, and built-in pop-up media walls.",
    image: pools.living[2],
    productIds: ["rm4", "sh3", "ht3", "am4"],
    subcategories: [
      {
        name: "Open Salon Designs",
        description: "Bespoke polished copper upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Compact Seating",
        description: "Bespoke honed travertine architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Panoramic Windows",
        description: "Bespoke Belgian linen hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Entertainment Systems",
        description: "Bespoke Bianco Carrara marble screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.theater)
      },
      {
        name: "Luxury Materials",
        description: "Bespoke textured walnut fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Ambient Lighting",
        description: "Bespoke oxidized bronze display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Ocean Views",
        description: "Bespoke Italian terrazzo ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.cityview)
      },
      {
        name: "Saloon Furnishings",
        description: "Bespoke Venetian plaster shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      }
    ]
  },
  {
    id: "py-galley",
    name: "Galley Kitchen",
    description: "A compact professional galley showcasing gimbled marine ranges, custom cabinet catches, and stainless steel layouts.",
    image: pools.kitchen[3],
    productIds: ["sh3", "ds4", "eh1", "ds1"],
    subcategories: [
      {
        name: "Compact Professional Kitchens",
        description: "Bespoke honed travertine hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Marine Appliances",
        description: "Bespoke Belgian linen screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Storage & Organization",
        description: "Bespoke Bianco Carrara marble fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Waterproof Finishes",
        description: "Bespoke textured walnut display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Stainless Steel Fixtures",
        description: "Bespoke oxidized bronze ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Efficient Layout",
        description: "Bespoke Italian terrazzo shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Counter Designs",
        description: "Bespoke Venetian plaster joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Yacht Kitchen Functionality",
        description: "Bespoke aged teak wood panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      }
    ]
  },
  {
    id: "py-bathroom",
    name: "Marine Bathrooms",
    description: "Space-saving bathrooms finished in high-pressure laminates, curbless showers, vacuum toilets, and polished chrome hardware.",
    image: pools.bathroom[4],
    productIds: ["ds3", "sh3", "hct1", "am4"],
    subcategories: [
      {
        name: "Compact Head Designs",
        description: "Bespoke Belgian linen fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Marine Fixtures",
        description: "Bespoke Bianco Carrara marble display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Water-Efficient Systems",
        description: "Bespoke textured walnut ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Shower Enclosures",
        description: "Bespoke oxidized bronze shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Waterproof Materials",
        description: "Bespoke Italian terrazzo joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Limited Space Solutions",
        description: "Bespoke Venetian plaster panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Luxury Marine Bathrooms",
        description: "Bespoke aged teak wood lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Functional Design",
        description: "Bespoke silk velvet flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      }
    ]
  },
  {
    id: "py-deck",
    name: "Deck & Outdoor Spaces",
    description: "Multilevel teak decks featuring integrated jacuzzi tubs, wrap-around dining bars, outdoor dining lounges, and sunbathing daybeds.",
    image: pools.outdoor[5],
    productIds: ["hct4", "sh1", "rm3", "light-8-0-0"],
    subcategories: [
      {
        name: "Teak Deck Installations",
        description: "Bespoke Bianco Carrara marble ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Outdoor Lounge Areas",
        description: "Bespoke textured walnut shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Sun Deck Seating",
        description: "Bespoke oxidized bronze joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Water-Resistant Furniture",
        description: "Bespoke Italian terrazzo panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Dining Deck Setup",
        description: "Bespoke Venetian plaster lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Railing & Safety Features",
        description: "Bespoke aged teak wood flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Shade Solutions",
        description: "Bespoke silk velvet upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Deck Ambiance",
        description: "Bespoke macassar ebony architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      }
    ]
  },
  {
    id: "py-bridge",
    name: "Bridge & Navigation",
    description: "The ship's control center, combining digital charting screens, leather pilot chairs, and low-reflection evening control lights.",
    image: pools.library[6],
    productIds: ["eh2", "gm3", "sh4", "light-1-2-0"],
    subcategories: [
      {
        name: "Control Room Setup",
        description: "Bespoke textured walnut joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Navigation Systems",
        description: "Bespoke oxidized bronze panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "High-Tech Integration",
        description: "Bespoke Italian terrazzo lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.theater)
      },
      {
        name: "Captain's Station",
        description: "Bespoke Venetian plaster flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Monitor Displays",
        description: "Bespoke aged teak wood upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.theater)
      },
      {
        name: "Functional Seating",
        description: "Bespoke silk velvet architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Lighting Design",
        description: "Bespoke macassar ebony hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Technical Integration",
        description: "Bespoke brushed brass screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      }
    ]
  },
  {
    id: "py-toys",
    name: "Water Toys & Storage",
    description: "A transom tender garage fitted with hydraulic launch ramps, jet ski cradles, and overhead diving gear lockers.",
    image: pools.outdoor[7],
    productIds: ["hct4", "sh1", "rm3", "light-8-0-0"],
    subcategories: [
      {
        name: "Jet Ski Storage",
        description: "Bespoke oxidized bronze lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Diving Equipment Areas",
        description: "Bespoke Italian terrazzo flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Tender Boat Garage",
        description: "Bespoke Venetian plaster upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Sports Equipment Storage",
        description: "Bespoke aged teak wood architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Watersports Gear",
        description: "Bespoke silk velvet hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Organized Storage",
        description: "Bespoke macassar ebony screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Access & Deployment",
        description: "Bespoke brushed brass fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Adventure Equipment",
        description: "Bespoke polished copper display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      }
    ]
  },
  {
    id: "py-crew",
    name: "Crew Areas",
    description: "Compact cabins, mess rooms, and utility zones designed with durable, easy-clean finishes for the vessel's crew.",
    image: pools.bedroom[8],
    productIds: ["sh3", "ht3", "am4", "eh1"],
    subcategories: [
      {
        name: "Crew Quarters",
        description: "Bespoke Italian terrazzo upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Galley for Crew",
        description: "Bespoke Venetian plaster architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Staff Bathroom",
        description: "Bespoke aged teak wood hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Crew Rest Areas",
        description: "Bespoke silk velvet screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Compact Staff Spaces",
        description: "Bespoke macassar ebony fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Functional Design",
        description: "Bespoke brushed brass display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Crew Comfort",
        description: "Bespoke polished copper ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bedroom)
      },
      {
        name: "Behind-Scenes Areas",
        description: "Bespoke honed travertine shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      }
    ]
  }
];

// --- Restaurants ---
export const restaurantsSegments: ServiceSegment[] = [
  {
    id: "rt-dining",
    name: "Fine Dining Salon",
    description: "An elegant main dining room showcasing hand-finished velvet banquettes, custom crystal partition screens, and statement atmospheric spotlights.",
    image: pools.dining[0],
    productIds: ["ch2", "hct2", "gm2", "sh2"],
    subcategories: [
      {
        name: "Elegant Table Settings",
        description: "Bespoke macassar ebony joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Formal Seating Arrangements",
        description: "Bespoke brushed brass panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Ambient Lighting Design",
        description: "Bespoke polished copper lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Feature Wall Installations",
        description: "Bespoke honed travertine flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "High-End Furnishings",
        description: "Bespoke Belgian linen upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Place Setting Details",
        description: "Bespoke Bianco Carrara marble architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Formal Dining Ambiance",
        description: "Bespoke textured walnut hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Architectural Details",
        description: "Bespoke oxidized bronze screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Luxury Service Setup",
        description: "Bespoke Italian terrazzo fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      }
    ]
  },
  {
    id: "rt-bar",
    name: "Bar & Lounge Area",
    description: "A luxury cocktail salon boasting curved brass-wrapped counters, premium spirits displays, velvet lounge seating, and dramatic pendant lighting.",
    image: pools.bar[1],
    productIds: ["ch2", "gm2", "sh2", "ds2"],
    subcategories: [
      {
        name: "Luxury Bar Counters",
        description: "Bespoke brushed brass lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bar)
      },
      {
        name: "Premium Liquor Displays",
        description: "Bespoke polished copper flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.wine)
      },
      {
        name: "Lounge Seating",
        description: "Bespoke honed travertine upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Dramatic Bar Lighting",
        description: "Bespoke Belgian linen architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Mixology Stations",
        description: "Bespoke Bianco Carrara marble hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bar)
      },
      {
        name: "Cocktail Ambiance",
        description: "Bespoke textured walnut screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Bar Back Design",
        description: "Bespoke oxidized bronze fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bar)
      },
      {
        name: "Premium Finishes",
        description: "Bespoke Italian terrazzo display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Bar Service Setup",
        description: "Bespoke Venetian plaster ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bar)
      }
    ]
  },
  {
    id: "rt-casual",
    name: "Casual Dining Area",
    description: "A warm, open-plan dining space configured with oak tables, comfortable chairs, and dynamic views into the show kitchen.",
    image: pools.dining[2],
    productIds: ["ch2", "hct2", "sh2", "ds2"],
    subcategories: [
      {
        name: "Comfortable Seating",
        description: "Bespoke polished copper upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Casual Table Configurations",
        description: "Bespoke honed travertine architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Warm Lighting",
        description: "Bespoke Belgian linen hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Accessible Design",
        description: "Bespoke Bianco Carrara marble screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Family-Friendly Setup",
        description: "Bespoke textured walnut fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Open Kitchen View",
        description: "Bespoke oxidized bronze display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Casual Elegance",
        description: "Bespoke Italian terrazzo ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Flow & Movement",
        description: "Bespoke Venetian plaster shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Welcoming Ambiance",
        description: "Bespoke aged teak wood joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      }
    ]
  },
  {
    id: "rt-private",
    name: "Private Dining Rooms",
    description: "Soundproofed dining salons hosting bespoke timber tables, private bar units, and custom dimmable chandeliers for events.",
    image: pools.dining[3],
    productIds: ["ch2", "gm2", "sh2", "ds2"],
    subcategories: [
      {
        name: "Intimate Room Setups",
        description: "Bespoke honed travertine hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Private Table Configurations",
        description: "Bespoke Belgian linen screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Soundproof Design",
        description: "Bespoke Bianco Carrara marble fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.theater)
      },
      {
        name: "Dramatic Private Lighting",
        description: "Bespoke textured walnut display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Executive Setup",
        description: "Bespoke oxidized bronze ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Private Service Features",
        description: "Bespoke Italian terrazzo shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bar)
      },
      {
        name: "Bespoke Decor",
        description: "Bespoke Venetian plaster joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Meeting Space Integration",
        description: "Bespoke aged teak wood panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Intimate Ambiance",
        description: "Bespoke silk velvet lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      }
    ]
  },
  {
    id: "rt-showkitchen",
    name: "Open Kitchen & Show Cooking",
    description: "A culinary stage showcasing black steel ranges, chef's counter bars, and theatrical lighting highlighting culinary processes.",
    image: pools.kitchen[4],
    productIds: ["sh3", "ds4", "eh1", "ds1"],
    subcategories: [
      {
        name: "Kitchen Theater Design",
        description: "Bespoke Belgian linen fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Live Cooking Stations",
        description: "Bespoke Bianco Carrara marble display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Chef's Counter Seating",
        description: "Bespoke textured walnut ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bar)
      },
      {
        name: "Spectator Viewing",
        description: "Bespoke oxidized bronze shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Professional Equipment",
        description: "Bespoke Italian terrazzo joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Theatrical Lighting",
        description: "Bespoke Venetian plaster panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Performance Kitchen",
        description: "Bespoke aged teak wood lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Chef Interaction",
        description: "Bespoke silk velvet flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Interactive Dining",
        description: "Bespoke macassar ebony upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      }
    ]
  },
  {
    id: "rt-mainkitchen",
    name: "Main Kitchen & Prep",
    description: "A professional high-throughput back kitchen, lined in anti-slip tile, structured with prep counters and commercial cooking lines.",
    image: pools.kitchen[5],
    productIds: ["sh3", "ds4", "eh1", "ds1"],
    subcategories: [
      {
        name: "Professional Kitchen Layouts",
        description: "Bespoke Bianco Carrara marble ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Commercial Equipment",
        description: "Bespoke textured walnut shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Prep Station Design",
        description: "Bespoke oxidized bronze joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Line Cook Areas",
        description: "Bespoke Italian terrazzo panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Expediting Station",
        description: "Bespoke Venetian plaster lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Storage & Organization",
        description: "Bespoke aged teak wood flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Functional Flooring",
        description: "Bespoke silk velvet upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Kitchen Lighting",
        description: "Bespoke macassar ebony architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Professional Workflow",
        description: "Bespoke brushed brass hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      }
    ]
  },
  {
    id: "rt-entrance",
    name: "Entrance & Reception",
    description: "An atmospheric welcome threshold showing floating host stands, built-in cloak checks, and warm perimeter pendant grids.",
    image: pools.foyer[6],
    productIds: ["ch1", "gm3", "sh2", "am1"],
    subcategories: [
      {
        name: "Welcoming Entries",
        description: "Bespoke textured walnut joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Host Stand Design",
        description: "Bespoke oxidized bronze panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Coat Check Areas",
        description: "Bespoke Italian terrazzo lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Greeting Spaces",
        description: "Bespoke Venetian plaster flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Dramatic Entry Lighting",
        description: "Bespoke aged teak wood upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Statement Installations",
        description: "Bespoke silk velvet architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "First Impression Design",
        description: "Bespoke macassar ebony hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Accessibility Features",
        description: "Bespoke brushed brass screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Welcome Ambiance",
        description: "Bespoke polished copper fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      }
    ]
  },
  {
    id: "rt-wine",
    name: "Wine Cellar & Tasting Room",
    description: "A temperature-controlled tasting sanctuary wrapped in dark wood shelving, containing custom metal racking and a massive slab tasting table.",
    image: pools.wine[7],
    productIds: ["gm3", "sh2", "ds2", "hct4"],
    subcategories: [
      {
        name: "Climate-Controlled Cellars",
        description: "Bespoke oxidized bronze lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.wine)
      },
      {
        name: "Wine Racking Systems",
        description: "Bespoke Italian terrazzo flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.wine)
      },
      {
        name: "Tasting Room Setup",
        description: "Bespoke Venetian plaster upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Wine Display Lighting",
        description: "Bespoke aged teak wood architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Tasting Counter",
        description: "Bespoke silk velvet hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bar)
      },
      {
        name: "Sommelier Station",
        description: "Bespoke macassar ebony screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bar)
      },
      {
        name: "Wine Pairing Setup",
        description: "Bespoke brushed brass fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Educational Display",
        description: "Bespoke polished copper display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Wine Ambiance",
        description: "Bespoke honed travertine ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      }
    ]
  },
  {
    id: "rt-terrace",
    name: "Outdoor Dining Terrace",
    description: "An al fresco dining patio complete with climbing vines, landscape lighting, and high-durability weather-proof seating sets.",
    image: pools.outdoor[8],
    productIds: ["hct4", "sh1", "rm3", "light-8-0-0"],
    subcategories: [
      {
        name: "Patio Dining Setups",
        description: "Bespoke Italian terrazzo upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Outdoor Table Arrangements",
        description: "Bespoke Venetian plaster architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Shade Structures",
        description: "Bespoke aged teak wood hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Landscape Lighting",
        description: "Bespoke silk velvet screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Weather-Resistant Furniture",
        description: "Bespoke macassar ebony fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Ambient Outdoor Lighting",
        description: "Bespoke brushed brass display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Al Fresco Dining",
        description: "Bespoke polished copper ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      },
      {
        name: "Outdoor Kitchen",
        description: "Bespoke honed travertine shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.kitchen)
      },
      {
        name: "Garden Ambiance",
        description: "Bespoke Belgian linen joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.outdoor)
      }
    ]
  },
  {
    id: "rt-restroom",
    name: "Restroom & Amenities",
    description: "Upscale restrooms constructed in dark marble, featuring floating vanities, dim vanity mirrors, and luxury soap displays.",
    image: pools.bathroom[9],
    productIds: ["ds3", "sh3", "hct1", "am4"],
    subcategories: [
      {
        name: "Luxury Restroom Design",
        description: "Bespoke Venetian plaster hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Upscale Fixtures",
        description: "Bespoke aged teak wood screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Amenity Stations",
        description: "Bespoke silk velvet fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Soft Lighting",
        description: "Bespoke macassar ebony display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Premium Materials",
        description: "Bespoke brushed brass ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Hand Soap & Towel Display",
        description: "Bespoke polished copper shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Fragrance Elements",
        description: "Bespoke honed travertine joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Mirror & Lighting Setup",
        description: "Bespoke Belgian linen panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.mirror)
      },
      {
        name: "Guest Comfort",
        description: "Bespoke Bianco Carrara marble lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      }
    ]
  },
  {
    id: "rt-office",
    name: "Manager's Office & Break Areas",
    description: "Back-of-house utility areas hosting administrative desks, storage systems, and staff break lounges.",
    image: pools.library[0],
    productIds: ["eh2", "gm3", "sh4", "light-1-2-0"],
    subcategories: [
      {
        name: "Office Design",
        description: "Bespoke aged teak wood fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Break Room Setup",
        description: "Bespoke silk velvet display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Staff Meeting Spaces",
        description: "Bespoke macassar ebony ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Administrative Areas",
        description: "Bespoke brushed brass shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Comfortable Seating",
        description: "Bespoke polished copper joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Functional Design",
        description: "Bespoke honed travertine panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Staff Amenities",
        description: "Bespoke Belgian linen lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Organizational Storage",
        description: "Bespoke Bianco Carrara marble flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Behind-Scenes Comfort",
        description: "Bespoke textured walnut upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      }
    ]
  }
];

// --- Stores ---
export const storesSegments: ServiceSegment[] = [
  {
    id: "st-entrance",
    name: "Boutique Entrance & Facade",
    description: "A grand architectural facade featuring double-height glass panes, custom brass brand signage, and stone-paved entry portals.",
    image: pools.foyer[0],
    productIds: ["ch1", "gm3", "sh2", "am1"],
    subcategories: [
      {
        name: "Grand Entry Statements",
        description: "Bespoke macassar ebony joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Display Window Design",
        description: "Bespoke brushed brass panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Branded Entry Lighting",
        description: "Bespoke polished copper lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Architectural Facades",
        description: "Bespoke honed travertine flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Welcome Threshold",
        description: "Bespoke Belgian linen upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Entry Flooring",
        description: "Bespoke Bianco Carrara marble architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Signage & Branding",
        description: "Bespoke textured walnut hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "First Impression Impact",
        description: "Bespoke oxidized bronze screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Luxury Arrival Experience",
        description: "Bespoke Italian terrazzo fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      }
    ]
  },
  {
    id: "st-sales",
    name: "Main Sales Floor",
    description: "A flowing retail floor showcasing fluted marble pillars, custom leather-wrapped display islands, and museum-grade spotlight tracking.",
    image: pools.gallery[1],
    productIds: ["gm3", "am3", "sh2", "ds1"],
    subcategories: [
      {
        name: "Open Floor Layouts",
        description: "Bespoke brushed brass lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Display Table Design",
        description: "Bespoke polished copper flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.dining)
      },
      {
        name: "Product Showcases",
        description: "Bespoke honed travertine upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Ambient Floor Lighting",
        description: "Bespoke Belgian linen architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Jewelry Display Cases",
        description: "Bespoke Bianco Carrara marble hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Clothing Racks & Organization",
        description: "Bespoke textured walnut screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Visual Merchandising",
        description: "Bespoke oxidized bronze fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Customer Flow Design",
        description: "Bespoke Italian terrazzo display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Sales Floor Ambiance",
        description: "Bespoke Venetian plaster ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      }
    ]
  },
  {
    id: "st-display",
    name: "Premium Product Display",
    description: "Specialty display zones fitted with illuminated glass cases, spotlight columns, and brushed metal product risers.",
    image: pools.gallery[2],
    productIds: ["gm3", "am3", "sh2", "ds1"],
    subcategories: [
      {
        name: "Illuminated Display Cases",
        description: "Bespoke polished copper upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Spotlight Installations",
        description: "Bespoke honed travertine architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Museum-Quality Displays",
        description: "Bespoke Belgian linen hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Pedestal Display Systems",
        description: "Bespoke Bianco Carrara marble screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Track Lighting Design",
        description: "Bespoke textured walnut fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Custom Display Architecture",
        description: "Bespoke oxidized bronze display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Artifact Display",
        description: "Bespoke Italian terrazzo ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Eye-Level Product Highlight",
        description: "Bespoke Venetian plaster shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Premium Presentation",
        description: "Bespoke aged teak wood joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "st-fitting",
    name: "Fitting Room & Service Areas",
    description: "Premium dressing rooms draped in velvet fabric wallcoverings, featuring flattering vertical mirrors and lounge seating for guests.",
    image: pools.closet[3],
    productIds: ["sh2", "am4", "eh4", "light-2-1-0"],
    subcategories: [
      {
        name: "Luxury Fitting Rooms",
        description: "Bespoke honed travertine hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Individual Room Design",
        description: "Bespoke Belgian linen screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Mirrors & Lighting",
        description: "Bespoke Bianco Carrara marble fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.mirror)
      },
      {
        name: "Seating for Companions",
        description: "Bespoke textured walnut display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Premium Finishes",
        description: "Bespoke oxidized bronze ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Privacy Solutions",
        description: "Bespoke Italian terrazzo shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Service Stations",
        description: "Bespoke Venetian plaster joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Comfort Amenities",
        description: "Bespoke aged teak wood panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Personalized Service Area",
        description: "Bespoke silk velvet lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      }
    ]
  },
  {
    id: "st-checkout",
    name: "Cash Register & Checkout",
    description: "A refined transaction hub showcasing curved marble counters, warm wood baseboards, and gift wrapping desks.",
    image: pools.foyer[4],
    productIds: ["ch1", "gm3", "sh2", "ds1"],
    subcategories: [
      {
        name: "Luxury Checkout Counters",
        description: "Bespoke Belgian linen fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Register Design",
        description: "Bespoke Bianco Carrara marble display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Payment Processing Stations",
        description: "Bespoke textured walnut ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Dramatic Checkout Lighting",
        description: "Bespoke oxidized bronze shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Gift Wrapping Stations",
        description: "Bespoke Italian terrazzo joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Premium Materials",
        description: "Bespoke Venetian plaster panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Customer Privacy",
        description: "Bespoke aged teak wood lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Service Efficiency",
        description: "Bespoke silk velvet flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Transaction Ambiance",
        description: "Bespoke macassar ebony upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      }
    ]
  },
  {
    id: "st-vip",
    name: "VIP Lounge & Private Shopping",
    description: "An exclusive shopping sanctuary complete with plush velvet seating, customized product viewing easels, and a private beverage bar.",
    image: pools.living[5],
    productIds: ["ch1", "gm3", "am3", "sh2"],
    subcategories: [
      {
        name: "Exclusive Lounge Spaces",
        description: "Bespoke Bianco Carrara marble ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Private Viewing Rooms",
        description: "Bespoke textured walnut shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Comfortable Seating",
        description: "Bespoke oxidized bronze joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Complimentary Service Setup",
        description: "Bespoke Italian terrazzo panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bar)
      },
      {
        name: "Premium Refreshments",
        description: "Bespoke Venetian plaster lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bar)
      },
      {
        name: "Personal Shopping Consultation",
        description: "Bespoke aged teak wood flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Bespoke Service Stations",
        description: "Bespoke silk velvet upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Private Entry Access",
        description: "Bespoke macassar ebony architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Exclusive Ambiance",
        description: "Bespoke brushed brass hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      }
    ]
  },
  {
    id: "st-stock",
    name: "Stockroom & Storage",
    description: "Highly organized back-of-house stock rooms detailed with heavy-duty metal racking systems and stock logs.",
    image: pools.closet[6],
    productIds: ["sh2", "eh4", "light-2-1-0", "am4"],
    subcategories: [
      {
        name: "Organized Stock Areas",
        description: "Bespoke textured walnut joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Shelving Systems",
        description: "Bespoke oxidized bronze panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Inventory Management",
        description: "Bespoke Italian terrazzo lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Efficient Organization",
        description: "Bespoke Venetian plaster flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Climate Control",
        description: "Bespoke aged teak wood upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Security Systems",
        description: "Bespoke silk velvet architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Staff Work Areas",
        description: "Bespoke macassar ebony hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Functional Design",
        description: "Bespoke brushed brass screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Behind-Scenes Organization",
        description: "Bespoke polished copper fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      }
    ]
  },
  {
    id: "st-window",
    name: "Window Displays & Features",
    description: "Sleek display staging facing the high street, featuring custom background screens and dramatic spotlight arrays.",
    image: pools.gallery[7],
    productIds: ["ch1", "gm3", "sh2", "ds1"],
    subcategories: [
      {
        name: "Seasonal Window Displays",
        description: "Bespoke oxidized bronze lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Artistic Display Design",
        description: "Bespoke Italian terrazzo flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Dramatic Feature Lighting",
        description: "Bespoke Venetian plaster upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Visual Storytelling",
        description: "Bespoke aged teak wood architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Prop Integration",
        description: "Bespoke silk velvet hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Display Backgrounds",
        description: "Bespoke macassar ebony screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Rotation Systems",
        description: "Bespoke brushed brass fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Curb Appeal",
        description: "Bespoke polished copper display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Narrative Displays",
        description: "Bespoke honed travertine ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      }
    ]
  },
  {
    id: "st-dressing",
    name: "Dressing Rooms & Mirrors",
    description: "Elegantly finished private dressing booths detailed with fluted wood trims and warm surrounding vanity rings.",
    image: pools.closet[8],
    productIds: ["sh2", "am4", "eh4", "light-2-1-0"],
    subcategories: [
      {
        name: "Individual Dressing Booths",
        description: "Bespoke Italian terrazzo upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Full-Length Mirrors",
        description: "Bespoke Venetian plaster architectural accents selected to enhance the space with refined craftsmanship.",
        images: gi(pools.mirror)
      },
      {
        name: "Flattering Lighting",
        description: "Bespoke aged teak wood hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.mirror)
      },
      {
        name: "Privacy Features",
        description: "Bespoke silk velvet screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Comfortable Seating",
        description: "Bespoke macassar ebony fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Premium Furnishings",
        description: "Bespoke brushed brass display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Ventilation & Climate",
        description: "Bespoke polished copper ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Personal Shopping Assistance",
        description: "Bespoke honed travertine shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.library)
      },
      {
        name: "Dressing Experience",
        description: "Bespoke Belgian linen joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      }
    ]
  },
  {
    id: "st-architecture",
    name: "Store Flooring & Architecture",
    description: "The store's core architectural layout, showcasing fluted wall panels, vaulted ceilings, and high-durability marble flooring.",
    image: pools.marble[9],
    productIds: ["gm3", "am3", "sh2", "ds1"],
    subcategories: [
      {
        name: "Marble & Luxury Flooring",
        description: "Bespoke Venetian plaster hardware installations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Architectural Details",
        description: "Bespoke aged teak wood screen partitions selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Ceiling Design",
        description: "Bespoke silk velvet fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.gallery)
      },
      {
        name: "Column Features",
        description: "Bespoke macassar ebony display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Wall Treatments",
        description: "Bespoke brushed brass ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Structural Elements",
        description: "Bespoke polished copper shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Accessibility Features",
        description: "Bespoke honed travertine joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Spatial Flow",
        description: "Bespoke Belgian linen panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.foyer)
      },
      {
        name: "Architectural Luxury",
        description: "Bespoke Bianco Carrara marble lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      }
    ]
  },
  {
    id: "st-amenities",
    name: "Restroom & Client Amenities",
    description: "Client comfort suites detailed with fluted stone tiling, vanity mirrors, and luxury hand lotion displays.",
    image: pools.bathroom[0],
    productIds: ["ds3", "sh3", "hct1", "am4"],
    subcategories: [
      {
        name: "Luxury Restroom Design",
        description: "Bespoke aged teak wood fittings and tapware selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Premium Fixtures",
        description: "Bespoke silk velvet display frames selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      },
      {
        name: "Ambient Lighting",
        description: "Bespoke macassar ebony ceiling moldings selected to enhance the space with refined craftsmanship.",
        images: gi(pools.chandelier)
      },
      {
        name: "Amenity Stations",
        description: "Bespoke brushed brass shelving structures selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Fragrance Elements",
        description: "Bespoke polished copper joinery details selected to enhance the space with refined craftsmanship.",
        images: gi(pools.closet)
      },
      {
        name: "Mirror & Vanity Setup",
        description: "Bespoke honed travertine panel cladding selected to enhance the space with refined craftsmanship.",
        images: gi(pools.mirror)
      },
      {
        name: "Comfort Seating",
        description: "Bespoke Belgian linen lighting configurations selected to enhance the space with refined craftsmanship.",
        images: gi(pools.living)
      },
      {
        name: "Premium Materials",
        description: "Bespoke Bianco Carrara marble flooring layouts selected to enhance the space with refined craftsmanship.",
        images: gi(pools.marble)
      },
      {
        name: "Client Comfort",
        description: "Bespoke textured walnut upholstery selections selected to enhance the space with refined craftsmanship.",
        images: gi(pools.bathroom)
      }
    ]
  }
];
