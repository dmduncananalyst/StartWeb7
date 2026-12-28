(() => {
  const examples = [
  {
    "name": "Personal Injury Law",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Uninsured Driver Accident Claims",
      "Motorcycle Accidents Involving Unsafe Lane Changes",
      "Truck Accident Claims Involving Unsafe Cargo",
      "Bicycle and Pedestrian Collision Claims",
      "Wrongful Death Claims Following Fatal Traffic Accidents"
    ],
    "photos": [
      "Attorney comparing timestamped crash footage with a street diagram",
      "Collision reconstruction specialist measuring vehicle damage",
      "Attorney organizing insurance coverage records beside a redacted crash file",
      "Witness interview in a private consultation room",
      "Attorney reviewing an anonymized timeline of medical treatment"
    ],
    "videos": [
      "Reconstructing a Collision When There Are No Eyewitnesses",
      "How Damage Patterns Can Help Explain the Direction of an Impact",
      "Investigating Insurance Coverage When the Other Driver Is Uninsured",
      "What Electronic Truck Records Can Reveal About a Collision",
      "Documenting Future Medical Needs After a Serious Injury"
    ],
    "image": "assets/industries/practice-areas/personal-injury-practice-20261209.webp",
    "alt": "Two damaged vehicles after a collision at an intersection"
  },
  {
    "name": "Family Law",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Divorce Involving Hidden Assets",
      "Child Custody Enforcement Cases",
      "Child Support Income Concealment and Enforcement",
      "International Adoption",
      "Spousal Support Modification and Enforcement"
    ],
    "photos": [
      "Attorney comparing anonymized business ownership and financial records",
      "Private consultation beside a parenting calendar",
      "Attorney reviewing international adoption documentation",
      "Lawyer organizing a redacted support payment chronology",
      "Attorney and financial specialist reviewing a marital asset inventory"
    ],
    "videos": [
      "Following the Financial Paper Trail When Marital Assets Are Missing",
      "What a Parenting Calendar Can Reveal About a Custody Arrangement",
      "Organizing Income Records When Child Support Payments Seem Unusually Low",
      "Preparing an International Adoption Document Checklist",
      "Evaluating Changes in Expenses Before a Spousal Support Modification"
    ],
    "image": "assets/industries/practice-areas/family-practice-20261209.webp",
    "alt": "Attorney meeting with two clients in a conference room"
  },
  {
    "name": "Employment Law",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Retaliatory Termination After Reporting Workplace Harassment",
      "Unpaid Off the Clock Work Claims",
      "Employee Misclassification Wage Claims",
      "Pregnancy and Parental Leave Discrimination Claims",
      "Sexual Harassment by Supervisors"
    ],
    "photos": [
      "Attorney comparing a redacted timecard and paycheck",
      "Worker consulting with counsel in a private office",
      "Attorney sorting anonymized complaint and termination correspondence",
      "Lawyer reviewing a sample job classification description",
      "Attorney examining a chronology of leave requests and employer responses"
    ],
    "videos": [
      "What a Work Schedule Can Reveal About Unpaid Off the Clock Work",
      "Reconstructing a Timeline After Reporting Workplace Harassment",
      "Comparing Job Duties With an Employee's Classification",
      "Documenting Workplace Changes Following a Parental Leave Request",
      "How Written Complaints Can Help Explain a Workplace Harassment Case"
    ],
    "image": "assets/industries/practice-areas/employment-practice-20261209.webp",
    "alt": "Lawyer speaking with a construction worker holding a hard hat"
  },
  {
    "name": "Bankruptcy Law",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Bankruptcy to Address an Impending Foreclosure",
      "Bankruptcy and Wage Garnishment",
      "Home Equity and Asset Protection in Bankruptcy",
      "Small Business Owner Personal Debt Relief",
      "Bankruptcy Creditor Collection After Filing"
    ],
    "photos": [
      "Attorney reviewing a sample household asset inventory",
      "Anonymized foreclosure notices beside a calendar",
      "Attorney organizing sample creditor correspondence",
      "Consultation with a business owner reviewing personal obligations",
      "Lawyer comparing a redacted earnings statement with creditor records"
    ],
    "videos": [
      "Organizing Your Financial Records Before a Bankruptcy Consultation",
      "The Difference Between Personal and Company Obligations for Business Owners",
      "What a Wage Garnishment Notice Can Tell an Attorney",
      "Reviewing Home Equity Before Discussing Bankruptcy Options",
      "Documenting Collection Correspondence After a Bankruptcy Filing"
    ],
    "image": "assets/industries/practice-areas/bankruptcy-practice-20261209.webp",
    "alt": "Client discussing financial difficulties with an attorney"
  },
  {
    "name": "Criminal Defense Law",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "DUI Defense Involving Contested Traffic Stops",
      "Criminal Defense Involving Mistaken Identification",
      "Domestic Violence Allegations Involving Conflicting Accounts",
      "Probation Violation Defense",
      "Criminal Record Expungement and Record Relief"
    ],
    "photos": [
      "Attorney examining a redacted traffic stop timeline",
      "Lawyer reviewing a mock witness identification record",
      "Attorney and client discussing an anonymized court document",
      "Lawyer examining sample probation paperwork",
      "Attorney organizing a fictional criminal record history"
    ],
    "videos": [
      "What an Attorney Reviews When a Traffic Stop Is Contested",
      "Examining Inconsistencies in Eyewitness Identification",
      "Comparing Conflicting Accounts in a Criminal Case",
      "Preparing Records for a Consultation About a Probation Violation",
      "Understanding Which Records an Attorney Needs to Assess Record Relief"
    ],
    "image": "assets/industries/practice-areas/criminal-defense-practice-20261209.webp",
    "alt": "Defense counsel and a client facing the bench in court"
  },
  {
    "name": "Immigration Law",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Marriage Green Card Requests for Evidence",
      "Removal Proceedings and Immigration Court Representation",
      "Family Immigration Following Prior Visa Denials",
      "Citizenship Applications With Complicated Immigration Histories",
      "Employment Visa Extensions and Status Changes"
    ],
    "photos": [
      "Attorney organizing a sample request for evidence",
      "Family consulting with immigration counsel",
      "Attorney arranging anonymized immigration history documents",
      "Lawyer reviewing a fictional employment authorization timeline",
      "Attorney preparing a checklist beside redacted application correspondence"
    ],
    "videos": [
      "What a Request for Evidence Actually Asks an Applicant to Provide",
      "Organizing a Timeline of Previous Visa Applications",
      "Comparing Immigration Records Before a Status Change Consultation",
      "Preparing Information for an Immigration Court Meeting",
      "Documenting Employment and Travel Histories Before a Citizenship Consultation"
    ],
    "image": "assets/industries/practice-areas/immigration-practice-20261209.webp",
    "alt": "A couple arriving for an appointment with documents"
  },
  {
    "name": "Estate Planning Law",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Living Trust Funding and Property Transfer",
      "Special Needs Trust Planning",
      "Estate Planning for Blended Families",
      "Digital Asset Estate Planning",
      "Business Owner Succession Planning"
    ],
    "photos": [
      "Attorney reviewing a sample property transfer document with a client",
      "Family consultation about a hypothetical blended family estate plan",
      "Attorney organizing a sample digital asset inventory",
      "Lawyer reviewing a business ownership succession diagram",
      "Attorney discussing a fictional trust outline with a family caregiver"
    ],
    "videos": [
      "Why Signing a Trust Is Different From Funding It",
      "What a Blended Family May Want to Consider When Planning an Estate",
      "Creating a Digital Asset Inventory Without Sharing Passwords",
      "Questions to Discuss When a Beneficiary Has Long Term Support Needs",
      "Organizing Business Ownership Records Before Succession Planning"
    ],
    "image": "assets/industries/practice-areas/estate-planning-practice-20261209.webp",
    "alt": "An older couple discussing their estate plan with a lawyer"
  },
  {
    "name": "Probate Law",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Trustee Misconduct and Missing Trust Funds",
      "Will Contests Involving Undue Influence",
      "Delayed Inheritance and Beneficiary Representation",
      "Probate Sales of Inherited Real Estate",
      "Estate Executor Removal Proceedings"
    ],
    "photos": [
      "Attorney comparing anonymized trust statements",
      "Lawyer reviewing a sample will with redacted names",
      "Attorney organizing a probate property inventory",
      "Private meeting about fictional estate distribution records",
      "Attorney comparing an estate accounting schedule with supporting documents"
    ],
    "videos": [
      "What an Estate Accounting Can Reveal About Missing Trust Funds",
      "The Records an Attorney Reviews When a Will Is Contested",
      "Understanding Delayed Estate Distributions",
      "Preparing an Inherited Property for a Probate Sale Consultation",
      "Organizing Records When There Are Concerns About an Executor's Conduct"
    ],
    "image": "assets/industries/practice-areas/probate-practice-20261209.webp",
    "alt": "Family members examining jewelry from an estate"
  },
  {
    "name": "Business Law",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Business Partner Misappropriation Claims",
      "Business Acquisition Due Diligence",
      "Business Co-Owner Buyouts",
      "Unpaid Commercial Invoice Recovery",
      "Commercial Contract Breach and Lost Revenue Claims"
    ],
    "photos": [
      "Attorney reviewing a fictional ownership agreement",
      "Private consultation with two company owners",
      "Lawyer comparing a sample invoice ledger with contract terms",
      "Attorney examining an anonymized acquisition checklist",
      "Lawyer reviewing a diagram of ownership changes"
    ],
    "videos": [
      "Questions a Buyer Should Ask Before Acquiring a Company",
      "Organizing Ownership and Financial Records for a Partner Buyout",
      "Comparing Invoice Records With a Company's Payment Terms",
      "Documenting the Financial Effect of a Commercial Contract Breach",
      "Identifying Documents Relevant to Suspected Misuse of Company Funds"
    ],
    "image": "assets/industries/practice-areas/business-practice-20261209.webp",
    "alt": "Three business professionals discussing a matter as they walk"
  },
  {
    "name": "Real Estate Law",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Undisclosed Property Damage Claims",
      "Failed Residential Purchase Contract Representation",
      "Property Boundary Encroachment Cases",
      "Commercial Lease Repair Obligation Claims",
      "Real Estate Title Defect Resolution"
    ],
    "photos": [
      "Attorney reviewing sample property disclosures",
      "Lawyer examining a fictional property survey",
      "Private consultation beside a redacted purchase agreement",
      "Attorney comparing commercial lease clauses with repair correspondence",
      "Lawyer reviewing a sample title report"
    ],
    "videos": [
      "Comparing Seller Disclosures With Information Discoverable After Closing",
      "What a Property Survey Can Reveal About a Boundary Conflict",
      "Reviewing Deadlines When a Residential Purchase Falls Through",
      "Identifying Repair Responsibilities in a Commercial Lease",
      "Understanding Documents That May Be Relevant to a Title Defect"
    ],
    "image": "assets/industries/practice-areas/real-estate-practice-20261209.webp",
    "alt": "Attorney and buyers touring a property with a contractor"
  },
  {
    "name": "Restaurants",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Prix Fixe Dinner Menus",
      "Dining Before a Concert or Theater Performance",
      "Dog Friendly Patio Dining",
      "Vegan Dining Menus",
      "Tableside Dining Experiences"
    ],
    "photos": [
      "Chef plating successive courses of a tasting menu",
      "Dinner setup near a theater district at early evening",
      "Dog friendly patio seating with water bowls",
      "Plant based entrée with its actual ingredients arranged nearby",
      "Server finishing a dish tableside"
    ],
    "videos": [
      "What a Prix Fixe Dinner Includes From the First Course to Dessert",
      "Planning Dinner Before a Concert Without Feeling Rushed",
      "What to Look for in a Dog Friendly Restaurant Patio",
      "How a Chef Builds a Complete Vegan Dinner Menu",
      "Watching a Tableside Dish Come Together From Preparation to Presentation"
    ],
    "image": "assets/industries/practice-areas/restaurants.webp",
    "alt": "Diners sharing a meal at a restaurant"
  },
  {
    "name": "Private Events",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Private Event Menus for Guests With Food Allergies",
      "Customized Multicourse Tasting Menus",
      "Private Wine Pairing Dinners",
      "Family Style Private Dining",
      "Private Events With Live Entertainment"
    ],
    "photos": [
      "A private dining table with individually labeled dietary meals",
      "Chef plating a multicourse tasting menu for an event",
      "Wine glasses arranged for a guided pairing dinner",
      "Family style platters arranged between guests' place settings",
      "Private event layout with space for musicians and dinner tables"
    ],
    "videos": [
      "How an Event Menu Can Accommodate Multiple Food Allergies",
      "Planning the Pacing of a Multicourse Private Dinner",
      "How Wine Pairings Can Complement a Private Event Menu",
      "What Family Style Dining Looks Like for a Large Group",
      "Designing the Room Layout Around Live Music and Dinner Service"
    ],
    "image": "assets/industries/practice-areas/private-events.webp",
    "alt": "Server presenting a dish at a private dinner"
  },
  {
    "name": "Catering",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Plated Dinner Catering",
      "Buffet Catering",
      "Family Style Catering",
      "Live Cooking Station Catering",
      "Cocktail Reception Catering"
    ],
    "photos": [
      "Chef arranging plated courses at an event",
      "Buffet line with clear food labels",
      "Family style dishes on a long banquet table",
      "Live cooking station attended by a chef",
      "Trays of bite sized reception food beside a standing event layout"
    ],
    "videos": [
      "What Plated Dinner Service Looks Like Behind the Scenes",
      "How a Buffet Can Be Arranged to Reduce Waiting",
      "What Family Style Catering Looks Like at a Shared Table",
      "Live Cooking Stations and How Guests Interact With Them",
      "Designing a Cocktail Reception Menu That Is Easy for Guests to Enjoy"
    ],
    "image": "assets/industries/card-thumbnails/catering.webp",
    "alt": "Caterer arranging appetizers at a reception"
  },
  {
    "name": "Pilates Studios",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Reformer Pilates Fundamentals",
      "Core and Posture Pilates",
      "Tower and Cadillac Pilates",
      "Small Group Reformer Circuit Classes",
      "Athletic Conditioning Pilates"
    ],
    "photos": [
      "Instructor demonstrating reformer spring adjustments",
      "Client practicing supported core movement with an instructor",
      "Tower and Cadillac equipment during a supervised session",
      "Small group reformer circuit with clear walking space",
      "Athlete practicing controlled hip and trunk stability exercises"
    ],
    "videos": [
      "Why Reformer Resistance Changes With Different Spring Settings",
      "What a Pilates Instructor Observes During a Posture Focused Class",
      "Exploring the Difference Between a Reformer and Cadillac Session",
      "How a Small Group Reformer Circuit Is Organized",
      "How Pilates Can Complement an Athlete's Existing Training Routine"
    ],
    "image": "assets/industries/fitness/pilates-studios.webp",
    "alt": "Instructor guiding a client on a Pilates reformer"
  },
  {
    "name": "Yoga Studios",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Restorative Yoga",
      "Nonheated Beginner Yoga",
      "Hot Vinyasa Yoga",
      "Yin Yoga",
      "Chair Yoga"
    ],
    "photos": [
      "Instructor arranging bolsters and blankets in a restorative class",
      "Beginner practicing with a block in a nonheated room",
      "Hot yoga studio with visible ventilation and water area",
      "Instructor demonstrating a supported yin yoga pose",
      "Chair yoga participants in a welcoming studio"
    ],
    "videos": [
      "What Props Change During a Restorative Yoga Practice",
      "What to Expect in a Nonheated Beginner Yoga Class",
      "Preparing for a Hot Yoga Class Without Overexerting Yourself",
      "How Yin Yoga Differs From a Fast Moving Yoga Practice",
      "Ways Chair Yoga Classes Adapt Movement to Different Comfort Levels"
    ],
    "image": "assets/industries/fitness/yoga-studios.webp",
    "alt": "Yoga class practicing seated meditation"
  },
  {
    "name": "Gyms",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Strength and Conditioning Programs",
      "Gym Recovery and Wellness Facilities",
      "HIIT Classes",
      "Glute and Lower Body Strength Programs",
      "Functional Fitness Training"
    ],
    "photos": [
      "Coach demonstrating exercise setup at a squat rack",
      "Quiet recovery lounge with realistic wellness equipment",
      "Small group interval class in a spacious training area",
      "Trainer demonstrating lower body movement alignment",
      "Members practicing controlled functional movements"
    ],
    "videos": [
      "How a Trainer Structures Strength and Conditioning Around Individual Goals",
      "Understanding the Difference Between Training and Recovery",
      "What a Beginner Can Expect in a HIIT Class",
      "Choosing Lower Body Exercises Based on Movement and Experience",
      "How Functional Training Relates to Everyday Movement"
    ],
    "image": "assets/industries/fitness/gyms.webp",
    "alt": "Gym members exercising on treadmills"
  },
  {
    "name": "Boxing Gyms",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Noncontact Boxing Training",
      "Boxing Footwork and Technique Training",
      "Boxing Conditioning Workouts",
      "Heavy Bag and Mitt Training",
      "Amateur Boxing Competition Preparation"
    ],
    "photos": [
      "Coach demonstrating hand wrapping before class",
      "Boxer practicing footwork on marked training squares",
      "Instructor supervising a heavy bag conditioning circuit",
      "Coach holding focus mitts during a controlled drill",
      "Amateur boxer and trainer discussing a supervised practice plan"
    ],
    "videos": [
      "What a Noncontact Boxing Class Looks Like for a First Time Participant",
      "Why Footwork Is Practiced Before More Complex Boxing Drills",
      "How Boxing Conditioning Sessions Are Structured",
      "The Difference Between Heavy Bag Work and Coach Led Mitt Work",
      "What a Coach Considers When Preparing an Amateur Boxer for Competition"
    ],
    "image": "assets/industries/fitness/boxing-gyms.webp",
    "alt": "Boxer practicing punches with a coach"
  },
  {
    "name": "Muay Thai",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Noncontact Muay Thai Fitness",
      "Muay Thai Technical Fundamentals",
      "Muay Thai Conditioning Classes",
      "Muay Thai Pad Work Sessions",
      "Muay Thai Competition Preparation"
    ],
    "photos": [
      "Instructor supervising a noncontact conditioning class",
      "Students practicing controlled stance and movement",
      "Class practicing warmup mobility before pad sessions",
      "Coach holding pads in a supervised technical drill",
      "Athlete and coach reviewing a competition training schedule"
    ],
    "videos": [
      "What a Noncontact Muay Thai Fitness Class Actually Includes",
      "How Technical Fundamentals Are Introduced in a Beginner Class",
      "Why Conditioning and Recovery Are Both Part of Muay Thai Training",
      "What to Expect During a Coach Led Pad Work Session",
      "How Training Changes When an Athlete Prepares for a Competition"
    ],
    "image": "assets/industries/fitness/muay-thai.webp",
    "alt": "Muay Thai athlete practicing a kick against training pads"
  },
  {
    "name": "Martial Arts",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Children's Martial Arts for Coordination and Confidence",
      "Adult Martial Arts Fundamentals",
      "Martial Arts Forms and Technique Classes",
      "Traditional Martial Arts Belt Progression Programs",
      "Family Martial Arts Classes"
    ],
    "photos": [
      "Children practicing balance and controlled coordination",
      "Instructor explaining basic stances to adults",
      "Students rehearsing forms in a spacious dojo",
      "Uniformed students reviewing belt progression requirements",
      "Family class practicing supervised partner exercises"
    ],
    "videos": [
      "How Martial Arts Classes Help Children Practice Coordination",
      "What Adults Learn in Their First Martial Arts Class",
      "Why Traditional Forms Are Practiced Repeatedly",
      "What Belt Progression Represents in a Structured Program",
      "How Family Martial Arts Classes Adapt Instruction for Different Ages"
    ],
    "image": "assets/industries/fitness/martial-arts.webp",
    "alt": "Martial arts students practicing stances in uniform"
  },
  {
    "name": "Strength Training",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Barbell Fundamentals Training",
      "Progressive Strength Development Programs",
      "Olympic Weightlifting Instruction",
      "Strength Training for Runners and Athletes",
      "Small Group Powerlifting Coaching"
    ],
    "photos": [
      "Coach demonstrating barbell setup using an unloaded bar",
      "Trainer logging a gradual strength progression",
      "Weightlifting coach supervising technique with training plates",
      "Runner practicing controlled single leg strength work",
      "Small group powerlifting session with spotters and safety racks"
    ],
    "videos": [
      "What a Coach Evaluates Before Introducing Barbell Training",
      "How Progressive Strength Development Differs From Random Workouts",
      "What an Olympic Weightlifting Fundamentals Session Looks Like",
      "Why Runners May Incorporate Strength Training Into Their Program",
      "The Role of Coaching and Safety Equipment in Small Group Powerlifting"
    ],
    "image": "assets/industries/fitness/strength-training.webp",
    "alt": "Coach supervising a weighted squat"
  },
  {
    "name": "Online Clothing Stores",
    "label": "Examples of Product Category Pages We Would Publish",
    "pages": [
      "Outdoor Wedding Guest Dresses",
      "Petite and Tall Denim",
      "Breathable Summer Clothing",
      "Water Resistant Outerwear",
      "Laptop Compatible Work Bags"
    ],
    "photos": [
      "Wedding guest dresses displayed in different outdoor lighting",
      "Petite and tall jeans photographed with visible inseam differences",
      "Summer fabric closeup beside finished garments",
      "Water resistant jacket photographed with droplets",
      "Work bag with laptop sleeve and compartments open"
    ],
    "videos": [
      "Choosing an Outdoor Wedding Guest Dress for Grass, Heat, and Wind",
      "What Petite and Tall Denim Measurements Actually Change",
      "Comparing Summer Fabrics Beyond How They Look",
      "Water Resistant Outerwear and What Its Labels Mean",
      "How to Check Whether a Work Bag Fits Your Laptop and Daily Essentials"
    ],
    "image": "assets/industries/ecommerce/online-clothing-stores.webp",
    "alt": "Model wearing a green dress during a clothing store photo shoot"
  },
  {
    "name": "Beauty & Skincare",
    "label": "Examples of Product Category Pages We Would Publish",
    "pages": [
      "Dark Spot Correcting Serums",
      "Acne Care Products",
      "Anti Aging Creams",
      "Hydrating Face Masks",
      "Sunscreen for Sensitive Skin"
    ],
    "photos": [
      "Serum bottles with ingredient labels and actual textures",
      "Acne care products arranged in a simple routine",
      "Moisturizer texture comparison on a cosmetic palette",
      "Hydrating masks with product packaging and application tools",
      "Sunscreen formulations shown with labels and swatches"
    ],
    "videos": [
      "How to Compare Serums Marketed for Dark Spots",
      "Reading the Active Ingredient Label on Acne Care Products",
      "What to Look for When Comparing Moisturizers for Fine Lines",
      "The Difference Between Hydrating Masks and Daily Moisturizers",
      "Reading Sunscreen Labels When Your Skin Is Sensitive"
    ],
    "image": "assets/industries/ecommerce/beauty-skincare.webp",
    "alt": "Shopper comparing skincare products online"
  },
  {
    "name": "Jewelry",
    "label": "Examples of Product Category Pages We Would Publish",
    "pages": [
      "Lab Grown Diamonds",
      "Custom Engagement Rings",
      "Natural Diamonds",
      "Diamond Tennis Bracelets",
      "Diamond Eternity Bands"
    ],
    "photos": [
      "Lab grown and natural diamond jewelry under consistent lighting",
      "Jeweler examining a ring setting under magnification",
      "Different diamond shapes in a lined display tray",
      "Tennis bracelet clasp and link construction closeup",
      "Eternity bands shown from the top and side"
    ],
    "videos": [
      "Comparing Lab Grown and Natural Diamonds Beyond Their Appearance",
      "What Different Ring Settings Look Like From the Side",
      "How Diamond Shape Changes the Appearance of a Finished Ring",
      "What to Examine When Comparing Tennis Bracelet Clasps",
      "What to Consider Before Choosing a Full Eternity Band"
    ],
    "image": "assets/industries/ecommerce/jewelry.webp",
    "alt": "Photographer capturing a necklace in a light box"
  },
  {
    "name": "Furniture & Home Décor",
    "label": "Examples of Product Category Pages We Would Publish",
    "pages": [
      "Extendable Dining Tables",
      "Pet Friendly Upholstered Furniture",
      "Modular Sectional Sofas",
      "Storage Beds",
      "Compact Entryway Furniture"
    ],
    "photos": [
      "Extendable table shown in folded and extended configurations",
      "Upholstery material samples beside a pet friendly sofa",
      "Modular sectional arranged in two configurations",
      "Storage bed with drawers visibly accessible",
      "Compact entryway furniture placed beside a narrow walkway"
    ],
    "videos": [
      "How an Extendable Dining Table Changes Seating and Clearance",
      "Comparing Upholstery Weaves for Homes With Pets",
      "What to Measure Before Reconfiguring a Modular Sectional",
      "How Different Storage Bed Mechanisms Affect Room Layout",
      "Choosing Entryway Furniture That Does Not Block the Walkway"
    ],
    "image": "assets/industries/ecommerce/furniture-home-decor.webp",
    "alt": "Designer comparing upholstery samples beside an armchair"
  },
  {
    "name": "Pet Products",
    "label": "Examples of Product Category Pages We Would Publish",
    "pages": [
      "Dental Chew Toys for Dogs",
      "Interactive Toys for Dogs Left Home Alone",
      "Slow Feeder Dog Bowls",
      "Orthopedic Dog Beds",
      "Cooling Mats for Pets"
    ],
    "photos": [
      "Dog using an appropriately sized dental toy under supervision",
      "Interactive puzzle toy with accessible compartments",
      "Different slow feeder bowl shapes shown at eye level",
      "Senior dog resting on an orthopedic bed",
      "Cooling mat positioned in shaded indoor space"
    ],
    "videos": [
      "Comparing Dental Chew Toy Shapes for Different Dog Sizes",
      "Choosing Enrichment Toys Based on a Dog's Play Style",
      "How Different Slow Feeder Designs Change Access to Food",
      "What to Examine When Comparing Orthopedic Dog Beds",
      "What Cooling Mats Are Designed to Do and Their Limitations"
    ],
    "image": "assets/industries/ecommerce/pet-products.webp",
    "alt": "Store employee checking a blue dog harness"
  },
  {
    "name": "Electronics",
    "label": "Examples of Product Category Pages We Would Publish",
    "pages": [
      "Dual Monitor Laptop Docking Stations",
      "Multi Device USB-C Charging Stations",
      "Noise Cancelling Headphones for Travel",
      "Matter Compatible Smart Home Devices",
      "Portable Monitors for Laptops"
    ],
    "photos": [
      "Laptop dock connected to two monitors in a realistic workspace",
      "Charging station with labeled device connections",
      "Headphones displayed beside their travel case",
      "Matter compatible devices arranged in a connected home",
      "Portable monitor connected to a laptop during travel"
    ],
    "videos": [
      "Checking Display Compatibility Before Buying a Dual Monitor Dock",
      "Understanding Port Ratings on Multi Device Charging Stations",
      "Comparing Noise Cancelling Headphones for Different Travel Situations",
      "What Matter Compatibility Means When Choosing Smart Home Devices",
      "How to Check Whether a Portable Monitor Works With Your Laptop"
    ],
    "image": "assets/industries/ecommerce/electronics.webp",
    "alt": "Seller packing electronics for shipment"
  },
  {
    "name": "Specialty Retailers",
    "label": "Examples of Product Category Pages We Would Publish",
    "pages": [
      "Complete Project Starter Kits",
      "Replacement Components for Discontinued Equipment",
      "Specialty Tool Upgrade Bundles",
      "Precision Tools for Detailed Work",
      "Refill and Consumable Packs"
    ],
    "photos": [
      "Golf shafts arranged by clearly labeled specifications",
      "Camera lens display with compatible camera bodies",
      "Guitar pickup options arranged on a technician's workbench",
      "Fishing rods with manufacturer specification tags",
      "Sewing machine with a large quilt supported on the work surface"
    ],
    "videos": [
      "How to Compare Golf Shaft Specifications Before a Fitting",
      "Choosing Between Camera Lens Options for Low Light Indoor Events",
      "How Electric Guitar Pickup Designs Affect Available Tones",
      "Reading Fishing Rod Power and Action Ratings",
      "What Sewing Machine Throat Space Means When Working on a Large Quilt"
    ],
    "image": "assets/industries/ecommerce/specialty-retailers.webp",
    "alt": "Coffee seller demonstrating a pour-over brewing method on camera"
  },
  {
    "name": "Real Estate",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Buying a Home With an ADU",
      "Buying a Newly Constructed Home",
      "Selling an Inherited Home",
      "Buying a Duplex",
      "Buying a Home From Out of State"
    ],
    "photos": [
      "Home with detached ADU and a clear separate entrance",
      "New construction home with visible finish selections",
      "Inherited home's exterior during a walkthrough",
      "Duplex showing separate entrances and parking",
      "Agent presenting a neighborhood map during a remote buyer consultation"
    ],
    "videos": [
      "What Separate Entrances and Utilities Can Mean When Evaluating a Home With an ADU",
      "Comparing Builder Model Homes With the Actual Home Available for Purchase",
      "Preparing an Inherited Property for a Real Estate Consultation",
      "What Buyers Should Notice When Walking Through a Duplex",
      "How a Virtual Showing Can Help an Out of State Buyer Compare Homes"
    ],
    "image": "assets/industries/card-thumbnails/real-estate-agents.webp",
    "alt": "Agent handing new homeowners their keys"
  },
  {
    "name": "Collision Repair",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Vehicle Frame and Structural Damage Repair",
      "Collision Related ADAS Calibration",
      "Paintless Dent Repair",
      "Factory Color Match and Refinishing",
      "Insurance Supplement Repair Documentation"
    ],
    "photos": [
      "Technician measuring a damaged frame on a repair bench",
      "Technician using approved calibration equipment in a clear service bay",
      "Specialist inspecting a dent under reflection lighting",
      "Painter comparing color samples against a vehicle panel",
      "Repair estimator documenting hidden damage after approved disassembly"
    ],
    "videos": [
      "Why Some Collision Damage Is Not Visible Until Panels Are Removed",
      "What a Calibration Technician Checks After Repairs Near a Vehicle Sensor",
      "When Dent Location and Paint Condition Matter for Paintless Repair",
      "How a Body Shop Compares Factory Paint With Existing Vehicle Color",
      "How Hidden Damage Can Change an Insurance Repair Estimate"
    ],
    "image": "assets/industries/card-thumbnails/collision-repair.webp",
    "alt": "Technician sanding a vehicle panel before refinishing"
  },
  {
    "name": "Pool Construction",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Saltwater Pool Construction",
      "Hillside Pool Construction",
      "Pool Safety Feature Installation",
      "Integrated Pool and Spa Construction",
      "Pool Leak Detection and Structural Remodeling"
    ],
    "photos": [
      "Completed saltwater pool beside its equipment enclosure",
      "Engineered hillside pool with retaining features",
      "Pool perimeter showing an installed safety barrier",
      "Pool and integrated spa with separate seating features",
      "Technician assessing an existing pool shell for a renovation"
    ],
    "videos": [
      "What Makes a Saltwater Pool Different From a Traditional Chlorine Pool",
      "Designing a Pool Around the Elevation Changes of a Hillside Backyard",
      "Exploring Pool Safety Features for Families With Children and Pets",
      "How an Integrated Spa Can Fit Into Different Backyard Layouts",
      "What a Pool Contractor Examines Before Recommending Structural Remodeling"
    ],
    "image": "assets/industries/card-thumbnails/pool-construction.webp",
    "alt": "Crew working on the interior of a swimming pool"
  },
  {
    "name": "General Contractors",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Detached Accessory Dwelling Unit Construction",
      "Load Bearing Wall Removal and Open Concept Remodeling",
      "Second Story Home Additions",
      "Water Damage Reconstruction",
      "Occupied Commercial Tenant Improvements"
    ],
    "photos": [
      "Detached ADU with kitchenette visible through open doorway",
      "Framed open concept renovation with temporary structural support",
      "Second story addition in progress with protected work areas",
      "Worker inspecting moisture affected wall materials",
      "Occupied commercial renovation with temporary separation from operations"
    ],
    "videos": [
      "What Contractors Consider When Relocating Plumbing in a Slab Foundation",
      "Comparing Layout Options Before Removing a Load Bearing Wall",
      "How a Second Story Addition Can Change a Home's Existing Layout",
      "Documenting Hidden Water Damage Before Reconstruction",
      "Planning Renovation Phases Around an Operating Business"
    ],
    "image": "assets/industries/card-thumbnails/general-contractors.webp",
    "alt": "Contractor measuring the exterior of a wood-clad building"
  },
  {
    "name": "Electricians",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Dedicated EV Charging Circuit Installation",
      "Recurring Circuit Breaker Troubleshooting",
      "Whole Home Surge Protection Installation",
      "Electrical Service Upgrades for Home Additions",
      "Hardwired Smoke and Carbon Monoxide Alarm Installation"
    ],
    "photos": [
      "Electrician examining a dedicated EV charger installation",
      "Licensed electrician inspecting a breaker panel with appropriate protective equipment",
      "Installed surge protection device beside a labeled service panel",
      "Electrician evaluating a service upgrade at a home addition",
      "Technician examining a hardwired alarm in a finished room"
    ],
    "videos": [
      "What an Electrician Needs to Know Before Installing an EV Charging Circuit",
      "Why a Recurring Breaker Trip Requires Professional Evaluation",
      "What Whole Home Surge Protection Is Designed to Address",
      "Evaluating Electrical Capacity Before a Home Addition",
      "Comparing Hardwired and Battery Powered Smoke Alarm Systems"
    ],
    "image": "assets/industries/electricians-20261027.webp",
    "alt": "Electrician working at an electrical panel"
  },
  {
    "name": "Roofing Companies",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Recurring Roof Leak Investigation",
      "Storm Damage Roof Restoration",
      "Flat Roof Drainage Corrections",
      "Roof Flashing and Skylight Leak Repair",
      "Cool Roof System Installation"
    ],
    "photos": [
      "Roofer inspecting an attic area beneath a suspected leak",
      "Technician documenting storm related roof damage",
      "Flat roof showing ponding near a drain",
      "Roofer examining flashing around a skylight",
      "Cool roof material samples beside a completed roof"
    ],
    "videos": [
      "Why a Roof Leak Can Appear Far From the Actual Entry Point",
      "What a Roof Inspection Can Reveal After Severe Weather",
      "Understanding Drainage Problems on Flat Roofs",
      "What Flashing Does Around Skylights and Roof Penetrations",
      "Comparing Cool Roof Materials for Different Roof Designs"
    ],
    "image": "assets/industries/roofing-companies-20261027.webp",
    "alt": "Roofers installing shingles on a house"
  },
  {
    "name": "Commercial Cleaning",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Day Porter Services",
      "Commercial Floor Stripping and Refinishing",
      "High Dusting and Vent Surface Cleaning",
      "Medical Office Environmental Cleaning",
      "Post Construction Detail Cleaning"
    ],
    "photos": [
      "Day porter replenishing restroom supplies at a commercial property",
      "Floor technician inspecting a refinished commercial surface",
      "Cleaner using appropriate extension equipment on elevated surfaces",
      "Worker cleaning medical office surfaces according to site protocols",
      "Post construction cleaning worker removing dust from finished fixtures"
    ],
    "videos": [
      "What a Day Porter Can Address During Occupied Business Hours",
      "What ATP Readings Can and Cannot Tell a Facility Manager",
      "How Floor Finish Condition Influences a Commercial Maintenance Plan",
      "Why High Dusting Belongs in a Facility Cleaning Schedule",
      "What Post Construction Cleaning Addresses Before a Space Is Occupied"
    ],
    "image": "assets/industries/card-thumbnails/commercial-cleaning.webp",
    "alt": "Cleaner wiping glass doors in a commercial building"
  },
  {
    "name": "Security Services",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Construction Site Security",
      "Fire Watch Security Coverage",
      "Retail Loss Prevention Officers",
      "Executive Protection and Protective Transportation Coordination",
      "Warehouse Access Control Security"
    ],
    "photos": [
      "Security officer checking authorization at a construction site entrance",
      "Fire watch officer documenting an assigned patrol",
      "Loss prevention professional observing a retail floor from a normal work position",
      "Executive protection team coordinating a planned vehicle arrival",
      "Security officer verifying visitor credentials at a warehouse desk"
    ],
    "videos": [
      "How Access Verification Supports Construction Site Security",
      "What a Fire Watch Assignment Is Designed to Document",
      "The Role of Loss Prevention Staff in a Retail Environment",
      "What a Company Considers When Arranging Protective Transportation",
      "How Visitor Authorization Helps a Warehouse Maintain Accountable Access"
    ],
    "image": "assets/industries/card-thumbnails/security-services.webp",
    "alt": "Uniformed security guard patrolling a lobby"
  },
  {
    "name": "Home Health Care",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "In Home Occupational Therapy",
      "In Home Wound Care",
      "Stroke Recovery Home Therapy",
      "Medication Management Nursing Visits",
      "Postoperative Home Health Care"
    ],
    "photos": [
      "Occupational therapist demonstrating an adaptive daily task at home",
      "Nurse preparing approved wound care materials in a clean home area",
      "Therapist guiding a supervised movement session with a recovering patient",
      "Nurse reviewing a fictional medication list with a patient",
      "Home care clinician discussing postoperative follow up with a family"
    ],
    "videos": [
      "What Occupational Therapy Can Address in a Home Environment",
      "What a Home Health Nurse Reviews During a Wound Care Visit",
      "What Home Based Rehabilitation After a Stroke May Involve",
      "How a Medication Review Can Help Organize Information for a Care Team",
      "Preparing the Home for a Clinician's Postoperative Visit"
    ],
    "image": "assets/industries/card-thumbnails/home-health-care.webp",
    "alt": "Home health professional speaking with a patient in her living room"
  },
  {
    "name": "Assisted Living",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Respite Care Stays",
      "Assisted Living With Mobility Support",
      "Memory Care Programs",
      "Assisted Living for Couples",
      "Special Dietary Dining Programs"
    ],
    "photos": [
      "Welcoming furnished respite room with accessible pathways",
      "Caregiver assisting a resident with mobility equipment",
      "Staff member facilitating a calm memory care activity",
      "Couple enjoying a shared accessible common area",
      "Dining staff presenting labeled meal options in a resident dining room"
    ],
    "videos": [
      "What a Short Term Respite Stay May Include for a Family Caregiver",
      "What to Look for When Touring a Community for Mobility Support",
      "How Daily Routines Can Be Organized in a Memory Care Setting",
      "Questions Couples Can Ask When Considering Assisted Living Together",
      "What to Ask About Dietary Accommodations During a Community Tour"
    ],
    "image": "assets/industries/card-thumbnails/assisted-living.webp",
    "alt": "Caregiver visiting with an assisted living resident"
  },
  {
    "name": "Medical Practices",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Chronic Disease Monitoring Appointments",
      "Abnormal Test Result Follow Up",
      "Medication Review Appointments",
      "Preventive Health Screening Consultations",
      "Preoperative Medical Evaluations"
    ],
    "photos": [
      "Clinician reviewing anonymized laboratory values with a patient",
      "Physician organizing follow up records in an exam room",
      "Practitioner reviewing a sample medication list",
      "Clinician discussing preventive screening history",
      "Medical professional reviewing a fictional preoperative checklist"
    ],
    "videos": [
      "What a Physician May Review When Iron Levels Remain Low Despite Supplements",
      "Preparing Previous Lab Results for an Appointment About Elevated A1C",
      "What Information a Physician Needs for a Preoperative Evaluation",
      "Discussing Family Medical History During a Preventive Screening Consultation",
      "Documenting Home Blood Pressure Readings for a Follow Up Visit"
    ],
    "image": "assets/industries/card-thumbnails/doctors.webp",
    "alt": "Physician discussing symptoms with a patient in an exam room"
  },
  {
    "name": "Dental Offices",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Single Tooth Dental Implants",
      "Same Day Dental Crowns",
      "Periodontal Maintenance and Gum Care",
      "Custom Night Guards",
      "Sedation Dentistry Consultations"
    ],
    "photos": [
      "Dentist reviewing a dental model with a patient",
      "Same day crown design displayed on a clinician facing monitor",
      "Hygienist demonstrating gum care on a dental model",
      "Custom night guard displayed beside a dental impression",
      "Dentist explaining a consultation process in a private exam room"
    ],
    "videos": [
      "What a Dentist Evaluates Before Considering a Single Tooth Implant",
      "How a Dental Crown Is Designed From a Digital Scan",
      "What Periodontal Maintenance Is Intended to Monitor",
      "Comparing Custom Night Guards With Over the Counter Options",
      "What to Discuss During a Sedation Dentistry Consultation"
    ],
    "image": "assets/industries/card-thumbnails/dentists.webp",
    "alt": "Dentist consulting a patient seated in a dental chair"
  },
  {
    "name": "Interior Design",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Small Space Interior Design",
      "Multigenerational Home Interior Design",
      "Custom Built In Storage Design",
      "Lighting Design for Interior Spaces",
      "Furnished Rental and Short Term Rental Interior Design"
    ],
    "photos": [
      "Entry partition and furniture arrangement creating privacy",
      "Multigenerational living area with accessible circulation",
      "Custom built in cabinetry with organized storage",
      "Lighting designer comparing layered lighting in a room",
      "Furnished rental with durable textiles and a practical work corner"
    ],
    "videos": [
      "Creating Separation When the Front Door Opens Into the Living Room",
      "How an Interior Designer Can Address Noise in an Open Floor Plan",
      "Designing Storage Around the Items a Family Actually Uses",
      "How Different Lighting Layers Change the Use of a Room",
      "Selecting Furnishings for a Rental That Must Accommodate Different Guests"
    ],
    "image": "assets/industries/interior-design-card-v2.webp",
    "alt": "Furnished living room with neutral upholstery and large windows"
  },
  {
    "name": "Accounting Firms",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Bookkeeping Cleanup and Catch Up",
      "Cash Flow Forecasting for Businesses",
      "Multi Location Financial Reporting",
      "Inventory and Cost of Goods Accounting",
      "Financial Statement Preparation for Business Financing"
    ],
    "photos": [
      "Bookkeeper reviewing anonymized bank statements and reconciliation schedules",
      "Accountant examining a fictional cash flow projection",
      "Financial reports organized by company location",
      "Inventory count records beside a sample cost schedule",
      "Accountant reviewing a redacted financial statement with a company owner"
    ],
    "videos": [
      "What a Bookkeeper Compares When Reconstructing Missing Monthly Records",
      "How Seasonal Payment Timing Can Affect a Company's Cash Flow Forecast",
      "Comparing Profitability Across Multiple Business Locations",
      "How Inventory Records Relate to Cost of Goods Accounting",
      "What Financial Information a Company May Need Before Seeking Financing"
    ],
    "image": "assets/industries/card-thumbnails/accounting-firms.webp",
    "alt": "Accountant reviewing financial documents with a client"
  },
  {
    "name": "Dermatology Practices",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Acne Scar Treatment Consultations",
      "Recurrent Rash Evaluation",
      "Full Body Skin Examinations",
      "Allergic Contact Dermatitis Testing",
      "Excessive Sweating Treatment Consultations"
    ],
    "photos": [
      "Dermatologist discussing a redacted treatment history in an exam room",
      "Clinician examining a patient's hand with consent",
      "Dermatologist documenting a sample skin observation",
      "Patch testing supplies arranged for clinical use",
      "Consultation about a skin concern with realistic clinic setting"
    ],
    "videos": [
      "What a Dermatologist May Review When Hand Eczema Returns",
      "Why a Dermatologist Compares the History of a Changing Skin Lesion",
      "What Patch Testing Is Designed to Investigate",
      "Preparing a Treatment History Before an Acne Scar Consultation",
      "What Information to Bring to a Dermatologist About Excessive Sweating"
    ],
    "image": "assets/industries/card-thumbnails/dermatology-practices.webp",
    "alt": "Dermatologist examining a patient’s hand"
  },
  {
    "name": "Financial Advisors",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Retirement Income Distribution Planning",
      "Portfolio Overlap and Investment Fee Review",
      "Financial Planning After the Death of a Spouse",
      "Early Retirement Scenario Planning",
      "Business Exit and Personal Wealth Planning"
    ],
    "photos": [
      "Advisor discussing an illustrative retirement income timeline",
      "Advisor comparing fictional investment expense summaries",
      "Private meeting focused on an anonymized household financial overview",
      "Advisor reviewing hypothetical retirement scenarios on a monitor",
      "Business owner and advisor reviewing an illustrative succession plan"
    ],
    "videos": [
      "What an Advisor May Examine When Preparing a Retirement Income Plan",
      "Understanding Overlapping Investments Across Multiple Accounts",
      "Organizing Financial Documents After the Death of a Spouse",
      "Comparing Hypothetical Retirement Timing Scenarios",
      "What a Business Owner May Discuss Before a Planned Exit"
    ],
    "image": "assets/industries/card-thumbnails/financial-advisors.webp",
    "alt": "Financial advisor discussing a report with a couple"
  },
  {
    "name": "Insurance Agencies",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Business Interruption Insurance",
      "Hired and Nonowned Auto Insurance",
      "Employment Practices Liability Insurance",
      "Commercial Cyber Liability Insurance",
      "Equipment Breakdown Insurance"
    ],
    "photos": [
      "Agent reviewing a hypothetical commercial property coverage summary",
      "Agent discussing sample vehicle use records with a company owner",
      "Agent reviewing fictional employment related coverage documents",
      "Insurance professional discussing a sample cyber incident coverage checklist",
      "Agent examining a sample equipment inventory"
    ],
    "videos": [
      "What an Agent Reviews When a Business Depends on One Location",
      "Understanding Hired and Nonowned Vehicle Coverage Questions",
      "Discussing Employment Related Risks With an Insurance Agent",
      "What a Company May Want to Review About Cyber Liability Coverage",
      "Comparing Equipment Breakdown Coverage With Other Commercial Policies"
    ],
    "image": "assets/industries/card-thumbnails/insurance-agencies.webp",
    "alt": "Insurance agent walking a client through paperwork"
  },
  {
    "name": "Plastic Surgery Practices",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Postmastectomy Breast Reconstruction",
      "Eyelid Surgery Consultations",
      "Breast Implant Revision Consultations",
      "Abdominal Wall and Body Contouring Consultations",
      "Scar Revision Consultations"
    ],
    "photos": [
      "Plastic surgeon discussing a treatment plan using a neutral anatomical model",
      "Clinician explaining eyelid anatomy with a patient consented consultation",
      "Surgeon reviewing anonymized prior implant records",
      "Clinician reviewing a body contouring consultation questionnaire",
      "Physician discussing scar care considerations using a neutral diagram"
    ],
    "videos": [
      "What a Surgeon May Discuss During a Breast Reconstruction Consultation",
      "Questions to Ask When Considering Eyelid Surgery",
      "Why Prior Implant Information Matters During a Revision Consultation",
      "What a Surgeon Evaluates Before Discussing Abdominal Wall Procedures",
      "What a Scar Revision Consultation Can Help a Patient Understand"
    ],
    "image": "assets/industries/card-thumbnails/plastic-surgery-practices.webp",
    "alt": "Surgeon explaining a procedure during a consultation"
  },
  {
    "name": "Veterinary",
    "label": "Examples of Service Pages We Would Publish",
    "pages": [
      "Veterinary Dental X Rays and Periodontal Care",
      "Veterinary Surgical Anesthesia and Monitoring",
      "Ultrasound and Diagnostic Imaging",
      "Senior Pet Mobility Assessments",
      "Newly Adopted Pet Health Evaluations"
    ],
    "photos": [
      "Veterinary clinician reviewing dental radiographs on a correctly oriented monitor",
      "Veterinary team monitoring an anesthetized animal using appropriate equipment",
      "Veterinarian performing an ultrasound with a technician",
      "Senior dog undergoing a supervised mobility evaluation",
      "Veterinarian reviewing a newly adopted pet's records with its owner"
    ],
    "videos": [
      "What Dental Radiographs Can Help a Veterinarian Evaluate",
      "What Goes Into Monitoring an Animal During Veterinary Anesthesia",
      "How Diagnostic Imaging Can Help Investigate a Pet's Symptoms",
      "What a Veterinarian Observes During a Senior Pet Mobility Assessment",
      "Organizing Health and Vaccination Records for a Newly Adopted Pet"
    ],
    "image": "assets/industries/veterinary-card.webp",
    "alt": "Veterinary team examining a golden retriever"
  }
];
  const picker = document.querySelector('.industry-picker');
  if (!picker) return;
  const field = picker.querySelector('.industry-field');
  const button = field.querySelector('button');
  const menu = field.querySelector('[role="listbox"]');
  const result = picker.querySelector('.industry-result');
  const header = document.getElementById('sw7-responsive-header');
  const names = [button.textContent, ...examples.map(item => item.name)];
  let selected = 0;
  let current = 0;
  let search = '';
  let timer;

  function choose(index) {
    menu.children[selected].setAttribute('aria-selected', 'false');
    selected = index;
    menu.children[index].setAttribute('aria-selected', 'true');
    button.textContent = names[index];
    closeMenu();
    const item = examples[index - 1];
    if (!item) {
      result.replaceChildren();
      return;
    }
    const image = new Image();
    image.width = 768;
    image.height = 512;
    image.alt = item.alt;
    image.src = item.image;
    const sections = [
      [item.label, item.pages],
      ['Examples of Photography We Would Include', item.photos],
      ['Examples of Videos We Would Create', item.videos]
    ];
    const carousel = document.createElement('div');
    carousel.className = 'industry-carousel';
    carousel.setAttribute('role', 'group');
    carousel.setAttribute('aria-roledescription', 'carousel');
    carousel.setAttribute('aria-label', item.name + ' examples');

    const controls = document.createElement('div');
    controls.className = 'example-controls';
    const count = document.createElement('span');
    const slide = document.createElement('div');
    slide.id = 'industry-slide';
    slide.setAttribute('aria-atomic', 'true');
    const panels = sections.map(([heading, entries]) => {
      const panel = document.createElement('div');
      const title = document.createElement('h3');
      title.textContent = heading;
      const list = document.createElement('ol');
      for (const text of entries) {
        const li = document.createElement('li');
        li.textContent = text;
        list.append(li);
      }
      panel.append(title, list);
      slide.append(panel);
      return panel;
    });
    let position = 0;
    function showSlide(step) {
      position = (position + step + sections.length) % sections.length;
      count.textContent = (position + 1) + ' / ' + sections.length;
      panels.forEach((panel, i) => {
        panel.setAttribute('aria-hidden', String(i !== position));
      });
    }

    function arrow(label, step) {
      const control = document.createElement('button');
      control.type = 'button';
      control.setAttribute('aria-label', label);
      control.setAttribute('aria-controls', slide.id);
      control.addEventListener('click', () => showSlide(step));
      return control;
    }

    controls.append(arrow('Previous examples', -1), count, arrow('Next examples', 1));
    controls.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      showSlide(event.key === 'ArrowLeft' ? -1 : 1);
    });
    showSlide(0);
    const media = document.createElement('div');
    media.className = 'example-media';
    media.append(image, controls);
    carousel.append(media, slide);
    result.replaceChildren(carousel);
    fitExamples(true);
  }

  // Reserve the tallest panel so the controls stay put through all three slides.
  function fitExamples(selectedNow) {
    if (!result.firstElementChild || !menu.hidden) return;
    const viewport = window.visualViewport;
    const offset = viewport?.offsetTop || 0;
    const top = Math.max(offset, header?.getBoundingClientRect().bottom || 0) + 6;
    const bottom = offset + (viewport?.height || window.innerHeight) - 6;
    const space = Math.floor(bottom - top);
    const previous = result.getBoundingClientRect();
    const inView = previous.top >= top - 2 && previous.top < bottom;
    const wide = result.clientWidth >= 620 || (result.clientWidth >= 450 && space < 380);
    result.classList.toggle('side-by-side', wide);
    result.classList.remove('compact', 'tight');
    result.style.setProperty('--photo-limit', '640px');
    const slide = result.querySelector('#industry-slide');
    const controls = result.querySelector('.example-controls');
    function sizePhoto() {
      const gap = parseFloat(getComputedStyle(result.firstElementChild).rowGap);
      const mediaGap = parseFloat(getComputedStyle(controls.parentElement).rowGap);
      const remaining = space - (wide ? 0 : slide.offsetHeight + gap);
      const beside = getComputedStyle(controls).flexDirection === 'column';
      const height = beside ? remaining : remaining - controls.offsetHeight - mediaGap;
      result.style.setProperty('--photo-limit', Math.max(165, Math.floor(height * 1.5)) + 'px');
      return height;
    }
    const height = sizePhoto();
    if (height < 155 || result.offsetHeight > space) {
      result.classList.add('compact');
      if (sizePhoto() < 110 || result.offsetHeight > space) {
        result.classList.add('tight');
        sizePhoto();
      }
    }
    // Retain the full picker when a small photo adjustment makes room for it.
    const extra = Math.ceil(result.getBoundingClientRect().bottom - field.getBoundingClientRect().top - space);
    const image = result.querySelector('img');
    if (!wide && extra > 0 && extra <= 36 && image.offsetHeight - extra >= 190) {
      result.style.setProperty('--photo-limit', Math.floor((image.offsetHeight - extra - 1) * 1.5) + 'px');
    }
    if (!selectedNow && !inView) return;
    const rect = result.getBoundingClientRect();
    const delta = rect.top < top || rect.height > space ? rect.top - top
      : Math.max(0, rect.bottom - bottom);
    if (delta) window.scrollBy({top: delta, behavior: 'instant'});
  }

  names.forEach((name, index) => {
    const option = document.createElement('div');
    option.id = 'industry-option-' + index;
    option.setAttribute('role', 'option');
    option.setAttribute('aria-selected', String(index === selected));
    option.textContent = name;
    option.addEventListener('click', () => choose(index));
    menu.append(option);
  });

  function highlight(index) {
    menu.children[current].classList.remove('active');
    current = Math.max(0, Math.min(index, names.length - 1));
    const option = menu.children[current];
    option.classList.add('active');
    button.setAttribute('aria-activedescendant', option.id);
    const bottom = option.offsetTop + option.offsetHeight;
    if (option.offsetTop < menu.scrollTop) menu.scrollTop = option.offsetTop;
    else if (bottom > menu.scrollTop + menu.clientHeight) menu.scrollTop = bottom - menu.clientHeight;
  }

  function closeMenu() {
    menu.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    button.removeAttribute('aria-activedescendant');
    search = '';
  }

  function fitMenu() {
    if (menu.hidden) return;
    const viewport = window.visualViewport;
    const top = viewport?.offsetTop || 0;
    const bottom = top + (viewport?.height || window.innerHeight);
    const start = Math.max(top, header?.getBoundingClientRect().bottom || 0);
    const available = bottom - start;
    menu.style.maxHeight = Math.min(280, available * 0.45) + 'px';

    // Keep the expanded field between the fixed header and the viewport edge.
    const rect = field.getBoundingClientRect();
    const offset = rect.bottom > bottom - 10
      ? rect.bottom - bottom + 10
      : Math.min(0, rect.top - start - 10);
    if (offset) window.scrollBy({top: offset, behavior: 'instant'});
  }

  function openMenu() {
    menu.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    fitMenu();
    if (!menu.hidden) highlight(selected);
  }

  button.addEventListener('click', () => menu.hidden ? openMenu() : closeMenu());
  button.addEventListener('keydown', event => {
    const key = event.key;
    if (key === 'Escape' || key === 'Tab') return closeMenu();
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (key === 'Enter' || (key === ' ' && !search)) {
      event.preventDefault();
      if (menu.hidden) openMenu();
      else choose(current);
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key) && key.length !== 1) return;
    event.preventDefault();
    if (menu.hidden) openMenu();
    if (key === 'Home') highlight(0);
    else if (key === 'End') highlight(names.length - 1);
    else if (key === 'ArrowDown') highlight(current + 1);
    else if (key === 'ArrowUp') highlight(current - 1);
    else {
      clearTimeout(timer);
      search += key.toLowerCase();
      const match = names.findIndex(name => name.toLowerCase().startsWith(search));
      if (match >= 0) highlight(match);
      timer = setTimeout(() => { search = ''; }, 700);
    }
  });
  document.addEventListener('pointerdown', event => {
    if (!field.contains(event.target)) closeMenu();
  });
  document.addEventListener('focusin', event => {
    if (!field.contains(event.target)) closeMenu();
  });
  for (const target of [window, window.visualViewport]) {
    target?.addEventListener('resize', () => {
      fitMenu();
      fitExamples(false);
    });
  }
})();
