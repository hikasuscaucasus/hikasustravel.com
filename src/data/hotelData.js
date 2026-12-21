const hotelData = {
  'Sandali Metekhi By Old Hospitality': {
    images: [
      { src: '/images/hotels/sandali-metekhi.jpg', alt: 'MICHELIN Guide plaque displayed at Sandali Metekhi By Old Hospitality in Tbilisi, Georgia', category: 'MICHELIN Guide plaque' },
      { src: '/images/hotels/sandali-metekhi-2.jpg', alt: 'Sandali Metekhi hotel lobby and reception area with Art Deco interior design, Tbilisi', category: 'Lobby' },
      { src: '/images/hotels/sandali-metekhi-3.jpg', alt: 'Sandali Metekhi hotel guest room with elegant furnishings, Tbilisi', category: 'Room' },
      { src: '/images/hotels/sandali-metekhi-4.jpg', alt: 'Balcony with Old Town views at Sandali Metekhi By Old Hospitality in Tbilisi, Georgia', category: 'Balcony' },
    ],
    stars: 4,
    description: 'An Art Deco boutique hotel nestled in Tbilisi\'s historic Metekhi district. With a stunning rooftop bar offering panoramic views of Narikala Fortress and the Old Town, Sandali Metekhi blends Georgian charm with modern luxury for an unforgettable stay.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Rooftop Bar & Restaurant' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'parking', label: 'Private Parking' },
      { icon: 'concierge', label: '24/7 Concierge' },
    ],
    locationHighlights: [
      'Walking distance to Metekhi Bridge & Old Town',
      'Views of Narikala Fortress from rooftop terrace',
      'Steps away from the famous sulfur baths district',
    ],
  },
  'Best View Kazbegi': {
    images: [
      { src: '/images/hotels/best-view-kazbegi.jpg', alt: 'Best View Kazbegi hotel building exterior in Stepantsminda with Caucasus mountain backdrop', category: 'Exterior' },
      { src: '/images/hotels/best-view-kazbegi-2.jpg', alt: 'Best View Kazbegi hotel lobby and common area with comfortable seating, Stepantsminda', category: 'Lobby' },
      { src: '/images/hotels/best-view-kazbegi-3.jpg', alt: 'Best View Kazbegi hotel guest room with mountain views in Stepantsminda, Georgia', category: 'Room' },
      { src: '/images/hotels/best-view-kazbegi-4.jpg', alt: 'Best View Kazbegi hotel bathroom with shower in Stepantsminda, Georgia', category: 'Bathroom' },
    ],
    stars: 4,
    description: 'Perched high in the Greater Caucasus mountains with a 9.7 guest rating, Best View Kazbegi lives up to its name. Wake up to jaw-dropping panoramas of Mount Kazbek and the iconic Gergeti Trinity Church, all from the comfort of your cozy mountain retreat.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Mountain-View Restaurant' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'terrace', label: 'Panoramic Terrace' },
      { icon: 'heating', label: 'Central Heating' },
    ],
    locationHighlights: [
      'Direct views of Gergeti Trinity Church',
      'Gateway to Kazbegi National Park hiking trails',
      'Just minutes from Stepantsminda town center',
    ],
  },
  'Hotel West Way': {
    images: [
      { src: '/images/hotels/hotel-west-way.jpg', alt: 'Hotel West Way building exterior in Kutaisi, Georgia', category: 'Exterior' },
      { src: '/images/hotels/hotel-west-way-2.jpg', alt: 'Hotel West Way lobby and reception area in Kutaisi, Georgia', category: 'Lobby' },
      { src: '/images/hotels/hotel-west-way-3.jpg', alt: 'Reception desk at Hotel West Way in Kutaisi, Georgia', category: 'Reception' },
      { src: '/images/hotels/hotel-west-way-4.jpg', alt: 'Hotel West Way bathroom with shower in Kutaisi, Georgia', category: 'Bathroom' },
    ],
    stars: 4,
    description: 'A welcoming hotel in the heart of Kutaisi featuring lush gardens and a BBQ area perfect for relaxing evenings. Hotel West Way serves as the ideal base for exploring the magnificent Prometheus Cave, Sataplia Nature Reserve, and the ancient Gelati Monastery.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'On-Site Restaurant' },
      { icon: 'garden', label: 'Garden & BBQ Area' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'ac', label: 'Air Conditioning' },
    ],
    locationHighlights: [
      'Base for Prometheus Cave & Martvili Canyon trips',
      'Close to UNESCO-listed Gelati Monastery',
      'Walking distance to Kutaisi city center',
    ],
  },
  'Hotel Phaliashvili': {
    images: [
      { src: '/images/hotels/hotel-phaliashvili.jpg', alt: 'Hotel Phaliashvili building exterior with balconies in Batumi, Georgia', category: 'Exterior' },
      { src: '/images/hotels/hotel-phaliashvili-2.jpg', alt: 'Hotel Phaliashvili lobby and interior staircase with ornate railings, Batumi', category: 'Lobby' },
      { src: '/images/hotels/hotel-phaliashvili-3.jpg', alt: 'Hotel Phaliashvili comfortable guest room near Batumi Boulevard', category: 'Room' },
      { src: '/images/hotels/hotel-phaliashvili-4.jpg', alt: 'Hotel Phaliashvili bathroom with shower and modern fixtures, Batumi', category: 'Bathroom' },
    ],
    stars: 3,
    description: 'A charming seaside hotel in Batumi with a 9.2 guest rating, Hotel Phaliashvili offers a fantastic rooftop terrace with Black Sea views. Located steps from the famous Batumi Boulevard, it\'s the perfect home base for exploring Georgia\'s vibrant coastal city.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'terrace', label: 'Rooftop Terrace' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'concierge', label: '24/7 Reception' },
      { icon: 'breakfast', label: 'Daily Breakfast' },
    ],
    locationHighlights: [
      'Steps from Batumi Boulevard & Black Sea beach',
      'Near the charming Piazza Square',
      'Walking distance to Batumi Old Town',
    ],
  },
  // Canonical record for the Arge vineyard hotel in Ruispiri near Telavi.
  // This used to be two entries — "Hotel & Wine Cellar ARGE" and "Hotel Arge" —
  // pointing at the same four photos but carrying different descriptions and
  // amenities. They are merged here, and the tour data now uses this one
  // spelling everywhere. Facts below are the verified set; only confirmed
  // details are listed. The old spelling still resolves via `hotelAliases`.
  'Hotel & Wine Cellar ARGE': {
    // Owner-supplied photos (2026-09-19, see docs/hotel-image-sources.md)
    // replaced the earlier unsourced set and add the exterior shot this
    // record previously lacked. Front yard and pool added in a follow-up
    // owner request the same day.
    images: [
      { src: '/images/hotels/hotel-arge.webp', alt: 'Exterior of Hotel & Wine Cellar ARGE with poolside terrace at night, Telavi, Georgia', category: 'Exterior' },
      { src: '/images/hotels/hotel-arge-2.webp', alt: 'Lobby lounge with wood-burning stove at Hotel & Wine Cellar ARGE in Telavi, Georgia', category: 'Lobby' },
      { src: '/images/hotels/hotel-arge-3.webp', alt: 'Standard guest room at Hotel & Wine Cellar ARGE in Telavi, Georgia', category: 'Room' },
      { src: '/images/hotels/hotel-arge-4.webp', alt: 'Guest bathroom with modern amenities at Hotel & Wine Cellar ARGE in Telavi, Georgia', category: 'Bathroom' },
      { src: '/images/hotels/hotel-arge-5.webp', alt: 'Front yard garden terrace at Hotel & Wine Cellar ARGE in Telavi, Georgia', category: 'Front Yard' },
      { src: '/images/hotels/hotel-arge-6.webp', alt: 'Outdoor swimming pool at Hotel & Wine Cellar ARGE in Telavi, Georgia', category: 'Swimming Pool' },
    ],
    stars: null,
    description: 'A vineyard hotel in the village of Ruispiri, a few kilometres from Telavi, welcoming guests since 2018. Hotel Arge has its own wine cellar for tastings, an outdoor pool and a garden restaurant, with most rooms opening onto balconies that look out over the Alazani Valley and the Greater Caucasus.',
    amenities: [
      { icon: 'wine', label: 'Wine Cellar & Tasting' },
      { icon: 'pool', label: 'Swimming Pool' },
      { icon: 'garden', label: 'Private Vineyards' },
      { icon: 'restaurant', label: 'Garden Restaurant' },
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'parking', label: 'Free Parking' },
    ],
    locationHighlights: [
      'Ruispiri village, about 3 km from Telavi',
      'Views over the Alazani Valley & Caucasus Mountains',
      'In the heart of the Kakheti wine country',
    ],
  },
  'Rooms Hotel Tbilisi': {
    images: [
      { src: '/images/hotels/rooms-hotel-tbilisi.jpg', alt: 'Rooms Hotel Tbilisi building exterior on the banks of the Mtkvari River, Georgia', category: 'Exterior' },
      { src: '/images/hotels/rooms-hotel-tbilisi-2.jpg', alt: 'Rooms Hotel Tbilisi stylish lobby and lounge with designer furniture', category: 'Lobby' },
      { src: '/images/hotels/rooms-hotel-tbilisi-3.jpg', alt: 'Rooms Hotel Tbilisi guest room with contemporary design and city views', category: 'Room' },
      // The file named "bathroom" was actually a laid restaurant table.
      // Replaced from the operator's own site (roomshotels.com/hotel/tbilisi).
      { src: '/images/hotels/rooms-hotel-tbilisi-5.webp', alt: 'Guest bathroom at Rooms Hotel Tbilisi with walk-in shower and tiled walls, Tbilisi, Georgia', category: 'Bathroom' },
    ],
    stars: 4,
    description: 'A design-forward boutique hotel housed in a converted Soviet-era publishing house on the banks of the Mtkvari River. Rooms Hotel Tbilisi is a cultural landmark in its own right, blending industrial-chic aesthetics with warm Georgian hospitality, a vibrant lobby bar, and a celebrated restaurant.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Restaurant & Lobby Bar' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'concierge', label: '24/7 Concierge' },
      { icon: 'gym', label: 'Fitness Center' },
    ],
    locationHighlights: [
      'On the Mtkvari River in Vera district',
      'Walking distance to Rustaveli Avenue & Opera House',
      'Near Fabrika and Tbilisi\'s trendy café scene',
    ],
  },
  'Ibis Styles Tbilisi Center': {
    images: [
      { src: '/images/hotels/ibis-styles-tbilisi.jpg', alt: 'Ibis Styles Tbilisi Center modern hotel building on Rustaveli Avenue, Georgia', category: 'Exterior' },
      { src: '/images/hotels/ibis-styles-tbilisi-2.jpg', alt: 'Ibis Styles Tbilisi Center lobby and reception area', category: 'Lobby' },
      { src: '/images/hotels/ibis-styles-tbilisi-3.jpg', alt: 'Ibis Styles Tbilisi Center bright guest room with modern furnishings', category: 'Room' },
      { src: '/images/hotels/ibis-styles-tbilisi-4.jpg', alt: 'Ibis Styles Tbilisi Center bathroom with contemporary design', category: 'Bathroom' },
    ],
    stars: 4,
    description: 'A colorful and contemporary hotel right on Tbilisi\'s main Rustaveli Avenue. Ibis Styles Tbilisi Center offers reliable international-standard comfort with a playful design, complimentary breakfast, and an unbeatable central location for exploring the capital.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Complimentary Breakfast' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'concierge', label: '24/7 Reception' },
      { icon: 'parking', label: 'Parking Available' },
    ],
    locationHighlights: [
      'Directly on Rustaveli Avenue',
      'Steps from the Georgian National Museum',
      'Easy access to Liberty Square & Old Town',
    ],
  },
  'Makmani Boutique Hotel': {
    // Owner-supplied photos (Images for tours/Hotels/Makmani Boutique Hotel), shown in this order.
    images: [
      { src: '/images/hotels/makmani-boutique-hotel-courtyard.webp', alt: 'Courtyard with turquoise carved wooden balconies at Makmani Boutique Hotel in Tbilisi, Georgia', category: 'Exterior' },
      { src: '/images/hotels/makmani-boutique-hotel-room.webp', alt: 'Guest room with a double bed and a desk at Makmani Boutique Hotel in Tbilisi, Georgia', category: 'Room' },
      { src: '/images/hotels/makmani-boutique-hotel-bathroom.webp', alt: 'Guest bathroom with a glass shower and blue tiles at Makmani Boutique Hotel in Tbilisi, Georgia', category: 'Bathroom' },
      { src: '/images/hotels/makmani-boutique-hotel-breakfast.webp', alt: 'Breakfast spread with fresh bread, pastries and fruit at Makmani Boutique Hotel in Tbilisi, Georgia', category: 'Breakfast' },
    ],
    description: 'A boutique hotel on Lermontov Street in Old Tbilisi, a short walk from Freedom Square. The rooms look onto a courtyard framed by turquoise carved wooden balconies in the traditional Tbilisi style, which guests use for breakfast and an evening drink.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Buffet Breakfast' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'concierge', label: '24/7 Reception' },
      { icon: 'terrace', label: 'Courtyard Terrace' },
    ],
    locationHighlights: [
      'On Lermontov Street in Old Tbilisi',
      'About a 5-minute walk from Freedom Square',
    ],
  },
  'Ginger Hotel': {
    // Owner-supplied photos (2026-09-13, see docs/hotel-image-sources.md)
    // replaced the earlier unsourced set, including a real lobby shot in
    // place of the old meeting-room frame.
    images: [
      { src: '/images/hotels/ginger-hotel.webp', alt: 'Ginger Hotel building exterior in Tbilisi Old Town, Georgia', category: 'Exterior' },
      { src: '/images/hotels/ginger-hotel-2.webp', alt: 'Lobby and reception at Ginger Hotel in Tbilisi, Georgia', category: 'Lobby' },
      { src: '/images/hotels/ginger-hotel-3.webp', alt: 'Ginger Hotel clean and comfortable guest room in Tbilisi', category: 'Room' },
      { src: '/images/hotels/ginger-hotel-4.webp', alt: 'Ginger Hotel bathroom with modern amenities in Tbilisi', category: 'Bathroom' },
    ],
    stars: 3,
    description: 'A cheerful budget-friendly hotel tucked into the winding streets of Tbilisi\'s Old Town. Ginger Hotel offers clean, comfortable rooms with a warm atmosphere and friendly staff, making it a great-value base for travelers who want to be in the heart of the action.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Daily Breakfast' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'concierge', label: '24/7 Reception' },
      { icon: 'laundry', label: 'Laundry Service' },
    ],
    locationHighlights: [
      'In the heart of Tbilisi Old Town',
      'Walking distance to sulfur baths & Narikala Fortress',
      'Surrounded by cafés, restaurants & shops',
    ],
  },
  // Hotels used by the 7-Day Gudauri Ski Tour. Photos are each hotel's own images
  // (from their official sites / public listings). Descriptions are our own
  // wording; facts (stars, ski access, spa/pool, altitude, location) are from
  // public hotel information.
  'Ambassadori': {
    images: [
      { src: '/images/hotels/ambassadori-exterior.webp', alt: 'Ambassadori Tbilisi Hotel facade and entrance on Shavteli Street, Tbilisi, Georgia', category: 'Exterior' },
      { src: '/images/hotels/ambassadori-lobby.webp', alt: 'Ambassadori Tbilisi Hotel lobby in Tbilisi, Georgia', category: 'Lobby' },
      { src: '/images/hotels/ambassadori-room.webp', alt: 'Guest room at Ambassadori Tbilisi Hotel in Tbilisi, Georgia', category: 'Room' },
      { src: '/images/hotels/ambassadori-bathroom.webp', alt: 'Guest bathroom at Ambassadori Tbilisi Hotel in Tbilisi, Georgia', category: 'Bathroom' },
      { src: '/images/hotels/ambassadori-pool.webp', alt: 'Indoor swimming pool at Ambassadori Tbilisi Hotel in Tbilisi, Georgia', category: 'Indoor pool' },
      { src: '/images/hotels/ambassadori-sauna.webp', alt: 'Sauna at Ambassadori Tbilisi Hotel in Tbilisi, Georgia', category: 'Sauna' },
      { src: '/images/hotels/ambassadori-gym.webp', alt: 'Fitness center at Ambassadori Tbilisi Hotel in Tbilisi, Georgia', category: 'Fitness center' },
    ],

    stars: 5,
    description: 'A polished five-star retreat on historic Shavteli Street, right in the heart of Tbilisi\'s Old Town. Ambassadori pairs elegant, spacious rooms with a full spa and indoor pool, two restaurants and a rooftop terrace — a refined, central base within easy walking distance of the sulfur baths, Narikala Fortress and the city\'s landmarks.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'pool', label: 'Indoor Pool' },
      { icon: 'spa', label: 'Spa & Sauna' },
      { icon: 'restaurant', label: 'Two Restaurants' },
      { icon: 'gym', label: 'Fitness Center' },
      { icon: 'parking', label: 'Free Parking' },
    ],
    locationHighlights: [
      'On Shavteli Street in the historic Old Town',
      'Walking distance to the sulfur baths & Narikala Fortress',
      'Rooftop terrace overlooking old Tbilisi',
    ],
  },
  'Marxal Resort & Spa': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Marxal Resort & Spa), shown in this order.
      { src: '/images/hotels/marxal-resort-spa-exterior.webp', alt: 'Aerial view of the exterior of Marxal Resort & Spa in Sheki, Azerbaijan', category: 'Exterior' },
      { src: '/images/hotels/marxal-resort-spa-lobby.webp', alt: 'Lobby lounge at Marxal Resort & Spa in Sheki, Azerbaijan', category: 'Lobby' },
      { src: '/images/hotels/marxal-resort-spa-room.webp', alt: 'Guest room with a double bed at Marxal Resort & Spa in Sheki, Azerbaijan', category: 'Room' },
      { src: '/images/hotels/marxal-resort-spa-bathroom.webp', alt: 'Guest bathroom with a bathtub and shower enclosure at Marxal Resort & Spa in Sheki, Azerbaijan', category: 'Bathroom' },
      { src: '/images/hotels/marxal-resort-spa-breakfast.webp', alt: 'Breakfast buffet at Marxal Resort & Spa in Sheki, Azerbaijan', category: 'Breakfast buffet' },
      { src: '/images/hotels/marxal-resort-spa-indoor-pool.webp', alt: 'Indoor pool under a glass dome at Marxal Resort & Spa in Sheki, Azerbaijan', category: 'Indoor pool' },
      { src: '/images/hotels/marxal-resort-spa-outdoor-pool.webp', alt: 'Outdoor pool with sun loungers and parasols at Marxal Resort & Spa in Sheki, Azerbaijan', category: 'Outdoor pool' },
      { src: '/images/hotels/marxal-resort-spa-spa-relaxation.webp', alt: 'Spa relaxation room with loungers at Marxal Resort & Spa in Sheki, Azerbaijan', category: 'Spa relaxation room' },
      { src: '/images/hotels/marxal-resort-spa-sauna.webp', alt: 'Wooden sauna at Marxal Resort & Spa in Sheki, Azerbaijan', category: 'Sauna' },
      { src: '/images/hotels/marxal-resort-spa-steam-room.webp', alt: 'Steam room with blue mosaic tiles at Marxal Resort & Spa in Sheki, Azerbaijan', category: 'Steam room' },
      { src: '/images/hotels/marxal-resort-spa-massage-room.webp', alt: 'Massage room at Marxal Resort & Spa in Sheki, Azerbaijan', category: 'Massage room' },
      { src: '/images/hotels/marxal-resort-spa-gym.webp', alt: 'Fitness room at Marxal Resort & Spa in Sheki, Azerbaijan', category: 'Fitness room' },
    ],
  },
  'Sheki Palace': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Sheki Palace), shown in this order.
      { src: '/images/hotels/sheki-palace-exterior.webp', alt: 'Exterior of Sheki Palace in Sheki, Azerbaijan', category: 'Exterior' },
      { src: '/images/hotels/sheki-palace-lobby.webp', alt: 'Lobby lounge with red sofas at Sheki Palace in Sheki, Azerbaijan', category: 'Lobby' },
      { src: '/images/hotels/sheki-palace-room.webp', alt: 'Guest room with a double bed at Sheki Palace in Sheki, Azerbaijan', category: 'Room' },
      { src: '/images/hotels/sheki-palace-bathroom.webp', alt: 'Guest bathroom with a shower at Sheki Palace in Sheki, Azerbaijan', category: 'Bathroom' },
      { src: '/images/hotels/sheki-palace-breakfast.webp', alt: 'Breakfast buffet at Sheki Palace in Sheki, Azerbaijan', category: 'Breakfast buffet' },
      { src: '/images/hotels/sheki-palace-indoor-pool.webp', alt: 'Indoor pool with sun loungers at Sheki Palace in Sheki, Azerbaijan', category: 'Indoor pool' },
      { src: '/images/hotels/sheki-palace-gym.webp', alt: 'Fitness room at Sheki Palace in Sheki, Azerbaijan', category: 'Fitness room' },
      { src: '/images/hotels/sheki-palace-tennis-court.webp', alt: 'Tennis court at Sheki Palace in Sheki, Azerbaijan', category: 'Tennis court' },
      { src: '/images/hotels/sheki-palace-playground.webp', alt: 'Children\'s playground at Sheki Palace in Sheki, Azerbaijan', category: 'Playground' },
    ],
  },
  'Macara': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Macara Hotel Sheki), shown in this order.
      { src: '/images/hotels/macara-exterior.webp', alt: 'Exterior with a tiled arched facade of Macara in Sheki, Azerbaijan', category: 'Exterior' },
      { src: '/images/hotels/macara-room.webp', alt: 'Guest room with a double bed at Macara in Sheki, Azerbaijan', category: 'Room' },
      { src: '/images/hotels/macara-bathroom.webp', alt: 'Guest bathroom with a shower at Macara in Sheki, Azerbaijan', category: 'Bathroom' },
      { src: '/images/hotels/macara-breakfast.webp', alt: 'Breakfast buffet at Macara in Sheki, Azerbaijan', category: 'Breakfast buffet' },
    ],
  },
  'Old Town Sheki': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Old Town Sheki), shown in this order.
      { src: '/images/hotels/old-town-sheki-exterior.webp', alt: 'Stone facade with string lights at night of Old Town Sheki in Sheki, Azerbaijan', category: 'Exterior' },
      { src: '/images/hotels/old-town-sheki-lobby.webp', alt: 'Reception area with red sofas and a carved desk at Old Town Sheki in Sheki, Azerbaijan', category: 'Lobby' },
      { src: '/images/hotels/old-town-sheki-room.webp', alt: 'Guest room with a double bed at Old Town Sheki in Sheki, Azerbaijan', category: 'Room' },
      { src: '/images/hotels/old-town-sheki-bathroom.webp', alt: 'Guest bathroom with a shower at Old Town Sheki in Sheki, Azerbaijan', category: 'Bathroom' },
    ],
  },
  'Sheraton Baku Intourist': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Sheraton Baku Intourist), shown in this order.
      { src: '/images/hotels/sheraton-baku-intourist-exterior.webp', alt: 'Exterior at dusk of Sheraton Baku Intourist in Baku, Azerbaijan', category: 'Exterior' },
      { src: '/images/hotels/sheraton-baku-intourist-lounge-bar.webp', alt: 'Lounge and bar area at Sheraton Baku Intourist in Baku, Azerbaijan', category: 'Lounge & bar' },
      { src: '/images/hotels/sheraton-baku-intourist-room.webp', alt: 'Guest room with a double bed at Sheraton Baku Intourist in Baku, Azerbaijan', category: 'Room' },
      { src: '/images/hotels/sheraton-baku-intourist-bathroom.webp', alt: 'Guest bathroom with a vessel sink at Sheraton Baku Intourist in Baku, Azerbaijan', category: 'Bathroom' },
      { src: '/images/hotels/sheraton-baku-intourist-breakfast.webp', alt: 'Breakfast buffet at Sheraton Baku Intourist in Baku, Azerbaijan', category: 'Breakfast buffet' },
      { src: '/images/hotels/sheraton-baku-intourist-terrace.webp', alt: 'Terrace with outdoor seating at Sheraton Baku Intourist in Baku, Azerbaijan', category: 'Terrace' },
      { src: '/images/hotels/sheraton-baku-intourist-gym.webp', alt: 'Fitness room at Sheraton Baku Intourist in Baku, Azerbaijan', category: 'Fitness room' },
    ],
    description: 'Sheraton Baku Intourist stands by the seafront in the centre of Baku, within easy reach of the Old City, the Maiden Tower and the Flame Towers. Its rooms look out over gardens or the Caspian Sea. The hotel has the ABAKUZ Restaurant and the ABAKUZ Lounge & Terrace, a wellness centre offering massages and spa treatments, and a fitness centre open 24 hours a day.',
    amenities: [
      { icon: 'restaurant', label: 'ABAKUZ Restaurant' },
      { icon: 'terrace', label: 'ABAKUZ Lounge & Terrace' },
      { icon: 'spa', label: 'Wellness Center' },
      { icon: 'gym', label: '24-Hour Fitness Center' },
    ],
    locationHighlights: [
      'By the seafront in central Baku',
      'Garden or Caspian Sea views from the rooms',
    ],
  },
  'Boutique 19 Hotel': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Boutique 19 Hotel Baku), shown in this order.
      { src: '/images/hotels/boutique-19-hotel-room.webp', alt: 'Guest room with arched windows and a double bed at Boutique 19 Hotel in Baku, Azerbaijan', category: 'Room' },
      { src: '/images/hotels/boutique-19-hotel-lounge.webp', alt: 'Lounge with a green leather sofa and a display cabinet at Boutique 19 Hotel in Baku, Azerbaijan', category: 'Lounge' },
      { src: '/images/hotels/boutique-19-hotel-bathroom.webp', alt: 'Guest bathroom with a walk-in shower at Boutique 19 Hotel in Baku, Azerbaijan', category: 'Bathroom' },
      { src: '/images/hotels/boutique-19-hotel-breakfast.webp', alt: 'Breakfast buffet at Boutique 19 Hotel in Baku, Azerbaijan', category: 'Breakfast buffet' },
      { src: '/images/hotels/boutique-19-hotel-pool.webp', alt: 'Swimming pool with sun loungers under a glass roof at Boutique 19 Hotel in Baku, Azerbaijan', category: 'Pool' },
    ],
    description: 'Boutique 19 Hotel occupies a heritage building on Aziz Aliyev Street in the historic centre of Baku, combining period architecture with contemporary comfort. Guests can dine at Sabah Restaurant, enjoy a drink at Bade Wine Bar and relax at Damda Pool & Lounge.',
    amenities: [
      { icon: 'restaurant', label: 'Sabah Restaurant' },
      { icon: 'wine', label: 'Bade Wine Bar' },
      { icon: 'pool', label: 'Damda Pool & Lounge' },
    ],
    locationHighlights: [
      'Heritage building on Aziz Aliyev Street',
      'In the historic centre of Baku',
    ],
  },
  'Radisson Hotel Baku': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Radisson Hotel Baku), shown in this order.
      { src: '/images/hotels/radisson-hotel-baku-exterior.webp', alt: 'Exterior of Radisson Hotel Baku in Baku, Azerbaijan', category: 'Exterior' },
      { src: '/images/hotels/radisson-hotel-baku-lobby.webp', alt: 'Lobby lounge with a blue sofa at Radisson Hotel Baku in Baku, Azerbaijan', category: 'Lobby' },
      { src: '/images/hotels/radisson-hotel-baku-room.webp', alt: 'Guest room with a double bed at Radisson Hotel Baku in Baku, Azerbaijan', category: 'Room' },
      { src: '/images/hotels/radisson-hotel-baku-bathroom.webp', alt: 'Guest bathroom with a vanity at Radisson Hotel Baku in Baku, Azerbaijan', category: 'Bathroom' },
      { src: '/images/hotels/radisson-hotel-baku-restaurant.webp', alt: 'Restaurant dining room with climbing plants at Radisson Hotel Baku in Baku, Azerbaijan', category: 'Restaurant' },
      { src: '/images/hotels/radisson-hotel-baku-breakfast.webp', alt: 'Breakfast buffet with samovars at Radisson Hotel Baku in Baku, Azerbaijan', category: 'Breakfast buffet' },
      { src: '/images/hotels/radisson-hotel-baku-gym.webp', alt: 'Fitness room at Radisson Hotel Baku in Baku, Azerbaijan', category: 'Fitness room' },
    ],
    description: 'Radisson Hotel Baku stands by the seafront at Azadlig Avenue 1, close to Baku Boulevard. Its 255 rooms include Superior and Junior rooms as well as studios and apartments with a kitchenette. The hotel has the all-day Lagom restaurant and bar, a fitness centre open 24 hours a day and flexible meeting spaces.',
    amenities: [
      { icon: 'restaurant', label: 'Lagom Restaurant & Bar' },
      { icon: 'gym', label: '24-Hour Fitness Center' },
    ],
    locationHighlights: [
      'By the seafront near Baku Boulevard',
      '255 rooms, studios and apartments',
    ],
  },
  'Mövenpick Winter Park Baku': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Movenpick Winter Park Baku), shown in this order.
      { src: '/images/hotels/movenpick-winter-park-baku-exterior.webp', alt: 'Exterior of Mövenpick Winter Park Baku in Baku, Azerbaijan', category: 'Exterior' },
      { src: '/images/hotels/movenpick-winter-park-baku-lobby.webp', alt: 'Lobby with a coffee bar and armchairs at Mövenpick Winter Park Baku in Baku, Azerbaijan', category: 'Lobby' },
      { src: '/images/hotels/movenpick-winter-park-baku-room.webp', alt: 'Guest room with a double bed at Mövenpick Winter Park Baku in Baku, Azerbaijan', category: 'Room' },
      { src: '/images/hotels/movenpick-winter-park-baku-bathroom.webp', alt: 'Guest bathroom with a glass shower and vanity at Mövenpick Winter Park Baku in Baku, Azerbaijan', category: 'Bathroom' },
      { src: '/images/hotels/movenpick-winter-park-baku-gym.webp', alt: 'Fitness room at Mövenpick Winter Park Baku in Baku, Azerbaijan', category: 'Fitness room' },
    ],
    stars: 4,
    description: 'Mövenpick Winter Park Baku is a 4-star hotel in the Nasimi district, close to the centre of Baku, with Nizami Street, Winter Park and the Old City within walking distance. The 15th-floor restaurant offers views of the city and the sea, and there is a 24-hour lobby bar. Guests can use the fitness centre, sauna and massage services.',
    amenities: [
      { icon: 'restaurant', label: '15th-Floor Restaurant' },
      { icon: 'wine', label: '24-Hour Lobby Bar' },
      { icon: 'gym', label: 'Fitness Center' },
      { icon: 'spa', label: 'Sauna & Massage' },
      { icon: 'wifi', label: 'Wi-Fi' },
      { icon: 'parking', label: 'On-site Parking' },
    ],
    locationHighlights: [
      'Nizami Street, Winter Park and the Old City within walking distance',
      'Two metro stations within a 10-minute walk',
      'Restaurant with city and sea views',
    ],
  },
  'Shah Palace Hotel': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Shah Palace Hotel Baku), shown in this order.
      { src: '/images/hotels/shah-palace-hotel-exterior.webp', alt: 'Exterior with red awnings and vine-covered balconies of Shah Palace Hotel in Baku, Azerbaijan', category: 'Exterior' },
      { src: '/images/hotels/shah-palace-hotel-atrium.webp', alt: 'Central atrium with seating and arched galleries at Shah Palace Hotel in Baku, Azerbaijan', category: 'Atrium' },
      { src: '/images/hotels/shah-palace-hotel-room.webp', alt: 'Guest room with a double bed and classic-style furniture at Shah Palace Hotel in Baku, Azerbaijan', category: 'Room' },
      { src: '/images/hotels/shah-palace-hotel-bathroom.webp', alt: 'Guest bathroom with a corner shower at Shah Palace Hotel in Baku, Azerbaijan', category: 'Bathroom' },
      { src: '/images/hotels/shah-palace-hotel-breakfast.webp', alt: 'Breakfast buffet at Shah Palace Hotel in Baku, Azerbaijan', category: 'Breakfast buffet' },
      { src: '/images/hotels/shah-palace-hotel-gym.webp', alt: 'Fitness room at Shah Palace Hotel in Baku, Azerbaijan', category: 'Fitness room' },
      { src: '/images/hotels/shah-palace-hotel-sauna.webp', alt: 'Wooden sauna at Shah Palace Hotel in Baku, Azerbaijan', category: 'Sauna' },
    ],
    stars: 4,
    description: 'Shah Palace Hotel is a 4-star hotel inside Baku\'s historic Old City (Icherisheher), a short walk from Icheri Sheher metro station. Its classic-style rooms and traditional decoration are arranged around a central atrium with arched galleries. The hotel has a restaurant, a fitness room, a sauna and Wi-Fi.',
    amenities: [
      { icon: 'restaurant', label: 'Restaurant' },
      { icon: 'gym', label: 'Fitness Center' },
      { icon: 'spa', label: 'Sauna' },
      { icon: 'wifi', label: 'Wi-Fi' },
    ],
    locationHighlights: [
      'In the heart of Baku\'s Old City (Icherisheher)',
      'Steps from Icheri Sheher metro station',
      'Central atrium with arched galleries',
    ],
  },
  'Midway Park Hotel': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Midway Park Hotel Baku), shown in this order.
      { src: '/images/hotels/midway-park-hotel-exterior.webp', alt: 'Entrance with the hotel sign at Midway Park Hotel in Baku, Azerbaijan', category: 'Exterior' },
      { src: '/images/hotels/midway-park-hotel-room.webp', alt: 'Guest room with a double bed and a desk at Midway Park Hotel in Baku, Azerbaijan', category: 'Room' },
      { src: '/images/hotels/midway-park-hotel-bathroom.webp', alt: 'Guest bathroom with a shower and marble-topped vanity at Midway Park Hotel in Baku, Azerbaijan', category: 'Bathroom' },
      { src: '/images/hotels/midway-park-hotel-breakfast.webp', alt: 'Breakfast buffet at Midway Park Hotel in Baku, Azerbaijan', category: 'Breakfast buffet' },
    ],
    description: 'Midway Park Hotel is in Baku, close to Nizami Street and the Baku City Circuit. The hotel has a restaurant serving a breakfast buffet, free Wi-Fi and a 24-hour front desk.',
    amenities: [
      { icon: 'restaurant', label: 'Restaurant & Breakfast Buffet' },
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'concierge', label: '24-Hour Front Desk' },
    ],
    locationHighlights: [
      'Close to Nizami Street',
      'Near the Baku City Circuit',
    ],
  },
  'Midtown Hotel Baku': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Midtown Hotel Baku), shown in this order.
      { src: '/images/hotels/midtown-hotel-baku-exterior.webp', alt: 'Exterior with the Midtown Hotel sign above the entrance at Midtown Hotel Baku, Azerbaijan', category: 'Exterior' },
      { src: '/images/hotels/midtown-hotel-baku-lobby.webp', alt: 'Lobby lounge with armchairs and a marble floor at Midtown Hotel Baku, Azerbaijan', category: 'Lobby' },
      { src: '/images/hotels/midtown-hotel-baku-room.webp', alt: 'Guest room with a double bed, a desk and a seating area at Midtown Hotel Baku, Azerbaijan', category: 'Room' },
      { src: '/images/hotels/midtown-hotel-baku-bathroom.webp', alt: 'Guest bathroom with a walk-in shower and a vanity at Midtown Hotel Baku, Azerbaijan', category: 'Bathroom' },
      { src: '/images/hotels/midtown-hotel-baku-gym.webp', alt: 'Fitness room with treadmills and weight machines at Midtown Hotel Baku, Azerbaijan', category: 'Fitness room' },
      { src: '/images/hotels/midtown-hotel-baku-sauna.webp', alt: 'Wooden sauna at Midtown Hotel Baku, Azerbaijan', category: 'Sauna' },
    ],
  },
  'Gudauri Lodge': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Gudauri Lodge), shown in this order.
      { src: '/images/hotels/gudauri-lodge-exterior.webp', alt: 'Exterior of Gudauri Lodge in Gudauri, Georgia', category: 'Exterior' },
      { src: '/images/hotels/gudauri-lodge-lobby.webp', alt: 'Lobby and lounge at Gudauri Lodge in Gudauri, Georgia', category: 'Lobby' },
      { src: '/images/hotels/gudauri-lodge-room.webp', alt: 'Guest room with mountain view at Gudauri Lodge in Gudauri, Georgia', category: 'Room' },
      { src: '/images/hotels/gudauri-lodge-bathroom.webp', alt: 'Guest bathroom at Gudauri Lodge in Gudauri, Georgia', category: 'Bathroom' },
      { src: '/images/hotels/gudauri-lodge-breakfast.webp', alt: 'Breakfast buffet at Gudauri Lodge in Gudauri, Georgia', category: 'Breakfast buffet' },
      { src: '/images/hotels/gudauri-lodge-indoor-pool.webp', alt: 'Indoor pool at Gudauri Lodge in Gudauri, Georgia', category: 'Indoor pool' },
      { src: '/images/hotels/gudauri-lodge-sauna.webp', alt: 'Sauna at Gudauri Lodge in Gudauri, Georgia', category: 'Sauna' },
      { src: '/images/hotels/gudauri-lodge-gym.webp', alt: 'Fitness room at Gudauri Lodge in Gudauri, Georgia', category: 'Fitness room' },
      { src: '/images/hotels/gudauri-lodge-terrace.webp', alt: 'Terrace with mountain views at Gudauri Lodge in Gudauri, Georgia', category: 'Terrace' },
      { src: '/images/hotels/gudauri-lodge-outdoor-pool.webp', alt: 'Outdoor pool with snowy mountain views at Gudauri Lodge in Gudauri, Georgia', category: 'Outdoor pool' },
    ],
    stars: 5,
    description: 'A contemporary five-star mountain lodge set right beside the pistes in the center of Gudauri, with genuine ski-in, ski-out access. After a day on the snow you can unwind in the wellness center — indoor and outdoor pools, an outdoor hot tub, sauna and steam room — then dine in the signature Georgian restaurant. Spacious modern rooms, a ski depot and a sun terrace make it a comfortable, self-contained base for a ski week.',
    amenities: [
      { icon: 'pool', label: 'Indoor & Outdoor Pools' },
      { icon: 'spa', label: 'Spa, Sauna & Hot Tub' },
      { icon: 'gym', label: 'Fitness Center' },
      { icon: 'restaurant', label: 'Restaurant & Bar' },
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'terrace', label: 'Sun Terrace' },
    ],
    locationHighlights: [
      'Ski-in, ski-out — right beside the slopes',
      'In the center of Gudauri, next to the lifts',
      'Wellness center with indoor & outdoor pools',
    ],
  },
  'Marco Polo': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Marco Polo Gudauri), shown in this order.
      { src: '/images/hotels/marco-polo-exterior.webp', alt: 'Exterior of Marco Polo Hotel Gudauri at night with its illuminated sign and snowy mountains, Georgia', category: 'Exterior' },
      { src: '/images/hotels/marco-polo-room.webp', alt: 'Guest room with a double bed and mountain view at Marco Polo Hotel Gudauri, Georgia', category: 'Room' },
      { src: '/images/hotels/marco-polo-bathroom.webp', alt: 'Guest bathroom with dark stone tiles and a backlit mirror at Marco Polo Hotel Gudauri, Georgia', category: 'Bathroom' },
      { src: '/images/hotels/marco-polo-breakfast.webp', alt: 'Breakfast buffet at Marco Polo Hotel Gudauri, Georgia', category: 'Breakfast buffet' },
      { src: '/images/hotels/marco-polo-indoor-pool.webp', alt: 'Indoor pool with large windows onto the snowy grounds at Marco Polo Hotel Gudauri, Georgia', category: 'Indoor pool' },
      { src: '/images/hotels/marco-polo-sauna.webp', alt: 'Wooden sauna at Marco Polo Hotel Gudauri, Georgia', category: 'Sauna' },
      { src: '/images/hotels/marco-polo-gym.webp', alt: 'Fitness room at Marco Polo Hotel Gudauri, Georgia', category: 'Fitness room' },
    ],
    stars: 5,
    description: 'Gudauri\'s original ski hotel, welcoming guests since 1988 and still one of the resort\'s landmarks. Marco Polo sits slope-side at around 2,000 metres with ski-in, ski-out access, backed by a large spa and wellness center — indoor and outdoor pools, saunas and a hot tub — plus a bowling alley, padel courts and the Soliko restaurant serving Georgian and European cuisine. A lively, full-service base in the middle of the resort.',
    amenities: [
      { icon: 'pool', label: 'Indoor & Outdoor Pools' },
      { icon: 'spa', label: 'Spa, Sauna & Hot Tub' },
      { icon: 'restaurant', label: 'Soliko Restaurant' },
      { icon: 'gym', label: 'Fitness Center' },
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'concierge', label: '24/7 Reception' },
    ],
    locationHighlights: [
      'Ski-in, ski-out in central Gudauri',
      'Slope-side at around 2,000 m',
      'Bowling, padel courts & spa on site',
    ],
  },
  'Gudauri Inn': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Gudauri Inn), shown in this order.
      { src: '/images/hotels/gudauri-inn-exterior.webp', alt: 'Exterior of Gudauri Inn at dusk with the snowy Caucasus peaks behind, Gudauri, Georgia', category: 'Exterior' },
      { src: '/images/hotels/gudauri-inn-lounge-bar.webp', alt: 'Lounge and bar with blue sofas at Gudauri Inn in Gudauri, Georgia', category: 'Lounge & bar' },
      { src: '/images/hotels/gudauri-inn-room.webp', alt: 'Twin guest room at Gudauri Inn in Gudauri, Georgia', category: 'Room' },
      { src: '/images/hotels/gudauri-inn-bathroom.webp', alt: 'Guest bathroom with walk-in shower at Gudauri Inn in Gudauri, Georgia', category: 'Bathroom' },
      { src: '/images/hotels/gudauri-inn-breakfast.webp', alt: 'Breakfast buffet room at Gudauri Inn in Gudauri, Georgia', category: 'Breakfast buffet' },
      { src: '/images/hotels/gudauri-inn-indoor-pool.webp', alt: 'Indoor pool with sun loungers and mountain-facing windows at Gudauri Inn in Gudauri, Georgia', category: 'Indoor pool' },
      { src: '/images/hotels/gudauri-inn-sauna.webp', alt: 'Wooden sauna at Gudauri Inn in Gudauri, Georgia', category: 'Sauna' },
    ],
    stars: 4,
    description: 'A comfortable, easy-going hotel in the heart of Gudauri at 2,200 metres, with a relaxed mountain atmosphere and wide views over the surrounding peaks. It has its own wellness center with an indoor pool, jacuzzi and sauna, a restaurant serving Georgian and international dishes, and a bar for local wines. Good value and welcoming, it makes a solid classic-tier base for a Gudauri ski trip.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'pool', label: 'Indoor Pool' },
      { icon: 'spa', label: 'Sauna & Jacuzzi' },
      { icon: 'restaurant', label: 'Restaurant & Bar' },
      { icon: 'parking', label: 'Free Parking' },
    ],
    locationHighlights: [
      'In the center of Gudauri at 2,200 m',
      'Wellness center with indoor pool, jacuzzi & sauna',
      'Panoramic Greater Caucasus views',
    ],
  },
  'Rooms Hotel Kazbegi': {
    // Owner-supplied photos (2026-09-13, see docs/hotel-image-sources.md)
    // replaced the earlier unsourced set, including a real guest bathroom in
    // place of the old fireplace-lounge frame (kept below as its own,
    // correctly captioned, extra photo).
    images: [
      { src: '/images/hotels/rooms-hotel-kazbegi.webp', alt: 'Rooms Hotel Kazbegi striking modern building against the Greater Caucasus mountains, Stepantsminda', category: 'Exterior' },
      { src: '/images/hotels/rooms-hotel-kazbegi-2.webp', alt: 'Library lounge at Rooms Hotel Kazbegi in Stepantsminda, Georgia', category: 'Lobby' },
      { src: '/images/hotels/rooms-hotel-kazbegi-3.webp', alt: 'Rooms Hotel Kazbegi guest room with balcony and mountain views', category: 'Room' },
      { src: '/images/hotels/rooms-hotel-kazbegi-4.webp', alt: 'Guest bathroom at Rooms Hotel Kazbegi with rainfall shower and bathrobe', category: 'Bathroom' },
      { src: '/images/hotels/rooms-hotel-kazbegi-5.webp', alt: 'Indoor pool at Rooms Hotel Kazbegi with panoramic mountain views', category: 'Swimming Pool' },
      { src: '/images/hotels/rooms-hotel-kazbegi-6.webp', alt: 'Outdoor terrace at Rooms Hotel Kazbegi with Caucasus mountain views', category: 'Terrace' },
      { src: '/images/hotels/rooms-hotel-kazbegi-7.webp', alt: 'Fireplace lounge at Rooms Hotel Kazbegi in Stepantsminda, Georgia', category: 'Fireplace Lounge' },
    ],
    stars: 4,
    description: 'A design masterpiece set against the dramatic backdrop of Mount Kazbek. Rooms Hotel Kazbegi is one of Georgia\'s most iconic luxury retreats, offering floor-to-ceiling mountain views, a crackling fireplace lounge, an indoor pool, and a spa — the ultimate mountain escape.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Restaurant & Bar' },
      { icon: 'pool', label: 'Indoor Pool' },
      { icon: 'spa', label: 'Spa & Sauna' },
      { icon: 'parking', label: 'Free Parking' },
    ],
    locationHighlights: [
      'Iconic views of Mount Kazbek & Gergeti Trinity Church',
      'Gateway to Kazbegi National Park trails',
      'In the center of Stepantsminda village',
    ],
  },
  'Northgate Hotel': {
    images: [
      { src: '/images/hotels/northgate-hotel.jpg', alt: 'Northgate Hotel building exterior in Stepantsminda, Kazbegi region, Georgia', category: 'Exterior' },
      { src: '/images/hotels/northgate-hotel-2.jpg', alt: 'Northgate Hotel lobby and rest area with mountain views in Kazbegi', category: 'Lobby' },
      { src: '/images/hotels/northgate-hotel-3.jpg', alt: 'Northgate Hotel comfortable guest room with balcony in Stepantsminda', category: 'Room' },
      { src: '/images/hotels/northgate-hotel-4.jpg', alt: 'Northgate Hotel bathroom with modern amenities in Stepantsminda', category: 'Bathroom' },
    ],
    stars: 3,
    description: 'A comfortable mid-range hotel in the heart of Stepantsminda with warm hospitality and mountain views. Northgate Hotel provides a cozy retreat after a day of Caucasus adventures, with a welcoming restaurant serving hearty Georgian cuisine and well-appointed rooms.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'On-Site Restaurant' },
      { icon: 'heating', label: 'Central Heating' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'terrace', label: 'Mountain-View Terrace' },
    ],
    locationHighlights: [
      'Central Stepantsminda location',
      'Close to Gergeti Trinity Church trailhead',
      'Views of the Greater Caucasus range',
    ],
  },
  'Hotel Memoir Kazbegi': {
    // Owner-supplied photos (Images for tours/Hotels/Hotel Memoir Kazbegi), shown in this order.
    images: [
      { src: '/images/hotels/hotel-memoir-kazbegi-exterior.webp', alt: 'Brick facade with the hotel sign below snow-capped mountains at Hotel Memoir Kazbegi in Stepantsminda, Georgia', category: 'Exterior' },
      { src: '/images/hotels/hotel-memoir-kazbegi-lobby.webp', alt: 'Lounge with leather armchairs and a pool table at Hotel Memoir Kazbegi in Stepantsminda, Georgia', category: 'Lobby' },
      { src: '/images/hotels/hotel-memoir-kazbegi-room.webp', alt: 'Twin guest room with a work desk and a TV at Hotel Memoir Kazbegi in Stepantsminda, Georgia', category: 'Room' },
      { src: '/images/hotels/hotel-memoir-kazbegi-bathroom.webp', alt: 'Guest bathroom with a glass shower and a pedestal sink at Hotel Memoir Kazbegi in Stepantsminda, Georgia', category: 'Bathroom' },
      { src: '/images/hotels/hotel-memoir-kazbegi-breakfast.webp', alt: 'Breakfast buffet with hot dishes, cheeses and cold cuts at Hotel Memoir Kazbegi in Stepantsminda, Georgia', category: 'Breakfast' },
      { src: '/images/hotels/hotel-memoir-kazbegi-terrace.webp', alt: 'Rooftop terrace with wicker armchairs and mountain views at Hotel Memoir Kazbegi in Stepantsminda, Georgia', category: 'Terrace' },
    ],
    description: 'A modern brick-and-glass hotel on 9 April Street in Stepantsminda, set below the snow-capped peaks of the Greater Caucasus. It has contemporary rooms, a lounge with a pool table, a restaurant and café, a buffet breakfast and a rooftop terrace with views over the town and the mountains.',
    amenities: [
      { icon: 'breakfast', label: 'Buffet Breakfast' },
      { icon: 'restaurant', label: 'Restaurant & Café' },
      { icon: 'terrace', label: 'Rooftop Terrace' },
      { icon: 'parking', label: 'Free Parking' },
    ],
    locationHighlights: [
      'On 9 April Street in Stepantsminda',
      'Mountain views from the rooftop terrace',
    ],
  },
  'Hotel Horizon': {
    images: [
      { src: '/images/hotels/hotel-horizon.jpg', alt: 'Hotel Horizon building exterior in Stepantsminda with mountain scenery, Kazbegi', category: 'Exterior' },
      { src: '/images/hotels/hotel-horizon-2.jpg', alt: 'Hotel Horizon lobby and common area in Kazbegi', category: 'Lobby' },
      { src: '/images/hotels/hotel-horizon-3.jpg', alt: 'Hotel Horizon guest room with views in Stepantsminda, Georgia', category: 'Room' },
      { src: '/images/hotels/hotel-horizon-4.jpg', alt: 'Hotel Horizon bathroom with shower in Stepantsminda, Georgia', category: 'Bathroom' },
    ],
    stars: 3,
    description: 'A budget-friendly guesthouse-style hotel in Stepantsminda offering simple, clean rooms and genuine Georgian warmth. Hotel Horizon is perfect for travelers who want to explore the Kazbegi region without breaking the bank, with home-cooked meals and a friendly atmosphere.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Home-Cooked Meals' },
      { icon: 'heating', label: 'Central Heating' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'terrace', label: 'Garden Terrace' },
    ],
    locationHighlights: [
      'Quiet location in Stepantsminda',
      'Easy access to Kazbegi hiking trails',
      'Views of the surrounding Caucasus peaks',
    ],
  },
  'Newport Hotel Kutaisi': {
    images: [
      { src: '/images/hotels/newport-hotel-kutaisi.jpg', alt: 'Newport Hotel Kutaisi elegant building exterior in the center of Kutaisi, Georgia', category: 'Exterior' },
      { src: '/images/hotels/newport-hotel-kutaisi-2.jpg', alt: 'Newport Hotel Kutaisi lobby and reception area', category: 'Lobby' },
      { src: '/images/hotels/newport-hotel-kutaisi-3.jpg', alt: 'Newport Hotel Kutaisi spacious guest room with contemporary design', category: 'Room' },
      { src: '/images/hotels/newport-hotel-kutaisi-4.jpg', alt: 'Newport Hotel Kutaisi bathroom with modern fixtures', category: 'Bathroom' },
    ],
    stars: 4,
    description: 'A stylish and modern hotel in the center of Kutaisi, Georgia\'s second-largest city. Newport Hotel offers spacious rooms with contemporary interiors, an excellent restaurant, and a prime location for exploring the region\'s UNESCO World Heritage sites and natural wonders.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Restaurant & Bar' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'concierge', label: '24/7 Reception' },
    ],
    locationHighlights: [
      'Central Kutaisi, near the White Bridge',
      'Base for Prometheus Cave & Martvili Canyon',
      'Close to UNESCO-listed Bagrati Cathedral',
    ],
  },
  'Boutique Hotel Argo': {
    images: [
      { src: '/images/hotels/boutique-hotel-argo.jpg', alt: 'Boutique Hotel Argo building exterior in central Kutaisi, Georgia', category: 'Exterior' },
      { src: '/images/hotels/boutique-hotel-argo-2.jpg', alt: 'Boutique Hotel Argo reception and lobby area in Kutaisi', category: 'Lobby' },
      { src: '/images/hotels/boutique-hotel-argo-3.jpg', alt: 'Boutique Hotel Argo well-appointed guest room in Kutaisi', category: 'Room' },
      { src: '/images/hotels/boutique-hotel-argo-4.jpg', alt: 'Table set for dinner at Boutique Hotel Argo in Kutaisi, Georgia', category: 'Dining setup' },
    ],
    stars: 3,
    description: 'A charming boutique hotel in central Kutaisi named after the legendary Argonauts who sailed to ancient Colchis. Boutique Hotel Argo offers comfortable rooms, warm service, and a great location for discovering Kutaisi\'s rich history and the stunning natural attractions of Imereti.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Daily Breakfast' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'concierge', label: 'Tour Assistance' },
    ],
    locationHighlights: [
      'Central Kutaisi location',
      'Near Kutaisi Market & Colchis Fountain',
      'Easy access to Gelati Monastery & Sataplia Reserve',
    ],
  },
  'Rooms Hotel': {
    images: [
      { src: '/images/hotels/rooms-hotel-batumi.jpg', alt: 'Rooms Hotel Batumi striking exterior on the Black Sea waterfront, Georgia', category: 'Exterior' },
      { src: '/images/hotels/rooms-hotel-batumi-2.jpg', alt: 'Rooms Hotel Batumi lobby lounge with stylish interior design', category: 'Lobby' },
      { src: '/images/hotels/rooms-hotel-batumi-3.jpg', alt: 'Rooms Hotel Batumi elegant guest suite with sea views', category: 'Room' },
      { src: '/images/hotels/rooms-hotel-batumi-4.jpg', alt: 'Rooms Hotel Batumi bathroom with premium fixtures and amenities', category: 'Bathroom' },
    ],
    stars: 5,
    description: 'The crown jewel of Batumi\'s waterfront, Rooms Hotel Batumi is a luxury design hotel with a stunning rooftop pool overlooking the Black Sea. With world-class dining, impeccable service, and interiors that blend industrial chic with coastal elegance, it\'s the finest address on Georgia\'s coast.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Fine Dining Restaurant' },
      { icon: 'pool', label: 'Rooftop Pool' },
      { icon: 'spa', label: 'Spa & Wellness' },
      { icon: 'concierge', label: '24/7 Concierge' },
    ],
    locationHighlights: [
      'Prime Batumi Boulevard waterfront location',
      'Steps from the Black Sea beach',
      'Near Batumi\'s vibrant nightlife & Old Town',
    ],
  },
  'Hotel Monarch': {
    images: [
      { src: '/images/hotels/hotel-monarch.jpg', alt: 'Hotel Monarch modern building exterior in Batumi, Georgia', category: 'Exterior' },
      { src: '/images/hotels/hotel-monarch-2.jpg', alt: 'Hotel Monarch lobby and reception area in Batumi', category: 'Lobby' },
      { src: '/images/hotels/hotel-monarch-3.jpg', alt: 'Hotel Monarch comfortable guest room with balcony views in Batumi', category: 'Room' },
      // The previous fourth image was a staged glamour shot of a model in a
      // bathtub rather than a usable picture of a guest bathroom; replaced
      // from the hotel's own site (hotelmonarch.ge).
      { src: '/images/hotels/hotel-monarch-5.webp', alt: 'Guest bathroom at Hotel Monarch with walk-in shower in Batumi, Georgia', category: 'Bathroom' },
    ],
    stars: 4,
    description: 'A polished mid-range hotel in the heart of Batumi offering modern rooms, many with balconies and sea views. Hotel Monarch combines comfort and value with a convenient location near Batumi Boulevard, making it an excellent choice for exploring Georgia\'s sunny Black Sea coast.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Complimentary Breakfast' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'concierge', label: '24/7 Reception' },
      { icon: 'laundry', label: 'Laundry Service' },
    ],
    locationHighlights: [
      'Short walk to Batumi Boulevard & beach',
      'Near Piazza Square & Europe Square',
      'Close to Batumi\'s restaurants & nightlife',
    ],
  },
  'Boutique Hotel 32': {
    images: [
      { src: '/images/hotels/boutique-hotel-32.jpg', alt: 'Entrance sign of Boutique Hotel 32 in Batumi, Georgia', category: 'Entrance' },
      { src: '/images/hotels/boutique-hotel-32-2.jpg', alt: 'View over the seafront park from Boutique Hotel 32 in Batumi, Georgia', category: 'View from the hotel' },
      { src: '/images/hotels/boutique-hotel-32-3.jpg', alt: 'Boutique Hotel 32 guest room with warm décor in Batumi', category: 'Room' },
      { src: '/images/hotels/boutique-hotel-32-4.jpg', alt: 'Boutique Hotel 32 bathroom with modern fixtures in Batumi', category: 'Bathroom' },
    ],
    stars: 3,
    description: 'A cozy and affordable boutique hotel tucked into a quiet street in Batumi. Boutique Hotel 32 offers a personal touch with tastefully decorated rooms, friendly staff, and a location that puts you just minutes from the seaside promenade and Old Town attractions.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Daily Breakfast' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'concierge', label: '24/7 Reception' },
      { icon: 'laundry', label: 'Laundry Service' },
    ],
    locationHighlights: [
      'Quiet street near Batumi Old Town',
      'Walking distance to the Black Sea beach',
      'Close to local restaurants & markets',
    ],
  },
  'Tsinandali Estate, A Radisson Collection Hotel': {
    // Owner-supplied photos (2026-09-13, see docs/hotel-image-sources.md)
    // replaced the earlier unsourced set and add the property's full
    // amenity range (wine cellar, two pools, spa, gym, gardens).
    images: [
      { src: '/images/hotels/tsinandali-estate.webp', alt: 'Tsinandali Estate, A Radisson Collection Hotel green living-wall exterior surrounded by historic gardens, Telavi', category: 'Exterior' },
      { src: '/images/hotels/tsinandali-estate-2.webp', alt: 'Lobby lounge at Tsinandali Estate, A Radisson Collection Hotel with vaulted brick ceiling', category: 'Lobby' },
      { src: '/images/hotels/tsinandali-estate-3.webp', alt: 'Guest room at Tsinandali Estate, A Radisson Collection Hotel with contemporary decor', category: 'Room' },
      { src: '/images/hotels/tsinandali-estate-4.webp', alt: 'Guest bathroom at Tsinandali Estate, A Radisson Collection Hotel with stone finishes and rainfall shower', category: 'Bathroom' },
      { src: '/images/hotels/tsinandali-estate-5.webp', alt: 'Breakfast restaurant at Tsinandali Estate, A Radisson Collection Hotel in a converted stone cellar', category: 'Breakfast' },
      { src: '/images/hotels/tsinandali-estate-6.webp', alt: 'Historic wine cellar at Tsinandali Estate, A Radisson Collection Hotel', category: 'Wine Cellar' },
      { src: '/images/hotels/tsinandali-estate-7.webp', alt: 'Covered swimming pool at Tsinandali Estate, A Radisson Collection Hotel with retractable glass roof', category: 'Indoor-Outdoor Pool' },
      { src: '/images/hotels/tsinandali-estate-8.webp', alt: 'Rooftop infinity pool at Tsinandali Estate, A Radisson Collection Hotel with mountain views', category: 'Outdoor Pool' },
      { src: '/images/hotels/tsinandali-estate-9.webp', alt: 'Sauna at Tsinandali Estate, A Radisson Collection Hotel', category: 'Sauna' },
      { src: '/images/hotels/tsinandali-estate-10.webp', alt: 'Spa massage room at Tsinandali Estate, A Radisson Collection Hotel', category: 'Massage Room' },
      { src: '/images/hotels/tsinandali-estate-11.webp', alt: 'Fitness center at Tsinandali Estate, A Radisson Collection Hotel', category: 'Gym' },
      { src: '/images/hotels/tsinandali-estate-12.webp', alt: 'Outdoor lounge terrace at Tsinandali Estate, A Radisson Collection Hotel with mountain views', category: 'Terrace Lounge' },
      { src: '/images/hotels/tsinandali-estate-13.webp', alt: 'Historic gardens at Tsinandali Estate, A Radisson Collection Hotel', category: 'Garden' },
    ],
    stars: 5,
    description: 'Set within the legendary 19th-century Tsinandali Estate, this Radisson Collection property is the pinnacle of luxury in Georgia\'s wine country. Surrounded by historic gardens, a renowned wine cellar, and the Caucasus foothills, it offers an unforgettable blend of heritage, wine culture, and world-class hospitality.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Fine Dining Restaurant' },
      { icon: 'pool', label: 'Outdoor Pool' },
      { icon: 'spa', label: 'Spa & Wellness Center' },
      { icon: 'wine', label: 'Historic Wine Cellar' },
    ],
    locationHighlights: [
      'Within the historic Tsinandali Estate grounds',
      'Heart of the Kakheti wine region',
      'Near Telavi Old Town & Batonis Tsikhe fortress',
    ],
  },
  'Park Hotel Tsinandali': {
    // Owner-supplied photos (2026-09-19, see docs/hotel-image-sources.md)
    // replaced the earlier unsourced set. No lobby shot exists, so the
    // terrace fills that slot — the same substitution already used for
    // Boutique Hotel Borjomi Verde.
    images: [
      { src: '/images/hotels/park-hotel-tsinandali.webp', alt: 'Exterior of Park Hotel Tsinandali in Kakheti, Georgia', category: 'Exterior' },
      { src: '/images/hotels/park-hotel-tsinandali-2.webp', alt: 'Outdoor terrace with seating at Park Hotel Tsinandali in Kakheti, Georgia', category: 'Terrace' },
      { src: '/images/hotels/park-hotel-tsinandali-3.webp', alt: 'Standard guest room at Park Hotel Tsinandali in Kakheti, Georgia', category: 'Room' },
      { src: '/images/hotels/park-hotel-tsinandali-4.webp', alt: 'Guest bathroom at Park Hotel Tsinandali in Kakheti, Georgia', category: 'Bathroom' },
    ],
    stars: 4,
    description: 'A modern and comfortable hotel set amid the lush greenery of the Tsinandali area in Kakheti. Park Hotel Tsinandali offers a peaceful retreat with well-appointed rooms, a lovely garden terrace, and easy access to the region\'s famous wineries and historic estates.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'On-Site Restaurant' },
      { icon: 'garden', label: 'Garden & Terrace' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'ac', label: 'Air Conditioning' },
    ],
    locationHighlights: [
      'Near the famous Tsinandali Estate',
      'Surrounded by Kakheti vineyards & wineries',
      'Easy access to Telavi center',
    ],
  },
  'Akhaltsikhe Inn (Junior Suite Room)': {
    images: [
      { src: '/images/hotels/akhaltsikhe-inn.jpg', alt: 'Akhaltsikhe Inn building exterior near Rabati Castle, Akhaltsikhe, Georgia', category: 'Exterior' },
      { src: '/images/hotels/akhaltsikhe-inn-2.jpg', alt: 'Akhaltsikhe Inn lobby and reception area in Akhaltsikhe', category: 'Lobby' },
      { src: '/images/hotels/akhaltsikhe-inn-3.jpg', alt: 'Akhaltsikhe Inn spacious Junior Suite guest room with luxurious furnishings', category: 'Room' },
      { src: '/images/hotels/akhaltsikhe-inn-4.jpg', alt: 'Changing room at Akhaltsikhe Inn in Akhaltsikhe, Georgia', category: 'Changing room' },
    ],
    stars: 5,
    description: 'A premium boutique inn offering luxurious Junior Suite rooms just steps from the magnificent Rabati Castle. Akhaltsikhe Inn combines elegant interiors with stunning views of the historic fortress and surrounding valley, providing the finest accommodation in this ancient southern Georgian town.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Gourmet Breakfast' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'terrace', label: 'Panoramic Terrace' },
      { icon: 'concierge', label: '24/7 Concierge' },
    ],
    locationHighlights: [
      'Steps from the magnificent Rabati Castle',
      'Gateway to Vardzia cave monastery',
      'Views of the Potskhovi River valley',
    ],
  },
  'Hotel Gino Wellness Rabati': {
    images: [
      { src: '/images/hotels/hotel-gino-wellness-rabati.jpg', alt: 'Hotel Gino Wellness Rabati building exterior near Rabati Castle, Akhaltsikhe, Georgia', category: 'Exterior' },
      { src: '/images/hotels/hotel-gino-wellness-rabati-2.jpg', alt: 'Hotel Gino Wellness Rabati lobby and reception area in Akhaltsikhe', category: 'Lobby' },
      { src: '/images/hotels/hotel-gino-wellness-rabati-3.jpg', alt: 'Hotel Gino Wellness Rabati comfortable guest room in Akhaltsikhe', category: 'Room' },
      { src: '/images/hotels/hotel-gino-wellness-rabati-4.jpg', alt: 'Twin guest room at Hotel Gino Wellness Rabati in Akhaltsikhe, Georgia', category: 'Room' },
    ],
    stars: 4,
    description: 'A modern wellness hotel right beside the historic Rabati Castle in Akhaltsikhe. Hotel Gino features an indoor pool, sauna, and full wellness center, making it ideal for relaxation after exploring the Vardzia cave monastery and the dramatic landscapes of southern Georgia.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'pool', label: 'Indoor Pool' },
      { icon: 'spa', label: 'Sauna & Wellness' },
      { icon: 'restaurant', label: 'On-Site Restaurant' },
      { icon: 'parking', label: 'Free Parking' },
    ],
    locationHighlights: [
      'Adjacent to Rabati Castle',
      'Base for Vardzia & Khertvisi Fortress trips',
      'In the center of Akhaltsikhe',
    ],
  },
  'Hotel Beni': {
    images: [
      { src: '/images/hotels/hotel-beni.jpg', alt: 'Hotel Beni building exterior in Akhaltsikhe, southern Georgia', category: 'Exterior' },
      { src: '/images/hotels/hotel-beni-2.jpg', alt: 'Garden steps at Hotel Beni in Akhaltsikhe, Georgia', category: 'Garden' },
      { src: '/images/hotels/hotel-beni-3.jpg', alt: 'Hotel Beni clean and comfortable guest room in Akhaltsikhe', category: 'Room' },
      { src: '/images/hotels/hotel-beni-4.jpg', alt: 'Second guest room at Hotel Beni in Akhaltsikhe, Georgia', category: 'Room' },
    ],
    stars: 3,
    description: 'A friendly and affordable hotel in Akhaltsikhe offering clean, comfortable rooms and genuine southern Georgian hospitality. Hotel Beni is a great-value base for exploring Rabati Castle, the Vardzia cave city, and the scenic Samtskhe-Javakheti region.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Daily Breakfast' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'concierge', label: 'Tour Assistance' },
    ],
    locationHighlights: [
      'Walking distance to Rabati Castle',
      'Easy access to Vardzia cave monastery',
      'In the heart of Akhaltsikhe',
    ],
  },
  'Crowne Plaza Borjomi': {
    images: [
      { src: '/images/hotels/crowne-plaza-borjomi.jpg', alt: 'Crowne Plaza Borjomi grand resort hotel surrounded by forested mountains, Georgia', category: 'Exterior' },
      { src: '/images/hotels/crowne-plaza-borjomi-2.jpg', alt: 'Crowne Plaza Borjomi lobby and reception with elegant interior design', category: 'Lobby' },
      { src: '/images/hotels/crowne-plaza-borjomi-3.jpg', alt: 'Crowne Plaza Borjomi guest room with views of Borjomi-Kharagauli National Park', category: 'Room' },
      { src: '/images/hotels/crowne-plaza-borjomi-4.jpg', alt: 'Crowne Plaza Borjomi bathroom with premium fixtures and amenities', category: 'Bathroom' },
    ],
    stars: 5,
    description: 'A world-class resort hotel in the legendary spa town of Borjomi, surrounded by pristine forested mountains. Crowne Plaza Borjomi offers mineral water spa treatments, an indoor pool, multiple restaurants, and luxurious rooms — the ultimate wellness retreat in the heart of the Caucasus.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Multiple Restaurants' },
      { icon: 'pool', label: 'Indoor Pool' },
      { icon: 'spa', label: 'Mineral Water Spa' },
      { icon: 'gym', label: 'Fitness Center' },
    ],
    locationHighlights: [
      'In the famous Borjomi spa resort town',
      'Gateway to Borjomi-Kharagauli National Park',
      'Near the Borjomi mineral water springs',
    ],
  },
  'Bridge Hotel': {
    images: [
      { src: '/images/hotels/bridge-hotel.jpg', alt: 'Bridge Hotel building exterior along the river in Borjomi, Georgia', category: 'Exterior' },
      { src: '/images/hotels/bridge-hotel-2.jpg', alt: 'Bridge Hotel lobby and reception area in Borjomi', category: 'Lobby' },
      { src: '/images/hotels/bridge-hotel-3.jpg', alt: 'Bridge Hotel comfortable guest room in the heart of Borjomi', category: 'Room' },
      { src: '/images/hotels/bridge-hotel-4.jpg', alt: 'Bridge Hotel bathroom with shower and modern fixtures in Borjomi', category: 'Bathroom' },
    ],
    stars: 4,
    description: 'A well-appointed hotel in the center of Borjomi, nestled along the river with lovely mountain views. Bridge Hotel offers comfortable rooms, a welcoming restaurant, and a perfect location for strolling to the famous mineral water park and exploring the surrounding national park.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Riverside Restaurant' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'concierge', label: '24/7 Reception' },
    ],
    locationHighlights: [
      'Central Borjomi, along the river',
      'Walking distance to Borjomi Central Park',
      'Close to the mineral water springs',
    ],
  },
  'Boutique Hotel Borjomi Verde': {
    images: [
      { src: '/images/hotels/borjomi-verde.jpg', alt: 'Boutique Hotel Borjomi Verde building exterior surrounded by greenery, Borjomi, Georgia', category: 'Exterior' },
      { src: '/images/hotels/borjomi-verde-2.jpg', alt: 'Boutique Hotel Borjomi Verde terrace and outdoor common area', category: 'Terrace' },
      { src: '/images/hotels/borjomi-verde-3.jpg', alt: 'Boutique Hotel Borjomi Verde clean and inviting guest room', category: 'Room' },
      { src: '/images/hotels/borjomi-verde-4.jpg', alt: 'Boutique Hotel Borjomi Verde bathroom with modern amenities', category: 'Bathroom' },
    ],
    stars: 3,
    description: 'A charming budget-friendly boutique hotel in Borjomi surrounded by lush greenery. Borjomi Verde offers a peaceful garden setting, clean and comfortable rooms, and a warm atmosphere that captures the relaxing spirit of this famous Georgian spa town.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Daily Breakfast' },
      { icon: 'garden', label: 'Garden Terrace' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'heating', label: 'Central Heating' },
    ],
    locationHighlights: [
      'Peaceful green setting in Borjomi',
      'Near Borjomi Central Park & mineral springs',
      'Access to Borjomi-Kharagauli National Park trails',
    ],
  },
  'Hotel Posta': {
    images: [
      { src: '/images/hotels/hotel-posta.jpg', alt: 'Hotel Posta building exterior in the heart of Mestia, Svaneti, Georgia', category: 'Exterior' },
      { src: '/images/hotels/hotel-posta-2.jpg', alt: 'Hotel Posta reception and lobby area in Mestia', category: 'Lobby' },
      { src: '/images/hotels/hotel-posta-3.jpg', alt: 'Hotel Posta guest room with mountain views in Mestia', category: 'Room' },
      { src: '/images/hotels/hotel-posta-4.jpg', alt: 'Hotel Posta bathroom with modern amenities in Mestia', category: 'Bathroom' },
    ],
    stars: 4,
    description: 'The premier hotel in Mestia, the capital of the legendary Svaneti region. Hotel Posta offers refined mountain hospitality with panoramic views of medieval Svan towers and snow-capped Caucasus peaks, a superb restaurant, and a warm fireplace lounge perfect after a day of alpine adventure.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Svan Cuisine Restaurant' },
      { icon: 'heating', label: 'Central Heating' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'terrace', label: 'Mountain-View Terrace' },
    ],
    locationHighlights: [
      'Central Mestia with Svan tower views',
      'Gateway to Ushguli & Chalaadi Glacier trails',
      'Near the Mestia History Museum & ski lifts',
    ],
  },
  'Mestia Inn': {
    images: [
      { src: '/images/hotels/mestia-inn.jpg', alt: 'Mestia Inn building exterior in Mestia, Svaneti, Georgia', category: 'Exterior' },
      { src: '/images/hotels/mestia-inn-2.jpg', alt: 'Mestia Inn lobby and common area with mountain views', category: 'Lobby' },
      { src: '/images/hotels/mestia-inn-3.jpg', alt: 'Mestia Inn comfortable guest room with wooden interiors in Mestia', category: 'Room' },
      { src: '/images/hotels/mestia-inn-4.jpg', alt: 'Mestia Inn bathroom with modern amenities in Mestia', category: 'Bathroom' },
    ],
    stars: 3,
    description: 'A welcoming mid-range inn in Mestia offering comfortable rooms with traditional wooden interiors and mountain views. Mestia Inn serves hearty Svan cuisine and provides a warm, family-run atmosphere that embodies the legendary hospitality of the Svaneti highlands.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Traditional Svan Meals' },
      { icon: 'heating', label: 'Central Heating' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'terrace', label: 'Balcony Views' },
    ],
    locationHighlights: [
      'In the heart of Mestia village',
      'Close to medieval Svan towers',
      'Base for Ushguli & glacier hikes',
    ],
  },
  'Lileo Inn': {
    images: [
      { src: '/images/hotels/lileo-inn-2.jpg', alt: 'Exterior of Lileo Inn illuminated at night in Mestia, Svaneti, Georgia', category: 'Exterior' },
      { src: '/images/hotels/lileo-inn-3.jpg', alt: 'Standard guest room at Lileo Inn in Mestia, Svaneti, Georgia', category: 'Room' },
      { src: '/images/hotels/lileo-inn.jpg', alt: 'Guest bathroom at Lileo Inn in Mestia, Svaneti, Georgia', category: 'Bathroom' },
      { src: '/images/hotels/lileo-inn-4.jpg', alt: 'Twin guest room at Lileo Inn in Mestia, Svaneti, Georgia', category: 'Room' },
    ],
    stars: 3,
    description: 'An authentic Svan family guesthouse in Mestia offering a genuine highland experience. Lileo Inn serves delicious home-cooked Svan meals, provides simple but clean rooms, and gives guests a taste of the warm family hospitality that Svaneti is famous for.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Home-Cooked Svan Meals' },
      { icon: 'heating', label: 'Central Heating' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'garden', label: 'Garden Area' },
    ],
    locationHighlights: [
      'Authentic Svan village setting in Mestia',
      'Walking distance to Mestia center',
      'Near trailheads for Koruldi Lakes & Ushguli',
    ],
  },

  // --- Kakheti / Telavi hotels for the "Savor the Flavors of Kakheti" tour.
  // Details verified from official sites and reputable booking sources; only
  // confirmed facts are listed. Photos are pending for the text-only entries.
  'Holiday Inn Telavi': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Holiday Inn Telavi), shown in this order.
      { src: '/images/hotels/holiday-inn-telavi-exterior.webp', alt: 'Exterior of Holiday Inn Telavi beside the King Erekle II equestrian monument in Telavi, Georgia', category: 'Exterior' },
      { src: '/images/hotels/holiday-inn-telavi-room.webp', alt: 'Guest room with a double bed, a desk and a seating area at Holiday Inn Telavi, Georgia', category: 'Room' },
      { src: '/images/hotels/holiday-inn-telavi-bathroom.webp', alt: 'Guest bathroom with a walk-in shower and a washbasin at Holiday Inn Telavi, Georgia', category: 'Bathroom' },
      { src: '/images/hotels/holiday-inn-telavi-lobby.webp', alt: 'Lobby lounge with a sofa, armchairs and a staircase at Holiday Inn Telavi, Georgia', category: 'Lobby' },
      { src: '/images/hotels/holiday-inn-telavi-indoor-pool.webp', alt: 'Indoor swimming pool at Holiday Inn Telavi, Georgia', category: 'Indoor pool' },
      { src: '/images/hotels/holiday-inn-telavi-outdoor-pool.webp', alt: 'Outdoor swimming pool with sun loungers at Holiday Inn Telavi, Georgia', category: 'Outdoor pool' },
      { src: '/images/hotels/holiday-inn-telavi-gym.webp', alt: 'Fitness room with weights and exercise benches at Holiday Inn Telavi, Georgia', category: 'Fitness room' },
      { src: '/images/hotels/holiday-inn-telavi-sauna.webp', alt: 'Wooden sauna at Holiday Inn Telavi, Georgia', category: 'Sauna' },
    ],
  },
  'Communal Hotel Telavi': {
    images: [],
    stars: null,
    description: 'A boutique hotel set in a restored historic villa in central Telavi, with Moorish archways, a rooftop sunroom and a courtyard swimming pool. Part of the Communal Hotels family, it pairs preserved period architecture with a lively poolside bar and a relaxed, sociable atmosphere in the heart of the Kakheti wine region.',
    amenities: [
      { icon: 'pool', label: 'Courtyard Swimming Pool' },
      { icon: 'restaurant', label: 'Restaurant & Bar' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'parking', label: 'Free Parking' },
      { icon: 'terrace', label: 'Rooftop Terrace' },
    ],
    locationHighlights: [
      'Central Telavi, near cafés and shops',
      '7-minute walk to Batonistsikhe Fortress',
      '10-minute walk to Nadikvari Park',
    ],
  },
  'Boutique Hotel Kviria': {
    images: [],
    stars: null,
    description: 'A smart, eco-friendly boutique hotel that opened in 2021, blending Georgian tradition with contemporary design across 14 individually styled rooms. Kviria has its own winery and poolside bar, a landscaped garden and a seasonal outdoor pool, a short drive from central Telavi.',
    amenities: [
      { icon: 'wine', label: 'On-site Winery' },
      { icon: 'pool', label: 'Outdoor Swimming Pool' },
      { icon: 'garden', label: 'Garden' },
      { icon: 'restaurant', label: 'Restaurant' },
      { icon: 'breakfast', label: 'Breakfast Included' },
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'parking', label: 'Free Parking' },
    ],
    locationHighlights: [
      '51 Gogebashvili Street, Telavi',
      'About 10 minutes from downtown Telavi',
      'Surrounded by Kakheti countryside',
    ],
  },
  'Seventeen Rooms': {
    images: [],
    stars: null,
    description: 'An intimate hotel in central Telavi with seventeen comfortable rooms, a seasonal outdoor pool and a leafy garden. The on-site restaurant serves Georgian and European dishes alongside local Kakhetian wines, and the relaxed communal lounge makes it an easy base for exploring the old town.',
    amenities: [
      { icon: 'pool', label: 'Seasonal Outdoor Pool' },
      { icon: 'garden', label: 'Garden' },
      { icon: 'restaurant', label: 'Restaurant & Bar' },
      { icon: 'ac', label: 'Air Conditioning' },
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'parking', label: 'Free Private Parking' },
    ],
    locationHighlights: [
      'Leonidze Street, central Telavi',
      '10-minute walk to the Erekle II Palace (Batonistsikhe)',
      'Close to Telavi old town',
    ],
  },
  'Villa Lapa': {
    images: [],
    stars: null,
    description: 'A welcoming family-run villa in a quiet, green setting about five minutes from central Telavi. Rooms open onto balconies with sweeping views of the Alazani Valley and the Caucasus peaks, and guests can unwind by the outdoor pool, in the garden or on the terrace after a day in the vineyards.',
    amenities: [
      { icon: 'pool', label: 'Outdoor Swimming Pool' },
      { icon: 'garden', label: 'Garden' },
      { icon: 'restaurant', label: 'Restaurant & Bar' },
      { icon: 'terrace', label: 'Terrace & Verandas' },
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'parking', label: 'Free Private Parking' },
    ],
    locationHighlights: [
      'About 5 minutes from central Telavi',
      'Balcony views of the Alazani Valley & Caucasus Mountains',
      'Quiet, garden setting on the edge of town',
    ],
  },
  'Chateau Orberi': {
    images: [],
    stars: null,
    description: 'A small vineyard guesthouse in the village of Ikalto near Telavi, where the host family makes its own organic wine in a traditional marani. Surrounded by vines with a garden and outdoor pool, Chateau Orberi offers warm, home-style Kakhetian hospitality a short drive from the historic Ikalto Monastery.',
    amenities: [
      { icon: 'wine', label: 'Family Wine Cellar (Marani)' },
      { icon: 'pool', label: 'Outdoor Swimming Pool' },
      { icon: 'garden', label: 'Garden & Vineyards' },
    ],
    locationHighlights: [
      'Ikalto village, a short drive from Telavi',
      'Set among its own vineyards',
      'Near the Ikalto Monastery & Academy',
    ],
  },
  // The three Bakuriani hotels on the 11-day winter ski tour. Facts come from
  // each hotel's own site (silkhospitality.com/kokhta-bakuriani, hotelcrystal.ge).
  // Bakuriani Inn's site sits behind a Cloudflare bot check that neither curl
  // nor a headless browser can pass, so its record claims only what we can
  // stand behind — no stars, amenities or location highlights.
  'Kokhta Bakuriani': {
    images: [
      // From the operator's own site (silkhospitality.com/kokhta-bakuriani).
      // Its media library publishes no guest-bathroom photograph, so that
      // category is still outstanding.
      { src: '/images/hotels/kokhta-bakuriani.webp', alt: 'Exterior of Kokhta Bakuriani hotel in the snow in Bakuriani, Georgia', category: 'Exterior' },
      { src: '/images/hotels/kokhta-bakuriani-2.webp', alt: 'Lobby lounge at Kokhta Bakuriani in Bakuriani, Georgia', category: 'Lobby' },
      { src: '/images/hotels/kokhta-bakuriani-3.webp', alt: 'Standard mountain-view king room at Kokhta Bakuriani in Bakuriani, Georgia', category: 'Room' },
    ],
    stars: 5,
    description: 'A five-star hotel by the Kokhta slopes in Bakuriani, part of the Silk Hospitality group, built in natural materials that sit easily against the surrounding forest and ridges. It has 92 rooms across standard, superior, deluxe and suite categories, a full-service restaurant and bar with in-room dining, and a guests-only fitness center open around the clock two floors above the rooms. An entertainment zone adds indoor ice skating and a children’s indoor playground for days off the slopes.',
    amenities: [
      { icon: 'restaurant', label: 'Restaurant & Bar' },
      { icon: 'gym', label: 'Fitness Center' },
      { icon: 'concierge', label: 'In-Room Dining' },
    ],
    locationHighlights: [
      'By the Kokhta / Kokhta-Mitarbi ski zone',
      'Indoor ice rink & children’s playground',
      'Meeting and event rooms on site',
    ],
  },
  'Crystal Hotel & Spa': {
    images: [
      // From the hotel's own site (hotelcrystal.ge). It publishes no
      // guest-bathroom photograph, so that category is still outstanding.
      { src: '/images/hotels/crystal-hotel-spa.webp', alt: 'Exterior of Crystal Hotel & Spa at dusk in Bakuriani, Georgia', category: 'Exterior' },
      { src: '/images/hotels/crystal-hotel-spa-2.webp', alt: 'Lobby lounge at Crystal Hotel & Spa in Bakuriani, Georgia', category: 'Lobby' },
      { src: '/images/hotels/crystal-hotel-spa-3.webp', alt: 'Standard double guest room at Crystal Hotel & Spa in Bakuriani, Georgia', category: 'Room' },
    ],
    stars: 5,
    description: 'A five-star hotel in Bakuriani, 185 km from Tbilisi and a few minutes from the Didveli ski lift. It forms part of the Crystal Resort complex, which brings gondola and chairlift systems, 12 km of snowmaking-equipped slopes with night skiing, a 1,500-metre toboggan run, an ice rink, ski rental and instructors together in one place. The hotel itself has an indoor swimming pool and spa, with cafes, restaurants and bars across the resort.',
    amenities: [
      { icon: 'pool', label: 'Indoor Pool' },
      { icon: 'spa', label: 'Spa & Wellness' },
      { icon: 'restaurant', label: 'Restaurants & Bars' },
    ],
    locationHighlights: [
      'Minutes from the Didveli ski lift',
      'Part of the Crystal Resort complex',
      '1,500 m toboggan run & ice rink',
    ],
  },
  'Bakuriani Inn': {
    images: [],
    // Was a description of the hotel's role in our own tour rather than of the
    // hotel. Replaced with what the property itself publishes about its size
    // and facilities. No photographs are available from the hotel yet.
    description: 'A large hotel in the ski town of Bakuriani, on Koba Tsakadze Street between the resort\'s two ski zones. The property states that it has 153 rooms and space for up to 450 guests, along with a wellness centre containing a swimming pool, jacuzzis, a sauna, massage rooms and a gym. It sits in the pine forest on the northern slope of the Trialeti Range and is geared towards families and active guests.',
  },
  // Yerevan hotels for the 10-Day Georgia and Armenia Tour. Facts verified
  // against each property's own site and aggregator listings in September
  // 2026. Photo sourcing (September 2026, see docs/hotel-image-sources.md):
  // Yerevan Place and Ani Central Inn have four/three real photos from their
  // own official sites; hilton.com blocked automated access and no Hilton
  // press page existed for this property, so DoubleTree ran with
  // `images: []` until the owner supplied all nine of the hotel's own
  // photos directly (2026-09-13, see docs/hotel-image-sources.md).
  'DoubleTree by Hilton Yerevan City Centre': {
    images: [
      { src: '/images/hotels/doubletree-yerevan.webp', alt: 'Exterior of DoubleTree by Hilton Yerevan City Centre in Yerevan, Armenia', category: 'Exterior' },
      { src: '/images/hotels/doubletree-yerevan-2.webp', alt: 'Lobby at DoubleTree by Hilton Yerevan City Centre with lounge seating and chandelier', category: 'Lobby' },
      { src: '/images/hotels/doubletree-yerevan-3.webp', alt: 'Guest room at DoubleTree by Hilton Yerevan City Centre with king bed and workspace', category: 'Room' },
      { src: '/images/hotels/doubletree-yerevan-4.webp', alt: 'Guest bathroom at DoubleTree by Hilton Yerevan City Centre with walk-in shower and vanity', category: 'Bathroom' },
      { src: '/images/hotels/doubletree-yerevan-5.webp', alt: 'Breakfast buffet restaurant at DoubleTree by Hilton Yerevan City Centre', category: 'Breakfast' },
      { src: '/images/hotels/doubletree-yerevan-6.webp', alt: 'Fitness center at DoubleTree by Hilton Yerevan City Centre with cardio equipment and city views', category: 'Gym' },
      { src: '/images/hotels/doubletree-yerevan-7.webp', alt: 'Spa relaxation area at DoubleTree by Hilton Yerevan City Centre with lounge beds', category: 'Spa' },
      { src: '/images/hotels/doubletree-yerevan-8.webp', alt: 'Sauna at DoubleTree by Hilton Yerevan City Centre', category: 'Sauna' },
      { src: '/images/hotels/doubletree-yerevan-9.webp', alt: 'Massage treatment room at DoubleTree by Hilton Yerevan City Centre', category: 'Massage Room' },
    ],
    stars: 4,
    description: 'A polished international hotel close to central Yerevan, combining spacious contemporary rooms with reliable Hilton comfort. DoubleTree by Hilton Yerevan City Centre is about a 10-minute walk from Republic Square and offers an on-site restaurant, a rooftop terrace, a spa and a fitness center, making it a comfortable premium base for three nights in the Armenian capital.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'On-Site Restaurant & Bar' },
      { icon: 'gym', label: 'Fitness Center' },
      { icon: 'spa', label: 'Spa & Wellness Facilities' },
      { icon: 'concierge', label: '24/7 Reception' },
    ],
    locationHighlights: [
      'About a 10-minute walk from Republic Square',
      'Central location with easy access to Yerevan\'s main sights',
      'Rooftop terrace with city views',
    ],
  },
  'Yerevan Place': {
    // Owner-supplied photos (2026-09-13, see docs/hotel-image-sources.md)
    // replaced the earlier official-site set.
    images: [
      { src: '/images/hotels/yerevan-place.webp', alt: 'Yerevan Place Hotel illuminated building exterior and entrance in central Yerevan, Armenia', category: 'Exterior' },
      { src: '/images/hotels/yerevan-place-2.webp', alt: 'Reception desk at Yerevan Place Hotel, Yerevan', category: 'Lobby' },
      { src: '/images/hotels/yerevan-place-3.webp', alt: 'Guest room at Yerevan Place Hotel with twin beds and workspace', category: 'Room' },
      { src: '/images/hotels/yerevan-place-4.webp', alt: 'Guest bathroom at Yerevan Place Hotel with walk-in shower and bathrobe', category: 'Bathroom' },
      { src: '/images/hotels/yerevan-place-5.webp', alt: 'Breakfast buffet restaurant at Yerevan Place Hotel, Yerevan', category: 'Breakfast' },
      { src: '/images/hotels/yerevan-place-6.webp', alt: 'Fitness center at Yerevan Place Hotel, Yerevan', category: 'Gym' },
    ],
    stars: 4,
    description: 'A comfortable 4-star hotel in the heart of Yerevan, just steps from Republic Square. Yerevan Place combines modern rooms with an exceptionally central location, along with a restaurant and bar, a gym and useful guest services — a convenient mid-range choice for exploring the Armenian capital on foot.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Restaurant & Bar' },
      { icon: 'gym', label: 'Fitness Center' },
      { icon: 'concierge', label: 'Concierge & Room Service' },
      { icon: 'terrace', label: 'Open-Air Terrace' },
    ],
    locationHighlights: [
      'Steps from Republic Square',
      'Walking distance to central Yerevan attractions',
      'Close to the History Museum, the Opera House and the Cascade',
    ],
  },
  'Ani Central Inn': {
    // Owner-supplied photos (2026-09-13, see docs/hotel-image-sources.md)
    // replaced the earlier official-site set. These include a genuine
    // exterior, closing the gap noted below in the old comment: no exterior
    // building photograph existed on the property's own site.
    images: [
      { src: '/images/hotels/ani-central-inn.webp', alt: 'Exterior of Ani Central Inn in central Yerevan, Armenia', category: 'Exterior' },
      { src: '/images/hotels/ani-central-inn-2.webp', alt: 'Lounge and lobby area at Ani Central Inn, Yerevan, with seating', category: 'Lobby' },
      { src: '/images/hotels/ani-central-inn-3.webp', alt: 'Guest room at Ani Central Inn with twin beds and work desk', category: 'Room' },
      { src: '/images/hotels/ani-central-inn-4.webp', alt: 'Guest bathroom at Ani Central Inn with walk-in shower and toilet', category: 'Bathroom' },
      { src: '/images/hotels/ani-central-inn-5.webp', alt: 'Breakfast buffet at Ani Central Inn in Yerevan', category: 'Breakfast' },
      { src: '/images/hotels/ani-central-inn-6.webp', alt: 'Indoor swimming pool at Ani Central Inn in Yerevan', category: 'Swimming Pool' },
      { src: '/images/hotels/ani-central-inn-7.webp', alt: 'Sauna at Ani Central Inn in Yerevan', category: 'Sauna' },
    ],
    stars: 4,
    description: 'A comfortable and good-value 4-star hotel in central Yerevan, within easy reach of Republic Square and the city\'s main sights. Ani Central Inn offers bright rooms, daily breakfast, an indoor swimming pool and a sauna, making it a practical Classic option with more facilities than its straightforward positioning might suggest.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Daily Breakfast' },
      { icon: 'pool', label: 'Indoor Swimming Pool' },
      { icon: 'spa', label: 'Sauna' },
      { icon: 'concierge', label: '24/7 Reception' },
    ],
    locationHighlights: [
      'Central Yerevan, on Tigran Mets Avenue',
      'About a 10-minute walk from Republic Square',
      'Within walking distance of the National Gallery of Armenia',
    ],
  },
  // Three Svaneti/Samegrelo properties added for the 7-Day Svaneti Tour, built
  // as canonical shared records (not tour-specific data) so any current or
  // future tour naming one of these exact hotel names gets the same clickable
  // info/gallery automatically. Facts verified against each property's own
  // booking-platform listing (see the task's final report for sources); no
  // amenity is listed that could not be corroborated, and no star rating is
  // given since none of the three carries an official classification.
  'Karma Hostel': {
    images: [
      { src: '/images/hotels/karma-hostel.jpg', alt: 'Gated entrance and two-storey building of Karma Hostel in Martvili, Georgia', category: 'Exterior' },
      { src: '/images/hotels/karma-hostel-2.jpg', alt: 'Home-cooked breakfast spread in the shared kitchen at Karma Hostel, Martvili', category: 'Kitchen' },
      { src: '/images/hotels/karma-hostel-3.jpg', alt: 'Guest room with a wooden platform bed at Karma Hostel, Martvili, Georgia', category: 'Room' },
      { src: '/images/hotels/karma-hostel-4.jpg', alt: 'Private wooden terrace with seating at Karma Hostel, Martvili, Georgia', category: 'Terrace' },
    ],
    description: 'A bohemian-style hostel on a leafy property in Martvili, run in the spirit of a village homestay with a European twist. Karma Hostel offers private rooms and dorm beds around a shared kitchen and garden, with guests coming together over home-cooked meals.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Home-Cooked Meals' },
      { icon: 'garden', label: 'Garden & Terrace' },
      { icon: 'laundry', label: 'Shared Kitchen & Laundry' },
    ],
    locationHighlights: [
      'Central Martvili, close to Martvili Monastery',
      'A short drive from Martvili Canyon',
      'Roughly halfway between Kutaisi and Zugdidi',
    ],
  },
  'Old House Mestia': {
    images: [
      { src: '/images/hotels/old-house-mestia.jpg', alt: 'Old House Mestia with its own Svan stone tower, mountains behind, Georgia', category: 'Exterior' },
      { src: '/images/hotels/old-house-mestia-2.jpg', alt: 'Reception and lobby lounge at Old House Mestia, Svaneti, Georgia', category: 'Lobby' },
      { src: '/images/hotels/old-house-mestia-3.jpg', alt: 'Guest room at Old House Mestia in Svaneti, Georgia', category: 'Room' },
      { src: '/images/hotels/old-house-mestia-4.jpg', alt: 'Bathroom with a glass-enclosed shower at Old House Mestia, Svaneti', category: 'Bathroom' },
    ],
    description: 'A family-run hotel set on a hillside above Mestia, built around its own Svan stone tower with a terrace looking out over the town and the surrounding peaks. Old House Mestia pairs comfortable rooms with an on-site restaurant and easy access to the trailheads above town.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Restaurant & Breakfast' },
      { icon: 'terrace', label: 'Mountain-View Terrace' },
      { icon: 'concierge', label: '24-Hour Front Desk' },
    ],
    locationHighlights: [
      'Hillside setting above Mestia, with mountain and glacier views',
      'About a 20-minute walk from the town centre',
      'Close to the Mestia ski slopes and hiking trailheads',
    ],
  },
  'Old House Ushguli': {
    images: [
      { src: '/images/hotels/old-house-ushguli.jpg', alt: 'Stone tower and carved "Old House" sign at Old House Ushguli, Upper Svaneti', category: 'Exterior' },
      { src: '/images/hotels/old-house-ushguli-2.jpg', alt: 'Traditional wood-panelled guest room at Old House Ushguli, Georgia', category: 'Room' },
      { src: '/images/hotels/old-house-ushguli-3.jpg', alt: 'Home-cooked Georgian dishes laid out for guests at Old House Ushguli', category: 'Dining' },
    ],
    description: 'A traditional stone Svan house with its own tower, in the village of Ushguli at the head of the Enguri Valley. Old House Ushguli keeps its historic character inside and out, with simple guest rooms and home-cooked meals in a setting travelers rarely reach outside an overnight stay.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'restaurant', label: 'Home-Cooked Meals' },
      { icon: 'parking', label: 'Free Private Parking' },
      { icon: 'concierge', label: '24-Hour Front Desk' },
    ],
    locationHighlights: [
      'In Ushguli, a UNESCO World Heritage village',
      'Traditional Svan stone tower on the property',
      'Mountain views over the Enguri Valley',
    ],
  },
  // Six Goris/Dilijan properties added for the 7-Day Armenia Tour: Yerevan,
  // Tatev & Dilijan. Facts verified against each property's own listing on
  // Tripadvisor/Booking.com/its own site (see the task's final report for
  // sources). Hotel Mirhav, Christy Hotel, Best Western Plus Paradise Hotel
  // Dilijan, Dili Town Resort and Spa and Casanova Inn have owner photos (added 2026-10-03); Yeghevnut Hotel still ships
  // with `images: []`, matching the existing 'Bakuriani Inn' precedent for a
  // canonical record with no photos yet.
  'Hotel Mirhav': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Hotel Mirhav Goris), shown in this order.
      { src: '/images/hotels/hotel-mirhav-exterior.webp', alt: 'Exterior of Hotel Mirhav with clipped hedges and a blue spruce in Goris, Armenia', category: 'Exterior' },
      { src: '/images/hotels/hotel-mirhav-room.webp', alt: 'Guest room with a double bed, wooden floor and a stone wall at Hotel Mirhav in Goris, Armenia', category: 'Room' },
      { src: '/images/hotels/hotel-mirhav-bathroom.webp', alt: 'Guest bathroom with a shower at Hotel Mirhav in Goris, Armenia', category: 'Bathroom' },
      { src: '/images/hotels/hotel-mirhav-breakfast.webp', alt: 'Breakfast buffet with fruit, cheese and cold cuts at Hotel Mirhav in Goris, Armenia', category: 'Breakfast buffet' },
    ],
    stars: 4,
    description: 'A boutique hotel on Mashtots Street in Goris, with stone façades and wooden furnishings. Hotel Mirhav has 31 guest rooms, a restaurant, a meeting room and gardens looking out over the surrounding Zangezur mountains, and is about a 30-minute drive from Tatev Monastery.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Free Buffet Breakfast' },
      { icon: 'restaurant', label: 'Restaurant & Bar' },
      { icon: 'parking', label: 'Free Self Parking' },
      { icon: 'garden', label: 'Garden with Mountain Views' },
    ],
    locationHighlights: [
      'Central Goris, on Mashtots Street',
      'A few minutes\' drive from Goris\'s historic centre',
      'About a 30-minute drive from Tatev Monastery',
    ],
  },
  'Christy Hotel': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Christy Hotel Goris), shown in this order.
      { src: '/images/hotels/christy-hotel-exterior.webp', alt: 'Stone exterior and entrance staircase of Christy Hotel at dusk in Goris, Armenia', category: 'Exterior' },
      { src: '/images/hotels/christy-hotel-room.webp', alt: 'Guest room with a double bed and two armchairs at Christy Hotel in Goris, Armenia', category: 'Room' },
      { src: '/images/hotels/christy-hotel-bathroom.webp', alt: 'Guest bathroom with a shower cabin at Christy Hotel in Goris, Armenia', category: 'Bathroom' },
      { src: '/images/hotels/christy-hotel-breakfast.webp', alt: 'Breakfast table laid outdoors in the garden at Christy Hotel in Goris, Armenia', category: 'Breakfast' },
      { src: '/images/hotels/christy-hotel-garden.webp', alt: 'Garden with roses and a covered seating area at Christy Hotel in Goris, Armenia', category: 'Garden' },
    ],
    stars: 3,
    description: 'A 3-star hotel in the centre of Goris, with 17 single, double, triple and family rooms in a modern style. Christy Hotel has a restaurant, a garden and terrace, and free Wi-Fi, and is within easy walking distance of the town\'s museums, shops and cafés.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Breakfast Available' },
      { icon: 'restaurant', label: 'On-Site Restaurant' },
      { icon: 'garden', label: 'Garden & Terrace' },
      { icon: 'parking', label: 'Free Private Parking' },
    ],
    locationHighlights: [
      'Central Goris, on Mashtots Street',
      'An 8-minute walk from the Museum of Ancient History',
      'Within walking distance of Goris\'s shops and restaurants',
    ],
  },
  'Yeghevnut Hotel': {
    images: [],
    stars: 3,
    description: 'A 3-star hotel in the hills above Goris, about a 5-minute drive from the town centre, with 34 guest rooms, a garden, a shared lounge and a terrace. Yeghevnut Hotel serves a complimentary buffet breakfast daily and can help arrange local tours.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Free Buffet Breakfast' },
      { icon: 'restaurant', label: 'Restaurant' },
      { icon: 'garden', label: 'Garden & Terrace' },
      { icon: 'parking', label: 'Free Private Parking' },
    ],
    locationHighlights: [
      'In the hills above Goris, about a 5-minute drive from the centre',
      'Close to the Museum of Ancient History and the Axel Bakunts Museum',
      'Mountain views over the Goris area',
    ],
  },
  'Best Western Plus Paradise Hotel Dilijan': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Best Western Plus Paradise Hotel Dilijan), shown in this order.
      { src: '/images/hotels/best-western-paradise-dilijan-exterior.webp', alt: 'Red-roofed exterior of Best Western Plus Paradise Hotel Dilijan among forested hills in Dilijan, Armenia', category: 'Exterior' },
      { src: '/images/hotels/best-western-paradise-dilijan-lobby.webp', alt: 'Lobby with reception desk and chandelier at Best Western Plus Paradise Hotel Dilijan, Armenia', category: 'Lobby' },
      { src: '/images/hotels/best-western-paradise-dilijan-room.webp', alt: 'Guest room with a double bed and an armchair at Best Western Plus Paradise Hotel Dilijan, Armenia', category: 'Room' },
      { src: '/images/hotels/best-western-paradise-dilijan-bathroom.webp', alt: 'Guest bathroom with a walk-in shower at Best Western Plus Paradise Hotel Dilijan, Armenia', category: 'Bathroom' },
      { src: '/images/hotels/best-western-paradise-dilijan-indoor-pool.webp', alt: 'Indoor swimming pool with sun loungers at Best Western Plus Paradise Hotel Dilijan, Armenia', category: 'Indoor pool' },
      { src: '/images/hotels/best-western-paradise-dilijan-jacuzzi.webp', alt: 'Indoor whirlpool at Best Western Plus Paradise Hotel Dilijan, Armenia', category: 'Jacuzzi' },
      { src: '/images/hotels/best-western-paradise-dilijan-sauna.webp', alt: 'Sauna at Best Western Plus Paradise Hotel Dilijan, Armenia', category: 'Sauna' },
      { src: '/images/hotels/best-western-paradise-dilijan-gym.webp', alt: 'Fitness room with exercise machines at Best Western Plus Paradise Hotel Dilijan, Armenia', category: 'Fitness room' },
      { src: '/images/hotels/best-western-paradise-dilijan-outdoor-pool.webp', alt: 'Outdoor pool and whirlpool beside the hotel building at Best Western Plus Paradise Hotel Dilijan, Armenia', category: 'Outdoor pool' },
    ],
    stars: 4,
    description: 'A 4-star hotel in Dilijan with 72 rooms, built in 2011 close to the town\'s historic centre. Best Western Plus Paradise Hotel Dilijan has an indoor swimming pool, a spa and wellness centre, a gym, a sauna and an on-site restaurant serving Armenian and European dishes.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'pool', label: 'Indoor Swimming Pool' },
      { icon: 'spa', label: 'Spa & Wellness Centre' },
      { icon: 'gym', label: 'Fitness Centre' },
      { icon: 'restaurant', label: 'Restaurant & Bar' },
    ],
    locationHighlights: [
      'Close to Dilijan\'s historic centre',
      'About a 5-minute drive from the M4 highway to Georgia',
      'Indoor pool and spa on site',
    ],
  },
  'Dili Town Resort and Spa': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Dili Town Resort and Spa Dilijan), shown in this order.
      { src: '/images/hotels/dili-town-exterior.webp', alt: 'Exterior of Dili Town Resort and Spa with balconies and forested hills behind in Dilijan, Armenia', category: 'Exterior' },
      { src: '/images/hotels/dili-town-room.webp', alt: 'Guest room with a double bed and floor-to-ceiling windows at Dili Town Resort and Spa in Dilijan, Armenia', category: 'Room' },
      { src: '/images/hotels/dili-town-bathroom.webp', alt: 'Guest bathroom with a walk-in shower and a round mirror at Dili Town Resort and Spa in Dilijan, Armenia', category: 'Bathroom' },
      { src: '/images/hotels/dili-town-restaurant.webp', alt: 'Restaurant dining room with marble-top tables at Dili Town Resort and Spa in Dilijan, Armenia', category: 'Restaurant' },
      { src: '/images/hotels/dili-town-breakfast.webp', alt: 'Breakfast buffet with pastries, fruit and nuts at Dili Town Resort and Spa in Dilijan, Armenia', category: 'Breakfast buffet' },
      { src: '/images/hotels/dili-town-pool.webp', alt: 'Indoor swimming pool with sun loungers at Dili Town Resort and Spa in Dilijan, Armenia', category: 'Indoor pool' },
      { src: '/images/hotels/dili-town-jacuzzi.webp', alt: 'Outdoor whirlpool on a terrace at Dili Town Resort and Spa in Dilijan, Armenia', category: 'Outdoor jacuzzi' },
      { src: '/images/hotels/dili-town-hammam.webp', alt: 'Tiled hammam with heated benches at Dili Town Resort and Spa in Dilijan, Armenia', category: 'Hammam' },
      { src: '/images/hotels/dili-town-gym.webp', alt: 'Fitness room with exercise machines at Dili Town Resort and Spa in Dilijan, Armenia', category: 'Fitness room' },
    ],
    stars: 5,
    description: 'A 5-star aparthotel resort about 1.8 km from central Dilijan, with self-contained units including a kitchen, balcony and garden views. Dili Town Resort and Spa has an infinity pool, a spa and wellness centre with sauna and hammam, a fitness centre, and a restaurant serving European cuisine.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'pool', label: 'Infinity Swimming Pool' },
      { icon: 'spa', label: 'Spa, Sauna & Hammam' },
      { icon: 'gym', label: 'Fitness Centre' },
      { icon: 'restaurant', label: 'Restaurant' },
    ],
    locationHighlights: [
      'About 1.8 km from central Dilijan',
      'Self-contained units with kitchen and balcony',
      'Infinity pool and full spa facilities on site',
    ],
  },
  'Casanova Inn': {
    images: [
      // Owner-supplied photos (Images for tours/Hotels/Casanova Inn Dilijan), shown in this order.
      { src: '/images/hotels/casanova-inn-exterior.webp', alt: 'Exterior of Casanova Inn with balconies among trees and climbing plants in Dilijan, Armenia', category: 'Exterior' },
      { src: '/images/hotels/casanova-inn-room.webp', alt: 'Guest room with a double bed and bedside lamps at Casanova Inn in Dilijan, Armenia', category: 'Room' },
      { src: '/images/hotels/casanova-inn-bathroom.webp', alt: 'Guest bathroom with a shower at Casanova Inn in Dilijan, Armenia', category: 'Bathroom' },
      { src: '/images/hotels/casanova-inn-breakfast.webp', alt: 'Long table laid for breakfast at Casanova Inn in Dilijan, Armenia', category: 'Breakfast' },
      { src: '/images/hotels/casanova-inn-garden.webp', alt: 'Garden path between flowering shrubs at Casanova Inn in Dilijan, Armenia', category: 'Garden' },
    ],
    stars: 3,
    description: 'A 3-star boutique guesthouse in Dilijan, split across two buildings about 3 km from the town centre. Casanova Inn has 10 rooms, an indoor pool, a spa and wellness centre, and a restaurant and bar serving a complimentary buffet breakfast each morning.',
    amenities: [
      { icon: 'wifi', label: 'Free Wi-Fi' },
      { icon: 'breakfast', label: 'Free Buffet Breakfast' },
      { icon: 'pool', label: 'Indoor Pool' },
      { icon: 'spa', label: 'Spa & Wellness Centre' },
      { icon: 'restaurant', label: 'Restaurant & Bar' },
    ],
    locationHighlights: [
      'About 3 km from central Dilijan',
      'Roughly 95 km from Yerevan',
      'Within easy reach of Haghartsin Monastery',
    ],
  },
}

