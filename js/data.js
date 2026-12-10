/* ==========================================================================
   SOCKSCULT (DHAKA, BANGLADESH) — CATALOG, CONTENT & STOREFRONT DATA
   ========================================================================== */

window.SC_DATA = {
  brand: {
    name: 'SocksCult',
    tagline: 'Funky Socks, Premium Performance & Luxury Socks in Bangladesh',
    freeShippingThreshold: 999,
    dhakaShippingFee: 70,
    outsideDhakaShippingFee: 120,
    giftWrapFee: 80,
    currency: '৳',
    email: 'connect@sockscult.com.bd',
    whatsapp: '+880 1711-009842',
    address: 'House 24, Road 11, Banani, Dhaka 1213, Bangladesh',
    coupons: {
      cult: { code: 'CULT', discountPct: 10, minOrder: 1499, label: 'Flat 10% off on ৳1,499+' },
      fun: { code: 'FUN', discountPct: 10, minOrder: 1499, label: 'Flat 10% off on ৳1,499+' },
      dhaka15: { code: 'DHAKA15', discountPct: 15, minOrder: 1999, label: 'Dhaka Launch 15% off on ৳1,999+' }
    }
  },

  heroSlides: [
    {
      id: 'slide-fun',
      title: 'Funky Socks',
      subtitle: 'SC FUN: cool-printed colorful socks for men & women.',
      ctaText: 'shop funky socks',
      ctaLink: '#/shop/funky-socks',
      image: 'assets/images/hero-funky.jpg',
      theme: 'light-coral'
    },
    {
      id: 'slide-fit',
      title: 'Performance Socks',
      subtitle: 'SC FIT: engineered socks for performance & recovery.',
      ctaText: 'shop performance socks',
      ctaLink: '#/shop/performance-socks',
      image: 'assets/images/hero-performance.jpg',
      theme: 'slate'
    },
    {
      id: 'slide-luxe',
      title: 'Luxury Socks',
      subtitle: 'SC LUXE: fine 240-needle & refined luxury socks.',
      ctaText: 'shop luxury socks',
      ctaLink: '#/shop/luxury-socks',
      image: 'assets/images/hero-luxury.jpg',
      theme: 'dark'
    }
  ],

  products: [
    // ==================== SC FUN (FUNKY SOCKS) ====================
    {
      id: 'donut-coffee',
      slug: 'donut-and-coffee-socks',
      name: 'Donut & Coffee Socks',
      shortName: 'Donut & Coffee',
      collection: 'SC FUN',
      category: 'funky-socks',
      tags: ['food-theme', 'funky-socks', 'mens-socks', 'womens-socks', 'casual-socks', 'crew-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Combed Cotton',
      price: 490,
      compareAtPrice: 590,
      rating: 5.0,
      reviewCount: 4,
      inStock: true,
      bestseller: true,
      popularity: 99,
      image: 'assets/images/prod-donut-coffee.jpg',
      gallery: [
        'assets/images/prod-donut-coffee.jpg',
        'assets/images/prod-chai-biscuit.jpg',
        'assets/images/cat-gift-box.jpg'
      ],
      description: 'As refreshing as your morning Dhaka brew. Knitted on ultra-fine 200-needle jacquard machines using breathable organic combed cotton, Donut & Coffee socks bring playful personality to every step — from Banani coffee runs to office Fridays.',
      composition: '82% Organic Combed Cotton, 16% Polyamide, 2% Elastane',
      washCare: 'Machine wash cold inside-out with mild detergent. Do not bleach or iron. Line dry in shade.',
      features: [
        '200-Needle Jacquard Knit',
        'Seamless Hand-Linked Toe',
        'Organic Combed Cotton',
        'Breathable All-Season Weave',
        'Reinforced Heel & Toe',
        'Stay-Up Ribbed Cuff'
      ]
    },
    {
      id: '3d-mustard',
      slug: '3d-mustard-socks',
      name: '3D Mustard Socks',
      shortName: '3D Mustard Socks',
      collection: 'SC FUN',
      category: 'funky-socks',
      tags: ['science-geek', 'funky-socks', 'mens-socks', 'womens-socks', 'casual-socks', 'crew-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Combed Cotton',
      price: 490,
      compareAtPrice: 590,
      rating: 5.0,
      reviewCount: 3,
      inStock: true,
      bestseller: true,
      popularity: 95,
      image: 'assets/images/prod-3d-mustard.jpg',
      gallery: [
        'assets/images/prod-3d-mustard.jpg',
        'assets/images/prod-rhombus-teal.jpg',
        'assets/images/prod-diamond-fire.jpg'
      ],
      description: 'Optical illusion meets everyday comfort. Featuring bold isometric 3D cubes in mustard, teal, and coral, these statement crew socks are woven (never printed) so the colors stay sharp wash after wash.',
      composition: '80% Organic Combed Cotton, 18% Polyamide, 2% Lycra',
      washCare: 'Gentle machine wash cold. Do not tumble dry.',
      features: [
        'Woven Colorfast Motifs',
        'Seamless Toe Closure',
        'Soft Combed Cotton',
        'Zero-Slip Elastic Cuff',
        'Odor-Resistant Finish',
        'Unisex Free Fit'
      ]
    },
    {
      id: 'dalmatian-socks',
      slug: 'dalmatian-socks',
      name: 'Dalmatian Socks',
      shortName: 'Dalmatian Socks',
      collection: 'SC FUN',
      category: 'funky-socks',
      tags: ['animal-theme', 'funky-socks', 'mens-socks', 'womens-socks', 'cute-ankle', 'crew-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Combed Cotton',
      price: 490,
      compareAtPrice: 590,
      rating: 4.8,
      reviewCount: 2,
      inStock: true,
      popularity: 88,
      image: 'assets/images/prod-dalmatian.jpg',
      gallery: [
        'assets/images/prod-dalmatian.jpg',
        'assets/images/prod-z-stripe.jpg'
      ],
      description: 'Spotted perfection with signature SocksCult cyan heel, cuff, and toe pops. Soft, lightweight combed cotton designed to handle Dhaka humidity effortlessly.',
      composition: '82% Organic Combed Cotton, 16% Polyamide, 2% Elastane',
      washCare: 'Cold wash inside-out. Air dry.',
      features: [
        '200-Needle Precision Knit',
        'Signature Teal Accents',
        'Seamless Toe Comfort',
        'Breathable Cotton Mesh',
        'Anti-Pilling Yarn',
        'Reinforced High-Wear Zones'
      ]
    },
    {
      id: 'rhombus-socks',
      slug: 'rhombus-socks',
      name: 'Rhombus Prism Socks',
      shortName: 'Rhombus Socks',
      collection: 'SC FUN',
      category: 'funky-socks',
      tags: ['science-geek', 'funky-socks', 'mens-socks', 'dress-socks', 'crew-socks'],
      gender: 'Men',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Combed Cotton',
      price: 490,
      compareAtPrice: 590,
      rating: 5.0,
      reviewCount: 1,
      inStock: true,
      popularity: 84,
      image: 'assets/images/prod-rhombus-teal.jpg',
      gallery: [
        'assets/images/prod-rhombus-teal.jpg',
        'assets/images/prod-3d-mustard.jpg'
      ],
      description: 'Crisp geometric rhombus patterns in vibrant lagoon teal and berry accents. Smart enough for tailored trousers, bold enough for white sneakers.',
      composition: '80% Combed Cotton, 18% Polyamide, 2% Elastane',
      washCare: 'Cold wash with similar colors.',
      features: [
        'Smart-Casual Geometry',
        'Fine 200N Jacquard',
        'Seamless Toe Link',
        'All-Day Breathability',
        'Colorfast Yarns',
        'True-Heel Pocket'
      ]
    },
    {
      id: 'diamond-fire',
      slug: 'diamond-fire-socks',
      name: 'Diamond Fire Socks',
      shortName: 'Diamond Fire',
      collection: 'SC FUN',
      category: 'funky-socks',
      tags: ['games-sports', 'funky-socks', 'mens-socks', 'womens-socks', 'crew-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Combed Cotton',
      price: 490,
      compareAtPrice: 590,
      rating: 0,
      reviewCount: 0,
      inStock: true,
      popularity: 79,
      image: 'assets/images/prod-diamond-fire.jpg',
      gallery: [
        'assets/images/prod-diamond-fire.jpg',
        'assets/images/prod-3d-mustard.jpg'
      ],
      description: 'Warm ember hues arranged in crisp faceted diamonds. Adds instant energy to loafers, derbies, or weekend street fits.',
      composition: '82% Combed Cotton, 16% Polyamide, 2% Elastane',
      washCare: 'Machine wash cold.',
      features: [
        'Bold Geometric Palette',
        'Zero-Irritation Toe Seam',
        'Soft Combed Cotton',
        'Durable Heel Shield',
        'Stay-Put Ribbed Top',
        'Gift-Ready Design'
      ]
    },
    {
      id: 'chai-biscuit',
      slug: 'tong-chai-biscuit-socks',
      name: 'Tong Chai & Donut Socks',
      shortName: 'Tong Chai Socks',
      collection: 'SC FUN',
      category: 'funky-socks',
      tags: ['food-theme', 'wheels-travel', 'funky-socks', 'mens-socks', 'womens-socks', 'crew-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Combed Cotton',
      price: 490,
      compareAtPrice: 590,
      rating: 5.0,
      reviewCount: 3,
      inStock: true,
      bestseller: true,
      popularity: 96,
      image: 'assets/images/prod-chai-biscuit.jpg',
      gallery: [
        'assets/images/prod-chai-biscuit.jpg',
        'assets/images/prod-donut-coffee.jpg'
      ],
      description: 'Inspired by Dhaka’s legendary evening cha-adda culture. Warm spice-toned tea cups and sweet treats knitted directly into cloud-soft combed cotton.',
      composition: '82% Organic Combed Cotton, 16% Polyamide, 2% Elastane',
      washCare: 'Cold wash inside-out. Do not bleach.',
      features: [
        'Dhaka Adda Edition',
        '200-Needle Jacquard Knit',
        'Breathable Tropical Cotton',
        'Seamless Toe Finish',
        'Reinforced Heel Cushion',
        'Unisex Comfort Fit'
      ]
    },
    {
      id: 'z-stripe',
      slug: 'z-stripe-pop-socks',
      name: 'Z-Stripe Pop Socks',
      shortName: 'Z-Stripe Pop',
      collection: 'SC FUN',
      category: 'funky-socks',
      tags: ['fruit-theme', 'funky-socks', 'womens-socks', 'kids-socks', 'ankle-socks'],
      gender: 'Women',
      size: 'Small (UK 5-9)',
      length: 'Ankle Length',
      fabric: 'Combed Cotton',
      price: 450,
      compareAtPrice: 550,
      rating: 4.9,
      reviewCount: 2,
      inStock: true,
      popularity: 86,
      image: 'assets/images/prod-z-stripe.jpg',
      gallery: [
        'assets/images/prod-z-stripe.jpg',
        'assets/images/prod-dalmatian.jpg'
      ],
      description: 'Playful high-contrast spots & vibrant neon coral accents made for sunny strolls, campus days, and effortless sneaker styling.',
      composition: '82% Organic Combed Cotton, 16% Polyamide, 2% Elastane',
      washCare: 'Gentle wash cold.',
      features: [
        'Featherlight Ankle Cut',
        'No-Slip Heel Tab',
        'Organic Combed Cotton',
        'Vibrant Contrast Heel',
        'Seamless Toe',
        'All-Day Freshness'
      ]
    },

    // ==================== SC FIT (PERFORMANCE SOCKS) ====================
    {
      id: 'predatrs-athletic',
      slug: 'predatrs-athletic-performance-socks',
      name: 'Predatrs: Athletic Performance Socks',
      shortName: 'Predatrs Athletic',
      collection: 'SC FIT',
      category: 'performance-socks',
      tags: ['athletic-socks', 'athleisure-socks', 'performance-socks', 'mens-socks', 'womens-socks', 'quarter-socks', 'crew-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Nylon Blend',
      price: 950,
      compareAtPrice: 1090,
      rating: 5.0,
      reviewCount: 5,
      inStock: true,
      bestseller: true,
      popularity: 97,
      image: 'assets/images/prod-athletic-blue.jpg',
      gallery: [
        'assets/images/prod-athletic-blue.jpg',
        'assets/images/prod-athletic-crimson.jpg',
        'assets/images/prod-athletic-teal.jpg'
      ],
      variants: [
        { name: 'Cobalt Volt', hex: '#1E54A3', image: 'assets/images/prod-athletic-blue.jpg' },
        { name: 'Crimson Pulse', hex: '#B4234E', image: 'assets/images/prod-athletic-crimson.jpg' },
        { name: 'Cyber Teal', hex: '#1B8C8A', image: 'assets/images/prod-athletic-teal.jpg' }
      ],
      description: 'Engineered and performance-tested athletic socks for active feet — built for Hatirjheel morning runs, Dhanmondi cricket nets, gym training, cycling, and everyday movement with locked-in arch compression and blister-free cushioning.',
      composition: '65% Moisture-Wicking Nylon, 28% Combed Cotton, 7% Elastane',
      washCare: 'Machine wash warm or cold. Air dry for longest elasticity.',
      features: [
        'L/R Anatomical Contour Toe',
        '360° Arch Support Band',
        'Breathable Mesh Upper',
        'High-Impact Cushioned Heel',
        'Sweat-Wicking DryTech Yarn',
        'Anti-Blister Tab'
      ]
    },
    {
      id: 'xeleratrs-compression',
      slug: 'xeleratrs-graduated-compression-socks',
      name: 'XELERATRS: Graduated Compression Socks (15–20 mmHg)',
      shortName: 'Xeleratrs Compression',
      collection: 'SC FIT',
      category: 'performance-socks',
      tags: ['compression-socks', 'performance-socks', 'mens-socks', 'womens-socks', 'knee-high-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Knee Length',
      fabric: 'Nylon Blend',
      price: 1450,
      compareAtPrice: 1690,
      rating: 5.0,
      reviewCount: 4,
      inStock: true,
      bestseller: true,
      popularity: 94,
      image: 'assets/images/prod-compression-knee.jpg',
      gallery: [
        'assets/images/prod-compression-knee.jpg',
        'assets/images/prod-compression-coral.jpg',
        'assets/images/prod-compression-lime.jpg'
      ],
      variants: [
        { name: 'Charcoal Cyan', hex: '#28A6C7', image: 'assets/images/prod-compression-knee.jpg' },
        { name: 'Stealth Coral', hex: '#D94D65', image: 'assets/images/prod-compression-coral.jpg' },
        { name: 'Volt Lime', hex: '#63B82C', image: 'assets/images/prod-compression-lime.jpg' }
      ],
      description: 'True medical-grade 15–20 mmHg graduated compression — tightest at the ankle and gently easing up the calf to boost venous circulation, reduce fatigue during long Dhaka commutes or international flights, and accelerate post-run muscle recovery.',
      composition: '74% Technical Micro-Nylon, 26% Medical-Grade Lycra Spandex',
      washCare: 'Hand wash or gentle cold cycle. Do not wring or bleach.',
      features: [
        '15–20 mmHg Graduated Fit',
        'Calf Fatigue Reduction',
        'Long-Flight DVT Support',
        'Ventilated Shin Ribs',
        'Zero-Pinch Wide Top Band',
        'Seamless Ergonomic Toe'
      ]
    },
    {
      id: 'gripprs-anti-slip',
      slug: 'gripprs-anti-slip-grip-socks',
      name: 'Gripprs: Anti-Slip Football & Training Grip Socks',
      shortName: 'Gripprs Anti-Slip',
      collection: 'SC FIT',
      category: 'performance-socks',
      tags: ['grip-socks', 'athletic-socks', 'performance-socks', 'mens-socks', 'crew-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Nylon Blend',
      price: 550,
      compareAtPrice: 650,
      rating: 5.0,
      reviewCount: 2,
      inStock: false,
      popularity: 91,
      image: 'assets/images/prod-athletic-teal.jpg',
      gallery: [
        'assets/images/prod-athletic-teal.jpg',
        'assets/images/prod-athletic-blue.jpg'
      ],
      description: 'Lock your foot inside your boot on Dhaka turf pitches. High-density PVC silicone grip pads across the sole eliminate internal slippage for explosive cuts and agility.',
      composition: '70% Combed Cotton, 25% Nylon, 5% Spandex + Silicone Grip Matrix',
      washCare: 'Wash inside-out in cold water to protect grip pads.',
      features: [
        '360° Silicone Grip Sole',
        'Zero-Slip Boot Lock',
        'Cushioned Achilles Pad',
        'Breathable Vent Zones',
        'Turf & Futsal Ready',
        'Arch Compression Wrap'
      ]
    },
    {
      id: 'yogis-pilates',
      slug: 'yogis-womens-anti-slip-yoga-socks',
      name: 'Yogis: Women’s Anti-Slip Yoga & Pilates Socks',
      shortName: 'Yogis Yoga Grip',
      collection: 'SC FIT',
      category: 'performance-socks',
      tags: ['yoga-pilates', 'grip-socks', 'performance-socks', 'womens-socks', 'no-show-socks', 'ankle-socks'],
      gender: 'Women',
      size: 'Small (UK 5-9)',
      length: 'No Show',
      fabric: 'Organic Bamboo',
      price: 590,
      compareAtPrice: 690,
      rating: 5.0,
      reviewCount: 2,
      inStock: true,
      popularity: 85,
      image: 'assets/images/prod-z-stripe.jpg',
      gallery: [
        'assets/images/prod-z-stripe.jpg',
        'assets/images/cat-womens.jpg'
      ],
      description: 'Hygienic studio traction crafted from silky organic bamboo yarn with discreet micro-grip sole dots for Pilates reformers, yoga mats, and barre sessions.',
      composition: '78% Organic Bamboo Viscose, 19% Polyamide, 3% Elastane',
      washCare: 'Cold gentle wash inside-out.',
      features: [
        'Non-Slip Studio Grip',
        'Anti-Bacterial Bamboo',
        'Low-Profile Ballet Cut',
        'Elastic Arch Cross-Stay',
        'Ultra-Soft Touch',
        'Breathable Knit'
      ]
    },
    {
      id: 'retros-organic',
      slug: 'retros-100-organic-cotton-socks',
      name: 'RETROS: 100% Organic Ribbed Crew Socks',
      shortName: 'Retros Organic',
      collection: 'SC FIT',
      category: 'performance-socks',
      tags: ['retro-socks', 'athleisure-socks', 'performance-socks', 'mens-socks', 'womens-socks', 'crew-socks', 'casual-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Combed Cotton',
      price: 490,
      compareAtPrice: 590,
      rating: 5.0,
      reviewCount: 4,
      inStock: true,
      bestseller: true,
      popularity: 93,
      image: 'assets/images/prod-athletic-crimson.jpg',
      gallery: [
        'assets/images/prod-athletic-crimson.jpg',
        'assets/images/prod-athletic-blue.jpg',
        'assets/images/cat-womens.jpg'
      ],
      description: 'Old-school court heritage reborn in plush organic cotton. Thick cushioned footbed with signature varsity ribs that pair cleanly with chunky sneakers or shorts.',
      composition: '85% Certified Organic Cotton, 13% Polyamide, 2% Elastane',
      washCare: 'Machine wash cold.',
      features: [
        'Plush Terry Footbed',
        'Vintage Ribbed Shaft',
        'Certified Organic Cotton',
        'Moisture Absorbent',
        'Seamless Toe Link',
        'Unisex Streetwear Fit'
      ]
    },
    {
      id: 'diabetic-comfort',
      slug: 'diabetic-non-binding-bamboo-socks',
      name: 'EaseFit: Non-Binding Diabetic Care Socks',
      shortName: 'EaseFit Diabetic',
      collection: 'SC FIT',
      category: 'performance-socks',
      tags: ['diabetic-socks', 'performance-socks', 'bamboo-socks', 'mens-socks', 'womens-socks', 'quarter-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Quarter Length',
      fabric: 'Organic Bamboo',
      price: 620,
      compareAtPrice: 720,
      rating: 5.0,
      reviewCount: 2,
      inStock: true,
      popularity: 82,
      image: 'assets/images/prod-bamboo-navy.jpg',
      gallery: [
        'assets/images/prod-bamboo-navy.jpg',
        'assets/images/prod-bamboo-green.jpg'
      ],
      description: 'Doctor-recommended loose-top, non-binding cuff engineered to leave zero elastic marks and encourage healthy foot circulation, knitted from naturally anti-microbial MOSO bamboo.',
      composition: '84% Organic MOSO Bamboo, 14% Polyamide, 2% Elastane',
      washCare: 'Gentle wash cold. Line dry.',
      features: [
        'Zero-Mark Loose Cuff',
        'Flat Seamless Toe',
        'Anti-Fungal Bamboo',
        'Moisture-Wicking Knit',
        'Extra-Gentle Stretch',
        'Sensitive-Skin Safe'
      ]
    },

    // ==================== SC LUXE (LUXURY SOCKS) ====================
    {
      id: 'bamboo-bliss',
      slug: 'bamboo-bliss-organic-moso-bamboo-socks',
      name: 'Bamboo Bliss: Premium Organic MOSO Bamboo Socks',
      shortName: 'Bamboo Bliss',
      collection: 'SC LUXE',
      category: 'luxury-socks',
      tags: ['organic-bamboo', 'bamboo-socks', 'luxury-socks', 'dress-socks', 'mens-socks', 'womens-socks', 'crew-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Organic Bamboo',
      price: 590,
      compareAtPrice: 690,
      rating: 5.0,
      reviewCount: 6,
      inStock: true,
      bestseller: true,
      popularity: 100,
      bulkTiered: true,
      image: 'assets/images/prod-bamboo-green.jpg',
      gallery: [
        'assets/images/prod-bamboo-green.jpg',
        'assets/images/prod-bamboo-burgundy.jpg',
        'assets/images/prod-bamboo-navy.jpg',
        'assets/images/prod-bamboo-teal.jpg',
        'assets/images/prod-bamboo-mustard.jpg'
      ],
      variants: [
        { name: 'Forest Green', hex: '#235237', image: 'assets/images/prod-bamboo-green.jpg' },
        { name: 'Royal Burgundy', hex: '#6B2135', image: 'assets/images/prod-bamboo-burgundy.jpg' },
        { name: 'Midnight Indigo', hex: '#1F3A5F', image: 'assets/images/prod-bamboo-navy.jpg' },
        { name: 'Cool Turquoise', hex: '#26787D', image: 'assets/images/prod-bamboo-teal.jpg' },
        { name: 'Amber Gold', hex: '#B58927', image: 'assets/images/prod-bamboo-mustard.jpg' }
      ],
      description: 'Crafted from 100% certified organic MOSO bamboo yarn, Bamboo Bliss delivers cashmere-like softness, natural silky lustre, and 3x superior odor resistance — built specifically to keep feet cool and dry through Dhaka’s warmest days.',
      composition: '82% Certified Organic MOSO Bamboo, 16% Polyamide, 2% Elastane',
      washCare: 'Cold gentle machine wash inside-out. Do not iron or bleach.',
      features: [
        '5x Softer Than Cotton',
        'Non-Binding Comfort Cuff',
        'Hand-Linked Seamless Toe',
        'Thermo-Regulating Fiber',
        'Naturally Anti-Odor',
        'Ultra-Fine 200N Gauge'
      ]
    },
    {
      id: 'diamond-lattice-egyptian',
      slug: 'the-diamond-lattice-egyptian-giza-45-socks',
      name: 'The Diamond Lattice — Egyptian Giza 45 Cotton Socks',
      shortName: 'The Diamond Lattice',
      collection: 'SC LUXE',
      category: 'luxury-socks',
      tags: ['egyptian-cotton', 'luxury-socks', 'dress-socks', 'mens-socks', 'crew-socks'],
      gender: 'Men',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Egyptian Cotton',
      price: 1790,
      compareAtPrice: 1990,
      rating: 5.0,
      reviewCount: 3,
      inStock: true,
      bestseller: true,
      popularity: 92,
      image: 'assets/images/prod-luxe-egyptian.jpg',
      gallery: [
        'assets/images/prod-luxe-egyptian.jpg',
        'assets/images/prod-luxe-burgundy.jpg',
        'assets/images/prod-luxe-emerald.jpg'
      ],
      variants: [
        { name: 'Mustard & Navy', hex: '#BA8B2E', image: 'assets/images/prod-luxe-egyptian.jpg' },
        { name: 'Bordeaux & Slate', hex: '#7C2634', image: 'assets/images/prod-luxe-burgundy.jpg' },
        { name: 'Emerald & Ink', hex: '#1F6349', image: 'assets/images/prod-luxe-emerald.jpg' }
      ],
      description: 'Knitted on ultra-fine 240-needle Italian Busi cylinders using rare extra-long-staple Egyptian Giza 45 cotton. Feather-thin, whisper-smooth, and tailored for Gulshan boardrooms and black-tie weddings.',
      composition: '85% Mercerized Egyptian Giza 45 Cotton, 13% Polyamide, 2% Elastane',
      washCare: 'Hand wash or delicate cold cycle in wash bag.',
      features: [
        '240-Needle Ultra-Fine Knit',
        'Rare Egyptian Giza 45',
        'Hand-Linked Invisible Toe',
        'Silky Mercerized Lustre',
        'Zero-Bulk Dress Fit',
        'Presentation Sleeve'
      ]
    },
    {
      id: 'fine-dual-tone',
      slug: 'the-fine-dual-tone-egyptian-cotton-socks',
      name: 'The Fine Dual Tone — Egyptian Giza 45 Cotton Socks',
      shortName: 'The Fine Dual Tone',
      collection: 'SC LUXE',
      category: 'luxury-socks',
      tags: ['egyptian-cotton', 'mercerized-cotton', 'luxury-socks', 'dress-socks', 'mens-socks', 'crew-socks'],
      gender: 'Men',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Mercerized Cotton',
      price: 1990,
      compareAtPrice: 2190,
      rating: 5.0,
      reviewCount: 2,
      inStock: true,
      popularity: 89,
      image: 'assets/images/prod-luxe-burgundy.jpg',
      gallery: [
        'assets/images/prod-luxe-burgundy.jpg',
        'assets/images/prod-luxe-egyptian.jpg',
        'assets/images/hero-luxury.jpg'
      ],
      description: 'Double-mercerized two-tone micro-weave that catches subtle light as you stride. Crafted for discerning executives who refuse ordinary socks.',
      composition: '86% Double-Mercerized Giza 45 Cotton, 12% Polyamide, 2% Elastane',
      washCare: 'Cold delicate wash. Lay flat to dry.',
      features: [
        '240N Italian Craftsmanship',
        'Double-Mercerized Sheen',
        'Zero-Seam Toe Link',
        'Breathable Executive Weight',
        'Reinforced Heel Guard',
        'SocksCult Luxe Edition'
      ]
    },
    {
      id: 'the-tribe-egyptian',
      slug: 'the-tribe-egyptian-cotton-socks',
      name: 'The Tribe — Mercerized Luxury Dress Socks',
      shortName: 'The Tribe Luxe',
      collection: 'SC LUXE',
      category: 'luxury-socks',
      tags: ['egyptian-cotton', 'mercerized-cotton', 'luxury-socks', 'dress-socks', 'mens-socks', 'womens-socks', 'crew-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Egyptian Cotton',
      price: 1790,
      compareAtPrice: 1990,
      rating: 5.0,
      reviewCount: 2,
      inStock: true,
      popularity: 87,
      image: 'assets/images/prod-luxe-emerald.jpg',
      gallery: [
        'assets/images/prod-luxe-emerald.jpg',
        'assets/images/prod-luxe-egyptian.jpg'
      ],
      description: 'Emerald micro-geometric elegance woven in ultra-fine Egyptian cotton. Pairs effortlessly with charcoal suits, navy blazers, or festive panjabis.',
      composition: '85% Egyptian Giza 45 Cotton, 13% Polyamide, 2% Elastane',
      washCare: 'Delicate cold wash.',
      features: [
        '240-Needle Precision',
        'Extra-Long Staple Cotton',
        'Hand-Linked Toe',
        'All-Day Cool Comfort',
        'Executive Rib Stay',
        'Signature Luxury Finish'
      ]
    },
    {
      id: 'bamboo-socks-box',
      slug: 'premium-organic-bamboo-socks-box-3-pairs',
      name: 'Premium Organic Bamboo Socks Box (3 Pairs)',
      shortName: 'Bamboo Socks Box (3)',
      collection: 'SC LUXE',
      category: 'gift-boxes',
      tags: ['organic-bamboo', 'bamboo-socks', 'luxury-socks', 'gift-boxes', 'dress-socks', 'mens-socks', 'womens-socks', 'crew-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Organic Bamboo',
      price: 1490,
      compareAtPrice: 1770,
      rating: 5.0,
      reviewCount: 5,
      inStock: true,
      bestseller: true,
      popularity: 98,
      image: 'assets/images/cat-gift-box.jpg',
      gallery: [
        'assets/images/cat-gift-box.jpg',
        'assets/images/prod-bamboo-green.jpg',
        'assets/images/prod-bamboo-burgundy.jpg',
        'assets/images/prod-bamboo-navy.jpg'
      ],
      description: 'Our signature matte-black & cyan magnetic keepsake box loaded with 3 pairs of ultra-soft Organic MOSO Bamboo crew socks (Forest Green, Midnight Indigo & Royal Burgundy). Ready to gift out of the parcel.',
      composition: '82% Certified Organic MOSO Bamboo, 16% Polyamide, 2% Elastane',
      washCare: 'Cold machine wash inside-out.',
      features: [
        '3 Pairs MOSO Bamboo',
        'Magnetic Keepsake Box',
        'Save ৳280 vs Singles',
        'Naturally Anti-Odor',
        'Hand-Linked Seamless Toe',
        'Ideal Dhaka Gift Box'
      ]
    },
    {
      id: 'merino-winter-luxe',
      slug: 'alpine-merino-wool-winter-socks',
      name: 'Alpine Merino Wool Winter Crew Socks',
      shortName: 'Merino Winter Luxe',
      collection: 'SC LUXE',
      category: 'luxury-socks',
      tags: ['merino-wool', 'cashmere', 'winter-socks', 'luxury-socks', 'mens-socks', 'womens-socks', 'crew-socks'],
      gender: 'Unisex',
      size: 'Free Size (UK 7-11)',
      length: 'Crew Length',
      fabric: 'Merino Wool',
      price: 1590,
      compareAtPrice: 1850,
      rating: 4.9,
      reviewCount: 2,
      inStock: true,
      popularity: 83,
      image: 'assets/images/prod-bamboo-burgundy.jpg',
      gallery: [
        'assets/images/prod-bamboo-burgundy.jpg',
        'assets/images/prod-bamboo-mustard.jpg'
      ],
      description: 'Itch-free superfine Australian Merino wool knitted for crisp Sylhet winter mornings, international travel, and cozy lounge evenings.',
      composition: '72% Superfine Merino Wool, 25% Polyamide, 3% Elastane',
      washCare: 'Cold wool-cycle wash. Dry flat.',
      features: [
        '19.5 Micron Itch-Free Wool',
        'Natural Thermal Warmth',
        'Odor-Free Multi-Day Wear',
        'Cushioned Sole Bed',
        'Seamless Toe Closure',
        'Winter Travel Essential'
      ]
    },
    {
      id: 'kids-fun-pack',
      slug: 'junior-cult-kids-funky-socks-3-pack',
      name: 'Junior Cult: Kids Funky Socks (Pack of 3)',
      shortName: 'Kids Funky 3-Pack',
      collection: 'SC FUN',
      category: 'kids-socks',
      tags: ['kids-socks', 'funky-socks', 'gift-boxes', 'crew-socks'],
      gender: 'Kids',
      size: 'Small (UK 5-9)',
      length: 'Crew Length',
      fabric: 'Combed Cotton',
      price: 890,
      compareAtPrice: 1090,
      rating: 5.0,
      reviewCount: 3,
      inStock: true,
      popularity: 86,
      image: 'assets/images/hero-funky.jpg',
      gallery: [
        'assets/images/hero-funky.jpg',
        'assets/images/prod-dalmatian.jpg',
        'assets/images/prod-3d-mustard.jpg'
      ],
      description: 'Three joyful, skin-friendly organic combed cotton crew pairs built for playgrounds, school days, and fearless little explorers (Ages 6–12).',
      composition: '85% Organic Combed Cotton, 13% Polyamide, 2% Elastane',
      washCare: 'Machine wash cold. Tumble dry low.',
      features: [
        'Pack of 3 Colorful Pairs',
        'Soft Irritation-Free Seam',
        'Stay-Up Playtime Cuff',
        'Organic Combed Cotton',
        'Colorfast Jacquard Knit',
        'Ages 6–12 Comfort Fit'
      ]
    }
  ],

  collections: {
    'all': {
      title: 'ALL SOCKS',
      eyebrow: 'SOCKSCULT STORE',
      heroImage: 'assets/images/hero-funky.jpg',
      intro: 'Explore Dhaka’s boldest destination for funky jacquard socks, engineered athletic performance gear, and ultra-fine 240-needle luxury dress socks. Free shipping across Bangladesh on orders ৳999+.',
      themes: [
        { label: 'SC FUN', route: '#/shop/funky-socks' },
        { label: 'SC FIT', route: '#/shop/performance-socks' },
        { label: 'SC LUXE', route: '#/shop/luxury-socks' },
        { label: 'GIFT BOXES', route: '#/shop/gift-boxes' }
      ]
    },
    'funky-socks': {
      title: 'FUNKY SOCKS',
      eyebrow: 'SC FUN COLLECTION',
      heroImage: 'assets/images/hero-funky.jpg',
      intro: 'Expressive 200-needle jacquard-knitted socks designed in Dhaka to turn heads everywhere you step. Woven from breathable organic combed cotton — never printed, always colorfast.',
      themes: [
        { label: 'food & chai', route: '#/shop/food-theme' },
        { label: 'animal theme', route: '#/shop/animal-theme' },
        { label: 'science & geek', route: '#/shop/science-geek' },
        { label: 'games & sports', route: '#/shop/games-sports' }
      ]
    },
    'performance-socks': {
      title: 'PERFORMANCE SOCKS',
      eyebrow: 'SC FIT COLLECTION',
      heroImage: 'assets/images/hero-performance.jpg',
      intro: 'Engineered for Hatirjheel runs, turf football, studio Pilates, and 15–20 mmHg graduated compression recovery. Purpose-built technical yarns that keep active feet blister-free and supported.',
      themes: [
        { label: 'athletic', route: '#/shop/athletic-socks' },
        { label: 'compression', route: '#/shop/compression-socks' },
        { label: 'grip socks', route: '#/shop/grip-socks' },
        { label: 'yoga & pilates', route: '#/shop/yoga-pilates' }
      ]
    },
    'luxury-socks': {
      title: 'LUXURY SOCKS',
      eyebrow: 'SC LUXE COLLECTION',
      heroImage: 'assets/images/hero-luxury.jpg',
      intro: 'Ultra-fine 240-needle Egyptian Giza 45 cotton, organic MOSO bamboo, and superfine Merino wool. Hand-linked seamless toes and refined lustre crafted for Gulshan boardrooms and special occasions.',
      themes: [
        { label: 'egyptian cotton', route: '#/shop/egyptian-cotton' },
        { label: 'organic bamboo', route: '#/shop/bamboo-socks' },
        { label: 'mercerized', route: '#/shop/mercerized-cotton' },
        { label: 'merino wool', route: '#/shop/merino-wool' }
      ]
    },
    'mens-socks': {
      title: "MEN'S SOCKS",
      eyebrow: 'SOCKS FOR HIM',
      heroImage: 'assets/images/cat-mens.jpg',
      intro: 'From boardroom-ready Egyptian Giza 45 dress socks to conversation-starting funky prints and marathon compression pairs — tailored for every outfit in his wardrobe.',
      themes: [
        { label: 'funky socks', route: '#/shop/funky-socks' },
        { label: 'dress socks', route: '#/shop/dress-socks' },
        { label: 'bamboo socks', route: '#/shop/bamboo-socks' },
        { label: 'athletic socks', route: '#/shop/athletic-socks' }
      ]
    },
    'womens-socks': {
      title: "WOMEN'S SOCKS",
      eyebrow: 'SOCKS FOR HER',
      heroImage: 'assets/images/cat-womens.jpg',
      intro: 'Playful colors, cloud-soft organic bamboo, studio-ready Pilates grip pairs, and cozy retro ribs crafted for all-day Dhaka comfort.',
      themes: [
        { label: 'fun socks', route: '#/shop/funky-socks' },
        { label: 'bamboo socks', route: '#/shop/bamboo-socks' },
        { label: 'yoga socks', route: '#/shop/yoga-pilates' },
        { label: 'retro socks', route: '#/shop/retro-socks' }
      ]
    },
    'kids-socks': {
      title: 'KIDS SOCKS',
      eyebrow: 'JUNIOR CULT',
      heroImage: 'assets/images/hero-funky.jpg',
      intro: 'Super-soft organic combed cotton socks bursting with fun colors and zero-irritation seamless toes for kids who never sit still.',
      themes: [
        { label: 'funky packs', route: '#/shop/kids-socks' },
        { label: 'build gift box', route: '#/build-gift-box' }
      ]
    },
    'gift-boxes': {
      title: 'GIFT BOXES',
      eyebrow: 'THE GIFT OF SOCKS',
      heroImage: 'assets/images/cat-gift-box.jpg',
      intro: 'Curated magnetic keepsake boxes or build your own 3+ pair custom gift box — ideal for Eid, Pohela Boishakh, birthdays, anniversaries, and Dhaka corporate gifting.',
      themes: [
        { label: 'build your own box', route: '#/build-gift-box' },
        { label: 'bamboo box', route: '#/product/premium-organic-bamboo-socks-box-3-pairs' },
        { label: 'custom corporate', route: '#/custom-socks' }
      ]
    }
  },

  testimonials: [
    {
      title: 'Amazing Socks!',
      quote: 'The website photos honestly don’t even capture how lush the knit feels in person. Wore the Bamboo Bliss pair for 12 hours in Dhaka heat — zero odor and crazy soft!',
      author: 'Tanvir A.',
      city: 'Gulshan, Dhaka'
    },
    {
      title: 'Love For Patterns',
      quote: 'My obsession with quirky socks started when I found SocksCult’s 3D Mustard and Tong Chai pairs. Every time I sit at a café in Banani, someone asks where I got them!',
      author: 'Nafisa R.',
      city: 'Banani, Dhaka'
    },
    {
      title: 'Same-Day Dhaka Delivery!',
      quote: 'Ordered a Bamboo Gift Box for my husband’s birthday morning and it arrived at our Dhanmondi doorstep the very same afternoon in gorgeous magnetic packaging!',
      author: 'Maliha S.',
      city: 'Dhanmondi, Dhaka'
    },
    {
      title: 'World-Class Quality',
      quote: 'Surprised to see 240-needle Egyptian cotton dress socks of this calibre right here in Bangladesh! The Diamond Lattice pair feels better than luxury European brands I’ve owned.',
      author: 'Farhan K.',
      city: 'Uttara, Dhaka'
    },
    {
      title: 'Impeccable Subscription',
      quote: 'Signed up for the 6-month Sock-Scribe plan. From the timely monthly drop in Chattogram to the surprise designs every single box, my sock drawer has never looked sharper.',
      author: 'Tahmid H.',
      city: 'Chattogram'
    },
    {
      title: 'Runners’ Dream',
      quote: 'I train for half-marathons around Hatirjheel. Predatrs athletic socks + Xeleratrs compression socks completely eliminated my heel blisters and calf soreness.',
      author: 'Rafiqul M.',
      city: 'Mirpur, Dhaka'
    },
    {
      title: '10 Out of 5 Stars',
      quote: 'Messaged their WhatsApp support about corporate custom socks for our tech startup in Mohakhali — super responsive team and our 250 branded pairs turned out phenomenal!',
      author: 'Zarin T.',
      city: 'Mohakhali, Dhaka'
    }
  ],

  productReviews: [
    { id: 'r1', productId: 'donut-coffee', author: 'Samira N.', city: 'Banani, Dhaka', rating: 5, verified: true, hasImage: true, date: '2 weeks ago', title: 'Best conversation starter!', body: 'SocksCult Donut & Coffee socks are as refreshing as my morning brew. Super comfy, soft, and didn’t fade a bit after multiple washes.' },
    { id: 'r2', productId: 'bamboo-bliss', author: 'Arifur R.', city: 'Gulshan 2, Dhaka', rating: 5, verified: true, hasImage: true, date: '1 week ago', title: 'Cashmere-soft in Dhaka humidity', body: 'Switched my entire weekday rotation to Bamboo Bliss. The non-binding cuff leaves zero marks and my feet actually stay cool all day.' },
    { id: 'r3', productId: 'bamboo-bliss', author: 'Nusrat J.', city: 'Dhanmondi, Dhaka', rating: 5, verified: true, hasImage: false, date: '3 weeks ago', title: 'Bought the 3-pair box too', body: 'Started with Forest Green and immediately came back for the Royal Burgundy and Midnight Indigo. Worth every Taka.' },
    { id: 'r4', productId: 'predatrs-athletic', author: 'Shadman K.', city: 'Bashundhara R/A', rating: 5, verified: true, hasImage: true, date: '5 days ago', title: 'Locked-in arch support', body: 'Wore these for 10K training and indoor futsal. The L/R anatomical contour actually makes a noticeable difference.' },
    { id: 'r5', productId: 'xeleratrs-compression', author: 'Dr. Mahmudul H.', city: 'Sylhet', rating: 5, verified: true, hasImage: false, date: '1 month ago', title: 'Lifesaver for 12-hour shifts', body: 'True 15–20 mmHg graduated compression without cutting into the back of the knee. Super fast delivery to Sylhet via Steadfast/RedX.' },
    { id: 'r6', productId: 'diamond-lattice-egyptian', author: 'Imran Chowdhury', city: 'Baridhara, Dhaka', rating: 5, verified: true, hasImage: true, date: '10 days ago', title: 'Pure executive refinement', body: 'Ultra-thin 240-needle weave fits effortlessly inside Italian leather oxfords. You can immediately feel the Giza 45 cotton difference.' },
    { id: 'r7', productId: '3d-mustard', author: 'Raisa M.', city: 'Uttara, Dhaka', rating: 5, verified: true, hasImage: false, date: '2 weeks ago', title: 'Colors pop like crazy', body: 'Gifted these with the ৳80 premium gift wrap and personalized card — my brother loved them!' }
  ],

  pressLogos: [
    { name: 'THE DAILY STAR', abbr: 'DS', sub: 'Lifestyle' },
    { name: 'ICE TODAY', abbr: 'ICE', sub: 'Fashion' },
    { name: 'PROTHOM ALO', abbr: 'PA', sub: 'Style' },
    { name: 'DHAKA TRIBUNE', abbr: 'DT', sub: 'Showtime' },
    { name: 'CANVAS MAG', abbr: 'CNV', sub: 'Culture' },
    { name: 'FUTURE STARTUP', abbr: 'FS', sub: 'D2C Spotlight' },
    { name: 'TBS LIFESTYLE', abbr: 'TBS', sub: 'Business Standard' },
    { name: 'HIFI PUBLIC', abbr: 'HFP', sub: 'Streetwear' },
    { name: 'HAL FASHION', abbr: 'HAL', sub: 'Trending' },
    { name: 'STAR LIFESTYLE', abbr: 'SL', sub: 'Weekly' },
    { name: 'BANGLA TRIBUNE', abbr: 'BT', sub: 'Features' },
    { name: 'DHAKA INSIDER', abbr: 'DI', sub: 'Editors Pick' }
  ],

  faqs: [
    {
      q: 'What is SocksCult, and what makes it different from other sock brands in Bangladesh?',
      a: 'Born in Dhaka, SocksCult is Bangladesh’s first design-led premium socks house built on world-class hosiery craftsmanship. Instead of treating socks as an afterthought, we craft three dedicated lines — SC FUN, SC FIT, and SC LUXE — using 200-needle jacquard and ultra-fine 240-needle knitting, organic combed cotton, certified MOSO bamboo, and Egyptian Giza 45 cotton.'
    },
    {
      q: 'What are SC FUN, SC FIT, and SC LUXE?',
      a: 'SC FUN celebrates Dhaka’s vibrant creativity through bold, quirky, woven-pattern funky socks. SC FIT engineers technical athletic, turf grip, yoga/Pilates, diabetic care, and 15–20 mmHg graduated compression socks. SC LUXE delivers refined dress socks knitted from Egyptian Giza 45 cotton, organic MOSO bamboo, mercerized cotton, and superfine Merino wool.'
    },
    {
      q: 'How fast is delivery in Dhaka and across Bangladesh?',
      a: 'Orders inside Dhaka Metro (Banani, Gulshan, Dhanmondi, Uttara, Mirpur, Bashundhara, Mohammadpur & more) are dispatched the same day for 24–48 hour delivery (৳70 flat rate, FREE on orders ৳999+). Nationwide delivery across all 64 districts (Chattogram, Sylhet, Rajshahi, Khulna, Cumilla, Bogura, etc.) takes 2–4 business days (৳120 flat rate, FREE on orders ৳999+).'
    },
    {
      q: 'What payment methods do you accept in Bangladesh?',
      a: 'We support seamless payments via bKash, Nagad, Rocket, Visa, MasterCard, and American Express through SSLCommerz verified checkout, as well as Cash on Delivery (COD) nationwide across all 64 districts.'
    },
    {
      q: 'What materials are used in SocksCult socks?',
      a: 'Every yarn is chosen for Bangladesh’s climate and purpose: breathable organic combed cotton for everyday SC FUN pairs, naturally anti-odor thermo-regulating MOSO bamboo for humid Dhaka days, technical moisture-wicking nylon/Lycra for SC FIT sport pairs, and extra-long-staple Egyptian Giza 45 cotton for SC LUXE dress socks.'
    },
    {
      q: 'Does SocksCult manufacture custom socks for brands and corporate gifting in Bangladesh?',
      a: 'Yes! Our Dhaka B2B studio designs and knits custom-branded socks for corporate gifting, tech startups, universities, marathons, weddings, and events — complete with woven logos, brand-matched Pantone colors, and custom packaging boxes starting from just 50 pairs.'
    }
  ],

  bdLocations: [
    'Dhaka — Banani / Gulshan / Baridhara',
    'Dhaka — Dhanmondi / Lalmatia / Mohammadpur',
    'Dhaka — Uttara / Nikunja / Bashundhara R/A',
    'Dhaka — Mirpur / Pallabi / Cantonment',
    'Dhaka — Motijheel / Ramna / Old Dhaka',
    'Chattogram Metro',
    'Sylhet Metro',
    'Rajshahi Metro',
    'Khulna Metro',
    'Cumilla / Narayanganj / Gazipur',
    'Bogura / Rangpur / Mymensingh',
    'Barishal / Cox’s Bazar / Other District'
  ]
};
