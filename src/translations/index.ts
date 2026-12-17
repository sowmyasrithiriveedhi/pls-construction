export type Language = "en" | "te";

export type MaterialInfo = {
  title: string;
  description: string;
  overview: string;
  features: string[];
  uses: string[];
};

type TranslationKeys = {
  // Home page
  homeTitle1: string;
  homeDesc1: string;
  homeTitle2: string;
  homeDesc2: string;
  homeTitle3: string;
  homeDesc3: string;
  homeTitle4: string;
  homeDesc4: string;

  // Hero section
  heroQuote: string;

  // Navbar
  home: string;
  materials: string;
  gallery: string;
  location: string;
  about: string;
  contact: string;

  // Materials dropdown
  columnBoxes: string;
  cuttingMachine: string;
  sidewallSheets: string;
  ironJockeys: string;
  slabSheets: string;
  flintBeamSheets: string;

  // Materials Pages
  materialFeaturesTitle: string;
  materialUsesTitle: string;
  materialDetails: {
    columnBoxes: MaterialInfo;
    cuttingMachine: MaterialInfo;
    sidewallSheets: MaterialInfo;
    ironJockeys: MaterialInfo;
    slabSheets: MaterialInfo;
    flintBeamSheets: MaterialInfo;
  };

  // Location dropdown & details
  kisanNagar: string;
  allipuram: string;
  locationTitle: string;
  getDirections: string;

  // Gallery
  galleryTitle: string;
  galleryCaptions: {
    slab1: string;
    column1: string;
    slab2: string;
    column2: string;
    column3: string;
    wall1: string;
    beam1: string;
    beam2: string;
    wall2: string;
    delivery1: string;
    delivery2: string;
    delivery3: string;
    delivery4: string;
    slab3: string;
    slab4: string;
    slab5: string;
    slab6: string;
    yard1: string;
    yard2: string;
    yard3: string;
    slab7: string;
    slab8: string;
    slab9: string;
    slab10: string;
    column4: string;
    beam3: string;
    slab11: string;
    yard4: string;
    cutting1: string;
    slab12: string;
    shop1: string;
    shop2: string;
    column5: string;
    yard5: string;
    yard6: string;
    yard7: string;
    cutting2: string;
    column6: string;
    column7: string;
    slab13: string;
    yard8: string;
    beam4: string;
    cutting3: string;
  };

  // About Page
  aboutTitle: string;
  aboutDesc1: string;
  aboutDesc2: string;
  tagline: string;

  // Contact Page
  contactTitle: string;
  contactDesc: string;
  call: string;
  whatsapp: string;

  // Footer
  footerRights: string;
};

