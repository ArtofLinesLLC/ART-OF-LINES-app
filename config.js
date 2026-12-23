// Everything you are likely to change lives in this file.
window.APP = {
  store: 'https://theartoflines.com',
  api: 'https://theartoflines.myshopify.com/api/2026-10/graphql.json', // public Storefront API, no key needed
  images: 'https://cdn.shopify.com/s/files/1/0639/6189/1034/files/',
  welcomeCode: 'JOINTHELINE15',          // first-order code offered in the bag
  welcomeText: '15% off your first order',
  freeShipping: 100,                     // US free-shipping threshold in dollars
  logo: 'Art-of-Lines-logo-white-clear.png',
  // Home screen, matched to the website theme "Worn Loud (Live)". Photos and video come from Shopify > Content > Files.
  hero: { image: 'orbit-worn-hero.jpg', alt: 'Model wearing the black and white Orbit Cropped Zip Jacket with gold jewelry and a zebra-print mask',
    title: 'Every line has a story', product: 'orbit-cropped-zip-jacket', button: 'Shop the Orbit jacket',
    text: 'Freehand abstract art, drawn by one self-taught artist and printed on pieces made just for you. Wearable art for people who refuse to blend in.' },
  motion: { title: 'Alien Wisdom, in motion', text: 'Handwritten phrases and doodled marks from hood to hem. A journal you can wear.', product: 'thoughts-cotton-hoodie', button: 'Shop the hoodie',
    video: 'https://cdn.shopify.com/videos/c/vp/96e6f9121b1d44fe8b81cfc7c511958f/96e6f9121b1d44fe8b81cfc7c511958f.HD-720p-3.0Mbps-106389100.mp4',
    poster: 'preview_images/96e6f9121b1d44fe8b81cfc7c511958f.thumbnail.0000000000.jpg' },
  looks: { title: 'Worn Loud', note: 'Model photos are AI-styled. Product photos show the exact print.', items: [
    ['capsule-bomber-jacket', 'capsule-worn-miami-toned.jpg', 'Model wearing the Capsule Bomber Jacket on a pink art deco street'],
    ['revolution-womens-micro-rib-racer-tank-top', 'revolution-tank-worn-1.jpg', 'Model wearing the black Revolution racer tank top against a teal wall', 'Revolution Racer Tank Top'],
    ['prisim-pulse-chiffon-cropped-jacket', 'prisim-pulse-worn-1.jpg', 'Model wearing the Prisim Pulse cropped jacket and track pants under neon lights'],
    ['abstract-marbled-umbrella', 'marbled-umbrella-worn-toned.jpg', 'Two models on a beach under the Abstract Marbled Umbrella']
  ] },
  about: { title: 'Art without boundaries', text: 'Raw, rare, and unapologetically bold. Each piece is a journey. Each design, a statement.' },
  artist: { title: 'Meet the artist', image: 'art-of-lines-artist-at-work.jpg', alt: 'The artist drawing freehand white line art on a black canvas, wearing hand-painted jeans',
    text: 'Born in Brooklyn, NY, raised between Georgia and Virginia, this self-taught artist found her voice through freehand design and abstract expression. Every design begins with a free hand and ends with a vision.' },
  artworks: [
    ['alien-wisdom', 'Alien Wisdom', 'Signals, worn out loud', 'thoughts-mineral-washed-crop-hoodie'],
    ['static', 'Static', 'Layered, stained-glass color', 'static-weekender-bag'],
    ['akashic', 'Akashic', 'One drawing, tees to shorts', 'akashic-crop-top'],
    ['hyperline', 'Hyperline', 'Sharp, fast lines over black', 'hyperline-teal-windbreaker'],
    ['orbit', 'Orbit', 'Circular, orbiting line work', 'orbit-sports-duffle-bag'],
    ['elite-frequency', 'Elite Frequency', 'The newest drawing', 'elite-frequency-graphic-t-shirt']
  ],
  moved: { thoughts: 'alien-wisdom' }, // old collection address: new address, so shared links keep working
  departments: [
    ['new-arrivals', 'New drop'], ['best-sellers', 'Best sellers'], ['womens', 'Women'],
    ['mens-art-of-lines-collection', 'Men'], ['kids', 'Kids'], ['hoodies', 'Men’s hoodies'],
    ['sweaters-hoodies', 'Women’s hoodies'], ['jackets', 'Men’s jackets'], ['bombers', 'Women’s jackets'],
    ['swimsuits', 'Swim'], ['hats', 'Hats'], ['duffle-bag', 'Bags'], ['aol-socks', 'Socks'],
    ['home-goods', 'Home & living'], ['yoga-mat', 'Yoga mats']
  ],
  links: [
    ['Instagram', 'https://www.instagram.com/theartoflines.com_/'],
    ['TikTok', 'https://www.tiktok.com/@nailahasiya36'],
    ['Online gallery', 'https://opensea.io/TheArtofLines'],
    ['Shipping', 'https://theartoflines.com/policies/shipping-policy'],
    ['Returns', 'https://theartoflines.com/policies/refund-policy'],
    ['Privacy', 'https://theartoflines.com/policies/privacy-policy']
  ]
};