// Retired spellings that map onto a canonical entry. Nothing in tours.js uses
// these today — they are kept because tours.js is generated by
// scripts/extract-tour-data.js, so a re-extraction from the source pages could
// reintroduce an old name. An alias makes that resolve to the right hotel
// instead of silently dropping back to unlinked plain text.
export const hotelAliases = {
  'Mövenpick Hotel Winter Park Baku': 'Mövenpick Winter Park Baku',
  'Hotel Arge': 'Hotel & Wine Cellar ARGE',
  // The 10-Day Georgia and Armenia Tour's accommodation table uses the
  // shorter "DoubleTree by Hilton" for the Premium cell (unchanged, per the
  // owner's instruction not to alter the table); the canonical record above
  // uses the property's full official name as both the registry key and the
  // detail-card heading.
  'DoubleTree by Hilton': 'DoubleTree by Hilton Yerevan City Centre',
  // The 10-Day Georgia and Armenia Tour's accommodation table shortens the
  // Kazbegi mid-range hotel to "Northgate" (unchanged, per the owner's
  // instruction not to alter the table).
  'Northgate': 'Northgate Hotel',
  // The 16-Day Private Caucasus Tour names the Akhaltsikhe hotels the way the
  // owner supplied them; the canonical records carry the longer names.
  'Akhaltsikhe Inn': 'Akhaltsikhe Inn (Junior Suite Room)',
  'Gino Wellness Rabati': 'Hotel Gino Wellness Rabati',
  // The 13-Day Private Georgia & Armenia Tour names the Borjomi mid-range
  // hotel "Borjomi Bridge Hotel"; the canonical record is 'Bridge Hotel'.
  'Borjomi Bridge Hotel': 'Bridge Hotel',
}

// Resolve a name as written in the tour data to its canonical hotelData key,
// or undefined when we hold no record for it (the caller then renders the name
// as plain text, exactly as before).
export function resolveHotelKey(name) {
  if (!name) return undefined
  if (hotelData[name]) return name
  const alias = hotelAliases[name]
  return alias && hotelData[alias] ? alias : undefined
}

export default hotelData
