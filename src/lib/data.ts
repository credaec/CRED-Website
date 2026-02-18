export const companies = [
    { name: "Company 1", logo: "/logos/company1.png" },
    { name: "Company 2", logo: "/logos/company2.png" },
    { name: "Company 3", logo: "/logos/company3.png" },
    { name: "Company 4", logo: "/logos/company4.png" },
    { name: "Company 5", logo: "/logos/company5.png" },
];

export const team = [
    {
        name: "Sarah Jenkins, PE",
        role: "Principal Structural Engineer",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2069&auto=format&fit=crop",
        details: "With over 15 years of experience in high-rise and commercial structures, Sarah leads our structural division with a focus on innovative seismic design.",
        licenses: "PE, SE (CA, WA, OR)",
        linkedIn: "#",
    },
    {
        name: "David Chen, AIA",
        role: "Lead Architect",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
        details: "David specializes in sustainable design and adaptive reuse. His portfolio includes award-winning mixed-use developments across the Pacific Northwest.",
        licenses: "RA (NY, WA), LEED AP",
        linkedIn: "#",
    },
    {
        name: "Michael Ross",
        role: "Director of MEP Engineering",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2069&auto=format&fit=crop",
        details: "Michael brings 20 years of expertise in complex HVAC systems for healthcare and industrial facilities, ensuring energy efficiency and code compliance.",
        licenses: "PE (TX, FL, IL)",
        linkedIn: "#",
    },
    {
        name: "Emily Rodriguez",
        role: "BIM Manager",
        image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2061&auto=format&fit=crop",
        details: "Emily oversees our VDC coordination, utilizing advanced modeling tools to streamline construction workflows and minimize field clashes.",
        licenses: "CM-BIM, Autodesk Certified Professional",
        linkedIn: "#",
    },
];

export const services = [
    {
        title: "Structural Engineering",
        slug: "structural",
        description: "Innovative structural solutions for complex architectural visions.",
        details: "We provide comprehensive Structural Engineering services tailored to your specific project needs. From high-rise towers to custom residential foundations, our team ensures structural integrity and economic design.",
        icon: "Building",
        link: "/expertise/structural",
    },
    {
        title: "MEP Engineering",
        slug: "mep",
        description: "Efficient and sustainable mechanical, electrical, and plumbing systems.",
        details: "Our MEP Engineering division focuses on energy efficiency and system reliability. We design HVAC, electrical, and plumbing systems that integrate seamlessly with the architectural vision.",
        icon: "Zap",
        link: "/expertise/mep",
    },
    {
        title: "BIM / VDC",
        slug: "bim",
        description: "Advanced modeling and coordination for seamless project delivery.",
        details: "Leveraging the latest in Building Information Modeling (BIM) and Virtual Design & Construction (VDC), we coordinate complex systems before construction begins, minimizing field conflicts.",
        icon: "Cuboid", // Fallback icon name, actual icon component used in layout
        link: "/expertise/bim",
    },
    {
        title: "Architectural Design",
        slug: "architectural",
        description: "Comprehensive architectural services from concept to construction.",
        details: "Our Architectural Design team creates inspiring spaces that function beautifully. We guide you through every phase, from initial concept sketches to final construction documentation.",
        icon: "PenTool",
        link: "/expertise/architectural",
    },
];

