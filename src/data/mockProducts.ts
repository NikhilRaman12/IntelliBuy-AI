import { Product } from '../types';

export const MOCK_PRODUCTS: Product[] = [
  // ==================== LAPTOPS ====================
  {
    id: 'laptop-lenovo-ideapad-slim-5',
    name: 'Lenovo IdeaPad Slim 5 14" (Gen 9)',
    brand: 'Lenovo',
    category: 'laptops',
    priceUSD: 680, // ~ ₹57,800
    originalPriceUSD: 750,
    rating: 4.6,
    reviewCount: 1420,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
    tagline: 'Unbeatable performance per rupee for data analytics, Python, and multitasking.',
    description: 'Powered by AMD Ryzen 7 7730U 8-core processor, 16GB high-speed DDR4 RAM, and a 512GB NVMe SSD with crisp FHD+ IPS display and all-day 9.5-hour battery life.',
    specs: {
      cpu: 'AMD Ryzen 7 7730U (8C/16T, up to 4.5GHz)',
      ram: 16, // GB
      storage: 512, // GB SSD
      gpu: 'Integrated AMD Radeon Graphics',
      display: '14" WUXGA (1920x1200) IPS 300 nits, 100% sRGB',
      batteryHours: 9.5,
      weightKg: 1.46,
      os: 'Windows 11 Home',
      ports: '2x USB-C 3.2 (PD/DP), 2x USB-A 3.2, 1x HDMI 1.4b, SD reader',
    },
    specList: [
      { name: 'Processor', value: 'AMD Ryzen 7 7730U 8-Core', highlight: true },
      { name: 'Memory (RAM)', value: '16 GB DDR4-3200MHz', highlight: true },
      { name: 'Storage', value: '512 GB PCIe NVMe M.2 SSD' },
      { name: 'Display', value: '14" FHD+ 100% sRGB Anti-Glare' },
      { name: 'Battery Life', value: 'Up to 9.5 hours (56.6Wh)' },
      { name: 'Weight', value: '1.46 kg (Super Portable)' },
      { name: 'Operating System', value: 'Windows 11 Home' },
    ],
    pros: [
      'Exceptional multi-threaded CPU score for running Pandas, Jupyter notebooks, and SQL queries',
      'Full 16GB dual-channel RAM standard under ₹60,000 / $700 budget',
      'Solid all-metal lid, tactile backlit keyboard, and lightweight 1.46kg chassis',
      'Rapid Charge Boost (2 hours of battery with 15-min charge)'
    ],
    cons: [
      'No discrete NVIDIA GPU (not built for heavy deep learning PyTorch CUDA or AAA gaming)',
      'Soldered RAM cannot be upgraded beyond 16GB'
    ],
    bestFor: ['Data Science Students & Analysts', 'Python / R / SQL Programming', 'College & Remote Work', 'General Productivity'],
    notIdealFor: ['Heavy 3D Rendering / Unreal Engine', 'Competitive AAA PC Gaming'],
    inStock: true,
    shippingDays: 2,
    warrantyYears: 2,
    benchmarks: {
      dataProcessing: 91,
      batteryPortability: 88,
      buildQuality: 86,
      gamingGraphics: 45,
      valueForMoney: 96,
    },
    ecosystem: ['Windows', 'Cross-platform'],
    verifiedReviews: [
      {
        author: 'Aarav M., Data Analyst',
        sentiment: 'positive',
        text: 'Best purchase for my data science bootcamp! Runs Docker, 500k-row Pandas DataFrames, and VS Code with zero stutter. Under ₹58k this is a steal.',
        verifiedPurchase: true,
        date: '2 weeks ago'
      },
      {
        author: 'Priya K., CS Graduate',
        sentiment: 'positive',
        text: 'Battery genuinely lasts 8 hours during campus lectures. Keyboard is clicky and trackpad is smooth.',
        verifiedPurchase: true,
        date: '1 month ago'
      },
      {
        author: 'Vikram S.',
        sentiment: 'neutral',
        text: 'Great laptop, just remember it has no dedicated RTX card for training large local neural nets. You need Google Colab/Kaggle for heavy models.',
        verifiedPurchase: true,
        date: '3 months ago'
      }
    ]
  },
  {
    id: 'laptop-acer-aspire-7',
    name: 'Acer Aspire 7 Gaming & Compute 15.6"',
    brand: 'Acer',
    category: 'laptops',
    priceUSD: 690, // ~ ₹58,650
    originalPriceUSD: 780,
    rating: 4.4,
    reviewCount: 980,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
    tagline: 'Entry-level dedicated NVIDIA RTX GPU for local ML models and casual gaming on a budget.',
    description: 'Equipped with Intel Core i5-12450H and dedicated NVIDIA GeForce RTX 2050 (4GB GDDR6), 16GB RAM and expandable storage slot.',
    specs: {
      cpu: 'Intel Core i5-12450H (8C/12T, up to 4.4GHz)',
      ram: 16,
      storage: 512,
      gpu: 'NVIDIA GeForce RTX 2050 4GB GDDR6 (CUDA Enabled)',
      display: '15.6" Full HD 144Hz IPS',
      batteryHours: 5.5,
      weightKg: 2.1,
      os: 'Windows 11 Home',
      ports: '1x Thunderbolt 4 / USB-C, 3x USB-A 3.2, 1x HDMI 2.1, RJ-45 LAN',
    },
    specList: [
      { name: 'Processor', value: 'Intel Core i5-12450H (H-Series Performance)' },
      { name: 'Graphics', value: 'NVIDIA GeForce RTX 2050 4GB (CUDA)', highlight: true },
      { name: 'Memory (RAM)', value: '16 GB DDR4 (Upgradable to 32GB)', highlight: true },
      { name: 'Storage', value: '512 GB NVMe SSD (2nd M.2 slot open)' },
      { name: 'Display', value: '15.6" FHD 144Hz High Refresh' },
      { name: 'Weight', value: '2.1 kg (Heavier power-brick)' },
    ],
    pros: [
      'Dedicated NVIDIA CUDA cores allow local PyTorch / TensorFlow model training and hardware acceleration',
      'Dual upgradable RAM slots and open secondary M.2 SSD slot',
      '144Hz smooth refresh rate for gaming and UI scrolling',
      'Thunderbolt 4 support for fast external data drives'
    ],
    cons: [
      'Heavier at 2.1kg + chunky 135W charging brick',
      'Battery life tops out around 4.5 to 5.5 hours under light load'
    ],
    bestFor: ['Machine Learning Students needing CUDA', 'Casual / 1080p Gaming', 'Video Editing / Premiere Pro'],
    notIdealFor: ['Frequent Travelers needing 10h battery', 'Ultra-light backpackers'],
    inStock: true,
    shippingDays: 3,
    warrantyYears: 1,
    benchmarks: {
      dataProcessing: 87,
      batteryPortability: 58,
      buildQuality: 78,
      gamingGraphics: 84,
      valueForMoney: 94,
    },
    ecosystem: ['Windows', 'Cross-platform'],
    verifiedReviews: [
      {
        author: 'Rohan D.',
        sentiment: 'positive',
        text: 'The only laptop in the sub-₹60k segment with an actual RTX GPU and 16GB RAM for training computer vision models without crashing out of memory.',
        verifiedPurchase: true,
        date: '3 weeks ago'
      }
    ]
  },
  {
    id: 'laptop-macbook-air-m2',
    name: 'Apple MacBook Air 13.6" (M2 Chip)',
    brand: 'Apple',
    category: 'laptops',
    priceUSD: 999, // ~ ₹84,900
    originalPriceUSD: 1099,
    rating: 4.8,
    reviewCount: 3850,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    tagline: 'Benchmark leader in battery life, Liquid Retina display, and silent fanless design.',
    description: 'Powered by Apple M2 8-core CPU with 8-core GPU, 8GB/16GB unified memory, MagSafe 3 charging, and an industry-leading 18-hour battery life in a 1.24kg aluminum body.',
    specs: {
      cpu: 'Apple M2 (8-core CPU, 4 performance + 4 efficiency)',
      ram: 8,
      storage: 256,
      gpu: 'Apple 8-core Neural Engine GPU',
      display: '13.6" Liquid Retina (2560x1664) 500 nits, P3 Wide Color',
      batteryHours: 18,
      weightKg: 1.24,
      os: 'macOS Sonoma',
      ports: 'MagSafe 3, 2x Thunderbolt / USB 4, 3.5mm headphone jack',
    },
    specList: [
      { name: 'Chipset', value: 'Apple M2 Silicon with 16-core Neural Engine', highlight: true },
      { name: 'Display', value: '13.6" Liquid Retina 500 nits True Tone', highlight: true },
      { name: 'Battery Life', value: 'Up to 18 Hours (Real-world 14+ hrs)', highlight: true },
      { name: 'Chassis', value: '100% recycled aluminum, 1.24 kg fanless silence' },
      { name: 'Memory / Storage', value: '8GB Unified Memory / 256GB SSD' },
    ],
    pros: [
      'Unmatched 18-hour battery longevity — work anywhere without a charger',
      'Zero fan noise (completely silent thermal design)',
      'Sublime trackpad, keyboard, and speaker system',
      'Instant wake and seamless iPhone/iPad ecosystem continuity'
    ],
    cons: [
      'Base model has 8GB non-upgradable RAM (16GB variant costs more)',
      'Only supports one external display natively'
    ],
    bestFor: ['Software Engineers & Web Devs', 'Designers & Writers', 'College Students', 'Apple Ecosystem Users'],
    notIdealFor: ['Windows-only legacy enterprise software', 'Hardcore PC Gaming'],
    inStock: true,
    shippingDays: 1,
    warrantyYears: 1,
    benchmarks: {
      dataProcessing: 93,
      batteryPortability: 99,
      buildQuality: 98,
      gamingGraphics: 65,
      valueForMoney: 88,
    },
    ecosystem: ['Apple'],
    verifiedReviews: [
      {
        author: 'Maya T., Full Stack Dev',
        sentiment: 'positive',
        text: 'Battery life is magic. I can code for 2 full work days without plugging into a wall. Terminal and Homebrew on Apple Silicon are blazing fast.',
        verifiedPurchase: true,
        date: '1 month ago'
      }
    ]
  },
  {
    id: 'laptop-asus-zenbook-14-oled',
    name: 'ASUS Zenbook 14 OLED (Intel Core Ultra 7)',
    brand: 'Asus',
    category: 'laptops',
    priceUSD: 1050,
    originalPriceUSD: 1199,
    rating: 4.7,
    reviewCount: 620,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80',
    tagline: 'Vibrant 3K 120Hz Lumina OLED display with built-in NPU for AI acceleration.',
    description: 'Intel Core Ultra 7 155H with Intel Arc Graphics and dedicated AI Boost NPU, 16GB LPDDR5X, 1TB SSD, and military-grade durability at just 1.2kg.',
    specs: {
      cpu: 'Intel Core Ultra 7 155H (16-core, with AI Boost NPU)',
      ram: 16,
      storage: 1000,
      gpu: 'Intel Arc Graphics',
      display: '14" 3K (2880x1800) OLED 120Hz, 100% DCI-P3, 0.2ms',
      batteryHours: 14,
      weightKg: 1.2,
      os: 'Windows 11 Pro',
      ports: '2x Thunderbolt 4, 1x USB-A 3.2, 1x HDMI 2.1, 3.5mm Audio',
    },
    specList: [
      { name: 'Display', value: '3K 120Hz 100% DCI-P3 OLED Display', highlight: true },
      { name: 'Processor', value: 'Intel Core Ultra 7 155H + Intel NPU', highlight: true },
      { name: 'Memory & Storage', value: '16GB LPDDR5X + 1TB PCIe 4.0 SSD' },
      { name: 'Weight & Battery', value: '1.2 kg with 75Wh battery (14 hrs)' },
    ],
    pros: [
      'Incredible OLED black levels, HDR, and 120Hz fluid motion',
      'Generous 1TB SSD and 16GB high-speed memory included',
      'Dual Thunderbolt 4 ports with fast 65W USB-PD charging'
    ],
    cons: [
      'Glossy screen can produce reflections in harsh direct outdoor sunlight',
      'Slightly higher price tier'
    ],
    bestFor: ['Content Creators & Photographers', 'Executive Business Travel', 'AI Development (ONNX/NPU)'],
    notIdealFor: ['Budget shoppers strictly capped under $800'],
    inStock: true,
    shippingDays: 2,
    warrantyYears: 1,
    benchmarks: {
      dataProcessing: 95,
      batteryPortability: 94,
      buildQuality: 95,
      gamingGraphics: 75,
      valueForMoney: 90,
    },
    ecosystem: ['Windows', 'Cross-platform'],
    verifiedReviews: [
      {
        author: 'Daniel L., Creative Director',
        sentiment: 'positive',
        text: 'The OLED screen makes color grading and coding a dream. The battery easily lasts a cross-country flight.',
        verifiedPurchase: true,
        date: '2 weeks ago'
      }
    ]
  },
  {
    id: 'laptop-hp-pavilion-15',
    name: 'HP Pavilion 15 (Core i5 13th Gen)',
    brand: 'HP',
    category: 'laptops',
    priceUSD: 620, // ~ ₹52,700
    originalPriceUSD: 680,
    rating: 4.3,
    reviewCount: 1100,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80',
    tagline: 'Reliable everyday workhorse with micro-edge screen and B&O tuned audio.',
    description: 'Intel Core i5-1335U 10-core processor, 16GB DDR4 RAM, 512GB SSD, full number pad keyboard, and HP Fast Charge.',
    specs: {
      cpu: 'Intel Core i5-1335U (10 cores, up to 4.6GHz)',
      ram: 16,
      storage: 512,
      gpu: 'Intel Iris Xe Graphics',
      display: '15.6" FHD (1920x1080) IPS Anti-glare 250 nits',
      batteryHours: 7.5,
      weightKg: 1.75,
      os: 'Windows 11 Home',
      ports: '1x USB-C, 2x USB-A, 1x HDMI 2.1, AC smart pin',
    },
    specList: [
      { name: 'Processor', value: 'Intel Core i5-1335U (10 Cores)' },
      { name: 'RAM', value: '16GB DDR4-3200 (Upgradable)', highlight: true },
      { name: 'Storage', value: '512GB NVMe M.2 SSD' },
      { name: 'Display', value: '15.6" FHD IPS with Micro-Edge' },
      { name: 'Special Feature', value: 'Full dedicated numeric keypad' },
    ],
    pros: [
      'Comfortable full-size keyboard with numpad for spreadsheet / financial modeling',
      'Affordable 16GB configuration well below $650 / ₹55,000',
      'Trusted HP service network across tier-1 and tier-2 cities'
    ],
    cons: [
      'Screen brightness is 250 nits (best suited indoors)',
      'Plastic lower deck'
    ],
    bestFor: ['Accounting / Excel Power Users', 'General Office Work', 'School & College'],
    notIdealFor: ['Outdoor work under bright sun', 'Graphic Designers needing 100% sRGB'],
    inStock: true,
    shippingDays: 2,
    warrantyYears: 1,
    benchmarks: {
      dataProcessing: 82,
      batteryPortability: 74,
      buildQuality: 80,
      gamingGraphics: 40,
      valueForMoney: 91,
    },
    ecosystem: ['Windows', 'Cross-platform'],
    verifiedReviews: [
      {
        author: 'Suresh N.',
        sentiment: 'positive',
        text: 'Great value for home office and Excel work. 16GB RAM handles 30 open Chrome tabs and Zoom without slowing down.',
        verifiedPurchase: true,
        date: '2 months ago'
      }
    ]
  },

  // ==================== AUDIO / HEADPHONES ====================
  {
    id: 'audio-sony-wh1000xm5',
    name: 'Sony WH-1000XM5 Wireless ANC Headphones',
    brand: 'Sony',
    category: 'audio',
    priceUSD: 348,
    originalPriceUSD: 399,
    rating: 4.8,
    reviewCount: 8900,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    tagline: 'The gold standard in active noise cancellation, LDAC Hi-Res audio, and 8-mic beamforming.',
    description: 'Dual-processor V1 + QN1 noise cancelling system with 8 microphones, 30-hour battery life with ANC on, multipoint Bluetooth 5.2, and ultra-comfortable featherweight soft-fit leather.',
    specs: {
      anc: 'Industry Leading Auto NC Optimizer (8 Microphones + 2 Processors)',
      batteryHours: 30, // With ANC
      codecs: 'LDAC, AAC, SBC (Hi-Res Audio Wireless)',
      bluetooth: '5.2 with Multipoint (connect 2 devices simultaneously)',
      weightGrams: 250,
      fastCharging: '3 min charge = 3 hours playback',
      driverSize: '30mm carbon fiber composite dome',
    },
    specList: [
      { name: 'Noise Cancellation', value: 'Auto NC Optimizer (Industry Benchmark)', highlight: true },
      { name: 'Battery Life', value: '30 Hours (ANC On) / 40 Hours (ANC Off)', highlight: true },
      { name: 'Audio Codecs', value: 'LDAC (990kbps Hi-Res), AAC, SBC' },
      { name: 'Multipoint', value: 'Yes (Switch smoothly between Laptop & Phone)' },
      { name: 'Weight', value: '250g Ultra-light comfort fit' },
    ],
    pros: [
      'Unrivaled low-frequency plane engine and coffee shop chatter cancellation',
      'Crystal-clear voice calls with AI noise reduction algorithm',
      'Supremely comfortable for 10+ hour continuous international flights',
      'Wear detection sensor pauses music automatically when removed'
    ],
    cons: [
      'Earcups fold flat but do not fold inward into a ball like older XM4',
      'Premium price point'
    ],
    bestFor: ['Frequent Flyers & Commuters', 'Open Office Workers', 'Audiophiles wanting Wireless Hi-Res'],
    notIdealFor: ['Intense gym workouts / heavy sweat (no IPX rating)'],
    inStock: true,
    shippingDays: 1,
    warrantyYears: 1,
    benchmarks: {
      noiseCancellation: 99,
      soundQuality: 96,
      comfortBattery: 97,
      valueForMoney: 89,
    },
    ecosystem: ['Cross-platform', 'Apple', 'Android', 'Windows'],
    verifiedReviews: [
      {
        author: 'Elena R., Remote Nomad',
        sentiment: 'positive',
        text: 'Traveled 30 hours across continents — completely blocked the jet engine roar. The multipoint pairing between MacBook and iPhone is flawless.',
        verifiedPurchase: true,
        date: '1 month ago'
      }
    ]
  },
  {
    id: 'audio-sony-whch720n',
    name: 'Sony WH-CH720N Noise Canceling Headphones',
    brand: 'Sony',
    category: 'audio',
    priceUSD: 128, // ~ ₹10,880
    originalPriceUSD: 149,
    rating: 4.5,
    reviewCount: 3100,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
    tagline: 'Flagship V1 noise-cancelling processor at an accessible mid-range price.',
    description: 'Lightest Sony wireless noise canceling headband at just 192g with Integrated Processor V1, up to 35-hour battery life, and multipoint connection.',
    specs: {
      anc: 'Dual Noise Sensor with Integrated Processor V1',
      batteryHours: 35,
      codecs: 'AAC, SBC, DSEE Audio Upscaling',
      bluetooth: '5.2 Multipoint',
      weightGrams: 192,
      fastCharging: '3 min charge = 60 min playback',
    },
    specList: [
      { name: 'Processor', value: 'Sony V1 Processor (from 1000XM5)', highlight: true },
      { name: 'Battery Life', value: '35 Hours with ANC on', highlight: true },
      { name: 'Weight', value: '192g (Ultra lightweight, no ear fatigue)', highlight: true },
      { name: 'Connectivity', value: 'Bluetooth 5.2 Multipoint + 3.5mm Aux' },
    ],
    pros: [
      'Incredible value: delivers 85% of XM5 noise cancellation for less than half the price',
      'Weighs only 192g, virtually disappearing on the head during long study sessions',
      'Massive 35-hour battery life'
    ],
    cons: [
      'No LDAC codec (limited to AAC / SBC)',
      'Plastic headband finish rather than metal/premium leather'
    ],
    bestFor: ['Students & Commuters on a Budget', 'Long Study & Coding Sessions', 'Work From Home Calls'],
    notIdealFor: ['Extreme luxury seekers wanting premium metal builds'],
    inStock: true,
    shippingDays: 2,
    warrantyYears: 1,
    benchmarks: {
      noiseCancellation: 86,
      soundQuality: 88,
      comfortBattery: 95,
      valueForMoney: 98,
    },
    ecosystem: ['Cross-platform', 'Apple', 'Android', 'Windows'],
    verifiedReviews: [
      {
        author: 'Arjun P.',
        sentiment: 'positive',
        text: 'For under $150 / ₹12k, you get the exact same noise cancelling chip as the XM5. Extremely light on the ears!',
        verifiedPurchase: true,
        date: '3 weeks ago'
      }
    ]
  },
  {
    id: 'audio-anker-soundcore-space-q45',
    name: 'Anker Soundcore Space Q45 ANC Headphones',
    brand: 'Anker',
    category: 'audio',
    priceUSD: 99, // ~ ₹8,400
    originalPriceUSD: 149,
    rating: 4.6,
    reviewCount: 4700,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80',
    tagline: '50-hour ultra-long battery life with adaptive 3-stage active noise cancelling and LDAC.',
    description: 'Upgraded noise cancelling system reduces noise by up to 98%, 50 hours of playback with ANC, LDAC Hi-Res wireless audio, and companion customizable EQ app.',
    specs: {
      anc: 'Adaptive Active Noise Cancelling (Reduces noise up to 98%)',
      batteryHours: 50,
      codecs: 'LDAC, AAC, SBC (Hi-Res Wireless Certified)',
      bluetooth: '5.3 Multipoint',
      weightGrams: 292,
      fastCharging: '5 min charge = 4 hours playback',
    },
    specList: [
      { name: 'Battery Life', value: '50 Hours (ANC on) / 65 Hours (ANC off)', highlight: true },
      { name: 'Price to Value', value: 'Under $100 / ₹8,500 with LDAC', highlight: true },
      { name: 'Hi-Res Wireless', value: 'LDAC Certified 3x data transmission' },
      { name: 'App Support', value: 'Custom 8-band EQ & HearID sound profile' },
    ],
    pros: [
      'Phenomenal 50-hour ANC battery life — charge once every 2-3 weeks',
      'LDAC Hi-Res support rarely seen under $100',
      'Solid hard-shell travel case included in box'
    ],
    cons: [
      'Microphone quality is average in windy outdoor conditions',
      'Slightly heavier clamping force on larger head sizes'
    ],
    bestFor: ['Budget-conscious travelers', 'Commuters wanting monster battery', 'Podcast & Bass lovers'],
    notIdealFor: ['Professional broadcast mic use'],
    inStock: true,
    shippingDays: 2,
    warrantyYears: 1.5,
    benchmarks: {
      noiseCancellation: 88,
      soundQuality: 87,
      comfortBattery: 96,
      valueForMoney: 99,
    },
    ecosystem: ['Cross-platform', 'Android', 'Apple', 'Windows'],
    verifiedReviews: [
      {
        author: 'Liam C.',
        sentiment: 'positive',
        text: 'The battery simply does not die. I used it through a 2-week European vacation without charging once.',
        verifiedPurchase: true,
        date: '2 months ago'
      }
    ]
  },
  {
    id: 'audio-bose-qc-ultra',
    name: 'Bose QuietComfort Ultra Headphones',
    brand: 'Bose',
    category: 'audio',
    priceUSD: 379,
    originalPriceUSD: 429,
    rating: 4.7,
    reviewCount: 4200,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    tagline: 'World-class noise cancellation with breakthrough Bose Immersive Audio spatialization.',
    description: 'CustomTune technology personalizes audio to your ear canal shape. Premium plush earcups, Snapdragon Sound aptX Adaptive, and Custom Quiet/Aware modes.',
    specs: {
      anc: 'CustomTune Auto-calibrating Active Noise Cancelling',
      batteryHours: 24,
      codecs: 'aptX Adaptive, AAC, SBC, Snapdragon Sound',
      bluetooth: '5.3 Multipoint',
      weightGrams: 252,
      fastCharging: '15 min charge = 2.5 hours playback',
    },
    specList: [
      { name: 'Spatial Audio', value: 'Bose Immersive Audio (Head Tracking)', highlight: true },
      { name: 'Comfort', value: 'Plush protein leather & zero clamping fatigue', highlight: true },
      { name: 'Noise Cancellation', value: 'CustomTune acoustic personalized ANC' },
      { name: 'Folding Mechanism', value: 'Folds compactly into travel case' },
    ],
    pros: [
      'Unequalled physical comfort and pillowy ear cushions',
      'Exceptional human speech and high-frequency noise blocking',
      'Folds flat and inward into a very compact carrying case'
    ],
    cons: [
      '24-hour battery is lower than Sony XM5 (30h) or Anker (50h)',
      'Immersive Audio mode reduces battery life to 18 hours'
    ],
    bestFor: ['Business Class Travelers', 'Sensory sensitive users needing softest fit', 'Classical & Cinematic music'],
    notIdealFor: ['Budget travelers under $250'],
    inStock: true,
    shippingDays: 1,
    warrantyYears: 1,
    benchmarks: {
      noiseCancellation: 99,
      soundQuality: 95,
      comfortBattery: 98,
      valueForMoney: 86,
    },
    ecosystem: ['Cross-platform', 'Apple', 'Android'],
    verifiedReviews: [
      {
        author: 'Jessica H., Consultant',
        sentiment: 'positive',
        text: 'The most comfortable headphones I have ever put on. I forget I am wearing them after 5 minutes.',
        verifiedPurchase: true,
        date: '3 weeks ago'
      }
    ]
  },

  // ==================== SMARTPHONES ====================
  {
    id: 'phone-google-pixel-8a',
    name: 'Google Pixel 8a 5G (128GB)',
    brand: 'Google',
    category: 'smartphones',
    priceUSD: 449, // ~ ₹38,000
    originalPriceUSD: 499,
    rating: 4.7,
    reviewCount: 3800,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
    tagline: 'Flagship-grade computational camera and 7 full years of Android OS updates.',
    description: 'Powered by Google Tensor G3 chip, 64MP dual rear camera system with Best Take & Magic Editor, vibrant 120Hz Actua OLED display, and IP67 water resistance.',
    specs: {
      soc: 'Google Tensor G3 (Titan M2 security)',
      ram: 8,
      storage: 128,
      camera: '64MP Main (OIS) + 13MP Ultra-wide, 13MP Selfie',
      display: '6.1" Actua OLED 120Hz, 2000 nits peak',
      battery: '4492 mAh (24+ hours adaptive battery)',
      updates: '7 Years of OS, Security & Feature Drops (until 2031)',
      ipRating: 'IP67 Water & Dust Resistant',
    },
    specList: [
      { name: 'Camera System', value: '64MP OIS + Best Take & Real Tone', highlight: true },
      { name: 'Software Support', value: '7 Years of Guaranteed OS Updates', highlight: true },
      { name: 'Display', value: '6.1" 120Hz Actua OLED (Super Bright 2000 nits)' },
      { name: 'Clean OS', value: 'Stock Google Android with Zero Bloatware', highlight: true },
    ],
    pros: [
      'Unrivaled point-and-shoot camera quality, low light Night Sight, and skin tone accuracy',
      'Clean pure Android software with 7 years of software and security updates',
      'Compact 6.1-inch form factor that easily fits one-handed'
    ],
    cons: [
      'Charging speed capped at 18W (takes ~80 minutes for full charge)',
      'Tensor G3 warms up slightly during heavy 3D gaming (Genshin Impact)'
    ],
    bestFor: ['Mobile Photographers', 'Users wanting compact size & 7-year longevity', 'Stock Android Purists'],
    notIdealFor: ['Competitive Mobile Gamers wanting 120FPS ultra settings'],
    inStock: true,
    shippingDays: 1,
    warrantyYears: 1,
    benchmarks: {
      cameraPhotography: 98,
      softwareExperience: 98,
      batteryCharging: 76,
      gamingPerformance: 78,
      valueForMoney: 97,
    },
    ecosystem: ['Android', 'Google'],
    verifiedReviews: [
      {
        author: 'Siddharth M.',
        sentiment: 'positive',
        text: 'The camera takes photos that look better than $1000 flagships. Zero ads, zero spam apps, and 7 years of updates makes this the best phone under $500.',
        verifiedPurchase: true,
        date: '1 month ago'
      }
    ]
  },
  {
    id: 'phone-oneplus-12r',
    name: 'OnePlus 12R 5G (16GB RAM / 256GB)',
    brand: 'OnePlus',
    category: 'smartphones',
    priceUSD: 499, // ~ ₹42,400
    originalPriceUSD: 599,
    rating: 4.6,
    reviewCount: 2900,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
    tagline: 'Snapdragon 8 Gen 2 powerhouse with 100W SUPERVOOC charging and 5500mAh battery.',
    description: 'Flagship-grade performance featuring Qualcomm Snapdragon 8 Gen 2, 1.5K 120Hz 4500-nit ProXDR display, huge 5500mAh dual-cell battery with 100W wired charger included.',
    specs: {
      soc: 'Qualcomm Snapdragon 8 Gen 2 (4nm Flagship)',
      ram: 16,
      storage: 256,
      camera: '50MP Sony IMX890 (OIS) + 8MP Ultra-wide + 2MP Macro',
      display: '6.78" 1.5K AMOLED 1-120Hz LTPO 4.0 (4500 nits peak)',
      battery: '5500 mAh (100W SuperVOOC: 1-100% in 26 minutes)',
      updates: '3 Years OS + 4 Years Security Updates',
      cooling: '9140mm² Dual Cryo-velocity VC Cooling',
    },
    specList: [
      { name: 'Processor', value: 'Snapdragon 8 Gen 2 Flagship SoC', highlight: true },
      { name: 'Fast Charging', value: '100W SuperVOOC (Full charge in 26 mins)', highlight: true },
      { name: 'Battery Capacity', value: '5500 mAh (Biggest in class)', highlight: true },
      { name: 'Memory', value: '16GB LPDDR5X + 256GB UFS 3.1' },
      { name: 'Display', value: '6.78" 1.5K 120Hz LTPO AMOLED 4500 nits' },
    ],
    pros: [
      'Top-tier flagship gaming performance and thermal cooling',
      'Insane charging speed: 0 to 100% in 26 minutes with charger included in box',
      'Huge 5500mAh battery lasts 1.5 to 2 days of moderate use',
      '16GB RAM handles 30 apps in memory without reloads'
    ],
    cons: [
      'Secondary 8MP ultra-wide and 2MP macro cameras are basic',
      'No wireless charging'
    ],
    bestFor: ['Power Users & Mobile Gamers (BGMI, COD, Genshin)', 'Users who hate slow charging', 'Heavy Multitaskers'],
    notIdealFor: ['Ultra-compact phone seekers', 'Telephoto zoom camera specialists'],
    inStock: true,
    shippingDays: 2,
    warrantyYears: 1,
    benchmarks: {
      cameraPhotography: 84,
      softwareExperience: 89,
      batteryCharging: 99,
      gamingPerformance: 97,
      valueForMoney: 96,
    },
    ecosystem: ['Android'],
    verifiedReviews: [
      {
        author: 'Karan B., Mobile Gamer',
        sentiment: 'positive',
        text: 'Stays ice cold during 2-hour gaming sessions. Charging from 10% to 80% while having breakfast is life-changing.',
        verifiedPurchase: true,
        date: '2 weeks ago'
      }
    ]
  },
  {
    id: 'phone-samsung-galaxy-s24',
    name: 'Samsung Galaxy S24 5G (8GB / 256GB)',
    brand: 'Samsung',
    category: 'smartphones',
    priceUSD: 799,
    originalPriceUSD: 859,
    rating: 4.7,
    reviewCount: 4500,
    image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=800&q=80',
    tagline: 'Premium compact flagship with Galaxy AI, 3x optical telephoto lens, and 7 years of OS support.',
    description: 'Dynamic AMOLED 2X 120Hz display with symmetrical slim bezels, armor aluminum frame, versatile triple camera with 3x optical zoom, and integrated Galaxy AI suite.',
    specs: {
      soc: 'Snapdragon 8 Gen 3 for Galaxy (or Exynos 2400)',
      ram: 8,
      storage: 256,
      camera: '50MP (OIS) + 12MP Ultra-wide + 10MP Telephoto (3x Optical Zoom)',
      display: '6.2" Dynamic AMOLED 2X 1-120Hz (2600 nits)',
      battery: '4000 mAh with 25W wired + 15W wireless charging',
      updates: '7 Years of Android OS & Security Updates',
      ipRating: 'IP68 Water & Dust Resistant',
    },
    specList: [
      { name: 'Camera', value: 'Triple Camera with Dedicated 3x Optical Zoom', highlight: true },
      { name: 'Galaxy AI', value: 'Live Call Translate, Circle to Search, Note Assist', highlight: true },
      { name: 'Form Factor', value: 'Ultra-compact 6.2" and 167g light' },
      { name: 'Support', value: '7 Years of OS & Security Updates' },
    ],
    pros: [
      'Dedicated 3x optical telephoto lens brings sharp portraits and zoom shots',
      'Ultra-compact ergonomic design with high build quality and IP68 rating',
      'Full Samsung ecosystem features (SmartThings, DeX desktop mode, Galaxy Buds auto-switch)'
    ],
    cons: [
      '25W charging speed is slower than Chinese competitors',
      '4000mAh battery is adequate for 1 day, but not 2 days'
    ],
    bestFor: ['Users wanting a versatile compact flagship', 'Samsung Galaxy ecosystem owners', 'Frequent portrait & zoom photographers'],
    notIdealFor: ['Users demanding 2-day battery life'],
    inStock: true,
    shippingDays: 1,
    warrantyYears: 1,
    benchmarks: {
      cameraPhotography: 94,
      softwareExperience: 94,
      batteryCharging: 80,
      gamingPerformance: 92,
      valueForMoney: 88,
    },
    ecosystem: ['Android', 'Samsung'],
    verifiedReviews: [
      {
        author: 'Amanda G.',
        sentiment: 'positive',
        text: 'The 3x zoom camera is fantastic for concerts and kids sports. Circle to Search is something I now use 20 times a day.',
        verifiedPurchase: true,
        date: '1 month ago'
      }
    ]
  },

  // ==================== MONITORS ====================
  {
    id: 'monitor-lg-27up850n',
    name: 'LG UltraFine 27" 4K UHD IPS Monitor (27UP850N-W)',
    brand: 'LG',
    category: 'monitors',
    priceUSD: 349, // ~ ₹29,600
    originalPriceUSD: 449,
    rating: 4.7,
    reviewCount: 2600,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
    tagline: 'Razor-sharp 4K resolution with 90W USB-C single cable docking for Mac & Windows laptops.',
    description: '27-inch 3840x2160 IPS panel with DCI-P3 95% color gamut, VESA DisplayHDR 400, AMD FreeSync, ergonomic height/tilt/pivot stand, and 90W USB-C Power Delivery.',
    specs: {
      resolution: '4K UHD (3840 x 2160) at 60Hz',
      panelType: 'IPS Panel, 95% DCI-P3, HDR400',
      usbC_PD: '90W Power Delivery (Charges laptop via 1 cable)',
      ergonomics: 'Height Adjustable, Tilt, 90-degree Portrait Pivot',
      ports: '1x USB-C (90W PD/DP/Data), 2x HDMI 2.0, 1x DisplayPort 1.4, 2x USB-A 3.0, 3.5mm Jack',
      speakers: 'Stereo 5W x 2 with MaxxAudio',
    },
    specList: [
      { name: 'Resolution', value: '4K UHD (3840x2160) — 163 PPI Razor Sharp', highlight: true },
      { name: 'USB-C Single Cable', value: '90W Power Delivery + Video + USB Hub', highlight: true },
      { name: 'Color Accuracy', value: '95% DCI-P3 & VESA DisplayHDR 400', highlight: true },
      { name: 'Ergonomic Stand', value: 'Full Height, Tilt, and Vertical 90° Pivot' },
    ],
    pros: [
      'Single USB-C cable powers MacBook/ThinkPad while streaming 4K video and connecting USB mouse/keyboard',
      'Text clarity for coding and reading documentation is immaculate at 163 PPI',
      'Full 90-degree vertical pivot mode ideal for coding long files or reading PDF documentation',
      'Accurate factory calibrated color for photo/video editing'
    ],
    cons: [
      'Refresh rate is 60Hz (not suited for competitive esports gaming)',
      'HDR400 is entry-level HDR (good brightness, but not true OLED local dimming)'
    ],
    bestFor: ['Software Developers & Programmers', 'MacBook & Laptop Docking setups', 'Graphic Designers & Content Creators'],
    notIdealFor: ['Competitive FPS Gamers needing 144Hz+'],
    inStock: true,
    shippingDays: 2,
    warrantyYears: 3,
    benchmarks: {
      textClarityCoding: 98,
      colorAccuracy: 93,
      dockingConvenience: 97,
      gamingSpeed: 60,
      valueForMoney: 95,
    },
    ecosystem: ['Apple', 'Windows', 'Cross-platform'],
    verifiedReviews: [
      {
        author: 'Nikhil R., Staff Engineer',
        sentiment: 'positive',
        text: 'The best monitor for MacBook Pro users under $400 / ₹30k. Plug in one USB-C cable and you get 90W charge, display, and keyboard hub. Text is razor crisp.',
        verifiedPurchase: true,
        date: '3 weeks ago'
      }
    ]
  },
  {
    id: 'monitor-asus-tuf-vg27aq',
    name: 'ASUS TUF Gaming 27" 2K 165Hz IPS (VG27AQ)',
    brand: 'Asus',
    category: 'monitors',
    priceUSD: 259, // ~ ₹22,000
    originalPriceUSD: 309,
    rating: 4.6,
    reviewCount: 5400,
    image: 'https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=800&q=80',
    tagline: 'High-speed 165Hz 1ms 1440p gaming IPS monitor with G-SYNC Compatible and ELMB Sync.',
    description: 'WQHD (2560x1440) fast IPS gaming monitor with 165Hz refresh rate, 1ms response time, ASUS Extreme Low Motion Blur Sync, and HDR10.',
    specs: {
      resolution: '2K QHD (2560 x 1440) at 165Hz',
      panelType: 'Fast IPS, 99% sRGB, HDR10',
      sync: 'NVIDIA G-SYNC Compatible & AMD FreeSync Premium',
      response: '1ms (MPRT) with ELMB Sync',
      ports: '2x HDMI 2.0, 1x DisplayPort 1.2, 3.5mm Headphone Jack',
      ergonomics: 'Height, Tilt, Swivel, Pivot Stand',
    },
    specList: [
      { name: 'Refresh Rate', value: '165Hz Overclocked / 144Hz Native', highlight: true },
      { name: 'Resolution', value: '2560x1440 WQHD (Sweet spot for PC Gaming)' },
      { name: 'Sync Tech', value: 'NVIDIA G-SYNC Compatible + ELMB Sync', highlight: true },
      { name: 'Response Time', value: '1ms Extreme Low Motion Blur' },
    ],
    pros: [
      'Buttery smooth 165Hz frame rate with zero screen tearing',
      '1440p resolution provides 77% more screen space than 1080p without melting your graphics card',
      'Full ergonomic stand with height adjustment and swivel'
    ],
    cons: [
      'No USB-C Power Delivery port for charging laptops',
      'Speakers are low volume (external audio recommended)'
    ],
    bestFor: ['PC Gamers (FPS, RPG, Racing)', 'Dual Setup Office & Gaming', 'High-frame rate enthusiasts'],
    notIdealFor: ['Single-cable MacBook dock setups needing 90W charging'],
    inStock: true,
    shippingDays: 2,
    warrantyYears: 3,
    benchmarks: {
      textClarityCoding: 85,
      colorAccuracy: 88,
      dockingConvenience: 60,
      gamingSpeed: 98,
      valueForMoney: 94,
    },
    ecosystem: ['Windows', 'Cross-platform'],
    verifiedReviews: [
      {
        author: 'Alex B.',
        sentiment: 'positive',
        text: 'The sweet spot for gaming and productivity. 1440p at 165Hz is night and day compared to old 60Hz 1080p panels.',
        verifiedPurchase: true,
        date: '2 months ago'
      }
    ]
  },

  // ==================== KEYBOARDS ====================
  {
    id: 'kb-keychron-k2-pro',
    name: 'Keychron K2 Pro Wireless Mechanical Keyboard (QMK/VIA)',
    brand: 'Keychron',
    category: 'keyboards',
    priceUSD: 89, // ~ ₹7,500
    originalPriceUSD: 109,
    rating: 4.8,
    reviewCount: 3200,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    tagline: 'Customizable 75% hot-swappable mechanical keyboard with native Mac/Windows layouts and Bluetooth 5.1.',
    description: 'Fully programmable with QMK/VIA key remapping. Features sound-absorbing acoustic foam, pre-lubed Keychron K Pro switches, hot-swappable PCB sockets, OSA profile double-shot PBT keycaps, and 4000mAh battery.',
    specs: {
      layout: '75% Compact (84 keys with dedicated function row & arrow keys)',
      connectivity: 'Bluetooth 5.1 (Up to 3 devices) + USB-C Wired Mode',
      switches: 'Hot-swappable (Keychron K Pro Red / Brown / Blue)',
      keycaps: 'Double-shot PBT (OSA Profile, non-shine, durable)',
      compatibility: 'Mac OS (default keycaps installed) & Windows (extra keycaps included)',
      batteryHours: 'Up to 300 hours (Backlight off) / 4000 mAh',
      programmability: 'QMK & VIA open-source remap software',
    },
    specList: [
      { name: 'Hot-Swappable', value: 'Yes (Swap switches without soldering)', highlight: true },
      { name: 'OS Switch', value: 'Physical toggle for Mac & Windows layouts', highlight: true },
      { name: 'Keycaps', value: 'Double-shot PBT (Never wears down or gets oily)', highlight: true },
      { name: 'Connectivity', value: 'Bluetooth 5.1 (3 devices) + USB-C Cable' },
      { name: 'Battery', value: '4000 mAh (300 hours with RGB off)' },
    ],
    pros: [
      'Incredible typing sound and feel with internal silicone pad & acoustic dampening foam',
      'True hot-swappable sockets support any 3-pin or 5-pin Cherry/Gateron/Kailh switch',
      'Seamless physical switch toggle between Mac media keys and Windows layout',
      'VIA web-based tool lets you remap any key or create macros without downloading bloatware apps'
    ],
    cons: [
      'Thicker profile benefits from an ergonomic wrist rest during long typing sessions',
      'Non-shine-through keycap legends in dark rooms (RGB shines around keycaps, not through letters)'
    ],
    bestFor: ['Programmers & Coders', 'Mac & Windows Dual-OS Users', 'Mechanical Keyboard Enthusiasts', 'Writers'],
    notIdealFor: ['Users wanting ultra-slim membrane laptop feel'],
    inStock: true,
    shippingDays: 2,
    warrantyYears: 1,
    benchmarks: {
      typingAcoustics: 96,
      customizability: 99,
      batteryWireless: 94,
      buildQuality: 95,
      valueForMoney: 98,
    },
    ecosystem: ['Apple', 'Windows', 'Cross-platform', 'Linux'],
    verifiedReviews: [
      {
        author: 'Devendra K., Backend Dev',
        sentiment: 'positive',
        text: 'The best mechanical keyboard for Mac developers under ₹8,000. Brown switches feel tactile and satisfying without being obnoxious on Zoom calls.',
        verifiedPurchase: true,
        date: '1 month ago'
      }
    ]
  },
  {
    id: 'kb-logitech-mx-keys-s',
    name: 'Logitech MX Keys S Wireless Illuminated Keyboard',
    brand: 'Logitech',
    category: 'keyboards',
    priceUSD: 109,
    originalPriceUSD: 129,
    rating: 4.7,
    reviewCount: 6800,
    image: 'https://images.unsplash.com/photo-1595044426077-d36d9236d54a?auto=format&fit=crop&w=800&q=80',
    tagline: 'Sleek low-profile silent scissor switches with smart proximity illumination and multi-computer Flow.',
    description: 'Crafted for productivity with spherically dished keys shaped for your fingertips, smart proximity backlighting that detects hands approaching, Logi Options+ Smart Actions, and USB-C fast recharging.',
    specs: {
      layout: 'Full-size with numeric keypad',
      switchType: 'PerfectStroke Low-Profile Scissor Keys (Ultra Silent)',
      connectivity: 'Bluetooth Low Energy + Logi Bolt USB Receiver (3 devices)',
      backlight: 'Smart Proximity Sensing Auto-Backlight',
      battery: '10 Days with backlight / Up to 5 months with backlight off',
      multiDevice: 'Logitech Flow cross-computer cursor and clipboard sharing',
    },
    specList: [
      { name: 'Switch Type', value: 'PerfectStroke Low-Profile Silent Keys', highlight: true },
      { name: 'Smart Illumination', value: 'Backlight lights up as your hands approach', highlight: true },
      { name: 'Logitech Flow', value: 'Copy paste files between Mac & Windows seamlessly', highlight: true },
      { name: 'Rechargeable', value: 'USB-C quick charge (5 months with backlighting off)' },
    ],
    pros: [
      'Whisper-quiet typing won’t disturb coworkers or microphone',
      'Ultra-thin ergonomic profile requires zero wrist rest',
      'Logitech Flow lets you copy text on a MacBook and paste it straight onto a Windows PC'
    ],
    cons: [
      'Not a mechanical keyboard; keys cannot be customized or swapped',
      'Full size takes more desk footprint than 75% keyboards'
    ],
    bestFor: ['Office Professionals & Accountants', 'Users prioritizing whisper silence and low profile', 'Multi-computer power users'],
    notIdealFor: ['Mechanical switch purists'],
    inStock: true,
    shippingDays: 1,
    warrantyYears: 2,
    benchmarks: {
      typingAcoustics: 92,
      customizability: 80,
      batteryWireless: 93,
      buildQuality: 94,
      valueForMoney: 89,
    },
    ecosystem: ['Cross-platform', 'Apple', 'Windows'],
    verifiedReviews: [
      {
        author: 'Rachel S.',
        sentiment: 'positive',
        text: 'Moving between my work Windows laptop and personal Mac mini with a single tap on the 1-2-3 keys is seamless.',
        verifiedPurchase: true,
        date: '2 weeks ago'
      }
    ]
  },

  // ==================== SMARTWATCHES ====================
  {
    id: 'watch-apple-series-9',
    name: 'Apple Watch Series 9 GPS (45mm)',
    brand: 'Apple',
    category: 'smartwatches',
    priceUSD: 399,
    originalPriceUSD: 429,
    rating: 4.8,
    reviewCount: 5200,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
    tagline: 'S9 SiP chip with Double Tap gesture, brighter 2000-nit display, and advanced ECG & health sensors.',
    description: 'Always-On Retina display up to 2000 nits, revolutionary Double Tap gesture to answer calls with one hand, on-device Siri processing, ECG, blood oxygen, temperature sensing, and crash detection.',
    specs: {
      chip: 'Apple S9 SiP (64-bit dual-core processor with 4-core Neural Engine)',
      display: 'Always-On Retina LTPO OLED, up to 2000 nits (down to 1 nit in dark)',
      batteryHours: 18,
      waterResistance: '50m Swimproof (WR50)',
      healthSensors: 'ECG, Blood Oxygen, Temperature sensing, Heart Rate, Fall & Crash Detection',
      compatibility: 'Requires iPhone with iOS 17 or later',
    },
    specList: [
      { name: 'Double Tap Gesture', value: 'Pinch thumb and index finger to control watch', highlight: true },
      { name: 'Display Brightness', value: '2000 nits sunlight readable down to 1 nit' },
      { name: 'Health & Safety', value: 'ECG, Sleep Stages, Cycle Tracking, Crash Detection', highlight: true },
      { name: 'Ecosystem', value: 'Unrivaled integration with iPhone and Apple Health', highlight: true },
    ],
    pros: [
      'Unmatched app ecosystem, haptic engine, and iPhone synchronization',
      'Double Tap gesture makes one-handed usage effortless when carrying bags',
      'Clinically validated heart health sensors and precise sleep staging'
    ],
    cons: [
      'Only compatible with iPhones (cannot be used with Android devices)',
      '18-hour battery requires daily charging'
    ],
    bestFor: ['iPhone Users wanting the best health & smartwatch experience'],
    notIdealFor: ['Android phone users', 'Multi-day marathon backcountry hikers needing 7+ days battery'],
    inStock: true,
    shippingDays: 1,
    warrantyYears: 1,
    benchmarks: {
      smartFeatures: 99,
      fitnessAccuracy: 95,
      batteryLife: 65,
      buildQuality: 98,
      valueForMoney: 88,
    },
    ecosystem: ['Apple'],
    verifiedReviews: [
      {
        author: 'Chris W.',
        sentiment: 'positive',
        text: 'The double tap feature is so useful when holding groceries or walking the dog. Health tracking is unmatched on iOS.',
        verifiedPurchase: true,
        date: '1 month ago'
      }
    ]
  },
  {
    id: 'watch-garmin-forerunner-265',
    name: 'Garmin Forerunner 265 GPS Running Smartwatch',
    brand: 'Garmin',
    category: 'smartwatches',
    priceUSD: 449,
    originalPriceUSD: 449,
    rating: 4.9,
    reviewCount: 1800,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    tagline: 'Vibrant AMOLED touchscreen with 13-day battery life and training readiness metrics.',
    description: 'Brilliant 1.3" AMOLED display, multi-band dual-frequency GPS for pinpoint pace and distance accuracy, Training Readiness score, morning report, wrist-based running dynamics, and onboard music storage.',
    specs: {
      batteryDays: 13, // in smartwatch mode, 20 hrs GPS
      display: '1.3" AMOLED Touchscreen with Corning Gorilla Glass 3',
      gps: 'Multi-Band GNSS (GPS, GLONASS, Galileo with SatIQ)',
      metrics: 'Training Readiness, HRV Status, VO2 Max, Recovery Time, Body Battery',
      compatibility: 'iPhone & Android (Full Garmin Connect app)',
    },
    specList: [
      { name: 'Battery Longevity', value: 'Up to 13 Days on a single charge', highlight: true },
      { name: 'GPS Accuracy', value: 'Multi-band Dual-Frequency GNSS (Best in class)', highlight: true },
      { name: 'Training Analytics', value: 'Training Readiness & HRV Status metrics', highlight: true },
      { name: 'Compatibility', value: 'Works identically on Android and iOS' },
    ],
    pros: [
      'Monumental 13-day battery life means you never worry about overnight charging',
      'World-class GPS tracking under dense tree canopies and city skyscrapers',
      'In-depth athletic recovery and training strain analytics'
    ],
    cons: [
      'Fewer lifestyle smartwatch apps than Apple Watch or WearOS',
      'No speaker for making phone calls directly on the wrist'
    ],
    bestFor: ['Runners, Triathletes & Fitness enthusiasts', 'Users who hate charging their watch every day', 'Android & iPhone users alike'],
    notIdealFor: ['Users wanting a wrist phone to reply with full keyboard'],
    inStock: true,
    shippingDays: 2,
    warrantyYears: 1,
    benchmarks: {
      smartFeatures: 80,
      fitnessAccuracy: 100,
      batteryLife: 99,
      buildQuality: 95,
      valueForMoney: 92,
    },
    ecosystem: ['Cross-platform', 'Android', 'Apple'],
    verifiedReviews: [
      {
        author: 'Marathoner Dan',
        sentiment: 'positive',
        text: 'Trained for the Boston Marathon with this. The battery lasts almost two weeks and GPS tracks within 2 meters on city streets.',
        verifiedPurchase: true,
        date: '2 months ago'
      }
    ]
  }
];
