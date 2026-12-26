// Everything you are likely to change lives in this file.
window.APP = {
  store: 'https://theartoflines.com',
  api: 'https://theartoflines.myshopify.com/api/2026-10/graphql.json', // public Storefront API, no key needed
  images: 'https://cdn.shopify.com/s/files/1/0639/6189/1034/files/',
  welcomeCode: 'JOINTHELINE15',          // first-order code offered in the bag
  // top bar: text, then where it leads ('' for nowhere). They take turns, as on the website
  announce: [['15% off your first order with code JOINTHELINE15', '#c-new-arrivals'], ['Free US shipping over $100', '']],
  marquee: 'Free US shipping over $100', // moving band above Join the Line
  freeShipping: 100,                     // US free-shipping threshold in dollars
  logo: 'Art-of-Lines-logo-white-clear.png',
  // Home screen, matched to the website theme "Worn Loud (Live)". Photos and video come from Shopify > Content > Files.
  hero: { image: 'orbit-worn-street-clean.jpg', alt: 'Model in the Orbit Cropped Zip Jacket, gold jewelry and zebra-print mask, looking up at the camera on a dark street',
    title: 'Every line has a story', product: 'orbit-cropped-zip-jacket', button: 'Shop the Orbit Jacket',
    text: 'Freehand abstract art, drawn by one self-taught artist and printed on pieces made just for you. Drawn by hand. Worn out loud. Art for people who refuse to blend in.' },
  motion: { title: 'Alien Wisdom, in motion', text: 'Handwritten phrases and doodled marks from hood to hem. A journal you can wear.', product: 'thoughts-cotton-hoodie', button: 'Shop the Hoodie',
    image: 'art-of-lines-script-hoodie.jpg', imageAlt: 'The Alien Wisdom hoodie covered in handwritten phrases',
    video: 'https://cdn.shopify.com/videos/c/vp/96e6f9121b1d44fe8b81cfc7c511958f/96e6f9121b1d44fe8b81cfc7c511958f.HD-720p-3.0Mbps-106389100.mp4',
    poster: 'preview_images/96e6f9121b1d44fe8b81cfc7c511958f.thumbnail.0000000000.jpg' },
  looks: { title: 'Worn Loud', note: 'Model photos are AI-styled. Product photos show the exact print.', items: [
    ['hyperline-black-n-white-windbreaker', 'hyperline-black-white-street-worn.png', 'Man wearing the Hyperline Black N White Windbreaker with a gold chain, standing on a dark city street at night'],
    ['capsule-bomber-jacket', 'capsule-sleeves-miami.jpg', 'Model wearing the Capsule Bomber Jacket on a pink art deco street'],
    ['prisim-pulse-chiffon-cropped-jacket', 'prisim-pulse-worn-1.jpg', 'Model wearing the Prisim Pulse cropped jacket and track pants under neon lights'],
    ['flow-2-mens-bomber-jacket', 'flow-2-bomber-street-worn.png', 'Man with locs wearing the Flow 2 Men’s Bomber Jacket over a black tee, standing on a dark city street at night']
  ] },
  // "See it worn" photos on product pages, as on the website
  worn: {
    'orbit-cropped-zip-jacket': ['orbit-worn-1.jpg', 'orbit-worn-gold-clean.jpg', 'orbit-worn-street-clean.jpg'],
    'capsule-bomber-jacket': ['capsule-sleeves-miami.jpg', 'capsule-sleeves-sunlit.jpg', 'capsule-sleeves-shade.jpg'],
    'revolution-womens-micro-rib-racer-tank-top': ['revolution-tank-worn-1.jpg', 'revolution-tank-worn-2.jpg'],
    'prisim-pulse-chiffon-cropped-jacket': ['prisim-pulse-worn-1.jpg', 'prisim-pulse-worn-2.jpg'],
    'prisim-pulse-womens-track-pants': ['prisim-pulse-worn-1.jpg', 'prisim-pulse-worn-2.jpg'],
    'intellect-drops-crop-hoodie': ['intellect-drops-worn.jpg'], 'intellectual-drip-sweatpants': ['intellect-drops-worn.jpg'],
    'abstract-marbled-umbrella': ['marbled-umbrella-worn.jpg'], 'hyperline-yellow-windbreaker': ['hyperline-yellow-worn.jpg'],
    'hyperline-black-n-white-windbreaker': ['hyperline-black-white-street-worn.png'], 'flow-2-mens-bomber-jacket': ['flow-2-bomber-street-worn.png']
  },
  // "See it worn" videos: [video, still photo]
  wornVideo: {
    'orbit-cropped-zip-jacket': ['https://cdn.shopify.com/videos/c/vp/85dbefd0c1c441a1b58359ec6432ad11/85dbefd0c1c441a1b58359ec6432ad11.HD-720p-2.1Mbps-106389137.mp4', 'preview_images/85dbefd0c1c441a1b58359ec6432ad11.thumbnail.0000000000.jpg'],
    'thoughts-cotton-hoodie': ['https://cdn.shopify.com/videos/c/vp/96e6f9121b1d44fe8b81cfc7c511958f/96e6f9121b1d44fe8b81cfc7c511958f.HD-720p-3.0Mbps-106389100.mp4', 'preview_images/96e6f9121b1d44fe8b81cfc7c511958f.thumbnail.0000000000.jpg']
  },
  // display order from Shopify, refreshed live when the app opens
  order: {
    'new-arrivals': ['elite-frequency-graphic-t-shirt', 'elite-frequency-classic-tee', 'orbit-cropped-zip-jacket', 'orbit-bucket-hat', 'orbit-sports-duffle-bag', 'flow-2-mens-windbreaker', 'flow-2-mens-bomber-jacket', 'flow-2-womens-bomber-jacket', 'flow-2-ultra-cotton-t-shirt', 'flow-2-rib-shorts', 'liquid-axis-slippers', 'unisex-oversized-plaid-color-block-shirt'],
    'best-sellers': ['thoughts-cotton-hoodie', 'hyperline-teal-windbreaker', 'capsule-bomber-jacket', 'elite-frequency-graphic-t-shirt', 'prisim-pulse-chiffon-cropped-jacket', 'prisim-pulse-womens-track-pants', 'rasta-mens-casual-beach-shorts', 'thoughts-mineral-washed-crop-hoodie', 'bold-lion-graphic-tee', 'future-flex-skater-dress', 'amerikkka-graphic-tee', 'revolution-womens-micro-rib-racer-tank-top']
  },
  about: { title: 'Art Without Boundaries', button: 'Shop Best Sellers', paragraphs: [
    'Enter a world where rules don’t exist and art tells the story. Art of Lines is a freehand abstract collection. Raw, rare, and unapologetically bold. A pure creative expression brought to life on unique, original pieces designed for the bold and the creative.<br>Each piece is a journey. Each design, a statement. A tribute to the beauty of imperfection and the power of individuality. This is creativity without boundaries. No rules. No filter. For those who refuse to blend in and dare to wear something that moves people.',
    'Live Bold! Wear You!'] },
  artist: { caption: 'Every Line Tells a Story', title: 'Meet the Artist', image: 'art-of-lines-artist-at-work.jpg', alt: 'The artist drawing freehand white line art on a black canvas, wearing hand-painted jeans',
    button: 'Shop the Collection', paragraphs: [
    'Born in Brooklyn, NY, raised between Georgia and Virginia, this self-taught artist found her voice through freehand design and abstract expression. Now based in Florida and a proud mother of three, she channels the experiences of a life well-lived into every line she creates.',
    'With no formal training — only raw talent, imagination, and an unstoppable drive — she has built the Art of Lines collection from the ground up, with one simple goal: to share her art with the world. Every design begins with a free hand and ends with a vision. The colors come alive, and the art becomes something you can wear.',
    'She creates for the imaginative, the expressive, and the boldly unique. For those who see beauty where others see blank space. For those who believe that life isn’t just something you live — it’s something you create.',
    '<b>“I do this for the love of art. It frees the mind. Follow your passion, and never let the noise of life drown out your dreams.”</b>',
    '<em>Life is Art.</em>',
    'Check out the Art of Lines <a class="under" href="https://opensea.io/theartoflines" target="_blank" rel="noopener">NFTs</a>'] },
  follow: { title: 'Watch the line become a piece', text: 'Drawings in progress, drop previews, and how you style it. Wearing Art of Lines? Tag <b>#WearTheLine</b> to be featured.',
    buttons: [['Follow on Instagram', 'https://www.instagram.com/theartoflines.com_/'], ['Follow on TikTok', 'https://www.tiktok.com/@nailahasiya36']] },
  join: { title: 'JOIN THE LINE', text: 'First look at new drops, behind-the-art stories, and 15% off your first order. Use code <b>JOINTHELINE15</b> at checkout.',
    // Shopify only accepts signups typed on the website itself, so the email box opens the website at its own signup (a short page that has it)
    link: 'https://theartoflines.com/search#:~:text=JOIN%20THE%20LINE' },
  homeArt: ['alien-wisdom', 'flow', 'capsule', 'hyperline', 'static', 'akashic'], // "Shop by Artwork" on the home screen, in the website's order
  // address, name, line, product whose photo is used, then the collection's own photo if it has one (updates itself from Shopify)
  artworks: [
    ['alien-wisdom', 'Alien Wisdom', 'Signals, worn out loud', 'thoughts-mineral-washed-crop-hoodie', 'https://cdn.shopify.com/s/files/1/0639/6189/1034/collections/art-of-lines-script-hoodie.jpg?v=1798100190'],
    ['flow', 'Flow', 'A dance within the lines', 'flow-2-mens-bomber-jacket'],
    ['capsule', 'Capsule', '“Never tell me no.”', 'capsule-bomber-jacket'],
    ['earth-belongs-to-us', 'Earth Belongs to Us', 'Say it out loud. Then wear it.', 'earth-belongs-to-us-mens-bomber-jacket'],
    ['static', 'Static', 'Layered, stained-glass color', 'static-weekender-bag', 'https://cdn.shopify.com/s/files/1/0639/6189/1034/collections/15660672565277184175_2048_268f3347-ba51-4c84-b45f-809a06a05399.jpg?v=1798100190'],
    ['akashic', 'Akashic', 'One drawing, tees to shorts', 'akashic-crop-top', 'https://cdn.shopify.com/s/files/1/0639/6189/1034/collections/all-over-print-cotton-crop-top-white-front-6a87e1e29ee98_9949342c-dc9b-48ef-b7a4-0d356c310c41.jpg?v=1798102654'],
    ['hyperline', 'Hyperline', 'Sharp, fast lines over black', 'hyperline-teal-windbreaker', 'https://cdn.shopify.com/s/files/1/0639/6189/1034/collections/all-over-print-mens-windbreaker-black-front-66d49cfd05f93.jpg?v=1794420948'],
    ['orbit', 'Orbit', 'Circular, orbiting line work', 'orbit-sports-duffle-bag'],
    ['elite-frequency', 'Elite Frequency', 'The newest drawing', 'elite-frequency-graphic-t-shirt']
  ],
  moved: { thoughts: 'alien-wisdom' }, // old collection address: new address, so shared links keep working
  // old product address: new address, so shared links, saved pieces and bags keep working after a rename
  renamed: {
    'stop-mens-slides': 'capsule-mens-slides', 'stop-womens-slide': 'capsule-womens-slide', 'stop-womens-slip-on-canvas': 'capsule-womens-slip-on-canvas',
    'g-mens-bomber-jacket': 'earth-belongs-to-us-mens-bomber-jacket', 'f-womens-all-over-print-bomber-jacket': 'earth-belongs-to-us-womens-bomber-jacket',
    'g-womens-all-over-print-hoodie': 'earth-belongs-to-us-womens-hoodie', 'g-womens-slides': 'earth-belongs-to-us-womens-slides',
    'flow-mens-bomber-jacket': 'flow-2-mens-bomber-jacket', 'flow-womens-bomber-jacket': 'flow-2-womens-bomber-jacket', 'flow-rib-shorts': 'flow-2-rib-shorts',
    'frequency-cotton-pillow': 'capsule-cotton-pillow', 'unique-phase-2-yoga-mat': 'chaos-yoga-mat', 'symmetry-of-chaos-sports-duffle-bag': 'chaos-duffle-bag',
    'symmetry-of-chaos-mens-joggers': 'chaos-mens-joggers', 'press-play-womens-satin-pajama-pants': 'chaos-womens-satin-pajama-pants'
  },
  // The menu, same as the website's (Shopify > Content > Menus > main-menu-stage). [collection, name, [[collection, name], ...]]
  menu: [
    ['new-arrivals', 'New Drop'], ['best-sellers', 'Best Sellers'],
    ['womens', 'Women', [['bombers', 'Jackets & Bombers'], ['sweaters-hoodies', 'Hoodies & Sweaters'], ['t-shirts', 'T-Shirts'], ['women-tops', 'Tops, Tanks & Dresses'],
      ['womans-pants', 'Pants & Shorts'], ['athletic-gear', 'Activewear'], ['swimsuits', 'Swim'], ['van-style', 'Shoes & Slides']]],
    ['mens-art-of-lines-collection', 'Men', [['jackets', 'Jackets & Bombers'], ['hoodies', 'Hoodies & Sweaters'], ['t-shirts-1', 'T-Shirts'], ['polo-shirts', 'Polos'],
      ['pants', 'Pants & Joggers'], ['shorts', 'Shorts & Swim'], ['slides', 'Slides & Slippers']]],
    ['kids', 'Kids'],
    ['home-goods', 'Home & Living', [['throw-blankets', 'Throw Blankets'], ['sheets-pillows', 'Pillows & Wall Art'], ['mugs-tumblers', 'Mugs & Drinkware'], ['yoga-mat', 'Yoga Mats'],
      ['accessories', 'Bags & Accessories'], ['hats', 'Hats']]]
  ], // "Shop by Artwork" is added from the artworks list above
  artistLinks: [['Our Story', 'https://theartoflines.com/pages/our-story'], ['Online Gallery', 'https://oncyber.io/artoflines2'], ['OpenSea', 'https://opensea.io/TheArtofLines'], ['Contact Us', 'https://theartoflines.com/pages/contact']],
  // bottom of every screen, same as the website footer
  footer: { logo: 'Art-of-Lines-logo-lime-clear.png', sign: 'Live Bold! Wear You!',
    text: 'Art without boundaries. Expression without limits. A rare collection built to inspire creativity and celebrate the beauty of abstract art — one unique piece at a time.' },
  links: [
    ['Contact Us', 'https://theartoflines.com/pages/contact'],
    ['Shipping', 'https://theartoflines.com/policies/shipping-policy'],
    ['Returns', 'https://theartoflines.com/policies/refund-policy'],
    ['Our Story', 'https://theartoflines.com/pages/our-story']
  ],
  social: [['Instagram', 'https://www.instagram.com/theartoflines.com_/'], ['TikTok', 'https://www.tiktok.com/@nailahasiya36'], ['X', 'https://twitter.com/ArtofLines2']],
  legal: [['Privacy policy', 'https://theartoflines.com/policies/privacy-policy'], ['Terms of service', 'https://theartoflines.com/policies/terms-of-service'], ['Contact information', 'https://theartoflines.com/policies/contact-information']]
};