export const projects = [
    // --- RESIDENTIAL (STRUCTURAL) ---
    {
        id: "s-res-1",
        title: "Richmond Custom Estate",
        service: "Structural",
        category: "Residential",
        location: "Richmond, VA",
        image: "https://images.unsplash.com/photo-1600596542815-e32c0eeebc92?q=80&w=2000&auto=format&fit=crop",
        stats: { area: "6,500 sq ft", year: "2023", value: "$2.8M", timeline: "10 Months" },
        challenge: "The client required a large open-concept floor plan with minimal interior columns for a traditional colonial-style home.",
        solution: "We engineered a hidden steel moment frame system integrated within the wood stud walls to achieve the 35-foot clear spans.",
        description: "A luxury single-family custom home featuring a complex roof geometry and large open living spaces. The structural design utilized a hybrid wood and steel framing system to accommodate the architectural vision while meeting Virginia's wind and snow load requirements.",
        hasCaseStudy: true
    },
    {
        id: "s-res-2",
        title: "Coastal Multi-Family Complex",
        service: "Structural",
        category: "Residential",
        location: "San Diego, CA",
        image: "https://images.unsplash.com/photo-1464082354059-27db6ce50048?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "45,000 sq ft", year: "2024", value: "$12M", timeline: "14 Months" },
        challenge: "Developing a 4-story wood-frame structure over a concrete podium in a high-seismic zone.",
        solution: "Implemented a post-tensioned concrete podium slab with rigorous shear wall detailing for the wood levels above, ensuring seismic compliance.",
        description: "A modern 30-unit multi-family apartment complex. The design features four stories of wood-frame construction over a single-level concrete parking garage (podium), optimized for material efficiency and seismic safety.",
        hasCaseStudy: false
    },

    // --- COMMERCIAL (STRUCTURAL) ---
    {
        id: "s-com-1",
        title: "Desert Ridge Retail Plaza",
        service: "Structural",
        category: "Commercial",
        location: "Phoenix, AZ",
        image: "https://images.unsplash.com/photo-1519567241046-7f570eee3d9f?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "18,000 sq ft", year: "2023", value: "$4.5M", timeline: "8 Months" },
        challenge: "Designing a cost-effective shell building that allows for flexible tenant improvements and future loading modifications.",
        solution: "Utilized a steel bar joist and masonry (CMU) wall system, providing large clear spans and durable exterior walls suitable for the desert climate.",
        description: "A single-story multi-tenant retail strip center. The structure uses reinforced masonry walls and open-web steel joists, offering a robust and economical solution for commercial retail spaces.",
        hasCaseStudy: true
    },
    {
        id: "s-com-2",
        title: "High Desert C-Store",
        service: "Structural",
        category: "Commercial",
        location: "Las Vegas, NV",
        image: "https://images.unsplash.com/photo-1565514020176-db704ba208ba?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "5,200 sq ft", year: "2024", value: "$1.8M", timeline: "6 Months" },
        challenge: "Incorporating a second-story office space over a convenience store layout with minimal columns.",
        solution: "Designed a composite steel deck floor system supported by heavy steel beams to carry the second-floor loads without interrupting the retail flow below.",
        description: "A two-story commercial building featuring a convenience store on the ground floor and management offices above. The design addresses high thermal loads and provides a unique architectural canopy.",
        hasCaseStudy: false
    },

    // --- INDUSTRIAL (STRUCTURAL) ---
    {
        id: "s-ind-1",
        title: "Orlando Logistics Center",
        service: "Structural",
        category: "Industrial",
        location: "Orlando, FL",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "120,000 sq ft", year: "2023", value: "$18M", timeline: "12 Months" },
        challenge: "Supporting heavy rooftop HVAC units and optimizing the column grid for warehouse racking efficiency.",
        solution: " employed a tilt-up concrete wall system with a panelized wood roof structure, providing speed of construction and varying load capacities.",
        description: "A large-scale distribution warehouse utilizing tilt-wall concrete construction. The design focuses on maximizing clear height and bay spacing for logistics operations while resisting Florida's hurricane wind loads.",
        hasCaseStudy: true
    },
    {
        id: "s-ind-2",
        title: "Houston Manufacturing Plant",
        service: "Structural",
        category: "Industrial",
        location: "Houston, TX",
        image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "85,000 sq ft", year: "2024", value: "$22M", timeline: "16 Months" },
        challenge: "Accommodating heavy vibratory equipment and bridge cranes within the facility.",
        solution: "Designed independent crane rail supports and isolated equipment foundations to prevent vibration transmission to the main building structure.",
        description: "A heavy industrial manufacturing facility featuring overhead bridge cranes and reinforced slab-on-grade foundations. The steel frame is designed to support dynamic equipment loads and high-bay operations.",
        hasCaseStudy: false
    },

    // --- HOSPITALITY (STRUCTURAL) ---
    {
        id: "s-hosp-1",
        title: "Seattle Urban Motel",
        service: "Structural",
        category: "Hospitality",
        location: "Seattle, WA",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "22,000 sq ft", year: "2023", value: "$5.5M", timeline: "9 Months" },
        challenge: "Renovating a vintage motel structure to meet modern seismic codes and varying room layouts.",
        solution: "Added discrete shear walls and drag struts to the existing wood frame, significantly improving lateral stability without altering the historic exterior.",
        description: "A boutique renovation of a 1960s motel. The project involved seismic retrofitting and structural modifications to combine rooms, upgrading the property for modern hospitality standards.",
        hasCaseStudy: true
    },
    {
        id: "s-hosp-2",
        title: "Las Vegas Boutique Hotel",
        service: "Structural",
        category: "Hospitality",
        location: "Las Vegas, NV",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "65,000 sq ft", year: "2025", value: "$35M", timeline: "18 Months" },
        challenge: "Designing a 5-story hotel with complex setbacks and a rooftop pool amenity.",
        solution: "Utilized a steel frame with composite concrete decks to manage the irregular geometry and heavy loads from the rooftop pool structure.",
        description: "A new 5-story boutique hotel featuring luxury suites and a rooftop lounge. The structural design accommodates stepped terraces and heavy amenity loads while maintaining a slim floor profile.",
        hasCaseStudy: false
    },

    // --- SPECIAL STRUCTURES (STRUCTURAL) ---
    {
        id: "s-spec-1",
        title: "Casino Ceiling Feature",
        service: "Structural",
        category: "Special Structures",
        location: "Las Vegas, NV",
        image: "https://images.unsplash.com/photo-1597586506660-318451839c4d?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "N/A", year: "2023", value: "$500k", timeline: "3 Months" },
        challenge: "Suspending a heavy, intricate aluminum decor element over a busy gaming floor.",
        solution: "Engineered a lightweight aluminum truss system suspended from the main roof structure, ensuring safety and ease of installation.",
        description: "A custom architectural ceiling feature for a major casino resort. We provided structural calculations for the aluminum framing and connections, ensuring the artistic vision was safely realized.",
        hasCaseStudy: true
    },
    {
        id: "s-spec-2",
        title: "Miami Pool Enclosure",
        service: "Structural",
        category: "Special Structures",
        location: "Miami, FL",
        image: "https://images.unsplash.com/photo-1572331165267-854da2b00cc6?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "2,500 sq ft", year: "2023", value: "$150k", timeline: "2 Months" },
        challenge: "Creating a large-span screen enclosure capable of withstanding hurricane-force winds.",
        solution: "Designed robust aluminum box beam members with custom gusset plate connections to resist 170mph wind loads.",
        description: "A custom aluminum pool cage (screen enclosure) for a luxury waterfront home. The design prioritizes slim sightlines while meeting Florida's strict High Velocity Hurricane Zone (HVHZ) requirements.",
        hasCaseStudy: false
    },
    {
        id: "s-spec-3",
        title: "Seattle Atrium Skylight",
        service: "Structural",
        category: "Special Structures",
        location: "Seattle, WA",
        image: "https://plus.unsplash.com/premium_photo-1673642194635-42289c564bf1?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "800 sq ft", year: "2024", value: "$300k", timeline: "4 Months" },
        challenge: "Supporting a large glass skylight system on an existing roof with limited capacity.",
        solution: "Designed a steel spreader beam system to distribute the skylight loads to the main building columns rather than the roof deck.",
        description: "A structural frame for a custom glass atrium skylight. The engineering ensured the existing building could support the new loads and potential snow accumulation typical of the Pacific Northwest.",
        hasCaseStudy: false
    },

    // --- ARCHITECTURAL (NEW) ---
    {
        id: "a-res-1",
        title: "Modern Lake House",
        service: "Architectural",
        category: "Residential",
        location: "Traverse City, MI",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "3,800 sq ft", year: "2023", value: "$1.5M", timeline: "14 Months" },
        challenge: "Integrating a contemporary aesthetic into a heavily wooded, sloping lakeside lot while maximizing water views.",
        solution: "Designed a split-level plan that follows the natural topography, utilizing large cantilevered decks and floor-to-ceiling glass to connect the interior with the landscape.",
        description: "A stunning modern retreat overlooking Lake Michigan. The architectural design emphasizes natural materials—stone, cedar, and glass—creating a warm yet minimalist home that feels embedded in its environment.",
        hasCaseStudy: false
    },
    {
        id: "a-res-2",
        title: "Brooklyn Loft Conversion",
        service: "Architectural",
        category: "Residential",
        location: "Brooklyn, NY",
        image: "https://images.unsplash.com/photo-1556912173-3db9963eecc4?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "2,200 sq ft", year: "2024", value: "$850k", timeline: "6 Months" },
        challenge: "Transforming a raw industrial warehouse space into a luxury 3-bedroom apartment while preserving historic brick elements.",
        solution: "Created a 'box-within-a-box' concept for private rooms, leaving the perimeter walls exposed to maintain the authentic industrial character and maximize natural light.",
        description: "Adaptive reuse of a historic industrial space. The design balances raw textures with refined modern finishes, creating a sophisticated urban dwelling that honors the building's past.",
        hasCaseStudy: false
    },
    {
        id: "a-com-1",
        title: "TechHQ Atlanta",
        service: "Architectural",
        category: "Commercial",
        location: "Atlanta, GA",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "45,000 sq ft", year: "2023", value: "$8.2M", timeline: "16 Months" },
        challenge: "Designing a collaborative workspace that encourages interaction while providing acoustic privacy for focused work.",
        solution: "Implemented a neighborhood-based layout with central 'hubs' for socializing, surrounded by quiet zones with high-performance acoustic treatments.",
        description: "A dynamic corporate headquarters for a growing tech firm. The interior architecture focuses on employee well-being, featuring biophilic design elements, flexible workstations, and vibrant communal areas.",
        hasCaseStudy: false
    },
    {
        id: "a-hosp-1",
        title: "Charleston Boutique Inn",
        service: "Architectural",
        category: "Hospitality",
        location: "Charleston, SC",
        image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "12,000 sq ft", year: "2025", value: "$4.5M", timeline: "18 Months" },
        challenge: "Designing a new infill hotel that respects the strict historic district guidelines of downtown Charleston.",
        solution: "Developed a facade that interprets traditional proportions and materials in a contemporary way, satisfying the Board of Architectural Review without creating a 'faux-historic' replica.",
        description: "A 15-room boutique hotel in the heart of the historic district. The design blends Southern charm with modern luxury, offering guests a unique and authentic sense of place.",
        hasCaseStudy: false
    },
    {
        id: "a-ind-1",
        title: "Sustainable Agri-Facility",
        service: "Architectural",
        category: "Industrial",
        location: "Sacramento, CA",
        image: "https://images.unsplash.com/photo-1530893609608-32a9af3aa95c?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "60,000 sq ft", year: "2024", value: "$10M", timeline: "12 Months" },
        challenge: "Creating an industrial processing facility that meets LEED Gold standards and integrates renewable energy.",
        solution: "Designed the building orientation to maximize passive cooling and daylighting, incorporating a full rooftop solar array and rainwater harvesting system.",
        description: "A state-of-the-art agricultural processing center designed for sustainability. The facility serves as a model for eco-friendly industrial design, significantly reducing operational energy costs.",
        hasCaseStudy: false
    },


    // --- MEP (NEW) ---
    {
        id: "m-ind-1",
        title: "Data Center Cooling",
        service: "MEP",
        category: "Industrial",
        location: "Ashburn, VA",
        image: "https://images.unsplash.com/photo-1558494949-ef526b0042a0?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "100,000 sq ft", year: "2023", value: "$25M", timeline: "18 Months" },
        challenge: "Managing the extreme heat load of high-density server racks while minimizing water usage.",
        solution: "Engineered a closed-loop liquid cooling system combined with adiabatic free cooling, achieving a PUE (Power Usage Effectiveness) of 1.2.",
        description: "Mechanical and Electrical engineering for a Tier III data center. The project focused on redundancy and energy efficiency, ensuring 99.982% uptime for critical IT infrastructure.",
        hasCaseStudy: false
    },
    {
        id: "m-res-1",
        title: "High-Rise Plumbing Retrofit",
        service: "MEP",
        category: "Residential",
        location: "Chicago, IL",
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "40-Story Tower", year: "2024", value: "$3.2M", timeline: "12 Months" },
        challenge: "Replacing failing galvanized risers in an occupied residential tower with minimal disruption to tenants.",
        solution: "Developed a phased replacement plan utilizing existing shafts and temporary bypass lines, allowing water service to remain active for 95% of the construction duration.",
        description: "A comprehensive plumbing infrastructure upgrade for a vintage high-rise. The project modernized the domestic water and sanitary systems, improving pressure and reliability for all 300 units.",
        hasCaseStudy: false
    },
    {
        id: "m-com-1",
        title: "Solar Power Integration",
        service: "MEP",
        category: "Commercial",
        location: "San Jose, CA",
        image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=2073&auto=format&fit=crop",
        stats: { area: "Campus Wide", year: "2023", value: "$5.5M", timeline: "9 Months" },
        challenge: "Integrating a 2MW photovoltaic system into an existing corporate campus electrical grid.",
        solution: "Designed a microgrid controller system that seamlessly manages power flow between the solar array, battery storage, and the utility grid, optimizing peak shaving.",
        description: "Electrical engineering for a major renewable energy upgrade. The project helps the client achieve their net-zero carbon goals while providing energy resilience during grid outages.",
        hasCaseStudy: false
    },
    {
        id: "m-hosp-1",
        title: "Hospital HVAC Upgrade",
        service: "MEP",
        category: "Commercial",
        location: "Boston, MA",
        image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
        stats: { area: "250,000 sq ft", year: "2024", value: "$12M", timeline: "24 Months" },
        challenge: "Upgrading air handling units to improve infection control (COVID-19 mitigation) without shutting down critical care areas.",
        solution: "Implemented a temporary air supply system to maintain negative pressure in patient wings while replacing the main rooftop units with HEPA-filtration capable systems.",
        description: "Mechanical systems overhaul for a major urban medical center. The engineering focused on indoor air quality (IAQ) and precise humidity control to meet strict healthcare standards.",
        hasCaseStudy: false
    },
    {
        id: "m-com-2",
        title: "Lab Life Sciences Buildout",
        service: "MEP",
        category: "Commercial",
        location: "Raleigh, NC",
        image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "35,000 sq ft", year: "2023", value: "$6.8M", timeline: "10 Months" },
        challenge: "Providing flexible lab gas and power connections for a multi-tenant incubator space.",
        solution: "Designed an overhead service carrier grid that allows lab benches to be reconfigured easily without requiring wall demolition or major rewiring.",
        description: "MEP design for a biotechnology research facility. The systems include specialized lab gas distribution, acid waste neutralization, and high-tech ventilation for fume hoods.",
        hasCaseStudy: false
    },

    // --- BIM / VDC (NEW) ---
    {
        id: "b-scan-1",
        title: "Historic Theater Scan-to-BIM",
        service: "BIM",
        category: "Scan to BIM",
        location: "Boston, MA",
        image: "https://images.unsplash.com/photo-1554907984-15263bfd63bd?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "45,000 sq ft", year: "2023", value: "$120k", timeline: "6 Weeks" },
        challenge: "Creating an accurate as-built model of a 1920s theater with complex ornamental plasterwork and no existing drawings.",
        solution: "Utilized terrestrial laser scanning (LiDAR) to capture millions of data points, converting the point cloud into a precise LOD 300 Revit model for renovation planning.",
        description: "A precision Scan-to-BIM project for a historic preservation effort. The digital twin allowed the design team to plan intricate HVAC routing without damaging the ornate interior finishes.",
        hasCaseStudy: false
    },
    {
        id: "b-coord-1",
        title: "Urban Hospital Crach Coordination",
        service: "BIM",
        category: "Clash Detection",
        location: "Houston, TX",
        image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
        stats: { area: "600,000 sq ft", year: "2024", value: "$45M (MEP)", timeline: "12 Months" },
        challenge: "Coordinating gravity plumbing, pneumatic tube systems, and large ductwork in a compressed ceiling plenum.",
        solution: "Ran automated clash detection cycles in Navisworks weekly. facilitating VDC meetings to resolve over 3,000 clashes before fabrication began.",
        description: "Advanced model coordination for a major hospital expansion. Our VDC team managed the trade coordination process, ensuring zero field change orders due to system conflicts.",
        hasCaseStudy: false
    },
    {
        id: "b-4d-1",
        title: "High-Rise 4D Scheduling",
        service: "BIM",
        category: "4D Simulation",
        location: "New York, NY",
        image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "50 Stories", year: "2025", value: "$150M", timeline: "Ongoing" },
        challenge: "Visualizing the complex logistics of crane jumps and steel erection in a congested urban site.",
        solution: "Linked the P6 construction schedule to the 3D model, creating a 4D animation that verified the sequence of operations and identified safety risks.",
        description: "A 4D construction simulation for a Manhattan skyscraper. The visual timeline helped the general contractor optimize the hoist schedule and communicate progress to stakeholders.",
        hasCaseStudy: false
    },
    {
        id: "b-fab-1",
        title: "Industrial Fabrication Modeling",
        service: "BIM",
        category: "LOD 400",
        location: "Detroit, MI",
        image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "200,000 sq ft", year: "2023", value: "$80k", timeline: "4 Months" },
        challenge: "Generating shop drawings for pre-fabricated process piping spools to minimize field welding.",
        solution: "Developed an LOD 400 fabrication model with exact pipe lengths, fittings, and hangers, directly exporting the data to the cutting machines.",
        description: "Detailed fabrication modeling for an automotive battery plant. The spool drawings enabled off-site manufacturing, reducing installation time by 30%.",
        hasCaseStudy: false
    },
    {
        id: "b-twin-1",
        title: "University Campus Digital Twin",
        service: "BIM",
        category: "Digital Twin",
        location: "Seattle, WA",
        image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "10 Buildings", year: "2024", value: "$200k", timeline: "8 Months" },
        challenge: " integrating asset data (warranty, maintenance logs) into the 3D model for facilities management.",
        solution: "Created a COBie-compliant model enriched with metadata, allowing the facilities team to click on any equipment in the viewer to see its service history.",
        description: "A Digital Twin implementation for a university campus. This asset management tool bridges the gap between construction handover and long-term operations.",
        hasCaseStudy: false
    },
    // --- LEGACY (EXISTING/ORIGINAL) - Retaining for compatibility if needed, but updated ---
    {
        id: "a-res-legacy",
        title: "Austin Modern Farmhouse (Legacy)",
        service: "Architectural",
        category: "Residential",
        location: "Austin, TX",
        image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop",
        stats: { area: "4,500 sq ft", year: "2023", value: "$1.2M", timeline: "8 Months" },
        challenge: "Client requested a column-free great room with a 30ft span and 18ft ceilings.",
        solution: "We engineered a concealed steel moment frame integrated within the wood stud walls, allowing for the massive open volume without visible supports.",
        description: "Custom framing design for a luxury modern farmhouse featuring large open spans and a two-story vaulted great room. Utilized concealed steel moment frames to achieve the client's desire for floor-to-ceiling windows while maintaining the warm, wood-centric aesthetic.",
        hasCaseStudy: false
    },
    {
        id: "m-hvac-legacy",
        title: "Highland Heights MEP (Legacy)",
        service: "MEP",
        category: "Commercial",
        location: "Denver, CO",
        image: "https://images.unsplash.com/photo-1632759145351-1d592919f522?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "45,000 sq ft", year: "2023", value: "$1.8M", timeline: "6 Months" },
        challenge: "Integrating modern HVAC into a historic building with limited ceiling heights.",
        solution: "Designed a VRF (Variable Refrigerant Flow) system with small-duct high-velocity air handlers to fit within tight soffits.",
        description: "Complete Mechanical, Electrical, and Plumbing update for a mixed-use retrofit. Included detailed load calculations for new EV charging stations and a high-efficiency HVAC system overhaul.",
        hasCaseStudy: false
    },
    {
        id: "b-bim-legacy",
        title: "Skyline Tower BIM (Legacy)",
        service: "BIM",
        category: "Commercial",
        location: "Chicago, IL",
        image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "350,000 sq ft", year: "2024", value: "$85M", timeline: "Ongoing" },
        challenge: "Coordinating complex MEP systems in a high-density structural core.",
        solution: "Implemented Cloud-Based Model Coordination using BIM360, running weekly clash detection reports to resolve over 500 potential conflicts before construction.",
        description: "Full BIM Logic implementation for a high-rise tower. Services included LOD 400 modeling, clash detection, and construction sequencing (4D) to streamline the field installation of mechanical and structural systems.",
        hasCaseStudy: false
    },
    {
        id: "p4",
        title: "Apex Tech Park (Legacy)",
        service: "Structural",
        category: "Commercial",
        location: "Dallas, TX",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "150,000 sq ft", year: "2024", value: "$22M", timeline: "18 Months" },
        challenge: "Fast-track timeline required foundation pouring before final steel detailing was complete.",
        solution: "Issued early foundation packages and optimized the steel grid to allow for fabrication flexibility.",
        description: "A 5-story steel-frame office complex designed for a tech incubator. Features a composite concrete deck system and a unique cantilevered entrance canopy. Full BIM coordination was performed to ensure zero field clashes.",
        hasCaseStudy: false
    },
    {
        id: "p2-dup",
        title: "Seattle Seismic Retrofit (Legacy)",
        service: "Structural",
        category: "Structural",
        location: "Seattle, WA",
        image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2070&auto=format&fit=crop",
        stats: { area: "12,000 sq ft", year: "2022", value: "$450k", timeline: "4 Months" },
        challenge: "Mandatory soft-story retrofit required for a 1960s apartment complex without losing valuable parking spaces.",
        solution: "Implemented a cantilevered steel column system that reinforced the weak ground floor openings while preserving all existing parking stalls.",
        description: "Mandatory soft-story retrofit for a 1960s apartment complex. Designed a steel moment frame solution that minimized tenant disruption while bringing the building into compliance with Seattle's seismic ordinances.",
        hasCaseStudy: false
    }
];