export const translations: Record<Language, TranslationKeys> = {
  en: {
    // Home Page
    homeTitle1: "High-Quality Construction Materials",
    homeDesc1:
      "We provide durable and high-strength construction materials designed to build strong foundations and long-lasting structures. Trusted by contractors and builders across locations.",

    homeTitle2: "Reliable Service & On-Time Delivery",
    homeDesc2:
      "With multiple branch locations and a strong supply network, we ensure timely delivery and customer satisfaction. We focus on reliability, trust, and long-term partnerships.",

    homeTitle3: "Heavy-Duty Shuttering & Support Systems",
    homeDesc3:
      "From adjustable iron jockeys to reinforced steel centering sheets, our materials are inspected and maintained for safety, straight alignment, and smooth concrete finishes on every floor.",

    homeTitle4: "Complete Range for Every Project",
    homeDesc4:
      "Whether you are building a residential home or a large commercial structure, we supply column boxes, slab sheets, sidewall sheets, flint beam sheets, and cutting machines ready for immediate dispatch.",

    // Hero Section
    heroQuote: "The Foundation Starts With Us.",

    // Navbar
    home: "Home",
    materials: "Materials",
    gallery: "Gallery",
    location: "Location",
    about: "About Us",
    contact: "Contact",

    // Materials dropdown
    columnBoxes: "Column Boxes",
    cuttingMachine: "Cutting Machine",
    sidewallSheets: "Sidewall Sheets",
    ironJockeys: "Iron Jockeys",
    slabSheets: "Slab Sheets",
    flintBeamSheets: "Flint Beam Sheets",

    // Materials Pages
    materialFeaturesTitle: "Key Features",
    materialUsesTitle: "Common Applications",
    materialDetails: {
      columnBoxes: {
        title: "Column Boxes",
        description:
          "Column boxes are used in construction to support concrete columns during casting. They provide strong structural alignment and durability for vertical construction.",
        overview:
          "Designed for vertical RCC column casting, our heavy-duty steel column boxes lock tightly around reinforcement cages to prevent slurry leakage and ensure straight, plumb corners.",
        features: [
          "Rigid steel construction prevents bulging under wet concrete pressure",
          "Accurate 90-degree edges for clean, smooth column finishes",
          "Quick pin-and-wedge locking for fast assembly and stripping",
          "Reusable across multiple floors with minimal maintenance",
        ],
        uses: [
          "Residential and commercial RCC building pillars",
          "Boundary wall and compound gate columns",
          "Industrial shed and warehouse structural columns",
          "Veranda, porch, and parking support pillars",
        ],
      },
      cuttingMachine: {
        title: "Cutting Machine",
        description:
          "Cutting machines are used to cut construction materials with precision and speed for efficient site work.",
        overview:
          "Our site-ready cutting machines deliver fast, accurate cuts across steel bars, channels, tiles, and concrete work, helping teams stay on schedule with minimal material wastage.",
        features: [
          "High-torque motor built for continuous on-site operation",
          "Clean, burr-free cuts for accurate fitment and alignment",
          "Sturdy base and protective guard for safer operator handling",
          "Compact, portable design easy to move between floor levels",
        ],
        uses: [
          "Cutting TMT reinforcement bars and steel sections on site",
          "Trimming shuttering accessories, tie rods, and pipes",
          "Flooring, stone, and masonry groove cutting tasks",
          "Custom sizing during slab, beam, and foundation preparation",
        ],
      },
      sidewallSheets: {
        title: "Sidewall Sheets",
        description:
          "Sidewall sheets are used for wall shuttering and provide smooth finishing and structural support.",
        overview:
          "Heavy-duty steel sidewall shuttering sheets engineered for vertical walls, plinths, and retaining structures. They withstand high pour pressure while leaving an even, ready-to-plaster surface.",
        features: [
          "Reinforced steel frame resists bending during concrete vibration",
          "Pre-punched slot holes for fast nut-bolt and pin fastening",
          "Tight panel joints minimize cement slurry leakage",
          "Oiled and well-maintained surface for easy de-shuttering",
        ],
        uses: [
          "Plinth beams and foundation wall shuttering",
          "Retaining walls, sumps, and underground water tanks",
          "Boundary walls and concrete drainage channels",
          "Lift shafts, shear walls, and basement side walls",
        ],
      },
      ironJockeys: {
        title: "Iron Jockeys",
        description:
          "Iron jockeys provide strong temporary support in slab and beam shuttering systems during construction.",
        overview:
          "Heavy-gauge adjustable steel telescopic props (iron jockeys) that provide dependable vertical load support for slab sheets, beam bottoms, and staging during casting and curing.",
        features: [
          "Threaded collar and pin adjustment for exact ceiling heights",
          "Thick-walled inner and outer pipes for high load capacity",
          "Wide base and head plates distribute load safely",
          "Faster to erect and level than traditional wooden poles",
        ],
        uses: [
          "Vertical propping beneath slab centering sheets",
          "Supporting beam bottoms and cantilevers during curing",
          "Temporary bracing for walls, lintels, and staircases",
          "Multi-story commercial and residential slab staging",
        ],
      },
      slabSheets: {
        title: "Slab Sheets",
        description:
          "Slab sheets are used to support slab concrete work and ensure strong and level casting surfaces.",
        overview:
          "Precision-built steel centering sheets that form a level, gap-free deck for RCC roof slabs. Properly maintained and regularly oiled, they ensure uniform slab thickness and clean concrete soffits.",
        features: [
          "Flat, distortion-free top surface for an even ceiling finish",
          "Reinforced angle-iron ribbing supports heavy wet concrete",
          "Uniform panel dimensions speed up full-floor laying",
          "Reduces plastering effort after de-shuttering",
        ],
        uses: [
          "Residential and apartment RCC roof slab casting",
          "Commercial floor decks, balconies, and sunshades",
          "Staircase waist slabs and landing platforms",
          "Porch roofs, portico slabs, and overhead tank decks",
        ],
      },
      flintBeamSheets: {
        title: "Flint Beam Sheets",
        description:
          "Flint beam sheets are used in beam shuttering systems to maintain beam shape and support during casting.",
        overview:
          "Purpose-built steel beam shuttering plates and L-shaped corner sheets designed to hold plinth, lintel, and roof beams straight and true throughout pouring and compaction.",
        features: [
          "Firmly retains beam width, depth, and straight-line alignment",
          "Prevents side bulging when concrete vibrators are used",
          "Available in standard beam depths for quick site setup",
          "Pairs seamlessly with slab sheets and iron jockey props",
        ],
        uses: [
          "Plinth beams and tie beams at foundation level",
          "Door and window lintel beams and sunshade projections",
          "Concealed and drop beams supporting RCC roof slabs",
          "Compound wall coping beams and structural frames",
        ],
      },
    },

    // Location dropdown
    kisanNagar: "Kisan Nagar",
    allipuram: "Allipuram",
    locationTitle: "Location",
    getDirections: "Get Directions",

    // Gallery
    galleryTitle: "Gallery",
    galleryCaptions: {
      slab1: "Steel Slab Shuttering Sheets Loaded in Truck",
      column1: "Iron Jockeys & Adjustable Props",
      slab2: "Stacked Slab Shuttering Sheets",
      column2: "Heavy-Duty Slab Shuttering Plates",
      column3: "Column & Flint Beam Corner Plates",
      wall1: "Oiled Shuttering Sheets Ready for Dispatch",
      beam1: "Plinth Beam Shuttering Setup on Site",
      beam2: "Foundation Beam Shuttering Layout",
      wall2: "Retaining & Drain Wall Shuttering",
      delivery1: "PLS Shuttering Sheets Transport Truck",
      delivery2: "Unloading Shuttering Sheets at Yard",
      delivery3: "Handling PLS Branded Shuttering Panels",
      delivery4: "Sorting & Stacking Shuttering Panels",
      slab3: "Oiled Slab Sheets Stacked for Delivery",
      slab4: "Yard Row of Slab Shuttering Sheets",
      slab5: "Freshly Painted Blue Shuttering Sheets",
      slab6: "Stacked Blue Shuttering Plates",
      yard1: "Blue Shuttering Sheets at PLS Yard",
      yard2: "Shuttering Sheets & Corner Angles Stock",
      yard3: "Complete Yard Stock – Sheets & Corner Plates",
      slab7: "Slab Shuttering Plates on Yard Platform",
      slab8: "Wide Steel Slab Shuttering Sheets",
      slab9: "Stacked Steel Slab Centering Sheets",
      slab10: "Oiled Slab Shuttering Plates Stock",
      column4: "L-Shaped Column & Beam Corner Plates",
      beam3: "Long Steel Beam & Sidewall Shuttering Sheets",
      slab11: "Yard Stacks of Slab & Sidewall Sheets",
      yard4: "Organized Shuttering Plates Yard Stock",
      cutting1: "HiKOKI Steel & Rod Cutting Machines",
      slab12: "Ready-to-Use Shuttering Sheets & Plates",
      shop1: "PLS Centering Materials Signboard",
      shop2: "PLS Centering Shop Banner",
      column5: "PLS Stenciled Column & Beam Boxes",
      yard5: "PLS Materials Yard Entrance",
      yard6: "Aerial View of PLS Yard Stock",
      yard7: "Column Boxes & Corner Plates Yard Layout",
      cutting2: "HiKOKI Steel Cut-Off Machines",
      column6: "Yellow & Steel L-Shaped Corner Plates",
      column7: "Stacked Column & Flint Beam Corner Angles",
      slab13: "Sidewall & Slab Shuttering Plates Stack",
      yard8: "Full View of PLS Shuttering Yard",
      beam4: "Beam & Sidewall Shuttering Plates",
      cutting3: "HiKOKI Cutting Machines Ready for Supply",
    },

    // About Page
    aboutTitle: "PLS Construction Materials",
    aboutDesc1:
      "PLS Construction Materials is committed to supplying reliable and high-quality construction materials for strong and durable structures.",
    aboutDesc2:
      "With trusted products and branches in Kisan Nagar and Allipuram, we proudly support builders and customers.",
    tagline: "Strong materials. Trusted service. Solid foundations.",

    // Contact Page
    contactTitle: "Contact",
    contactDesc:
      "Get in touch with PLS Construction Materials for reliable construction materials and trusted service.",
    call: "Call Now",
    whatsapp: "WhatsApp",

    // Footer
    footerRights: "All rights reserved.",
  },

  te: {
    // Home Page
    homeTitle1: "నాణ్యమైన నిర్మాణ సామగ్రి",
    homeDesc1:
      "బలమైన పునాదులు మరియు మన్నికైన నిర్మాణాల కోసం మేము అత్యుత్తమ నాణ్యత కలిగిన నిర్మాణ సామగ్రిని అందిస్తున్నాము. నాణ్యత, మన్నిక మరియు విశ్వసనీయతకు ప్రాధాన్యతనిస్తూ కాంట్రాక్టర్లు మరియు బిల్డర్ల నమ్మకాన్ని పొందుతున్నాము.",

    homeTitle2: "నమ్మకమైన సేవ – సమయానికి సరఫరా",
    homeDesc2:
      "మా శాఖలు మరియు సమర్థవంతమైన సరఫరా వ్యవస్థ ద్వారా వినియోగదారులకు అవసరమైన నిర్మాణ సామగ్రిని సమయానికి అందిస్తున్నాము. నమ్మకమైన సేవ, కస్టమర్ సంతృప్తి మరియు దీర్ఘకాలిక వ్యాపార సంబంధాలకు మేము అధిక ప్రాధాన్యత ఇస్తున్నాము.",

    homeTitle3: "బలమైన షట్టరింగ్ & సపోర్ట్ సిస్టమ్స్",
    homeDesc3:
      "అడ్జస్టబుల్ ఐరన్ జాకీల నుండి దృఢమైన స్టీల్ సెంటరింగ్ షీట్ల వరకు, ప్రతి అంతస్తులో భద్రత, ఖచ్చితమైన అమరిక మరియు శుభ్రమైన కాంక్రీట్ ఫినిషింగ్ కోసం మా సామగ్రిని జాగ్రత్తగా నిర్వహిస్తాము.",

    homeTitle4: "ప్రతి నిర్మాణ ప్రాజెక్ట్‌కు పూర్తి సామగ్రి",
    homeDesc4:
      "నివాస గృహమైనా లేదా పెద్ద వాణిజ్య భవనమైనా, కాలమ్ బాక్స్‌లు, స్లాబ్ షీట్లు, సైడ్‌వాల్ షీట్లు, ఫ్లింట్ బీమ్ షీట్లు మరియు కట్టింగ్ మెషీన్లను వెంటనే సరఫరా చేయడానికి మేము సిద్ధంగా ఉన్నాము.",

    // Hero Section
    heroQuote: "పునాది మా దగ్గరే ప్రారంభమవుతుంది.",

    // Navbar
    home: "హోమ్",
    materials: "మెటీరియల్స్",
    gallery: "గ్యాలరీ",
    location: "లొకేషన్",
    about: "మా గురించి",
    contact: "సంప్రదించండి",

    // Materials dropdown
    columnBoxes: "కాలమ్ బాక్స్‌లు",
    cuttingMachine: "కట్టింగ్ మెషీన్",
    sidewallSheets: "సైడ్‌వాల్ షీట్లు",
    ironJockeys: "ఐరన్ జాకీలు",
    slabSheets: "స్లాబ్ షీట్లు",
    flintBeamSheets: "ఫ్లింట్ బీమ్ షీట్లు",

    // Materials Pages
    materialFeaturesTitle: "ప్రధాన లక్షణాలు",
    materialUsesTitle: "సాధారణ వినియోగాలు",
    materialDetails: {
      columnBoxes: {
        title: "కాలమ్ బాక్స్‌లు",
        description:
          "కాలమ్ బాక్స్‌లు కాంక్రీట్ కాలమ్‌ల కాస్టింగ్ సమయంలో మద్దతు ఇవ్వడానికి ఉపయోగిస్తారు. ఇవి బలమైన నిర్మాణ అమరికను అందిస్తాయి.",
        overview:
          "నిలువు RCC కాలమ్ కాస్టింగ్ కోసం రూపొందించిన మా హెవీ-డ్యూటీ స్టీల్ కాలమ్ బాక్స్‌లు సిమెంట్ స్లర్రీ లీక్ కాకుండా రీబార్ చుట్టూ గట్టిగా అమరి నిటారైన మూలలను అందిస్తాయి.",
        features: [
          "తడి కాంక్రీట్ ఒత్తిడిలో ఉబ్బకుండా దృఢమైన స్టీల్ నిర్మాణం",
          "శుభ్రమైన, నునుపైన కాలమ్ ఫినిషింగ్ కోసం ఖచ్చితమైన 90-డిగ్రీల అంచులు",
          "వేగంగా బిగించడానికి మరియు విప్పడానికి పిన్-అండ్-వెడ్జ్ లాకింగ్",
          "తక్కువ నిర్వహణతో అనేక అంతస్తులలో తిరిగి ఉపయోగించుకోవచ్చు",
        ],
        uses: [
          "నివాస మరియు వాణిజ్య RCC భవన పిల్లర్లు",
          "ప్రహరీ గోడ మరియు గేటు కాలమ్‌లు",
          "ఇండస్ట్రియల్ షెడ్ మరియు గోడౌన్ స్ట్రక్చరల్ కాలమ్‌లు",
          "వరండా, పోర్చ్ మరియు పార్కింగ్ సపోర్ట్ పిల్లర్లు",
        ],
      },
      cuttingMachine: {
        title: "కట్టింగ్ మెషీన్",
        description:
          "సైట్ వద్ద నిర్మాణ సామగ్రిని ఖచ్చితంగా మరియు వేగంగా కత్తిరించడానికి కట్టింగ్ మెషీన్లను ఉపయోగిస్తారు.",
        overview:
          "సైట్ వద్ద ఉపయోగించడానికి సిద్ధంగా ఉన్న మా కట్టింగ్ మెషీన్లు స్టీల్ రాడ్లు, ఛానెల్స్, టైల్స్ మరియు కాంక్రీట్ పనులలో తక్కువ వృథాతో వేగవంతమైన, ఖచ్చితమైన కటింగ్‌ను అందిస్తాయి.",
        features: [
          "సైట్‌లో నిరంతర పనితీరు కోసం అధిక శక్తి గల మోటార్",
          "ఖచ్చితమైన అమరిక కోసం శుభ్రమైన, సమానమైన కటింగ్",
          "ఆపరేటర్ భద్రత కోసం దృఢమైన బేస్ మరియు ప్రొటెక్టివ్ గార్డ్",
          "అంతస్తుల మధ్య సులభంగా తరలించగల కాంపాక్ట్ డిజైన్",
        ],
        uses: [
          "సైట్ వద్ద TMT రీబార్లు మరియు స్టీల్ సెక్షన్ల కటింగ్",
          "షట్టరింగ్ యాక్సెసరీలు, టై రాడ్లు మరియు పైపుల కటింగ్",
          "ఫ్లోరింగ్, స్టోన్ మరియు మేసనరీ గ్రూవ్ కటింగ్ పనులు",
          "స్లాబ్, బీమ్ మరియు ఫౌండేషన్ తయారీ సమయంలో కస్టమ్ సైజింగ్",
        ],
      },
      sidewallSheets: {
        title: "సైడ్‌వాల్ షీట్లు",
        description:
          "సైడ్‌వాల్ షీట్లను గోడల షట్టరింగ్ కోసం ఉపయోగిస్తారు. ఇవి నిర్మాణానికి బలమైన మద్దతు మరియు నునుపైన ఫినిషింగ్ అందిస్తాయి.",
        overview:
          "నిలువు గోడలు, ప్లింత్ మరియు రిటైనింగ్ నిర్మాణాల కోసం రూపొందించిన హెవీ-డ్యూటీ స్టీల్ సైడ్‌వాల్ షట్టరింగ్ షీట్లు అధిక కాంక్రీట్ ఒత్తిడిని తట్టుకుని సమానమైన ఉపరితలాన్ని ఇస్తాయి.",
        features: [
          "కాంక్రీట్ వైబ్రేషన్ సమయంలో వంగకుండా ఉండే రీన్‌ఫోర్స్డ్ స్టీల్ ఫ్రేమ్",
          "నట్-బోల్ట్ మరియు పిన్ ఫాస్టెనింగ్ కోసం ప్రీ-పంచ్డ్ స్లాట్ రంధ్రాలు",
          "సిమెంట్ స్లర్రీ లీక్ కాకుండా గట్టి ప్యానెల్ జాయింట్లు",
          "సులభంగా డీ-షట్టరింగ్ చేయడానికి ఆయిల్ చేసిన శుభ్రమైన ఉపరితలం",
        ],
        uses: [
          "ప్లింత్ బీమ్‌లు మరియు ఫౌండేషన్ వాల్ షట్టరింగ్",
          "రిటైనింగ్ వాల్స్, సంప్‌లు మరియు అండర్‌గ్రౌండ్ వాటర్ ట్యాంకులు",
          "ప్రహరీ గోడలు మరియు కాంక్రీట్ డ్రెయిన్ ఛానెల్స్",
          "లిఫ్ట్ షాఫ్ట్‌లు, షియర్ వాల్స్ మరియు బేస్‌మెంట్ సైడ్ వాల్స్",
        ],
      },
      ironJockeys: {
        title: "ఐరన్ జాకీలు",
        description:
          "ఐరన్ జాకీలు స్లాబ్ మరియు బీమ్ షట్టరింగ్ సమయంలో తాత్కాలికంగా బలమైన మద్దతును అందిస్తాయి.",
        overview:
          "స్లాబ్ షీట్లు, బీమ్ బాటమ్‌లు మరియు క్యూరింగ్ సమయంలో నమ్మకమైన నిలువు బరువు మద్దతు అందించే హెవీ-గేజ్ అడ్జస్టబుల్ స్టీల్ టెలిస్కోపిక్ ప్రాప్స్ (ఐరన్ జాకీలు).",
        features: [
          "ఖచ్చితమైన సీలింగ్ ఎత్తు కోసం థ్రెడ్ కాలర్ మరియు పిన్ అడ్జస్ట్‌మెంట్",
          "అధిక లోడ్ సామర్థ్యం కోసం మందపాటి ఇన్నర్ మరియు ఔటర్ పైపులు",
          "బరువును సురక్షితంగా మోయడానికి వెడల్పైన బేస్ మరియు హెడ్ ప్లేట్లు",
          "సాంప్రదాయ చెక్క పోల్స్ కంటే వేగంగా అమర్చవచ్చు మరియు లెవెల్ చేయవచ్చు",
        ],
        uses: [
          "స్లాబ్ సెంటరింగ్ షీట్ల కింద నిలువు ప్రాపింగ్",
          "క్యూరింగ్ సమయంలో బీమ్ బాటమ్‌లు మరియు క్యాంటిలీవర్లకు మద్దతు",
          "గోడలు, లింటెల్స్ మరియు మెట్ల కోసం తాత్కాలిక బ్రేసింగ్",
          "బహుళ అంతస్తుల వాణిజ్య మరియు నివాస స్లాబ్ స్టేజింగ్",
        ],
      },
      slabSheets: {
        title: "స్లాబ్ షీట్లు",
        description:
          "స్లాబ్ షీట్లను స్లాబ్ కాంక్రీట్ పనులకు మద్దతుగా మరియు సమానమైన ఉపరితలం పొందేందుకు ఉపయోగిస్తారు.",
        overview:
          "RCC రూఫ్ స్లాబ్‌ల కోసం ఖాళీలు లేని సమానమైన డెక్‌ను అందించే ఖచ్చితమైన స్టీల్ సెంటరింగ్ షీట్లు. క్రమం తప్పకుండా ఆయిల్ చేసి నిర్వహించడం వల్ల సమానమైన స్లాబ్ మందం మరియు శుభ్రమైన సీలింగ్ లభిస్తుంది.",
        features: [
          "సమానమైన సీలింగ్ ఫినిషింగ్ కోసం చదునైన, వంగని పై ఉపరితలం",
          "బరువైన తడి కాంక్రీట్‌ను మోయడానికి రీన్‌ఫోర్స్డ్ యాంగిల్-ఐరన్ రిబ్బింగ్",
          "సమాన కొలతలు ఉండటంతో పూర్తి అంతస్తులో వేగంగా వేయవచ్చు",
          "డీ-షట్టరింగ్ తర్వాత ప్లాస్టరింగ్ శ్రమను తగ్గిస్తుంది",
        ],
        uses: [
          "నివాస మరియు అపార్ట్‌మెంట్ RCC రూఫ్ స్లాబ్ కాస్టింగ్",
          "వాణిజ్య ఫ్లోర్ డెక్‌లు, బాల్కనీలు మరియు సన్‌షేడ్‌లు",
          "మెట్ల వేస్ట్ స్లాబ్‌లు మరియు ల్యాండింగ్ ప్లాట్‌ఫారమ్‌లు",
          "పోర్చ్ రూఫ్‌లు, పోర్టికో స్లాబ్‌లు మరియు ఓవర్‌హెడ్ ట్యాంక్ డెక్‌లు",
        ],
      },
      flintBeamSheets: {
        title: "ఫ్లింట్ బీమ్ షీట్లు",
        description:
          "బీమ్ షట్టరింగ్ సమయంలో బీమ్‌ల ఆకారాన్ని నిలబెట్టడానికి మరియు మద్దతు ఇవ్వడానికి ఫ్లింట్ బీమ్ షీట్లను ఉపయోగిస్తారు.",
        overview:
          "ప్లింత్, లింటెల్ మరియు రూఫ్ బీమ్‌లను కాంక్రీట్ పోయడం మరియు కాంపాక్షన్ సమయంలో వంకర పోకుండా నేరుగా ఉంచడానికి ప్రత్యేకంగా రూపొందించిన స్టీల్ బీమ్ షట్టరింగ్ మరియు L-ఆకారపు కార్నర్ షీట్లు.",
        features: [
          "బీమ్ వెడల్పు, లోతు మరియు సరళ రేఖ అమరికను గట్టిగా నిలబెడుతుంది",
          "కాంక్రీట్ వైబ్రేటర్ వాడినప్పుడు పక్కలకు ఉబ్బకుండా నిరోధిస్తుంది",
          "త్వరిత సైట్ సెటప్ కోసం ప్రామాణిక బీమ్ లోతులలో లభ్యం",
          "స్లాబ్ షీట్లు మరియు ఐరన్ జాకీలతో సులభంగా జతచేయబడుతుంది",
        ],
        uses: [
          "ఫౌండేషన్ స్థాయిలో ప్లింత్ బీమ్‌లు మరియు టై బీమ్‌లు",
          "తలుపు మరియు కిటికీ లింటెల్ బీమ్‌లు మరియు సన్‌షేడ్‌లు",
          "RCC రూఫ్ స్లాబ్‌లకు మద్దతు ఇచ్చే కన్సీల్డ్ మరియు డ్రాప్ బీమ్‌లు",
          "ప్రహరీ గోడ కోపింగ్ బీమ్‌లు మరియు స్ట్రక్చరల్ ఫ్రేమ్‌లు",
        ],
      },
    },

    // Location dropdown
    kisanNagar: "కిసాన్ నగర్",
    allipuram: "అల్లిపురం",
    locationTitle: "లొకేషన్",
    getDirections: "రూట్ చూడండి",

    // Gallery
    galleryTitle: "గ్యాలరీ",
    galleryCaptions: {
      slab1: "ట్రక్‌లో లోడ్ చేసిన స్టీల్ స్లాబ్ షట్టరింగ్ షీట్లు",
      column1: "ఐరన్ జాకీలు & అడ్జస్టబుల్ ప్రాప్స్",
      slab2: "స్లాబ్ షట్టరింగ్ షీట్ల స్టాక్",
      column2: "హెవీ-డ్యూటీ స్లాబ్ షట్టరింగ్ ప్లేట్లు",
      column3: "కాలమ్ & ఫ్లింట్ బీమ్ కార్నర్ ప్లేట్లు",
      wall1: "సరఫరాకు సిద్ధంగా ఉన్న ఆయిల్ షట్టరింగ్ షీట్లు",
      beam1: "సైట్ వద్ద ప్లింత్ బీమ్ షట్టరింగ్ ఏర్పాటు",
      beam2: "ఫౌండేషన్ బీమ్ షట్టరింగ్ లేఅవుట్",
      wall2: "రిటైనింగ్ & డ్రెయిన్ వాల్ షట్టరింగ్",
      delivery1: "PLS షట్టరింగ్ షీట్ల రవాణా ట్రక్",
      delivery2: "యార్డ్ వద్ద షట్టరింగ్ షీట్ల అన్‌లోడింగ్",
      delivery3: "PLS షట్టరింగ్ ప్యానెళ్ల నిర్వహణ",
      delivery4: "షట్టరింగ్ ప్యానెళ్లను సర్దుబాటు చేయడం",
      slab3: "డెలివరీ కోసం అమర్చిన ఆయిల్ స్లాబ్ షీట్లు",
      slab4: "యార్డ్‌లో స్లాబ్ షట్టరింగ్ షీట్ల వరుస",
      slab5: "కొత్తగా పెయింట్ చేసిన నీలం షట్టరింగ్ షీట్లు",
      slab6: "నీలం షట్టరింగ్ ప్లేట్ల స్టాక్",
      yard1: "PLS యార్డ్‌లో నీలం షట్టరింగ్ షీట్లు",
      yard2: "షట్టరింగ్ షీట్లు & కార్నర్ యాంగిల్స్ స్టాక్",
      yard3: "పూర్తి యార్డ్ స్టాక్ – షీట్లు & కార్నర్ ప్లేట్లు",
      slab7: "యార్డ్ ప్లాట్‌ఫారమ్‌పై స్లాబ్ షట్టరింగ్ ప్లేట్లు",
      slab8: "వెడల్పైన స్టీల్ స్లాబ్ షట్టరింగ్ షీట్లు",
      slab9: "స్టీల్ స్లాబ్ సెంటరింగ్ షీట్ల స్టాక్",
      slab10: "ఆయిల్ చేసిన స్లాబ్ షట్టరింగ్ ప్లేట్ల స్టాక్",
      column4: "L-ఆకారపు కాలమ్ & బీమ్ కార్నర్ ప్లేట్లు",
      beam3: "పొడవైన స్టీల్ బీమ్ & సైడ్‌వాల్ షీట్లు",
      slab11: "యార్డ్‌లో స్లాబ్ & సైడ్‌వాల్ షీట్ల స్టాక్",
      yard4: "యార్డ్‌లో అమర్చిన షట్టరింగ్ ప్లేట్ల స్టాక్",
      cutting1: "HiKOKI స్టీల్ & రాడ్ కట్టింగ్ మెషీన్లు",
      slab12: "ఉపయోగానికి సిద్ధంగా ఉన్న షట్టరింగ్ షీట్లు",
      shop1: "PLS సెంట్రింగ్ సామాన్లు బోర్డు",
      shop2: "PLS సెంట్రింగ్ షాప్ బ్యానర్",
      column5: "PLS కాలమ్ & బీమ్ బాక్స్‌లు",
      yard5: "PLS మెటీరియల్స్ యార్డ్ ప్రవేశం",
      yard6: "PLS యార్డ్ స్టాక్ పైనుండి దృశ్యం",
      yard7: "కాలమ్ బాక్స్‌లు & కార్నర్ ప్లేట్ల యార్డ్",
      cutting2: "HiKOKI స్టీల్ కట్-ఆఫ్ మెషీన్లు",
      column6: "పసుపు & స్టీల్ L-ఆకారపు కార్నర్ ప్లేట్లు",
      column7: "కాలమ్ & ఫ్లింట్ బీమ్ కార్నర్ యాంగిల్స్",
      slab13: "సైడ్‌వాల్ & స్లాబ్ షట్టరింగ్ ప్లేట్లు",
      yard8: "PLS షట్టరింగ్ యార్డ్ పూర్తి దృశ్యం",
      beam4: "బీమ్ & సైడ్‌వాల్ షట్టరింగ్ ప్లేట్లు",
      cutting3: "సరఫరాకు సిద్ధంగా ఉన్న HiKOKI కట్టింగ్ మెషీన్లు",
    },

    // About Page
    aboutTitle: "PLS కన్స్ట్రక్షన్ మెటీరియల్స్",
    aboutDesc1:
      "PLS కన్స్ట్రక్షన్ మెటీరియల్స్ బలమైన మరియు మన్నికైన నిర్మాణాల కోసం నాణ్యమైన సామగ్రిని అందించడానికి కట్టుబడి ఉంది.",
    aboutDesc2:
      "కిసాన్ నగర్ మరియు అల్లిపురంలలో నమ్మకమైన ఉత్పత్తులు మరియు శాఖలతో మేము బిల్డర్లు మరియు వినియోగదారులకు సేవలు అందిస్తున్నాము.",
    tagline: "బలమైన సామగ్రి. నమ్మకమైన సేవ. దృఢమైన పునాది.",

    // Contact Page
    contactTitle: "సంప్రదించండి",
    contactDesc:
      "నాణ్యమైన నిర్మాణ సామగ్రి మరియు నమ్మకమైన సేవ కోసం PLS కన్స్ట్రక్షన్ మెటీరియల్స్ ను సంప్రదించండి.",
    call: "కాల్ చేయండి",
    whatsapp: "వాట్సాప్",

    // Footer
    footerRights: "అన్ని హక్కులు కలవు.",
  },
};