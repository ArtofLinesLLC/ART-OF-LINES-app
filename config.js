// Everything you are likely to change lives in this file.
window.APP = {
  store: 'https://theartoflines.com',
  api: 'https://theartoflines.myshopify.com/api/2026-10/graphql.json', // public Storefront API, no key needed
  images: 'https://cdn.shopify.com/s/files/1/0639/6189/1034/files/',
  hero: 'swirl-puffer-jacket',           // product shown at the top of Home
  welcomeCode: 'JOINTHELINE15',          // first-order code offered in the bag
  welcomeText: '15% off your first order',
  freeShipping: 100,                     // US free-shipping threshold in dollars
  artworks: [
    ['orbit', 'Orbit', 'Circular, orbiting line work', 'orbit-sports-duffle-bag'],
    ['static', 'Static', 'Layered, stained-glass color', 'static-weekender-bag'],
    ['alien-wisdom', 'Alien Wisdom', 'Signals, worn out loud', 'black-thoughts-polo-shirt'],
    ['hyperline', 'Hyperline', 'Sharp, fast lines over black', 'hyperline-purple-windbreaker'],
    ['elite-frequency', 'Elite Frequency', 'The newest drawing', 'elite-frequency-graphic-t-shirt'],
    ['akashic', 'Akashic', 'One drawing, tees to shorts', 'akashic-crop-top']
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