// --- MISSING EXPORTS RESTORED ---

export const pillars = [
    {
        title: "Technical Excellence",
        description: "We leverage advanced analysis and cutting-edge software to solve complex engineering challenges.",
        icon: "Cpu",
    },
    {
        title: "Sustainability",
        description: "Commitment to eco-friendly design practices and energy-efficient systems.",
        icon: "Leaf",
    },
    {
        title: "Client-Centric",
        description: "Your vision is our priority. We collaborate closely to ensure project success.",
        icon: "Users",
    },
    {
        title: "Integrity",
        description: "Honest communication and transparent processes are the foundation of our partnerships.",
        icon: "ShieldCheck",
    },
];

export const features = [
    {
        title: "National Reach",
        description: "Licensed in 48 states with a network of local experts.",
        icon: "Map",
    },
    {
        title: "Rapid Delivery",
        description: "Streamlined workflows to meet tight project deadlines.",
        icon: "Clock",
    },
    {
        title: "Integrated Services",
        description: "Seamless coordination between Structural, MEP, and Architectural teams.",
        icon: "Layers",
    },
];

export const stats = [
    { value: "500+", label: "Projects Completed" },
    { value: "48", label: "States Licensed" },
    { value: "15", label: "Years in Business" },
    { value: "98%", label: "Client Retention" },
];

export const companyInfo = {
    email: "info@credence.com",
    phone: "+1 (737) 228 3270 | +91 95587 50426",
    headOffice: "305, Palladium Business Hub, High Street, opposite 4D Square Mall, Motera, Ahmedabad, Gujarat 380005",
    branches: [] as { name: string; address: string }[],
    social: {
        linkedin: "https://www.linkedin.com/company/credence-aec",
        facebook: "https://www.facebook.com/credenceaec",
        instagram: "https://www.instagram.com/credenceaec",
        twitter: "#",
    }
};
