export const productsData = [
  {
    id: "storage-tank",
    category: "Storage Tank",
    image: "/images/products/liquid-oxygen-storage-tank-1.png",
    description: "AIT Engineers manufactures storage tanks for industrial liquid and chemical storage requirements. The range includes mild steel, stainless steel, underground and horizontal tank configurations suited to different storage applications.",
    items: [
      {
        id: "liquid-oxygen-storage-tank",
        name: "Liquid Oxygen Storage Tank",
        image: "/images/products/liquid-oxygen-storage-tank-1.png",
        price: "1800000 INR/Unit",
        description: "Liquid Oxygen (LOX) Storage Tanks are designed to store oxygen at cryogenic temperatures of approximately −183°C at atmospheric pressure. Their vacuum-insulated construction reduces heat transfer and evaporation, supporting efficient oxygen storage and supply for industrial and medical applications.",
        workingPrinciple: {
          points: [
            "Liquid oxygen is stored inside the inner vessel.",
            "Vacuum insulation minimizes external heat transfer.",
            "Gauges monitor pressure and liquid levels.",
            "A vaporizer converts liquid oxygen into gas when required.",
            "Safety valves protect against excessive pressure."
          ]
        },
        componentsTitle: "Main Components",
        components: [
          { name: "Inner Vessel", spec: "Cryogenic-compatible stainless steel vessel." },
          { name: "Outer Shell", spec: "Protective coated steel jacket." },
          { name: "Vacuum Insulation", spec: "Reduces heat transfer." },
          { name: "Safety Valves", spec: "Provides pressure relief." },
          { name: "Cryogenic Valves", spec: "Controls oxygen flow." },
          { name: "Level & Pressure Gauges", spec: "Monitors storage conditions." },
          { name: "Vaporizer", spec: "Converts liquid oxygen into gas, when fitted." }
        ],
        specifications: [
          { label: "Product Name", value: "Liquid Oxygen Storage Tank" },
          { label: "Capacity", value: "500 L – 80,000 L" },
          { label: "Storage Temperature", value: "Approx. −183°C at atmospheric pressure" },
          { label: "Tank Type", value: "Vertical / Horizontal" },
          { label: "Inner Vessel", value: "Cryogenic-compatible SS" },
          { label: "Outer Shell", value: "Carbon Steel" },
          { label: "Insulation", value: "Vacuum Insulation" },
          { label: "Design Pressure", value: "As per approved design" },
          { label: "Application", value: "Oxygen Storage" },
          { label: "Condition", value: "New" }
        ],
        applications: [
          "Hospitals & Medical Facilities",
          "Steel Plants",
          "Chemical Industries",
          "Pharmaceutical Industries",
          "Metal Fabrication",
          "Water Treatment Plants"
        ],
        keyFeatures: [
          "Vacuum-insulated construction",
          "Reduced oxygen evaporation",
          "Cryogenic-compatible materials",
          "Pressure and level monitoring",
          "Integrated safety devices",
          "Custom capacity options, subject to design"
        ],
        safetyQuality: "Material compatibility, oxygen cleanliness, insulation integrity and pressure protection are essential. Testing and installation must follow applicable codes and approvals.",
        faqs: [
          { q: "What is a Liquid Oxygen Storage Tank?", a: "A cryogenic vessel designed to store oxygen in liquid form." },
          { q: "What temperature does it maintain?", a: "Liquid oxygen boils at approximately −183°C at atmospheric pressure. Storage temperature varies with pressure." },
          { q: "What capacities are available?", a: "Available from 500 L to 80,000 L, subject to manufacturer confirmation." },
          { q: "Can it supply gaseous oxygen?", a: "Yes, with a suitable vaporizer and pressure regulation system." },
          { q: "Where is it used?", a: "In hospitals, steel plants, chemical industries and other oxygen supply applications." }
        ]
      },
      {
        id: "ug-chemical-storage-under-heat-treatment",
        name: "UG Chemical Storage Under Heat Treatment",
        image: "/images/products/ug-chemical-storage-under-heat-treatment-1.png",
        description: "Underground (UG) Chemical Storage Tanks are designed for below-ground storage of industrial chemicals. Material selection, corrosion protection and any required heat treatment are determined by the stored chemical and project specifications.",
        workingPrinciple: {
          points: [
            "Chemicals are contained within the underground tank.",
            "Compatible materials and protective coatings help control corrosion.",
            "Suitable connections support filling and withdrawal.",
            "Level monitoring and leak detection help maintain safe storage."
          ]
        },
        componentsTitle: "Main Components",
        components: [
          { name: "Tank Shell", spec: "Structural body for chemical containment." },
          { name: "End Plates", spec: "Close both ends of the tank." },
          { name: "Inlet & Outlet Nozzles", spec: "Provide chemical transfer connections." },
          { name: "Manhole", spec: "Provides inspection access." },
          { name: "Protective Coating", spec: "Helps protect against corrosion." },
          { name: "Vent Connections", spec: "Support pressure and vacuum management." },
          { name: "Leak Detection System", spec: "Monitors potential leakage, where specified." }
        ],
        specifications: [
          { label: "Product Name", value: "UG Chemical Storage Tank" },
          { label: "Installation", value: "Underground" },
          { label: "Grade", value: "Industrial" },
          { label: "Application", value: "Chemical Storage" },
          { label: "Tank Orientation", value: "Horizontal, as designed" },
          { label: "Material", value: "As per chemical compatibility" },
          { label: "Capacity", value: "As per project requirements" },
          { label: "Heat Treatment", value: "As per approved fabrication specification, if required" },
          { label: "Corrosion Protection", value: "As per approved design" },
          { label: "Condition", value: "New" },
          { label: "Color", value: "Brown / Red Oxide Appearance" },
          { label: "Testing", value: "As per applicable code and inspection plan" }
        ],
        keyFeatures: [
          "Underground storage configuration",
          "Chemical-compatible material selection",
          "Project-specific dimensions",
          "Corrosion protection options",
          "Inspection and monitoring provisions"
        ],
        applications: [
          "Chemical Processing Plants",
          "Industrial Manufacturing",
          "Pharmaceutical Facilities",
          "Water Treatment Plants",
          "Process Industries",
          "Industrial Chemical Storage"
        ],
        safetyQuality: "Material compatibility, corrosion protection, leak prevention and safe installation are essential. Tank design and testing should follow applicable standards and approved project specifications.",
        faqs: [
          { q: "What is a UG Chemical Storage Tank?", a: "A tank designed for storing compatible industrial chemicals below ground." },
          { q: "Can the tank size be customized?", a: "Dimensions and capacity can be specified according to project requirements, subject to design approval." },
          { q: "Why is heat treatment required?", a: "Where specified, fabrication heat treatment may be used to address welding-related stresses or meet material requirements." },
          { q: "What materials are used?", a: "Material selection depends on the chemical, concentration, temperature and installation conditions." },
          { q: "How is corrosion prevented?", a: "Suitable coatings, linings or cathodic protection may be used according to the approved design." }
        ]
      },
      {
        id: "liquid-storage-underground-tank",
        name: "Liquid Storage Under Ground Tank",
        image: "/images/products/liquid-storage-underground-tank-1.png",
        description: "Liquid Storage Underground Tanks are designed for below-ground storage of industrial liquids. Their cylindrical construction provides enclosed storage while saving surface space. Capacity, materials and protective coatings are selected according to the liquid and installation requirements.",
        workingPrinciple: {
          points: [
            "Liquids are stored inside the underground tank.",
            "Inlet and outlet connections support filling and withdrawal.",
            "Vent connections help manage pressure changes.",
            "Level monitoring and leak detection can be incorporated into the system."
          ]
        },
        componentsTitle: "Main Components",
        components: [
          { name: "Tank Shell", spec: "Provides structural containment." },
          { name: "End Heads", spec: "Close both ends of the tank." },
          { name: "Inlet & Outlet Nozzles", spec: "Support liquid transfer." },
          { name: "Manhole", spec: "Provides inspection access." },
          { name: "Vent Connection", spec: "Supports pressure management." },
          { name: "Protective Coating", spec: "Helps prevent external corrosion." },
          { name: "Leak Detection System", spec: "Monitors potential leakage, where specified." }
        ],
        specifications: [
          { label: "Product Name", value: "Liquid Storage Underground Tank" },
          { label: "Application", value: "Industrial Liquid Storage" },
          { label: "Installation", value: "Underground" },
          { label: "Tank Shape", value: "Horizontal Cylindrical" },
          { label: "Capacity", value: "As per project requirements" },
          { label: "Material", value: "As per liquid compatibility" },
          { label: "Size", value: "Standard / Custom, subject to design" },
          { label: "Color", value: "Black" },
          { label: "Condition", value: "New" },
          { label: "Corrosion Protection", value: "As per approved design" },
          { label: "Testing", value: "As per applicable standards" }
        ],
        keyFeatures: [
          "Space-saving underground installation",
          "Enclosed liquid storage",
          "Project-specific sizing",
          "Corrosion protection options",
          "Level monitoring provisions"
        ],
        applications: [
          "Industrial Liquid Storage",
          "Water Storage Systems",
          "Manufacturing Facilities",
          "Process Industries",
          "Utility Storage Systems"
        ],
        safetyQuality: "Material compatibility, corrosion protection, leak prevention and proper underground installation are essential for safe operation.",
        faqs: [
          { q: "What is a Liquid Storage Underground Tank?", a: "A tank designed to store liquids below ground." },
          { q: "Can the tank capacity be customized?", a: "Capacity and dimensions can be specified according to project requirements, subject to design approval." },
          { q: "What materials are used?", a: "Material selection depends on the stored liquid and underground conditions." },
          { q: "How is corrosion prevented?", a: "Protective coatings and cathodic protection may be used as required." },
          { q: "What details are required for an enquiry?", a: "Liquid type, capacity, dimensions and site conditions." }
        ]
      },
      {
        id: "horizontal-chemical-storage-tank",
        name: "Horizontal Chemical Storage Tank",
        image: "/images/products/Horizontal water storage tank.png",
        description: "Horizontal Chemical Storage Tanks are designed for industrial chemical storage in a horizontal configuration. These tanks can be manufactured with suitable materials, protective coatings and optional insulation according to chemical properties and project requirements.",
        workingPrinciple: {
          points: [
            "Chemicals enter through the inlet connection.",
            "The tank provides enclosed chemical storage.",
            "Optional insulation reduces heat transfer.",
            "Level indicators monitor chemical quantity.",
            "Outlet connections support controlled chemical withdrawal."
          ]
        },
        componentsTitle: "Main Components",
        components: [
          { name: "Tank Shell", spec: "Provides chemical containment." },
          { name: "Insulation", spec: "Reduces heat transfer, where required." },
          { name: "Inlet & Outlet Nozzles", spec: "Enable chemical transfer." },
          { name: "Support Structure", spec: "Supports the horizontal tank." },
          { name: "Manhole", spec: "Provides inspection access." },
          { name: "Safety Railings & Staircase", spec: "Provide access to the upper platform." },
          { name: "Level Indicator", spec: "Monitors stored chemical levels." }
        ],
        specifications: [
          { label: "Product Name", value: "Horizontal Chemical Storage Tank" },
          { label: "Tank Orientation", value: "Horizontal" },
          { label: "Grade", value: "Industrial" },
          { label: "Application", value: "Chemical Storage" },
          { label: "Material", value: "Carbon Steel / Stainless Steel, as suitable" },
          { label: "Capacity", value: "As per project requirements" },
          { label: "Insulation", value: "Optional, as per process requirements" },
          { label: "Surface Finish", value: "Protective Coating" },
          { label: "Installation", value: "Above Ground" },
          { label: "Size", value: "Standard / Custom" },
          { label: "Condition", value: "New" },
          { label: "Testing", value: "As per approved design specifications" }
        ],
        keyFeatures: [
          "Horizontal industrial storage design",
          "Chemical-compatible material options",
          "Optional thermal insulation",
          "Custom capacity options",
          "Supported structural framework",
          "Inspection and maintenance access",
          "Protective coating options"
        ],
        applications: [
          "Chemical Processing Plants",
          "Pharmaceutical Industries",
          "Industrial Manufacturing",
          "Water Treatment Plants",
          "Process Industries",
          "Chemical Storage Facilities"
        ],
        safetyQuality: "Chemical compatibility, weld integrity, corrosion protection and suitable spill containment are essential. Tank design and inspection should follow applicable standards and project specifications.",
        faqs: [
          { q: "What is a Horizontal Chemical Storage Tank?", a: "An industrial tank designed to store compatible chemicals in a horizontal configuration." },
          { q: "Why is insulation used?", a: "Insulation helps reduce heat transfer and supports temperature-sensitive storage." },
          { q: "Can the tank capacity be customized?", a: "Yes, capacity and dimensions can be specified according to project requirements, subject to design approval." },
          { q: "Which materials are suitable for chemical storage?", a: "Carbon steel, stainless steel or suitable lined construction may be used depending on chemical compatibility." },
          { q: "Where are these tanks used?", a: "They are used in chemical plants, manufacturing facilities, pharmaceutical industries and water treatment systems." }
        ]
      },
      {
        id: "frack-tank",
        name: "Frack Tank",
        image: "/images/products/White industrial frac tank.png",
        description: "AIT Engineers manufactures industrial Frack Tanks designed for temporary storage and handling of water, drilling fluids and other compatible liquids in oil and gas field operations. These tanks feature heavy-duty steel construction, reinforced panels and skid-mounted designs for practical on-site deployment. Capacity, coating and connections can be customized according to project requirements.",
        specifications: [
          { label: "Product Type", value: "Industrial Frack Tank" },
          { label: "Material", value: "Carbon Steel / Mild Steel" },
          { label: "Tank Configuration", value: "Rectangular, Horizontal" },
          { label: "Capacity", value: "As per project requirements" },
          { label: "Mounting", value: "Skid / Trailer Mounted" },
          { label: "Operating Type", value: "Atmospheric Liquid Storage" },
          { label: "Surface Finish", value: "Industrial Protective Coating" },
          { label: "Internal Lining", value: "As per stored fluid requirements" },
          { label: "Access", value: "Ladder & Safety Handrails" },
          { label: "Connections", value: "Inlet, Outlet & Drain Connections" },
          { label: "Dimensions", value: "Customized" },
          { label: "Testing", value: "As per approved inspection plan" },
          { label: "Application", value: "Oil & Gas Field Operations" }
        ],
        keyFeatures: [
          "Heavy-duty steel construction",
          "Reinforced structural panels",
          "Skid-mounted configuration",
          "Access ladders and safety handrails",
          "Customizable capacity and connections",
          "Protective coating options"
        ],
        applications: [
          "Oil & Gas Field Operations",
          "Water Storage",
          "Drilling Fluid Storage",
          "Industrial Liquid Handling",
          "Temporary Site Storage",
          "Oilfield Support Projects"
        ],
        faqs: [
          { q: "What is a Frack Tank?", a: "A Frack Tank is a large industrial tank used for temporary storage and handling of fluids at oil and gas sites." },
          { q: "What material is used to manufacture Frack Tanks?", a: "Carbon steel or mild steel is commonly used, with protective coatings selected for the intended service." },
          { q: "Can the tank capacity be customized?", a: "Yes, capacity and dimensions can be designed according to project requirements." },
          { q: "Is the Frack Tank suitable for site transportation?", a: "Skid-mounted and trailer-mounted configurations can be selected according to mobility and transportation requirements." },
          { q: "What details are required for an enquiry?", a: "Please provide the required capacity, stored fluid, dimensions, connection requirements and site location." }
        ]
      },
      {
        id: "horizontal-storage-tank-cement-silo",
        name: "Vertical Cement Storage Silo",
        image: "/images/products/horizontal-storage-tank-cement-silo-1.png",
        description: "Horizontal Cement Storage Silos are designed for bulk cement storage in a horizontal configuration. Their steel construction helps protect cement from moisture and supports controlled material discharge. They are suitable for installations with limited vertical clearance.",
        workingPrinciple: {
          points: [
            "Cement enters through the feeding system.",
            "The enclosed silo protects stored cement from moisture.",
            "Level indicators monitor cement quantity, where fitted.",
            "The discharge system transfers cement to processing equipment.",
            "Optional dust filters help control airborne particles."
          ]
        },
        componentsTitle: "Main Components",
        components: [
          { name: "Steel Shell", spec: "Provides enclosed cement storage." },
          { name: "Support Frame", spec: "Supports the horizontal silo." },
          { name: "Feeding Inlet", spec: "Allows cement entry." },
          { name: "Discharge Outlet", spec: "Enables controlled cement transfer." },
          { name: "Screw Conveyor", spec: "Assists material discharge, where fitted." },
          { name: "Dust Filter", spec: "Helps reduce dust emissions." },
          { name: "Level Indicator", spec: "Monitors stored cement quantity." }
        ],
        specifications: [
          { label: "Product Name", value: "Vertical Cement Storage Silo" },
          { label: "Product Type", value: "Cement Storage Silo" },
          { label: "Material", value: "Steel" },
          { label: "Orientation", value: "Horizontal" },
          { label: "Finish", value: "Coated" },
          { label: "Capacity", value: "As per project requirements" },
          { label: "Discharge System", value: "As per approved design" },
          { label: "Installation", value: "Above Ground" },
          { label: "Usage", value: "Industrial" },
          { label: "Warranty", value: "1 Year" }
        ],
        keyFeatures: [
          "Horizontal storage configuration",
          "Reduced vertical clearance requirement",
          "Steel construction",
          "Enclosed cement storage",
          "Controlled discharge options",
          "Custom sizing options",
          "Dust filtration provisions"
        ],
        applications: [
          "Ready-Mix Concrete Plants",
          "Cement Processing Facilities",
          "Concrete Batching Plants",
          "Precast Concrete Units",
          "Construction Projects",
          "Industrial Cement Storage"
        ],
        safetyQuality: "Structural support, dust control, moisture protection and suitable discharge arrangements are important for reliable silo operation.",
        faqs: [
          { q: "What is a Horizontal Cement Storage Silo?", a: "A steel storage unit designed to store bulk cement in a horizontal arrangement." },
          { q: "Why is a horizontal silo used?", a: "It is suitable for sites with limited height or vertical clearance." },
          { q: "Can the storage capacity be customized?", a: "Capacity can be specified according to project requirements, subject to design approval." },
          { q: "How is cement discharged from the silo?", a: "Depending on the design, screw conveyors or other material handling systems can be used." },
          { q: "Where is it used?", a: "It is used in concrete batching plants, cement processing facilities and industrial construction projects." }
        ]
      }
    ]
  },
  {
    id: "heat-exchanger",
    category: "Heat Exchanger",
    image: "/images/products/heat-exchanger-1.png",
    description: "Heat exchangers transfer heat between two fluids while keeping them separate. AIT Engineers can configure a heat exchanger to suit the required process, operating conditions and installation requirements.",
    items: [
      {
        id: "heat-exchanger",
        name: "Shell & Tube Type Heat Exchanger",
        image: "/images/products/heat-exchanger-1.png",
        price: "Available on request",
        description: "Shell & Tube Heat Exchangers are designed for industrial heating and cooling applications. They transfer heat between two fluids through a tube bundle without mixing the fluids. Available in Fixed Tube Sheet, Floating Head and U-Tube configurations, they can be designed according to process requirements.",
        workingPrinciple: {
          points: [
            "Hot and cold fluids enter separate flow sections.",
            "Baffles direct shell-side fluid across the tubes.",
            "Heat transfers through the tube walls.",
            "Both fluids exit through separate outlets."
          ]
        },
        componentsTitle: "Main Components",
        components: [
          { name: "Shell", spec: "Outer cylindrical enclosure." },
          { name: "Tube Bundle", spec: "Provides the heat transfer surface." },
          { name: "Tube Sheet", spec: "Secures and supports the tubes." },
          { name: "Baffles", spec: "Direct fluid flow and support tubes." },
          { name: "Front & Rear Heads", spec: "Manage fluid distribution." },
          { name: "Nozzles", spec: "Provide inlet and outlet connections." },
          { name: "Saddles", spec: "Support the exchanger structure." }
        ],
        specifications: [
          { label: "Product Type", value: "Shell & Tube Heat Exchanger" },
          { label: "Design Code", value: "ASME Section VIII Div. 1 / TEMA, as applicable" },
          { label: "Exchanger Type", value: "Fixed Tube Sheet / Floating Head / U-Tube" },
          { label: "Shell Diameter", value: "200–2500 mm" },
          { label: "Overall Length", value: "1000–12000 mm" },
          { label: "Tube OD", value: "19.05 / 25.4 mm" },
          { label: "Tube Thickness", value: "1.2–2.0 mm" },
          { label: "Design Pressure", value: "Up to 40 bar" },
          { label: "Design Temperature", value: "−20°C to 450°C" },
          { label: "Shell Material", value: "CS / SS 304 / SS 316L" },
          { label: "Tube Material", value: "SS 304 / SS 316L / Copper / CS" },
          { label: "Tube Passes", value: "1 / 2 / 4" },
          { label: "Heat Transfer Area", value: "5–1000 m²" },
          { label: "Testing", value: "Hydrostatic / NDT, as specified" }
        ],
        keyFeatures: [
          "Efficient heat transfer",
          "Separate fluid circulation",
          "Multiple material options",
          "Custom design configurations",
          "Suitable for varied pressure and temperature requirements",
          "Maintenance options depending on exchanger type"
        ],
        applications: [
          "Oil & Gas Industries",
          "Chemical Processing Plants",
          "Pharmaceutical Industries",
          "Thermal Power Plants",
          "Dairy & Food Processing",
          "HVAC Systems",
          "Oil Coolers & Condensers"
        ],
        typesGuideTitle: "Types of Shell & Tube Heat Exchangers",
        typesGuide: [
          { title: "Fixed Tube Sheet", description: "Simple construction for suitable clean-fluid applications." },
          { title: "Floating Head", description: "Removable tube bundle for inspection and cleaning." },
          { title: "U-Tube", description: "Accommodates thermal expansion through U-shaped tubes." }
        ],
        safetyQuality: "Tube joints, welding, baffle alignment and pressure integrity require careful inspection. Testing must follow the applicable design code and approved inspection plan.",
        faqs: [
          { q: "What is a Shell & Tube Heat Exchanger?", a: "It transfers heat between two fluids through tubes enclosed within a shell." },
          { q: "What materials are used?", a: "Common options include carbon steel, SS 304, SS 316L and copper, depending on service requirements." },
          { q: "Can the heat exchanger be customized?", a: "Yes. Dimensions, materials, pressure ratings and heat transfer area can be specified according to process requirements." },
          { q: "What is the difference between Fixed and Floating Head types?", a: "Fixed Tube Sheet designs have stationary tube sheets. Floating Head designs generally allow bundle removal for cleaning." },
          { q: "Where is it used?", a: "It is used in oil and gas, chemical processing, power generation, pharmaceuticals and HVAC systems." }
        ]
      }
    ]
  },
  {
    id: "fly-ash-storage-silo",
    category: "Fly Ash Storage Silo",
    image: "/images/products/industrial-fly-ash-storage-silo-1.png",
    description: "AIT Engineers manufactures silos for the storage and handling of fly ash and related bulk materials. Silo configuration can be developed according to required capacity, dimensions and storage conditions.",
    items: [
      {
        id: "industrial-fly-ash-storage-silo",
        name: "Industrial Fly Ash Storage Silo",
        image: "/images/products/industrial-fly-ash-storage-silo-1.png",
        description: "Industrial Fly Ash Storage Silos are designed for bulk storage of dry fly ash. Manufactured using mild steel, these silos support controlled material storage and discharge in power plants, cement industries and other industrial facilities.",
        workingPrinciple: {
          points: [
            "Fly ash enters the silo through the feeding system.",
            "Dry fly ash is stored inside the enclosed silo.",
            "Dust filters can control airborne particles during filling.",
            "Level indicators monitor material quantity.",
            "The discharge system transfers fly ash for further use or transportation."
          ]
        },
        componentsTitle: "Main Components",
        components: [
          { name: "Silo Shell", spec: "Provides enclosed fly ash storage." },
          { name: "Support Structure", spec: "Supports the silo and stored material." },
          { name: "Feed Inlet", spec: "Allows fly ash entry." },
          { name: "Discharge Outlet", spec: "Enables material withdrawal." },
          { name: "Dust Collector", spec: "Helps control airborne dust." },
          { name: "Level Indicator", spec: "Monitors storage levels." },
          { name: "Aeration System", spec: "Assists material flow where required." }
        ],
        specifications: [
          { label: "Product Name", value: "Industrial Fly Ash Storage Silo" },
          { label: "Product Type", value: "Storage Silo" },
          { label: "Material", value: "Mild Steel" },
          { label: "Storage Material", value: "Fly Ash" },
          { label: "Height", value: "25 Feet (Approx. 7.62 m)" },
          { label: "Capacity", value: "As per approved design" },
          { label: "Finish", value: "Painted" },
          { label: "Usage", value: "Industrial" },
          { label: "Condition", value: "New" },
          { label: "Dimensions", value: "As per project requirements" }
        ],
        keyFeatures: [
          "Enclosed bulk storage",
          "Mild steel construction",
          "Structural support framework",
          "Dust control provisions",
          "Controlled material discharge",
          "Custom dimensions available subject to design"
        ],
        applications: [
          "Thermal Power Plants",
          "Cement Industries",
          "Concrete Manufacturing",
          "Fly Ash Brick Manufacturing",
          "Industrial Material Handling",
          "Construction Material Processing"
        ],
        safetyQuality: "Proper structural design, dust control, pressure protection and material discharge arrangements are essential for safe silo operation.",
        faqs: [
          { q: "What is an Industrial Fly Ash Storage Silo?", a: "A bulk storage system designed to contain dry fly ash." },
          { q: "What is the silo capacity?", a: "Capacity depends on the approved design and storage requirements." },
          { q: "What is the height of the silo?", a: "The listed model specifies a height of 25 feet." },
          { q: "Which material is used for manufacturing?", a: "The listed silo is manufactured from mild steel." },
          { q: "Where is a fly ash storage silo used?", a: "In power plants, cement plants, concrete facilities and fly ash processing industries." }
        ]
      },
      {
        id: "cement-and-fly-ash-storage-silos",
        name: "Cement & Fly Ash Storage Silo",
        image: "/images/products/cement-and-fly-ash-storage-silos-1.png",
        description: "Storage silos developed for bulk storage of cement, fly ash or similar materials according to the required project configuration.",
        specifications: [
          { label: "Product Type", value: "Storage Silos" },
          { label: "Material", value: "Mild Steel" },
          { label: "Capacity", value: "Less than 50 ton Tons/year" },
          { label: "Finish", value: "Painted" },
          { label: "Height", value: "Less than 10 feet Foot (ft)" },
          { label: "Usage", value: "Industrial" }
        ],
        tradeInformation: [
          { label: "Minimum Order Quantity", value: "1 Unit" },
          { label: "Payment Terms", value: "Cash in Advance (CID)" },
          { label: "Supply Ability", value: "10 Units Per Month" },
          { label: "Delivery Time", value: "7 Days" },
          { label: "Main Domestic Market", value: "All India" }
        ],
        faqs: [
          { q: "What is the capacity of these silos?", a: "The capacity of these silos is less than 50 tons per year." },
          { q: "What is the height of these silos?", a: "These silos have a height of less than 10 feet." },
          { q: "What are these silos made from?", a: "These silos are made from high-quality mild steel." },
          { q: "What is the finish on these silos?", a: "These silos are painted for a professional finish." },
          { q: "What is the usage of these silos?", a: "These silos are designed for industrial use and are ideal for storing cement and fly ash." }
        ]
      }
    ]
  },
  {
    id: "industrial-buoyancy-machine",
    category: "Industrial Buoyancy Machine",
    image: "/images/products/buoyancy-machine-1.png",
    description: "AIT Engineers supplies buoyancy machines for industrial applications. The existing product range includes electrically powered, semi-automatic equipment with coated surface construction.",
    items: [
      {
        id: "buoyancy-machine",
        name: "Buoyancy Machine",
        image: "/images/products/buoyancy-machine-1.png",
        description: "The Buoyancy Machine is an electrically operated, semi-automatic machine designed for industrial applications. It features a coated exterior and a control panel for machine operation. Configuration requirements can be discussed based on the intended application.",
        specifications: [
          { label: "Product Name", value: "Buoyancy Machine" },
          { label: "Control System", value: "Semi-Automatic" },
          { label: "Power Source", value: "Electricity" },
          { label: "Surface Treatment", value: "Coated" },
          { label: "Application", value: "Industrial" },
          { label: "Warranty", value: "1 Year" },
          { label: "Condition", value: "New" }
        ],
        keyFeatures: [
          "Semi-automatic control system",
          "Electric operation",
          "Coated exterior surface",
          "Dedicated control panel",
          "Industrial equipment configuration"
        ],
        applications: [
          "Industrial operations",
          "Application-specific engineering requirements"
        ],
        faqs: [
          { q: "What is a Buoyancy Machine?", a: "It is an industrial machine listed under buoyancy equipment. Its exact operating function depends on the machine design." },
          { q: "Is the machine automatic?", a: "It operates through a semi-automatic control system." },
          { q: "What is its power source?", a: "The machine uses electricity." },
          { q: "What surface treatment is provided?", a: "The listed machine has a coated surface." },
          { q: "What warranty is available?", a: "A one-year warranty is provided, subject to supplier terms." }
        ]
      }
    ]
  },
  {
    id: "cement-storage-silos",
    category: "Cement Storage Silos",
    image: "/images/products/cement-processing-silo-1.png",
    description: "AIT Engineers manufactures steel silo systems for cement storage and related industrial requirements. Different arrangements are available to suit processing, multiple-storage and horizontal storage configurations.",
    items: [
      {
        id: "cement-processing-silo",
        name: "Cement Processing Silo",
        image: "/images/products/cement-processing-silo-1.png",
        description: "Cement Processing Silos are steel structures designed for bulk cement storage and controlled material discharge. Their enclosed construction helps protect cement from moisture and supports efficient handling in cement plants and concrete batching facilities.",
        workingPrinciple: {
          points: [
            "Cement enters the silo through the feeding system.",
            "The enclosed shell stores cement in dry conditions.",
            "Venting filters help control dust during filling.",
            "Level indicators monitor cement quantity.",
            "Cement is discharged into downstream processing equipment."
          ]
        },
        componentsTitle: "Main Components",
        components: [
          { name: "Steel Shell", spec: "Provides bulk cement storage." },
          { name: "Support Structure", spec: "Supports the silo and its contents." },
          { name: "Feeding Inlet", spec: "Allows cement entry." },
          { name: "Discharge Hopper", spec: "Guides cement towards the outlet." },
          { name: "Dust Filter", spec: "Helps reduce airborne dust." },
          { name: "Level Indicator", spec: "Monitors cement levels." },
          { name: "Pressure Relief Valve", spec: "Helps protect against excess pressure." }
        ],
        specifications: [
          { label: "Product Name", value: "Cement Processing Silo" },
          { label: "Product Type", value: "Cement Silo" },
          { label: "Material", value: "Steel" },
          { label: "Orientation", value: "Vertical" },
          { label: "Capacity", value: "As per project requirements" },
          { label: "Dimensions", value: "Standard / Project-specific" },
          { label: "Installation", value: "Above Ground" },
          { label: "Voltage", value: "220–240 V" },
          { label: "Colour", value: "As per approved finish" },
          { label: "Warranty", value: "1 Year" }
        ],
        keyFeatures: [
          "Enclosed bulk cement storage",
          "Steel construction",
          "Space-saving vertical design",
          "Controlled cement discharge",
          "Dust filtration options",
          "Custom capacity configurations"
        ],
        applications: [
          "Cement Manufacturing Plants",
          "Ready-Mix Concrete Plants",
          "Concrete Batching Plants",
          "Precast Concrete Units",
          "Construction Material Facilities",
          "Bulk Cement Handling Systems"
        ],
        safetyQuality: "Structural stability, dust filtration, level monitoring and pressure protection are important for safe silo operation.",
        faqs: [
          { q: "What is a Cement Processing Silo?", a: "A steel storage structure designed for bulk cement storage and discharge." },
          { q: "Can the silo capacity be customized?", a: "Capacity can be specified according to project requirements, subject to design approval." },
          { q: "Which material is used?", a: "The listed silo is made of steel." },
          { q: "Does the silo support dust control?", a: "Dust filtration equipment can be integrated into the silo system." },
          { q: "Where is it used?", a: "In cement plants, concrete batching plants and bulk material handling facilities." }
        ]
      },
      {
        id: "cement-multi-storage-silo",
        name: "Cement Multi-Storage Silo",
        image: "/images/products/cement-multi-storage-silo-1.png",
        description: "Cement Multi-Storage Silos are designed for organized bulk cement storage across multiple silo units. Their steel construction supports enclosed storage and controlled discharge, making them suitable for cement plants, concrete batching plants and industrial material handling systems.",
        workingPrinciple: {
          points: [
            "Cement is transferred into individual silos through feeding systems.",
            "Each silo provides separate bulk cement storage.",
            "Level indicators monitor stored cement.",
            "Venting filters help control dust during filling.",
            "Discharge outlets supply cement to batching or processing equipment."
          ]
        },
        componentsTitle: "Main Components",
        components: [
          { name: "Steel Shell", spec: "Provides enclosed cement storage." },
          { name: "Support Structure", spec: "Supports each silo and its contents." },
          { name: "Feed Inlet", spec: "Allows cement entry." },
          { name: "Discharge Hopper", spec: "Guides cement towards the outlet." },
          { name: "Dust Filter", spec: "Helps reduce dust emissions." },
          { name: "Level Indicator", spec: "Monitors cement storage levels." },
          { name: "Pressure Relief Valve", spec: "Protects against excessive pressure." }
        ],
        specifications: [
          { label: "Product Name", value: "Cement Multi-Storage Silo" },
          { label: "Product Type", value: "Cement Silo" },
          { label: "Material", value: "Steel" },
          { label: "Storage Material", value: "Cement" },
          { label: "Finish", value: "Coated" },
          { label: "Configuration", value: "Multiple Silo Units" },
          { label: "Capacity", value: "As per project requirements" },
          { label: "Installation", value: "Above Ground" },
          { label: "Dimensions", value: "Project-specific" },
          { label: "Usage", value: "Industrial" },
          { label: "Warranty", value: "1 Year" }
        ],
        keyFeatures: [
          "Multiple cement storage units",
          "Space-efficient vertical design",
          "Steel construction",
          "Separate material storage",
          "Controlled cement discharge",
          "Dust filtration provisions",
          "Custom capacity configurations"
        ],
        applications: [
          "Cement Manufacturing Plants",
          "Ready-Mix Concrete Plants",
          "Concrete Batching Plants",
          "Precast Concrete Units",
          "Bulk Cement Terminals",
          "Construction Material Facilities"
        ],
        safetyQuality: "Structural stability, pressure protection, dust filtration and level monitoring are essential for reliable silo operation.",
        faqs: [
          { q: "What is a Cement Multi-Storage Silo?", a: "A system of multiple silos designed for separate bulk cement storage and discharge." },
          { q: "Can the storage capacity be customized?", a: "Capacity can be specified according to project requirements and approved design." },
          { q: "Which material is used for manufacturing?", a: "The listed silo is manufactured from steel." },
          { q: "Can different cement grades be stored separately?", a: "Yes, individual silo units can be assigned to different compatible cement grades." },
          { q: "Where is the Cement Multi-Storage Silo used?", a: "It is used in cement plants, concrete batching plants, ready-mix concrete facilities and bulk cement terminals." }
        ]
      }
    ]
  },
  {
    id: "pressure-vessel",
    category: "Pressure Vessel",
    image: "/images/products/Polished pressure vessel with saddles.png",
    description: "AIT Engineers manufactures custom pressure vessels engineered for industrial process and storage applications under pressure or vacuum, built to project specifications and technical drawings.",
    items: [
      {
        id: "reactor-with-agitator-limpet-and-internal-coil",
        name: "Reactor with Agitator, Limpet and Internal Coil",
        image: "/images/products/Jacketed reactor with limpet coil.png",
        description: "Industrial Reactors with Agitator, Limpet and Internal Coil are designed for controlled mixing, heating and cooling during chemical processing. The agitator promotes uniform mixing, while the external limpet coil and internal coil support heat transfer according to process requirements.",
        workingPrinciple: {
          points: [
            "The agitator mixes materials inside the reactor.",
            "The external limpet coil provides heating or cooling through the vessel wall.",
            "The internal coil provides additional heat transfer surface.",
            "Temperature and pressure instruments monitor process conditions.",
            "Processed material is withdrawn through the discharge outlet."
          ]
        },
        componentsTitle: "Main Components",
        components: [
          { name: "Reactor Vessel", spec: "Contains the process materials." },
          { name: "Agitator", spec: "Ensures effective mixing." },
          { name: "Limpet Coil", spec: "Provides external heating or cooling." },
          { name: "Internal Coil", spec: "Supports internal heat transfer." },
          { name: "Motor & Gearbox", spec: "Drive the agitator." },
          { name: "Mechanical Seal", spec: "Seals the rotating shaft interface." },
          { name: "Inlet & Outlet Nozzles", spec: "Support material transfer." },
          { name: "Temperature & Pressure Instruments", spec: "Monitor operating conditions." }
        ],
        specifications: [
          { label: "Product Name", value: "Reactor with Agitator, Limpet and Internal Coil" },
          { label: "Equipment Type", value: "Industrial Process Reactor" },
          { label: "Material", value: "CS / SS 304 / SS 316L, as suitable" },
          { label: "Capacity", value: "As per project requirements" },
          { label: "Agitator Type", value: "As per mixing requirements" },
          { label: "Heating & Cooling", value: "External Limpet Coil + Internal Coil" },
          { label: "Drive System", value: "Motor & Gearbox" },
          { label: "Design Pressure", value: "As per approved design" },
          { label: "Design Temperature", value: "As per process requirements" },
          { label: "Design Code", value: "ASME Section VIII, where applicable" },
          { label: "Installation", value: "As per approved configuration" }
        ],
        keyFeatures: [
          "Integrated mixing and heat transfer",
          "External limpet coil arrangement",
          "Internal heating and cooling coil",
          "Process-specific material selection",
          "Custom capacity options",
          "Temperature monitoring provisions",
          "Industrial-grade construction"
        ],
        applications: [
          "Chemical Processing Industries",
          "Pharmaceutical Manufacturing",
          "Resin & Polymer Production",
          "Paints & Coatings",
          "Specialty Chemical Plants",
          "Industrial Batch Processing"
        ],
        safetyQuality: "Agitator design, coil integrity, material compatibility and pressure protection are essential. Inspection and testing should follow the applicable design code.",
        faqs: [
          { q: "What is a Reactor with Agitator, Limpet and Internal Coil?", a: "An industrial vessel designed for mixing, heating and cooling process materials." },
          { q: "What is the purpose of the agitator?", a: "It promotes uniform mixing and supports heat distribution." },
          { q: "What is a Limpet Coil?", a: "An external coil attached to the vessel wall for heating or cooling." },
          { q: "Why is an internal coil used?", a: "It provides additional surface area for heat transfer inside the reactor." },
          { q: "Can the reactor be customized?", a: "Capacity, materials, agitation and thermal requirements can be specified according to the approved process design." }
        ]
      },
      {
        id: "jacketed-and-non-jacketed",
        name: "Jacketed and Non Jacketed",
        image: "/images/products/Twin industrial tank assemblies on white.png",
        description: "Jacketed and Non-Jacketed Pressure Vessels are designed for industrial fluid storage and process applications. Jacketed vessels support heating and cooling through an external jacket, while non-jacketed vessels provide single-shell containment.",
        workingPrinciple: {
          points: [
            "Process material enters through inlet nozzles.",
            "The vessel contains material under specified operating conditions.",
            "In jacketed vessels, a heat-transfer fluid circulates through the jacket.",
            "Non-jacketed vessels operate without an external thermal jacket.",
            "Material exits through the discharge outlet."
          ]
        },
        componentsTitle: "Main Components",
        components: [
          { name: "Vessel Shell", spec: "Contains process fluids." },
          { name: "Jacket", spec: "Supports heating and cooling in jacketed designs." },
          { name: "Dished Ends", spec: "Close the vessel ends." },
          { name: "Nozzles", spec: "Provide inlet and outlet connections." },
          { name: "Flanges", spec: "Connect piping and equipment." },
          { name: "Support Structure", spec: "Supports vessel installation." },
          { name: "Safety Devices", spec: "Provide pressure protection as specified." }
        ],
        specifications: [
          { label: "Product Type", value: "Pressure Vessel" },
          { label: "Vessel Type", value: "Jacketed / Non-Jacketed" },
          { label: "Material", value: "CS / SS 304 / SS 316L, as suitable" },
          { label: "Orientation", value: "Vertical / Horizontal" },
          { label: "Capacity", value: "As per project requirements" },
          { label: "Heating & Cooling", value: "Jacketed models" },
          { label: "Jacket Type", value: "As per approved design" },
          { label: "Design Pressure", value: "As per process requirements" },
          { label: "Design Temperature", value: "As per approved design" },
          { label: "Design Code", value: "ASME Section VIII, where applicable" },
          { label: "Testing", value: "As per applicable code" }
        ],
        typesGuideTitle: "Types",
        typesGuide: [
          { title: "Jacketed Pressure Vessel", description: "Designed for processes requiring heating or cooling through a heat-transfer jacket." },
          { title: "Non-Jacketed Pressure Vessel", description: "Designed for storage, containment and process duties without an external heating or cooling jacket." }
        ],
        keyFeatures: [
          "Industrial steel construction",
          "Project-specific design options",
          "Heating and cooling options",
          "Multiple material selections",
          "Vertical and horizontal configurations",
          "Pressure monitoring and safety provisions"
        ],
        applications: [
          "Chemical Processing",
          "Pharmaceutical Industries",
          "Oil & Gas Facilities",
          "Food & Beverage Processing",
          "Petrochemical Plants",
          "Industrial Fluid Storage"
        ],
        safetyQuality: "Material compatibility, pressure integrity, weld inspection and jacket design require careful engineering. Applicable pressure vessel codes and testing requirements must be followed.",
        faqs: [
          { q: "What is a Jacketed Pressure Vessel?", a: "A pressure vessel with an external jacket for heating or cooling process material." },
          { q: "What is a Non-Jacketed Pressure Vessel?", a: "A single-shell vessel designed for containment without an external thermal jacket." },
          { q: "What materials are used?", a: "Carbon steel, SS 304 and SS 316L may be selected according to process requirements." },
          { q: "Can the vessel be customized?", a: "Capacity, dimensions, materials and pressure ratings can be specified subject to engineering approval." },
          { q: "When should a jacketed vessel be selected?", a: "When the process requires heating, cooling or temperature control." }
        ]
      },
      {
        id: "horizontal-and-vertical",
        name: "Horizontal and Vertical",
        image: "/images/products/Red and Silver Pressure Vessels.png",
        description: "Horizontal and Vertical Pressure Vessels are industrial equipment designed for fluid and gas containment under specified pressure and temperature conditions. Their configuration depends on process requirements, available installation space and structural considerations.",
        workingPrinciple: {
          points: [
            "Process fluids or gases enter through inlet nozzles.",
            "The vessel contains the material under specified pressure conditions.",
            "Instruments monitor pressure and temperature, where fitted.",
            "Pressure-relief devices provide overpressure protection.",
            "Material exits through designated discharge connections."
          ]
        },
        componentsTitle: "Main Components",
        components: [
          { name: "Vessel Shell", spec: "Provides pressure containment." },
          { name: "Dished Ends", spec: "Close the vessel ends." },
          { name: "Nozzles", spec: "Enable inlet and outlet connections." },
          { name: "Saddle Supports", spec: "Support horizontal vessels." },
          { name: "Legs / Skirt Supports", spec: "Support vertical vessels." },
          { name: "Flanges", spec: "Connect piping and accessories." },
          { name: "Safety Devices", spec: "Provide pressure protection." }
        ],
        specifications: [
          { label: "Product Type", value: "Pressure Vessel" },
          { label: "Orientation", value: "Horizontal / Vertical" },
          { label: "Material", value: "CS / SS 304 / SS 316L, as suitable" },
          { label: "Capacity", value: "As per project requirements" },
          { label: "Design Pressure", value: "As per approved design" },
          { label: "Design Temperature", value: "As per process requirements" },
          { label: "Support Type", value: "Saddle / Legs / Skirt" },
          { label: "Design Code", value: "ASME Section VIII, where applicable" },
          { label: "Surface Finish", value: "As per material and service requirements" },
          { label: "Testing", value: "As per applicable code" }
        ],
        typesGuideTitle: "Types of Pressure Vessels",
        typesGuide: [
          {
            title: "Horizontal Pressure Vessel",
            points: [
              "Mounted horizontally on saddle supports.",
              "Suitable for installations with limited height.",
              "Used for fluid and gas storage and processing."
            ]
          },
          {
            title: "Vertical Pressure Vessel",
            points: [
              "Installed in an upright position.",
              "Requires comparatively less floor space for a given vessel volume.",
              "Supported by legs or a skirt, depending on design."
            ]
          }
        ],
        keyFeatures: [
          "Horizontal and vertical configurations",
          "Project-specific capacity options",
          "Multiple material selections",
          "Pressure and temperature monitoring provisions",
          "Industrial fabrication options",
          "Custom support arrangements"
        ],
        applications: [
          "Chemical Processing Plants",
          "Oil & Gas Industries",
          "Pharmaceutical Industries",
          "Food & Beverage Processing",
          "Petrochemical Plants",
          "Industrial Fluid & Gas Storage"
        ],
        safetyQuality: "Material selection, weld integrity, pressure protection and structural support are essential. Design, inspection and testing must follow applicable pressure vessel codes.",
        faqs: [
          { q: "What is a Horizontal or Vertical Pressure Vessel?", a: "An industrial vessel designed to contain fluids or gases under pressure in either orientation." },
          { q: "What is the difference between horizontal and vertical vessels?", a: "Horizontal vessels are mounted on their sides, while vertical vessels stand upright." },
          { q: "Which materials are used?", a: "Carbon steel and stainless steel grades may be selected according to service requirements." },
          { q: "Can the vessel capacity be customized?", a: "Yes, capacity and dimensions can be specified subject to engineering approval." },
          { q: "How is the vessel orientation selected?", a: "Orientation depends on available space, process requirements, support design and maintenance access." }
        ]
      },
      {
        id: "piping-fabrication-and-erection",
        name: "Piping Fabrication & Erection",
        image: "/images/products/Polished stainless steel pipe assembly.png",
        description: "AIT Engineers provides industrial piping fabrication and erection services for process plants and industrial projects. Our work includes pipe spool fabrication, welding, assembly, on-site installation and support structures according to approved engineering drawings and project specifications.",
        specifications: [
          { label: "Service Type", value: "Piping Fabrication & Erection" },
          { label: "Material", value: "Carbon Steel, Stainless Steel, Alloy Steel" },
          { label: "Pipe Size", value: "As per project requirements" },
          { label: "Welding Process", value: "TIG, MIG, ARC, SMAW" },
          { label: "Components", value: "Pipes, Elbows, Tees, Flanges, Reducers" },
          { label: "Installation", value: "Shop Fabrication / On-Site Erection" },
          { label: "Design Standard", value: "ASME B31.3 / Applicable Project Codes" },
          { label: "Inspection", value: "Visual, NDT & Pressure Testing as specified" },
          { label: "Surface Finish", value: "Painting, Pickling & Passivation as applicable" },
          { label: "Application", value: "Industrial Process Piping" }
        ],
        keyFeatures: [
          "Customized piping fabrication",
          "Industrial welding and assembly",
          "On-site installation support",
          "Material selection based on service conditions",
          "Inspection and testing as per project requirements"
        ],
        applications: [
          "Oil & Gas Plants",
          "Chemical Industries",
          "Pharmaceutical Plants",
          "Power Plants",
          "Water Treatment Plants",
          "Petrochemical Industries",
          "Process Manufacturing Plants"
        ],
        faqs: [
          { q: "What is Piping Fabrication & Erection?", a: "It involves manufacturing pipe assemblies and installing them at the required industrial site." },
          { q: "Which materials can be used?", a: "Carbon steel, stainless steel and suitable alloy steels can be selected according to process requirements." },
          { q: "Do you provide on-site installation?", a: "Yes, piping erection can include site assembly, alignment, welding and installation support." },
          { q: "Can piping systems be customized?", a: "Yes, pipe sizes, layouts, fittings and supports can be fabricated according to approved drawings." },
          { q: "What details are required for an enquiry?", a: "Provide piping drawings, material grades, pipe sizes, quantities, design conditions and site location." }
        ]
      }
    ]
  },
  {
    id: "heavy-structure",
    category: "Heavy Structure",
    image: "/images/products/Freestanding gray steel truss bridge.png",
    description: "AIT Engineers undertakes heavy structural steel fabrication including industrial platforms, gantries, pipe racks, equipment supports, and custom structural assemblies fabricated to engineering drawings.",
    items: [
      {
        id: "heavy-structure-fabrication",
        name: "Heavy Structure Fabrication",
        image: "/images/products/Freestanding gray steel truss bridge.png",
        images: [
          "/images/products/Freestanding gray steel truss bridge.png",
          "/images/products/Industrial steel access platform.png"
        ],
        description: "Heavy Structure Fabrication involves manufacturing robust steel structures for industrial plants, infrastructure and construction projects. It includes steel trusses, gantries, platforms, pipe racks and equipment supports fabricated according to approved engineering drawings. AIT Engineers offers customized fabrication solutions based on project dimensions, load requirements and site conditions.",
        specifications: [
          { label: "Product Type", value: "Heavy Steel Structure" },
          { label: "Material", value: "Mild Steel / Structural Steel" },
          { label: "Structure Type", value: "Trusses, Gantries, Platforms, Pipe Racks" },
          { label: "Fabrication", value: "Welding, Cutting, Drilling & Assembly" },
          { label: "Surface Finish", value: "Industrial Painting / Galvanizing" },
          { label: "Dimensions", value: "As per approved drawings" },
          { label: "Load Capacity", value: "As per structural design" },
          { label: "Installation", value: "Site-specific" },
          { label: "Inspection", value: "Dimensional & Welding Inspection" },
          { label: "Application", value: "Industrial & Infrastructure Projects" }
        ],
        keyFeatures: [
          "Heavy-duty steel construction",
          "Customized structural fabrication",
          "Corrosion protection options",
          "Application-specific dimensions",
          "Quality inspection during fabrication"
        ],
        applications: [
          "Steel Bridges & Trusses",
          "Industrial Platforms",
          "Pipe Racks",
          "Crane Gantries",
          "Equipment Support Structures",
          "Industrial Sheds",
          "Power & Process Plants"
        ],
        faqs: [
          { q: "What is Heavy Structure Fabrication?", a: "It is the manufacturing of large steel structures for industrial, construction and infrastructure applications." },
          { q: "Can the structure be customized?", a: "Yes, dimensions, materials and configurations can be developed according to approved project requirements." },
          { q: "Which materials are commonly used?", a: "Mild steel and structural steel grades are commonly used, depending on design and service conditions." },
          { q: "What surface finishing options are available?", a: "Industrial protective coatings and galvanizing can be considered according to environmental and project requirements." },
          { q: "What information is required for an enquiry?", a: "Share the structural drawings, dimensions, material grade, load requirements, quantity and installation location." }
        ]
      }
    ]
  }
];

