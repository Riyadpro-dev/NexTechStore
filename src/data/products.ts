import { Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-mbp-m4',
    name: 'MacBook Pro 16" (M4 Max)',
    brand: 'Apple',
    category: 'laptops',
    price: 3499,
    originalPrice: 3899,
    rating: 4.9,
    reviewCount: 412,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'The ultimate powerhouse for creative pros and software engineers. Powered by Apple M4 Max with a 16-core CPU and 40-core GPU, Liquid Retina XDR display with nano-texture option, and up to 22 hours of battery life.',
    shortTagline: 'Unprecedented speed with M4 Max and Liquid Retina XDR',
    inStock: true,
    stockCount: 14,
    isFeatured: true,
    badge: 'Flagship',
    variants: {
      colors: [
        { id: 'space-black', name: 'Space Black', colorHex: '#2e3033', inStock: true },
        { id: 'silver', name: 'Silver', colorHex: '#e3e4e5', inStock: true },
      ],
      storage: [
        { id: '1tb', name: '36GB RAM / 1TB SSD', priceModifier: 0, inStock: true },
        { id: '2tb', name: '48GB RAM / 2TB SSD', priceModifier: 400, inStock: true },
        { id: '4tb', name: '128GB RAM / 4TB SSD', priceModifier: 1200, inStock: true },
      ],
    },
    specs: [
      { label: 'Processor', value: 'Apple M4 Max (16-core CPU)', highlight: true },
      { label: 'Graphics', value: '40-core GPU with Hardware Ray Tracing', highlight: true },
      { label: 'Unified Memory', value: '36GB up to 128GB Unified Memory' },
      { label: 'Display', value: '16.2" Liquid Retina XDR (3456x2234, 120Hz ProMotion, 1600 nits)', highlight: true },
      { label: 'Battery Life', value: 'Up to 22 Hours Web/Video playback' },
      { label: 'Ports', value: '3x Thunderbolt 5, HDMI 2.1, SDXC Slot, MagSafe 3' },
      { label: 'Weight', value: '2.14 kg (4.71 lbs)' },
      { label: 'OS', value: 'macOS Sequoia' },
    ],
    keyFeatures: [
      'Next-gen M4 Max Architecture with 40-core GPU',
      'Nano-texture anti-reflective XDR screen option',
      'Thunderbolt 5 with up to 120 Gb/s transfer speeds',
      'Studio-quality three-mic array and 6-speaker spatial sound'
    ],
    warranty: '2 Years Official Apple Care & International Warranty',
    releaseYear: 2025,
  },
  {
    id: 'prod-s25-ultra',
    name: 'Samsung Galaxy S25 Ultra 5G',
    brand: 'Samsung',
    category: 'smartphones',
    price: 1299,
    originalPrice: 1419,
    rating: 4.8,
    reviewCount: 328,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Forged in Titanium with built-in S Pen and the cutting-edge Snapdragon 8 Elite chipset. Boasting a revolutionary 200MP Quad-Telephoto camera system with Galaxy AI real-time processing.',
    shortTagline: 'Titanium chassis, 200MP AI camera & built-in S Pen',
    inStock: true,
    stockCount: 22,
    isFeatured: true,
    isFlashDeal: true,
    flashDealEnd: '2026-08-20T23:59:59',
    badge: 'Hot Deal',
    variants: {
      colors: [
        { id: 'titanium-gray', name: 'Titanium Gray', colorHex: '#6b6e70', inStock: true },
        { id: 'titanium-black', name: 'Titanium Black', colorHex: '#1e1e20', inStock: true },
        { id: 'titanium-violet', name: 'Titanium Violet', colorHex: '#483d8b', inStock: true },
      ],
      storage: [
        { id: '256gb', name: '12GB RAM / 256GB', priceModifier: 0, inStock: true },
        { id: '512gb', name: '16GB RAM / 512GB', priceModifier: 150, inStock: true },
        { id: '1tb', name: '16GB RAM / 1TB', priceModifier: 350, inStock: true },
      ],
    },
    specs: [
      { label: 'Processor', value: 'Qualcomm Snapdragon 8 Elite (3nm)', highlight: true },
      { label: 'Display', value: '6.8" Dynamic AMOLED 2X (120Hz LTPO, 2600 nits)', highlight: true },
      { label: 'Rear Cameras', value: '200MP Main + 50MP Periscope (5x) + 50MP Ultra-Wide + 10MP Tele' },
      { label: 'Battery', value: '5000 mAh with 45W Fast Charging' },
      { label: 'Build', value: 'Grade 5 Titanium Frame, Gorilla Armor Glass' },
      { label: 'S Pen', value: 'Integrated Bluetooth S-Pen with Air Actions' },
    ],
    keyFeatures: [
      'Snapdragon 8 Elite flagship compute',
      'Anti-reflective Gorilla Armor Display',
      'Advanced Galaxy AI live translation and photo editing',
      'IP68 Water and Dust Resistance'
    ],
    warranty: '1 Year Samsung Official Warranty + 7 Years OS Updates',
    releaseYear: 2025,
  },
  {
    id: 'prod-iphone-16-pro',
    name: 'iPhone 16 Pro Max',
    brand: 'Apple',
    category: 'smartphones',
    price: 1199,
    originalPrice: 1299,
    rating: 4.9,
    reviewCount: 560,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Featuring a stunning 6.9-inch Super Retina XDR display with thinner borders, dedicated Camera Control button, and the revolutionary A18 Pro chip delivering pro-level graphics and Apple Intelligence.',
    shortTagline: 'A18 Pro chip, Camera Control & 4K 120fps Dolby Vision',
    inStock: true,
    stockCount: 18,
    isFeatured: true,
    badge: 'Bestseller',
    variants: {
      colors: [
        { id: 'desert-titanium', name: 'Desert Titanium', colorHex: '#c7b299', inStock: true },
        { id: 'natural-titanium', name: 'Natural Titanium', colorHex: '#9f9a94', inStock: true },
        { id: 'black-titanium', name: 'Black Titanium', colorHex: '#252627', inStock: true },
        { id: 'white-titanium', name: 'White Titanium', colorHex: '#f2f2f2', inStock: true },
      ],
      storage: [
        { id: '256gb', name: '256GB Storage', priceModifier: 0, inStock: true },
        { id: '512gb', name: '512GB Storage', priceModifier: 200, inStock: true },
        { id: '1tb', name: '1TB Storage', priceModifier: 400, inStock: true },
      ],
    },
    specs: [
      { label: 'Processor', value: 'Apple A18 Pro chip (6-core CPU, 6-core GPU)', highlight: true },
      { label: 'Display', value: '6.9" Super Retina XDR OLED (120Hz ProMotion)', highlight: true },
      { label: 'Camera', value: '48MP Fusion + 48MP Ultra Wide + 12MP 5x Telephoto' },
      { label: 'Video', value: '4K 120 fps Dolby Vision HDR recording' },
      { label: 'Battery', value: 'Up to 33 hours video playback' },
      { label: 'Connectivity', value: 'USB-C (USB 3 up to 10Gb/s), Wi-Fi 7' },
    ],
    keyFeatures: [
      'Tactile Camera Control button for instant shot adjustments',
      'Studio-grade mics with Audio Mix vocal isolation',
      'Apple Intelligence on-device privacy engine',
      'Grade 5 Titanium lightweight aerospace structure'
    ],
    warranty: '1 Year International Apple Warranty',
    releaseYear: 2024,
  },
  {
    id: 'prod-rog-zephyrus',
    name: 'ASUS ROG Zephyrus G16 (2025)',
    brand: 'Asus',
    category: 'laptops',
    price: 2699,
    originalPrice: 2999,
    rating: 4.7,
    reviewCount: 189,
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Precision CNC-machined aluminum chassis packing an Intel Core Ultra 9 processor and NVIDIA GeForce RTX 5080 Laptop GPU with a buttery 2.5K 240Hz ROG Nebula OLED display.',
    shortTagline: 'Ultra-thin gaming beast with 240Hz OLED & RTX 5080',
    inStock: true,
    stockCount: 8,
    isFeatured: true,
    badge: 'Staff Pick',
    variants: {
      colors: [
        { id: 'eclipse-gray', name: 'Eclipse Gray', colorHex: '#404347', inStock: true },
        { id: 'platinum-white', name: 'Platinum White', colorHex: '#e8eaed', inStock: true },
      ],
      storage: [
        { id: '32gb-1tb', name: '32GB LPDDR5X / 1TB NVMe', priceModifier: 0, inStock: true },
        { id: '64gb-2tb', name: '64GB LPDDR5X / 2TB NVMe', priceModifier: 350, inStock: true },
      ],
    },
    specs: [
      { label: 'Processor', value: 'Intel Core Ultra 9 285H (16-core with NPU)', highlight: true },
      { label: 'GPU', value: 'NVIDIA GeForce RTX 5080 16GB GDDR7 (140W)', highlight: true },
      { label: 'RAM', value: '32GB / 64GB LPDDR5X 7500MHz' },
      { label: 'Display', value: '16" 2.5K (2560x1600) ROG Nebula OLED, 240Hz, 0.2ms', highlight: true },
      { label: 'Cooling', value: 'ROG Intelligent Cooling with Liquid Metal and Vapor Chamber' },
      { label: 'Weight', value: '1.85 kg (Super slim 14.9mm profile)' },
    ],
    keyFeatures: [
      'Slash Lighting customizable animated lid array',
      'ROG Nebula OLED with 100% DCI-P3 and VESA DisplayHDR True Black 500',
      'Advanced AI noise canceling & 6-speaker surround sound',
      '90Wh high-density battery with 100W USB-C fast charge'
    ],
    warranty: '2 Years Asus Global Warranty',
    releaseYear: 2025,
  },
  {
    id: 'prod-sony-wh1000xm5',
    name: 'Sony WH-1000XM5 Wireless ANC Headphones',
    brand: 'Sony',
    category: 'audio',
    price: 349,
    originalPrice: 399,
    rating: 4.8,
    reviewCount: 840,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Industry-leading noise cancellation engineered with two processors and 8 microphones. Enjoy pristine High-Resolution Audio with the newly developed 30mm carbon fiber driver unit.',
    shortTagline: 'Industry-leading noise cancellation & crystal-clear calling',
    inStock: true,
    stockCount: 35,
    isFeatured: true,
    isFlashDeal: true,
    flashDealEnd: '2026-08-22T18:00:00',
    badge: 'Hot Deal',
    variants: {
      colors: [
        { id: 'black', name: 'Matte Black', colorHex: '#1a1a1a', inStock: true },
        { id: 'silver', name: 'Platinum Silver', colorHex: '#d8d7d3', inStock: true },
        { id: 'midnight-blue', name: 'Midnight Blue', colorHex: '#1e2d42', inStock: true },
      ],
    },
    specs: [
      { label: 'Noise Canceling', value: 'Integrated Processor V1 + HD QN1 Chip (8 mics)', highlight: true },
      { label: 'Driver Size', value: '30mm precision-engineered carbon composite' },
      { label: 'Battery Life', value: '30 Hours (ANC On) / 40 Hours (ANC Off)', highlight: true },
      { label: 'Quick Charge', value: '3 mins charge = 3 hours playback' },
      { label: 'Codecs', value: 'LDAC, AAC, SBC, DSEE Extreme AI upscaling' },
      { label: 'Multi-point', value: 'Connect to two Bluetooth devices simultaneously' },
    ],
    keyFeatures: [
      'Auto NC Optimizer adapts to environment and atmospheric pressure',
      'Four beamforming microphones with AI noise reduction for calls',
      'Ultra-comfortable lightweight soft-fit leather headband'
    ],
    warranty: '1 Year Sony International Warranty',
    releaseYear: 2024,
  },
  {
    id: 'prod-bose-qc-ultra',
    name: 'Bose QuietComfort Ultra Earbuds',
    brand: 'Bose',
    category: 'audio',
    price: 279,
    originalPrice: 299,
    rating: 4.7,
    reviewCount: 290,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Groundbreaking spatialized audio for more immersive listening that makes your music feel realer than ever before — plus world-class noise cancellation and CustomTune tech.',
    shortTagline: 'Spatial Immersive Audio with CustomTune active cancellation',
    inStock: true,
    stockCount: 19,
    variants: {
      colors: [
        { id: 'black', name: 'Black', colorHex: '#000000', inStock: true },
        { id: 'white-smoke', name: 'White Smoke', colorHex: '#f0ede6', inStock: true },
        { id: 'sandstone', name: 'Moonstone Blue', colorHex: '#7f9eb2', inStock: true },
      ],
    },
    specs: [
      { label: 'Noise Cancellation', value: 'Bose Active Noise Cancelling + Aware Mode' },
      { label: 'Spatial Audio', value: 'Bose Immersive Audio 3D spatial field', highlight: true },
      { label: 'Battery Life', value: '6 hours earbud / 24 hours with wireless case' },
      { label: 'Water Resistance', value: 'IPX4 Sweat and weather resistant' },
      { label: 'Bluetooth', value: '5.3 with aptX Adaptive support' },
    ],
    keyFeatures: [
      'CustomTune technology personalizes sound to your ear canal shape',
      'Simple touch controls for volume, modes, and track skipping',
      'Bose Music app EQ personalization'
    ],
    warranty: '1 Year Bose Warranty',
    releaseYear: 2024,
  },
  {
    id: 'prod-rtx-5090',
    name: 'NVIDIA GeForce RTX 5090 Founders Edition',
    brand: 'NVIDIA',
    category: 'components',
    price: 1999,
    originalPrice: 2199,
    rating: 5.0,
    reviewCount: 142,
    image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'The pinnacle of desktop GPU computing. Built on the revolutionary Blackwell architecture with 32GB GDDR7 memory, DLSS 4 AI frame generation, and immense AI throughput.',
    shortTagline: 'Blackwell architecture with 32GB ultra-fast GDDR7 memory',
    inStock: true,
    stockCount: 5,
    isFeatured: true,
    badge: 'Flagship',
    specs: [
      { label: 'Architecture', value: 'NVIDIA Blackwell 4N architecture', highlight: true },
      { label: 'VRAM', value: '32GB GDDR7 (512-bit bus, 28Gbps)', highlight: true },
      { label: 'CUDA Cores', value: '21,760 CUDA Cores' },
      { label: 'Tensor Cores', value: '5th Gen Tensor Cores with FP4 support' },
      { label: 'Display Outputs', value: '3x DisplayPort 2.1b, 1x HDMI 2.1b' },
      { label: 'TDP / Power', value: '600W (Requires PCIe Gen 5 12V-2x6 connector)' },
    ],
    keyFeatures: [
      'DLSS 4 Neural Rendering & Multi-Frame Generation',
      'Dual-axial Flow Through cooling chamber system',
      'Unsurpassed 4K and 8K ultra-raytracing frame rates'
    ],
    warranty: '3 Years NVIDIA Official Limited Warranty',
    releaseYear: 2025,
  },
  {
    id: 'prod-apple-watch-ultra-2',
    name: 'Apple Watch Ultra 2 (Titanium / Black)',
    brand: 'Apple',
    category: 'wearables',
    price: 799,
    originalPrice: 849,
    rating: 4.9,
    reviewCount: 310,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'The most capable and rugged Apple Watch. Features a 49mm aerospace titanium case, 3000-nit Always-On Retina display, dual-frequency GPS, and up to 72 hours of battery in Low Power Mode.',
    shortTagline: '49mm titanium rugged case with 3000-nit display and dual GPS',
    inStock: true,
    stockCount: 26,
    variants: {
      colors: [
        { id: 'black-titanium', name: 'Black Titanium', colorHex: '#1e1f21', inStock: true },
        { id: 'natural-titanium', name: 'Natural Titanium', colorHex: '#cfcac2', inStock: true },
      ],
    },
    specs: [
      { label: 'Display', value: '49mm OLED Always-On (3000 nits max)', highlight: true },
      { label: 'Chipset', value: 'Apple S9 SiP with 4-core Neural Engine' },
      { label: 'Sensors', value: 'ECG, Blood Oxygen, Depth Gauge, Water Temp, Dual GPS' },
      { label: 'Water Rating', value: '100m water resistant, EN13319 dive certified', highlight: true },
      { label: 'Battery', value: 'Up to 36 hours standard / 72 hours low power' },
    ],
    keyFeatures: [
      'Double-tap gesture to answer calls and snooze alarms',
      'Precision dual-frequency L1 & L5 GPS for runners and hikers',
      '86-decibel Emergency Siren audible up to 600 feet'
    ],
    warranty: '1 Year Official Apple Warranty',
    releaseYear: 2024,
  },
  {
    id: 'prod-dji-mini-4-pro',
    name: 'DJI Mini 4 Pro Drone (Fly More Combo)',
    brand: 'DJI',
    category: 'smarthome',
    price: 1099,
    originalPrice: 1199,
    rating: 4.9,
    reviewCount: 164,
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Sub-249g ultra-lightweight drone with omnidirectional obstacle sensing, 4K/60fps HDR true vertical shooting, and up to 20km FHD video transmission with the DJI RC 2 remote.',
    shortTagline: 'Sub-249g drone with Omnidirectional Obstacle Sensing & 4K HDR',
    inStock: true,
    stockCount: 11,
    specs: [
      { label: 'Weight', value: '< 249g (No registration needed in most regions)', highlight: true },
      { label: 'Camera Sensor', value: '1/1.3" CMOS, f/1.7 aperture, Dual Native ISO' },
      { label: 'Video Quality', value: '4K/60fps HDR, 4K/100fps Slow Motion, 10-bit D-Log M', highlight: true },
      { label: 'Flight Time', value: 'Up to 34 minutes per battery (Combo includes 3)' },
      { label: 'Transmission', value: 'DJI O4 video transmission up to 20 km' },
      { label: 'Safety', value: 'Omnidirectional visual obstacle avoidance system' },
    ],
    keyFeatures: [
      'True vertical shooting for social video without cropping',
      'ActiveTrack 360° dynamic tracking in any scenario',
      'Night Shots algorithm for crystal clear low-light video'
    ],
    warranty: '1 Year DJI Care & Manufacturer Warranty',
    releaseYear: 2024,
  },
  {
    id: 'prod-steam-deck-oled',
    name: 'Valve Steam Deck OLED 1TB Handheld',
    brand: 'Valve',
    category: 'gaming',
    price: 649,
    originalPrice: 699,
    rating: 4.9,
    reviewCount: 480,
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'The ultimate handheld PC gaming device. Featuring a gorgeous 7.4-inch 90Hz HDR OLED display, custom 6nm AMD APU, larger battery, Wi-Fi 6E, and full Steam library compatibility.',
    shortTagline: '7.4" 90Hz HDR OLED, 50Wh battery & 1TB high-speed NVMe',
    inStock: true,
    stockCount: 16,
    badge: 'Bestseller',
    specs: [
      { label: 'APU', value: '6nm AMD Zen 2 (4c/8t) + RDNA 2 GPU', highlight: true },
      { label: 'Display', value: '7.4" HDR OLED (1280x800, 90Hz, 1000 nits HDR)', highlight: true },
      { label: 'Storage', value: '1TB High-speed NVMe SSD + MicroSD slot' },
      { label: 'RAM', value: '16GB LPDDR5 6400 MT/s' },
      { label: 'Battery', value: '50Wh battery (3-12 hours of gameplay)' },
      { label: 'Wireless', value: 'Wi-Fi 6E (Tri-band) + Bluetooth 5.3' },
    ],
    keyFeatures: [
      'Pure blacks and 1,000,000:1 contrast ratio with OLED',
      'Dual trackpads with haptic feedback & full gyro aiming',
      'Seamless suspend/resume in any PC game'
    ],
    warranty: '1 Year Valve Hardware Warranty',
    releaseYear: 2024,
  },
  {
    id: 'prod-razer-viper-v3',
    name: 'Razer Viper V3 Pro Wireless Gaming Mouse',
    brand: 'Razer',
    category: 'gaming',
    price: 159,
    originalPrice: 179,
    rating: 4.8,
    reviewCount: 215,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Engineered with esports pros. An ultra-lightweight 54g design equipped with the Focus Pro 35K Gen-2 Optical Sensor and true 8000Hz wireless polling rate for pinpoint precision.',
    shortTagline: 'Ultra-lightweight 54g design with true 8000Hz polling rate',
    inStock: true,
    stockCount: 42,
    variants: {
      colors: [
        { id: 'black', name: 'Black', colorHex: '#111111', inStock: true },
        { id: 'white', name: 'White', colorHex: '#ffffff', inStock: true },
      ],
    },
    specs: [
      { label: 'Weight', value: '54 grams (Super-light esports shell)', highlight: true },
      { label: 'Sensor', value: 'Focus Pro 35K Optical Sensor Gen-2 (35,000 DPI)', highlight: true },
      { label: 'Polling Rate', value: 'Up to 8,000 Hz HyperPolling Wireless', highlight: true },
      { label: 'Battery Life', value: 'Up to 95 hours on 1000Hz polling' },
      { label: 'Switches', value: 'Optical Mouse Switches Gen-3 (90M click lifecycle)' },
    ],
    keyFeatures: [
      'Zero smoothing, acceleration or filtering',
      'Smooth-glide 100% PTFE rounded mouse feet',
      'Includes Razer HyperPolling Wireless Dongle'
    ],
    warranty: '2 Years Razer Official Replacement Warranty',
    releaseYear: 2024,
  },
  {
    id: 'prod-keychron-q1',
    name: 'Keychron Q1 Pro Custom Wireless Mechanical Keyboard',
    brand: 'Keychron',
    category: 'accessories',
    price: 199,
    originalPrice: 229,
    rating: 4.9,
    reviewCount: 340,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Full CNC machined 6063 aluminum body with double-gasket acoustic design, QMK/VIA keymap programming, hot-swappable sockets, and south-facing RGB backlighting.',
    shortTagline: 'Full CNC aluminum body, QMK/VIA & Hot-swappable switches',
    inStock: true,
    stockCount: 20,
    variants: {
      colors: [
        { id: 'carbon-black', name: 'Carbon Black (Red Switch)', colorHex: '#2b2b2b', inStock: true },
        { id: 'silver-grey', name: 'Silver Grey (Brown Switch)', colorHex: '#7d7d7d', inStock: true },
        { id: 'shell-white', name: 'Shell White (Banana Switch)', colorHex: '#ececec', inStock: true },
      ],
    },
    specs: [
      { label: 'Body Material', value: 'Full CNC machined 6063 aluminum' },
      { label: 'Layout', value: '75% Compact (81 Keys + Programmable Knob)', highlight: true },
      { label: 'Switches', value: 'K Pro Hot-swappable Pre-lubed Switches' },
      { label: 'Connectivity', value: 'Bluetooth 5.1 + Type-C Wired (1000Hz polling)' },
      { label: 'Battery', value: '4000 mAh rechargeable li-polymer' },
      { label: 'Compatibility', value: 'macOS, Windows, Linux with physical toggle' },
    ],
    keyFeatures: [
      'Double-Gasket mount reduces acoustic resonance significantly',
      'Screw-in PCB stabilizers for stable large keys',
      'Infinite custom knob controls volume, zoom, and brush sizing'
    ],
    warranty: '1 Year Official Warranty',
    releaseYear: 2024,
  },
  {
    id: 'prod-samsung-990-pro',
    name: 'Samsung 990 PRO 2TB PCIe 4.0 NVMe M.2 SSD',
    brand: 'Samsung',
    category: 'components',
    price: 169,
    originalPrice: 199,
    rating: 4.9,
    reviewCount: 620,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Unleash near max PCIe 4.0 read speeds up to 7450 MB/s and write speeds up to 6900 MB/s. Perfect for high-demand gaming rigs, video rendering workstations, and PlayStation 5 consoles.',
    shortTagline: 'Blazing 7450 MB/s sequential read speeds with smart thermal guard',
    inStock: true,
    stockCount: 50,
    isFlashDeal: true,
    flashDealEnd: '2026-08-25T23:59:59',
    badge: 'Hot Deal',
    specs: [
      { label: 'Interface', value: 'PCIe Gen 4.0 x4, NVMe 2.0', highlight: true },
      { label: 'Sequential Read', value: 'Up to 7,450 MB/s', highlight: true },
      { label: 'Sequential Write', value: 'Up to 6,900 MB/s' },
      { label: 'Random Read (4KB)', value: 'Up to 1,400,000 IOPS' },
      { label: 'Endurance (TBW)', value: '1,200 TBW (2TB model)' },
      { label: 'Compatibility', value: 'PC, Laptop & Sony PS5 ready' },
    ],
    keyFeatures: [
      'Nickel-coated controller with smart thermal control algorithm',
      'Samsung Magician Software health monitoring & encryption',
      'Over 55% improved power efficiency per Watt compared to 980 PRO'
    ],
    warranty: '5 Years Official Samsung Warranty',
    releaseYear: 2024,
  },
  {
    id: 'prod-anker-737',
    name: 'Anker Prime 24,000mAh 140W Power Bank',
    brand: 'Anker',
    category: 'accessories',
    price: 139,
    originalPrice: 159,
    rating: 4.8,
    reviewCount: 390,
    image: 'https://images.unsplash.com/photo-1609592424364-77e8a9f60f64?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1609592424364-77e8a9f60f64?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Equipped with Power Delivery 3.1 and bi-directional 140W ultra-fast charging to quickly recharge a 16-inch MacBook Pro or smartphone. Features an intelligent smart digital display showing wattage in real-time.',
    shortTagline: '140W bi-directional fast charging with smart digital color display',
    inStock: true,
    stockCount: 29,
    specs: [
      { label: 'Capacity', value: '24,000 mAh (86.4Wh - Airline Approved)', highlight: true },
      { label: 'Max Output', value: '140W Single Port / 140W Combined (PD 3.1)', highlight: true },
      { label: 'Ports', value: '2x USB-C (140W each) + 1x USB-A (18W)' },
      { label: 'Recharge Time', value: '0 to 100% in just 52 minutes' },
      { label: 'Display', value: 'Smart OLED screen showing real-time wattage and battery health' },
    ],
    keyFeatures: [
      'ActiveShield 2.0 real-time temperature monitoring 3 million times daily',
      'Simultaneously charge a MacBook, iPad, and iPhone at top speeds',
      'Compact footprint designed for travel'
    ],
    warranty: '2 Years Anker Official Replacement Warranty',
    releaseYear: 2024,
  },
  {
    id: 'prod-logitech-mx3s',
    name: 'Logitech MX Master 3S Performance Wireless Mouse',
    brand: 'Logitech',
    category: 'accessories',
    price: 99,
    originalPrice: 119,
    rating: 4.9,
    reviewCount: 780,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'An icon remastered. Quiet Clicks deliver the same satisfying feel with 90% less noise. Equipped with an 8K DPI track-on-glass optical sensor and the MagSpeed electromagnetic scroll wheel.',
    shortTagline: 'Quiet Clicks, 8K DPI sensor & MagSpeed electromagnetic scrolling',
    inStock: true,
    stockCount: 45,
    badge: 'Bestseller',
    variants: {
      colors: [
        { id: 'graphite', name: 'Graphite', colorHex: '#2d3135', inStock: true },
        { id: 'pale-gray', name: 'Pale Gray', colorHex: '#e1e3e6', inStock: true },
      ],
    },
    specs: [
      { label: 'Sensor', value: 'Darkfield 8000 DPI (Tracks on glass surfaces)', highlight: true },
      { label: 'Scroll Wheel', value: 'MagSpeed Electromagnetic (1000 lines per second)', highlight: true },
      { label: 'Acoustics', value: 'Quiet Clicks (90% noise reduction)' },
      { label: 'Battery', value: 'Up to 70 days on full charge (USB-C)' },
      { label: 'Multi-Device', value: 'Flow technology across 3 computers' },
    ],
    keyFeatures: [
      'Ergonomic silhouette supports palm and fingers naturally',
      'Custom app-specific button assignments with Logi Options+',
      'Instant 1-minute quick charge yields 3 hours use'
    ],
    warranty: '1 Year Logitech Official Warranty',
    releaseYear: 2024,
  },
  {
    id: 'prod-lg-ultragear-32',
    name: 'LG UltraGear 32" OLED 4K Gaming Monitor (32GS95UE)',
    brand: 'LG',
    category: 'gaming',
    price: 1399,
    originalPrice: 1599,
    rating: 4.8,
    reviewCount: 95,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'The worlds first Dual-Mode OLED gaming monitor. Instantly switch between 4K UHD at 240Hz for cinematic visuals or Full HD at 480Hz for intense esports responsiveness with 0.03ms response time.',
    shortTagline: 'Dual-Hz Mode (4K 240Hz / FHD 480Hz) with 0.03ms OLED panel',
    inStock: true,
    stockCount: 7,
    badge: 'Flagship',
    specs: [
      { label: 'Display Panel', value: '31.5" WOLED (3840x2160), Anti-Glare', highlight: true },
      { label: 'Dual Mode', value: '4K @ 240Hz OR FHD @ 480Hz toggle', highlight: true },
      { label: 'Response Time', value: '0.03ms (GtG) near instantaneous', highlight: true },
      { label: 'Color Gamut', value: 'DCI-P3 98.5%, DisplayHDR True Black 400' },
      { label: 'Audio', value: 'Pixel Sound vibrating display audio' },
      { label: 'Sync', value: 'NVIDIA G-SYNC Compatible & AMD FreeSync Premium Pro' },
    ],
    keyFeatures: [
      'Single hotkey instant switch between 4K 240Hz and FHD 480Hz',
      'Pixel Sound creates immersive acoustic field directly from panel',
      'Hexagon backlighting with customizable ambient glow'
    ],
    warranty: '3 Years LG Panel & Burn-In Warranty',
    releaseYear: 2025,
  }
];

