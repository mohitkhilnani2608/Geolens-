// High fidelity Mock Data for Awara Maps Demo Mode
export const mockCities = {
  thane: { lat: 19.2183, lng: 72.9781, name: 'Thane' },
  new_york: { lat: 40.7128, lng: -74.0060, name: 'New York' },
  tokyo: { lat: 35.6762, lng: 139.6503, name: 'Tokyo' },
  london: { lat: 51.5074, lng: -0.1278, name: 'London' }
};

export const mockPlaces = [
  // ==========================================
  // THANE PLACES (Indian Context)
  // ==========================================
  
  // RESTAURANTS
  {
    place_id: 'thane_rest_1',
    name: 'The Masala Club',
    types: ['restaurant'],
    rating: 4.7,
    user_ratings_total: 428,
    vicinity: 'Ghodbunder Rd, Near Patlipada, Thane, MH 400607',
    formatted_address: 'Ghodbunder Road, Near Patlipada, Thane West, Maharashtra 400607',
    price_level: 3,
    isOpen: true,
    geometry: { location: { lat: 19.2250, lng: 72.9710 } },
    formatted_phone_number: '+91 22 2589 1234',
    website: 'https://themasalaclub-thane.com',
    photoUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Aditya Ranade', rating: 5, relative_time_description: '2 days ago', text: 'Outstanding North Indian food! The paneer tikka masala and butter garlic naan are to die for. Great family ambience.' },
      { author_name: 'Pooja Shah', rating: 4, relative_time_description: '2 weeks ago', text: 'Lovely decor and helpful staff. Try their signature cocktails. Service is slightly slow on weekends.' }
    ]
  },
  {
    place_id: 'thane_rest_2',
    name: 'Thane Curry House',
    types: ['restaurant'],
    rating: 4.3,
    user_ratings_total: 187,
    vicinity: 'LBS Marg, Near Teen Haath Naka, Thane, MH 400602',
    formatted_address: 'LBS Marg, Near Teen Haath Naka, Naupada, Thane West, Maharashtra 400602',
    price_level: 2,
    isOpen: true,
    geometry: { location: { lat: 19.1895, lng: 72.9692 } },
    formatted_phone_number: '+91 22 2544 5678',
    website: null, // Test case: No website
    photoUrl: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Milind Tambe', rating: 4, relative_time_description: '3 days ago', text: 'Amazing coastal fish thali! Very authentic Maharashtrian style curries. No fancy site, but food is top tier.' }
    ]
  },

  // HOSPITALS
  {
    place_id: 'thane_hosp_1',
    name: 'Jupiter Hospital Thane',
    types: ['hospital'],
    rating: 4.8,
    user_ratings_total: 1205,
    vicinity: 'Eastern Express Highway, Service Rd, Thane, MH 400601',
    formatted_address: 'Eastern Express Highway, Service Rd, near Viviana Mall, Thane West, Maharashtra 400601',
    price_level: 4,
    isOpen: true,
    geometry: { location: { lat: 19.2025, lng: 72.9752 } },
    formatted_phone_number: '+91 22 2172 5555',
    website: 'https://www.jupiterhospital.com',
    photoUrl: 'https://images.unsplash.com/photo-1586773860418-d3b3da96a36f?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Rahul Joshi', rating: 5, relative_time_description: '1 week ago', text: 'World-class facilities and extremely supportive medical staff. The emergency response is highly efficient.' }
    ]
  },
  {
    place_id: 'thane_hosp_2',
    name: 'Horizon Prime Hospital',
    types: ['hospital'],
    rating: 4.2,
    user_ratings_total: 310,
    vicinity: 'Ghodbunder Rd, Brahmand, Thane, MH 400607',
    formatted_address: 'Ghodbunder Road, near Brahmand Phase II, Thane West, Maharashtra 400607',
    price_level: 3,
    isOpen: true,
    geometry: { location: { lat: 19.2488, lng: 72.9799 } },
    formatted_phone_number: null, // Test case: No phone number
    website: 'https://horizonprimehospital.in',
    photoUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Anjali Desai', rating: 4, relative_time_description: '1 month ago', text: 'Clean and tidy patient rooms. The specialists are very knowledgeable. Website booking was easy.' }
    ]
  },

  // MALLS
  {
    place_id: 'thane_mall_1',
    name: 'Viviana Mall',
    types: ['shopping_mall', 'mall'],
    rating: 4.9,
    user_ratings_total: 4520,
    vicinity: 'Eastern Express Highway, Laxmi Nagar, Thane, MH 400606',
    formatted_address: 'Eastern Express Highway, Laxmi Nagar, Thane West, Maharashtra 400606',
    price_level: 3,
    isOpen: true,
    geometry: { location: { lat: 19.2018, lng: 72.9745 } },
    formatted_phone_number: '+91 22 6170 1000',
    website: 'https://vivianamalls.com',
    photoUrl: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Amit Patel', rating: 5, relative_time_description: 'Yesterday', text: 'Hands down the best mall in the Mumbai-Thane region. Every brand you can think of is here, plus a huge food court.' }
    ]
  },
  {
    place_id: 'thane_mall_2',
    name: 'Korum Mall',
    types: ['shopping_mall', 'mall'],
    rating: 4.5,
    user_ratings_total: 2150,
    vicinity: 'Eastern Express Highway, Samata Nagar, Thane, MH 400606',
    formatted_address: 'Eastern Express Highway, Samata Nagar, Thane West, Maharashtra 400606',
    price_level: 2,
    isOpen: true,
    geometry: { location: { lat: 19.1970, lng: 72.9698 } },
    formatted_phone_number: '+91 22 4114 4455',
    website: 'http://www.korummall.com',
    photoUrl: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Neha Sen', rating: 4, relative_time_description: '3 weeks ago', text: 'Very family-friendly. The layout is simple and easy to walk. Great gaming zone for kids.' }
    ]
  },

  // HOTELS
  {
    place_id: 'thane_hotel_1',
    name: 'Fortune Park Lakecity',
    types: ['lodging', 'hotel'],
    rating: 4.4,
    user_ratings_total: 852,
    vicinity: 'Eastern Express Highway, Near Jupiter Hospital, Thane, MH 400601',
    formatted_address: 'Eastern Express Highway, Near Jupiter Hospital, Thane West, Maharashtra 400601',
    price_level: 3,
    isOpen: true,
    geometry: { location: { lat: 19.2012, lng: 72.9760 } },
    formatted_phone_number: '+91 22 6284 9000',
    website: 'https://www.itchotels.com/fortune-hotels',
    photoUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Rajesh K.', rating: 4, relative_time_description: '5 days ago', text: 'Extremely clean business hotel. Located right next to Jupiter Hospital. Excellent breakfast buffet.' }
    ]
  },
  {
    place_id: 'thane_hotel_2',
    name: 'Hotel Satkar Residency',
    types: ['lodging', 'hotel'],
    rating: 4.1,
    user_ratings_total: 540,
    vicinity: 'Pokhran Road No. 1, Next to Cadbury, Thane, MH 400606',
    formatted_address: 'Pokhran Road No. 1, Next to Cadbury Junction, Thane West, Maharashtra 400606',
    price_level: 3,
    isOpen: false, // Closed case
    geometry: { location: { lat: 19.1985, lng: 72.9620 } },
    formatted_phone_number: '+91 22 2588 8888',
    website: 'https://satkarresidency.com',
    photoUrl: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Vikas Shah', rating: 4, relative_time_description: '2 weeks ago', text: 'Comfortable rooms and decent banquet halls. Good choice for marriages and corporate meetings.' }
    ]
  },

  // SCHOOLS
  {
    place_id: 'thane_school_1',
    name: 'Smt. Sulochanadevi Singhania School',
    types: ['school'],
    rating: 4.9,
    user_ratings_total: 820,
    vicinity: 'Pokhran Rd Number 1, J K Gram, Thane, MH 400606',
    formatted_address: 'Pokhran Rd Number 1, J K Gram, Thane West, Maharashtra 400606',
    price_level: 2,
    isOpen: true,
    geometry: { location: { lat: 19.1998, lng: 72.9642 } },
    formatted_phone_number: '+91 22 2582 3456',
    website: 'https://www.singhaniaschool.org',
    photoUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Priyanka Shinde', rating: 5, relative_time_description: '3 days ago', text: 'Top school in Thane. Excellent ICSE curriculum, massive campus, and focus on overall development.' }
    ]
  },
  {
    place_id: 'thane_school_2',
    name: 'Thane Public School',
    types: ['school'],
    rating: 3.8,
    user_ratings_total: 45,
    vicinity: 'Charai, Near Station Road, Thane, MH 400601',
    formatted_address: 'Charai, Near Thane Railway Station, Thane West, Maharashtra 400601',
    price_level: 1,
    isOpen: false,
    geometry: { location: { lat: 19.1865, lng: 72.9735 } },
    formatted_phone_number: null,
    website: null,
    photoUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Dinesh Sawant', rating: 3, relative_time_description: '1 month ago', text: 'Average school with standard classes. Lacks sports fields, but located close to the local station.' }
    ]
  },

  // BANKS
  {
    place_id: 'thane_bank_1',
    name: 'HDFC Bank Thane West',
    types: ['bank'],
    rating: 4.2,
    user_ratings_total: 98,
    vicinity: 'Naupada, Near Ram Maruti Road, Thane, MH 400602',
    formatted_address: 'Naupada, near Ram Maruti Road Cross, Thane West, Maharashtra 400602',
    price_level: 2,
    isOpen: true,
    geometry: { location: { lat: 19.1915, lng: 72.9708 } },
    formatted_phone_number: '+91 22 6160 6161',
    website: 'https://www.hdfcbank.com',
    photoUrl: 'https://images.unsplash.com/photo-1501167786227-4cba60f6d58f?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Sameer G.', rating: 4, relative_time_description: '1 week ago', text: 'Prompt service for account opening. The queue system is clean. Parking is difficult to find.' }
    ]
  },
  {
    place_id: 'thane_bank_2',
    name: 'State Bank of India - Naupada',
    types: ['bank'],
    rating: 3.5,
    user_ratings_total: 110,
    vicinity: 'Gokhale Rd, Naupada, Thane, MH 400602',
    formatted_address: 'Gokhale Road, Naupada, Thane West, Maharashtra 400602',
    price_level: 1,
    isOpen: true,
    geometry: { location: { lat: 19.1882, lng: 72.9720 } },
    formatted_phone_number: '+91 1800 112211',
    website: null,
    photoUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Shirish K.', rating: 3, relative_time_description: '2 weeks ago', text: 'Standard public sector bank experience. Long wait times for passbook printing but staff is helpful if approached.' }
    ]
  },

  // CAFES
  {
    place_id: 'thane_cafe_1',
    name: 'The Coffee Grove',
    types: ['cafe'],
    rating: 4.6,
    user_ratings_total: 154,
    vicinity: 'Kasarvadavali, Ghodbunder Rd, Thane, MH 400615',
    formatted_address: 'Kasarvadavali, Ghodbunder Road, Thane West, Maharashtra 400615',
    price_level: 2,
    isOpen: true,
    geometry: { location: { lat: 19.2612, lng: 72.9815 } },
    formatted_phone_number: '+91 22 2597 9898',
    website: 'https://coffeegrove-thane.in',
    photoUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Tanvi Nair', rating: 5, relative_time_description: '4 days ago', text: 'Lovely open terrace vibe! Their flat white and blueberry cheesecake are top standard. Highly recommend for evening hangouts.' }
    ]
  },
  {
    place_id: 'thane_cafe_2',
    name: 'Chai Tapri & Cafe',
    types: ['cafe'],
    rating: 4.1,
    user_ratings_total: 62,
    vicinity: 'Pokhran Road No. 2, Thane, MH 400610',
    formatted_address: 'Pokhran Road No. 2, near Meadows, Thane West, Maharashtra 400610',
    price_level: 1,
    isOpen: true,
    geometry: { location: { lat: 19.2150, lng: 72.9655 } },
    formatted_phone_number: null,
    website: null,
    photoUrl: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Karan Mehra', rating: 4, relative_time_description: '1 week ago', text: 'Superb kulhad adrak chai! Extremely cheap and lively spot for local college students.' }
    ]
  },

  // PARKS & ATTRACTIONS
  {
    place_id: 'thane_park_1',
    name: 'Talao Pali Park',
    types: ['park', 'tourist_attraction'],
    rating: 4.4,
    user_ratings_total: 1540,
    vicinity: 'Shivaji Path, Near Masunda Lake, Thane, MH 400601',
    formatted_address: 'Shivaji Path, Masunda Lake Front, Thane West, Maharashtra 400601',
    price_level: 1,
    isOpen: true,
    geometry: { location: { lat: 19.1918, lng: 72.9754 } },
    formatted_phone_number: null,
    website: null,
    photoUrl: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Suhas Parab', rating: 5, relative_time_description: '3 days ago', text: 'Classic boating spot at Masunda Lake. Beautiful sunset walks and lots of local street food around.' }
    ]
  },
  {
    place_id: 'thane_park_2',
    name: 'Grand Central Park Thane',
    types: ['park', 'tourist_attraction'],
    rating: 4.7,
    user_ratings_total: 2840,
    vicinity: 'Kolshet Rd, Near Kolshet Creek, Thane, MH 400607',
    formatted_address: 'Kolshet Road, near Kolshet Creek, Thane West, Maharashtra 400607',
    price_level: 2,
    isOpen: true,
    geometry: { location: { lat: 19.2290, lng: 72.9930 } },
    formatted_phone_number: '+91 22 2580 4321',
    website: 'https://grandcentralparkthane.com',
    photoUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Aishwarya Patil', rating: 5, relative_time_description: 'Yesterday', text: 'Huge, beautifully designed theme gardens, clean running tracks, and amphitheater. Feels like Central Park NY!' }
    ]
  },

  // PETROL PUMPS
  {
    place_id: 'thane_gas_1',
    name: 'HP Petrol Pump - Teen Haath Naka',
    types: ['gas_station'],
    rating: 3.9,
    user_ratings_total: 104,
    vicinity: 'Teen Haath Naka Junction, Thane, MH 400602',
    formatted_address: 'Teen Haath Naka Junction, Lal Bahadur Shastri Rd, Thane West, Maharashtra 400602',
    price_level: 2,
    isOpen: true,
    geometry: { location: { lat: 19.1888, lng: 72.9680 } },
    formatted_phone_number: '+91 22 2540 1122',
    website: null,
    photoUrl: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Harsh R.', rating: 4, relative_time_description: '2 weeks ago', text: 'Quick service, they also have a free tyre nitrogen station. Extremely busy during office rush hours.' }
    ]
  },
  {
    place_id: 'thane_gas_2',
    name: 'Indian Oil Petrol Station',
    types: ['gas_station'],
    rating: 3.6,
    user_ratings_total: 42,
    vicinity: 'Ghodbunder Rd, Manpada, Thane, MH 400607',
    formatted_address: 'Ghodbunder Road, near Manpada Flyover, Thane West, Maharashtra 400607',
    price_level: 2,
    isOpen: true,
    geometry: { location: { lat: 19.2155, lng: 72.9730 } },
    formatted_phone_number: null,
    website: null,
    photoUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Vikram J.', rating: 3, relative_time_description: '1 month ago', text: 'Standard petrol pump. Convenient on Ghodbunder Road, but queues can block the main left lane.' }
    ]
  },

  // ==========================================
  // EXISTING NEW YORK PLACES (High Fidelity)
  // ==========================================
  {
    place_id: 'ny_rest_1',
    name: 'The Indigo Bistro',
    types: ['restaurant'],
    rating: 4.8,
    user_ratings_total: 312,
    vicinity: '456 Broadway, New York, NY 10013',
    formatted_address: '456 Broadway, New York, NY 10013',
    price_level: 3,
    isOpen: true,
    geometry: { location: { lat: 40.7200, lng: -74.0010 } },
    formatted_phone_number: '+1 (212) 555-0199',
    website: 'https://example.com/indigobistro',
    photoUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Sarah Jenkins', rating: 5, relative_time_description: '2 days ago', text: 'Stunning design and the truffles are outstanding! Highly recommend the outdoor terrace.' },
      { author_name: 'Marcus Vance', rating: 4, relative_time_description: '1 week ago', text: 'Great selection of wines. The steak frites were cooked perfectly. A bit noisy on weekends.' }
    ]
  },
  {
    place_id: 'ny_rest_2',
    name: 'Sushi Zen Garden',
    types: ['restaurant'],
    rating: 4.6,
    user_ratings_total: 184,
    vicinity: '88 Mercer St, New York, NY 10012',
    formatted_address: '88 Mercer St, New York, NY 10012',
    price_level: 4,
    isOpen: true,
    geometry: { location: { lat: 40.7230, lng: -74.0035 } },
    formatted_phone_number: '+1 (212) 555-0210',
    website: 'https://example.com/sushizengarden',
    photoUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Hiroshi T.', rating: 5, relative_time_description: '1 day ago', text: 'Tastes like true Tokyo omakase. Fresh fish flown in daily, minimal styling, quiet atmosphere.' }
    ]
  },
  {
    place_id: 'ny_cafe_1',
    name: 'Cyan Brew Cafe',
    types: ['cafe'],
    rating: 4.5,
    user_ratings_total: 92,
    vicinity: '12 Spring St, New York, NY 10012',
    formatted_address: '12 Spring St, New York, NY 10012',
    price_level: 1,
    isOpen: true,
    geometry: { location: { lat: 40.7215, lng: -73.9980 } },
    formatted_phone_number: '+1 (212) 555-0322',
    website: 'https://example.com/cyanbrew',
    photoUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'David K.', rating: 5, relative_time_description: '3 days ago', text: 'Best cold brew in Soho! Super fast Wi-Fi and lots of green plants. Perfect remote work spot.' }
    ]
  },
  {
    place_id: 'ny_hotel_1',
    name: 'Manhattan Pulse Lounge & Hotel',
    types: ['lodging', 'hotel'],
    rating: 4.3,
    user_ratings_total: 512,
    vicinity: '110 Prince St, New York, NY 10012',
    formatted_address: '110 Prince St, New York, NY 10012',
    price_level: 3,
    isOpen: true,
    geometry: { location: { lat: 40.7245, lng: -74.0018 } },
    formatted_phone_number: '+1 (212) 555-1022',
    website: 'https://example.com/pulselounge',
    photoUrl: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Tom Robinson', rating: 4, relative_time_description: '5 days ago', text: 'Stunning rooftop views of downtown. Rooms are compact but very high-tech and clean.' }
    ]
  },
  {
    place_id: 'ny_attract_1',
    name: 'Soho Glass Art Museum',
    types: ['tourist_attraction', 'park'],
    rating: 4.7,
    user_ratings_total: 1045,
    vicinity: '101 Greene St, New York, NY 10012',
    formatted_address: '101 Greene St, New York, NY 10012',
    price_level: 2,
    isOpen: true,
    geometry: { location: { lat: 40.7238, lng: -74.0002 } },
    formatted_phone_number: '+1 (212) 555-4080',
    website: 'https://example.com/sohoglassart',
    photoUrl: 'https://images.unsplash.com/photo-1547891654-e66ed7edd96c?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Emma Watson', rating: 5, relative_time_description: '3 days ago', text: 'Fascinating interactive installations. The glassblowing live demo is worth every penny!' }
    ]
  },
  {
    place_id: 'ny_gas_1',
    name: 'Manhattan Eco Fuel',
    types: ['gas_station'],
    rating: 3.4,
    user_ratings_total: 23,
    vicinity: '302 West St, New York, NY 10013',
    formatted_address: '302 West St, New York, NY 10013',
    price_level: 2,
    isOpen: true,
    geometry: { location: { lat: 40.7225, lng: -74.0090 } },
    formatted_phone_number: null,
    website: null,
    photoUrl: 'https://images.unsplash.com/photo-1527018601619-a508a2be00cd?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Robert D.', rating: 3, relative_time_description: '2 weeks ago', text: 'Standard gas station. Convenient location right off the highway but long queues.' }
    ]
  },

  // ==========================================
  // EXISTING TOKYO PLACES (High Fidelity)
  // ==========================================
  {
    place_id: 'tk_rest_1',
    name: 'Shibuya Tavern Grill',
    types: ['restaurant'],
    rating: 4.9,
    user_ratings_total: 420,
    vicinity: '1-23-10 Shibuya, Tokyo 150-0002',
    formatted_address: '1-23-10 Shibuya, Tokyo 150-0002',
    price_level: 3,
    isOpen: true,
    geometry: { location: { lat: 35.6620, lng: 139.7020 } },
    formatted_phone_number: '+81 3-5555-0123',
    website: 'https://example.jp/shibuyatavern',
    photoUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Kenji Sato', rating: 5, relative_time_description: 'Yesterday', text: 'Unbelievable yakitori and highballs. Great English menu and incredibly friendly servers.' }
    ]
  },
  {
    place_id: 'tk_cafe_1',
    name: 'Harajuku Matcha Space',
    types: ['cafe'],
    rating: 4.7,
    user_ratings_total: 130,
    vicinity: '4-30-3 Jingumae, Shibuya, Tokyo 150-0001',
    formatted_address: '4-30-3 Jingumae, Shibuya, Tokyo 150-0001',
    price_level: 2,
    isOpen: true,
    geometry: { location: { lat: 35.6690, lng: 139.7060 } },
    formatted_phone_number: '+81 3-5555-0344',
    website: 'https://example.jp/harajukumatcha',
    photoUrl: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Yuki Tanaka', rating: 5, relative_time_description: '3 days ago', text: 'Delicious matcha lattes and beautiful aesthetic desserts. Perfect for Instagram!' }
    ]
  },
  {
    place_id: 'tk_hotel_1',
    name: 'Shibuya Sky View Hotel',
    types: ['lodging', 'hotel'],
    rating: 4.6,
    user_ratings_total: 820,
    vicinity: '2-24-12 Shibuya, Tokyo 150-0002',
    formatted_address: '2-24-12 Shibuya, Tokyo 150-0002',
    price_level: 4,
    isOpen: true,
    geometry: { location: { lat: 35.6585, lng: 139.7015 } },
    formatted_phone_number: '+81 3-5555-9000',
    website: 'https://example.jp/shibuyaskyhotel',
    photoUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Daniel Craig', rating: 5, relative_time_description: '1 week ago', text: 'World class hospitality. The views from the 38th floor pool are absolutely breathtaking.' }
    ]
  },

  // ==========================================
  // EXISTING LONDON PLACES (High Fidelity)
  // ==========================================
  {
    place_id: 'ld_rest_1',
    name: 'The Westminster Roast',
    types: ['restaurant'],
    rating: 4.4,
    user_ratings_total: 240,
    vicinity: '20 Bridge St, Westminster, London SW1A 2JR',
    formatted_address: '20 Bridge St, Westminster, London SW1A 2JR',
    price_level: 2,
    isOpen: true,
    geometry: { location: { lat: 51.5015, lng: -0.1248 } },
    formatted_phone_number: '+44 20 7946 0192',
    website: 'https://example.co.uk/westminsterroast',
    photoUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Claire Bennett', rating: 4, relative_time_description: '5 days ago', text: 'Amazing Sunday roast! The Yorkshire puddings are huge. Service was attentive and quick.' }
    ]
  },
  {
    place_id: 'ld_cafe_1',
    name: 'Big Ben Tea Chambers',
    types: ['cafe'],
    rating: 4.6,
    user_ratings_total: 154,
    vicinity: '1 Parliament Square, London SW1A 0AA',
    formatted_address: '1 Parliament Square, London SW1A 0AA',
    price_level: 2,
    isOpen: true,
    geometry: { location: { lat: 51.5008, lng: -0.1265 } },
    formatted_phone_number: '+44 20 7946 0544',
    website: 'https://example.co.uk/bigbenteachambers',
    photoUrl: 'https://images.unsplash.com/photo-1517256064527-09c53b2d0bc6?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'John Watson', rating: 5, relative_time_description: '2 weeks ago', text: 'Superb afternoon tea experience. Very traditional, outstanding scones and fresh clotted cream.' }
    ]
  },
  {
    place_id: 'ld_attract_1',
    name: 'The London Eye Experience',
    types: ['tourist_attraction', 'park'],
    rating: 4.7,
    user_ratings_total: 12543,
    vicinity: 'Riverside Building, County Hall, London SE1 7PB',
    formatted_address: 'Riverside Building, County Hall, London SE1 7PB',
    price_level: 3,
    isOpen: true,
    geometry: { location: { lat: 51.5033, lng: -0.1195 } },
    formatted_phone_number: '+44 20 7946 0900',
    website: 'https://example.co.uk/londoneye',
    photoUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?w=500&auto=format&fit=crop&q=60',
    reviews: [
      { author_name: 'Oliver Twist', rating: 5, relative_time_description: '3 days ago', text: 'Classic London attraction. Highly recommend pre-booking tickets online to bypass the main queues.' }
    ]
  }
];

