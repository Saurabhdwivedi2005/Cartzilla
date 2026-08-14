const sampleProducts = [
  {
    title: 'Aura Studio 4 Wireless Hi-Fi Speaker',
    slug: 'aura-studio-4-wireless-speaker',
    description: 'Immersive 360-degree room-filling acoustic audio with iconic transparent dome design, ambient light FX, and Bluetooth 5.3 streaming.',
    price: 299.99,
    originalPrice: 349.99,
    category: 'Audio',
    brand: 'Harmon Sound',
    rating: 4.9,
    numReviews: 128,
    countInStock: 15,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['wireless', 'speaker', 'bluetooth', 'audio', 'hi-fi'],
    specs: {
      'Frequency Response': '40Hz - 20kHz',
      'Connectivity': 'Bluetooth 5.3, 3.5mm Aux',
      'Power Output': '130W RMS',
      'Weight': '3.6 kg'
    },
    isFeatured: true,
    isBestseller: true
  },
  {
    title: 'Precision Pro Mechanical Keyboard',
    slug: 'precision-pro-mechanical-keyboard',
    description: 'Custom gasket-mounted wireless mechanical keyboard with hot-swappable tactile switches, RGB per-key backlighting, and CNC aluminum chassis.',
    price: 189.50,
    originalPrice: 219.00,
    category: 'Electronics',
    brand: 'Keycraft Studio',
    rating: 4.8,
    numReviews: 94,
    countInStock: 22,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['keyboard', 'mechanical', 'rgb', 'gaming', 'wireless'],
    specs: {
      'Switch Type': 'Gateron Oil King Tactile',
      'Layout': '75% Compact',
      'Battery': '4000 mAh (up to 200 hrs)',
      'Connection': 'Tri-mode 2.4G / BT5.1 / Type-C'
    },
    isFeatured: true,
    isBestseller: true
  },
  {
    title: 'Titanium Ultra Smartwatch 2.0',
    slug: 'titanium-ultra-smartwatch-2',
    description: 'Rugged aerospace-grade titanium smartwatch featuring dual-frequency GPS, health metrics monitoring, ECG sensor, and 100m water resistance.',
    price: 399.00,
    originalPrice: 449.00,
    category: 'Wearables',
    brand: 'AeroTech',
    rating: 4.7,
    numReviews: 210,
    countInStock: 8,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['smartwatch', 'fitness', 'titanium', 'gps', 'health'],
    specs: {
      'Display': '1.96" AMOLED Sapphire Crystal',
      'Battery Life': 'Up to 14 Days',
      'Sensors': 'Optical HR, SpO2, ECG, Temp',
      'Water Resistance': '10 ATM (100m)'
    },
    isFeatured: true,
    isBestseller: false
  },
  {
    title: 'AeroShade Active Noise Cancelling Headphones',
    slug: 'aeroshade-anc-headphones',
    description: 'Industry-leading adaptive noise cancellation with spatial audio head-tracking, custom 40mm beryllium drivers, and 60-hour battery power.',
    price: 349.00,
    originalPrice: 399.99,
    category: 'Audio',
    brand: 'Harmon Sound',
    rating: 4.9,
    numReviews: 312,
    countInStock: 18,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['headphones', 'anc', 'wireless', 'audio', 'spatial'],
    specs: {
      'Battery': '60 Hours Quick Charge',
      'Codec': 'LDAC, AAC, aptX Lossless',
      'Microphones': '8-Mic Array with Beamforming',
      'Weight': '250g'
    },
    isFeatured: true,
    isBestseller: true
  },
  {
    title: 'OmniVue 34" Curved QD-OLED Monitor',
    slug: 'omnivue-34-curved-oled-monitor',
    description: '34-inch UWQHD 175Hz 0.03ms Quantum Dot OLED curved gaming & workstation display with HDR1000 True Black visual accuracy.',
    price: 899.99,
    originalPrice: 999.99,
    category: 'Electronics',
    brand: 'OmniVision',
    rating: 4.8,
    numReviews: 67,
    countInStock: 5,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['monitor', 'oled', 'curved', 'gaming', 'display'],
    specs: {
      'Resolution': '3440 x 1440 UWQHD',
      'Refresh Rate': '175 Hz',
      'Response Time': '0.03ms GtG',
      'Color Gamut': '99.3% DCI-P3'
    },
    isFeatured: false,
    isBestseller: false
  },
  {
    title: 'Minimalist Matte Leather Backpack',
    slug: 'minimalist-matte-leather-backpack',
    description: 'Water-resistant full-grain Italian calfskin leather commuter backpack with dedicated 16-inch padded laptop sleeve and RFID security pocket.',
    price: 145.00,
    originalPrice: 175.00,
    category: 'Fashion',
    brand: 'UrbanCraft',
    rating: 4.6,
    numReviews: 88,
    countInStock: 25,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['backpack', 'leather', 'fashion', 'commuter', 'travel'],
    specs: {
      'Material': 'Full-Grain Calfskin Leather',
      'Capacity': '22 Liters',
      'Laptop Compartment': 'Fits up to 16-inch',
      'Dimensions': '44 x 30 x 15 cm'
    },
    isFeatured: false,
    isBestseller: true
  },
  {
    title: 'Barista Touch Espresso Machine',
    slug: 'barista-touch-espresso-machine',
    description: 'Commercial-grade home espresso machine featuring intuitive touchscreen control, integrated conical burr grinder, and automatic microfoam milk texturing.',
    price: 699.50,
    originalPrice: 799.00,
    category: 'Home & Kitchen',
    brand: 'Artisan Brewer',
    rating: 4.9,
    numReviews: 142,
    countInStock: 7,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebe02f2a698?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517668808822-9ebe02f2a698?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['coffee', 'espresso', 'kitchen', 'appliance', 'barista'],
    specs: {
      'Pressure': '19-Bar Italian Pump',
      'Water Tank': '2.0 Liter Capacity',
      'Heating System': 'ThermoJet 3-Sec Heat Up',
      'Warranty': '2 Years Limited'
    },
    isFeatured: true,
    isBestseller: false
  },
  {
    title: 'Ergonomic Mesh Task Chair FX-900',
    slug: 'ergonomic-mesh-task-chair',
    description: 'Engineered mesh executive office chair with dynamic lumbar support, 4D adjustable armrests, synchronized tilt lock mechanism, and headrest.',
    price: 320.00,
    originalPrice: 380.00,
    category: 'Home & Office',
    brand: 'ErgoForm',
    rating: 4.7,
    numReviews: 175,
    countInStock: 12,
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d1270?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1580481072645-022f9a6d1270?auto=format&fit=crop&w=800&q=80'
    ],
    tags: ['chair', 'office', 'ergonomic', 'furniture', 'mesh'],
    specs: {
      'Weight Capacity': '300 lbs (136 kg)',
      'Recline Angle': '90° to 135°',
      'Frame': 'Polished Aluminum Base',
      'Certifications': 'BIFMA Certified'
    },
    isFeatured: false,
    isBestseller: true
  }
];

module.exports = sampleProducts;