export const INITIAL_REVIEWS_RECORD: Record<string, import('../types').Review[]> = {
  'prod-mbp-m4': [
    {
      id: 'rev-1',
      author: 'Tanvir Ahmed',
      rating: 5,
      date: '2026-08-01',
      comment: 'Blown away by the M4 Max compiling huge Next.js and Rust projects in seconds. The battery easily lasts a full work day without plugging in.',
      verified: true,
    },
    {
      id: 'rev-2',
      author: 'Sarah Jenkins',
      rating: 5,
      date: '2026-07-28',
      comment: 'The Space Black finish is gorgeous and resists fingerprints remarkably well. Best laptop display on the planet.',
      verified: true,
    }
  ],
  'prod-s25-ultra': [
    {
      id: 'rev-3',
      author: 'Rahim Chowdhury',
      rating: 5,
      date: '2026-08-10',
      comment: 'The anti-glare screen is a game changer in bright daylight. The 200MP zoom shots are crisp and battery life easily gets 8+ hours screen-on time.',
      verified: true,
    }
  ],
  'prod-rtx-5090': [
    {
      id: 'rev-4',
      author: 'Alex Vance',
      rating: 5,
      date: '2026-08-12',
      comment: 'Absolute monster of a GPU. Running Cyberpunk with full path tracing at 4K Native locked 120 FPS. Runs remarkably cool for the power.',
      verified: true,
    }
  ]
};