// Dynamically filter mock places based on coordinate center & search query
export const getFilteredMockPlaces = (center, query, category, rating, openNow, hasWebsite, hasPhone) => {
  return mockPlaces.filter((place) => {
    // 1. Filter by location proximity (roughly check if it matches the current city of the map center)
    const latDiff = Math.abs(place.geometry.location.lat - center.lat);
    const lngDiff = Math.abs(place.geometry.location.lng - center.lng);
    const isNearby = latDiff < 0.25 && lngDiff < 0.25; // ~27km
    
    if (!isNearby) return false;

    // 2. Filter by Category (with standard alias handling)
    if (category) {
      const actualCategory = category === 'lodging' ? 'hotel' : category;
      const hasType = place.types.some(t => 
        t === category || 
        t === actualCategory ||
        (category === 'shopping_mall' && t === 'mall') ||
        (category === 'mall' && t === 'shopping_mall') ||
        (category === 'hotel' && t === 'lodging') ||
        (category === 'lodging' && t === 'hotel')
      );
      if (!hasType) return false;
    }

    // 3. Filter by Rating
    if (rating && place.rating < rating) return false;

    // 4. Filter by Open Now
    if (openNow && !place.isOpen) return false;

    // 5. Filter by "Has Website" (Main feature)
    if (hasWebsite && !place.website) return false;

    // 6. Filter by "Has Phone Number" (Main feature)
    if (hasPhone && !place.formatted_phone_number) return false;

    // 7. Filter by Search Query
    if (query) {
      const cleanQ = query.toLowerCase()
        .replace(/mumbai|thane|pune|vashi|london|tokyo|new\s*york|ny|india|uk|japan|usa/g, '')
        .replace(/restaurants|restaurant|cafes|cafe|malls|mall|hospitals|hospital|parks|park|banks|bank/g, '')
        .trim();
        
      if (cleanQ) {
        const nameMatch = place.name.toLowerCase().includes(cleanQ);
        const addressMatch = (place.vicinity || '').toLowerCase().includes(cleanQ);
        const typeMatch = place.types.some(t => t.toLowerCase().includes(cleanQ));
        if (!nameMatch && !addressMatch && !typeMatch) return false;
      }
    }

    return true;
  });
};
