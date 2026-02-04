// Japan Trip Data - March 18 - April 1, 2026
// 15 Days: Osaka → Kyoto → Hakone → Tokyo

const TRIP_DATA = {
  tripName: "Mankai Voyage",
  startDate: "2026-03-18",
  endDate: "2026-04-01",
  travelers: 2,

  cities: ["Osaka", "Kyoto", "Hakone", "Tokyo"],

  airports: {
    arrival: { code: "KIX", name: "Kansai International Airport", city: "Osaka" },
    departure: { code: "NRT", name: "Narita International Airport", city: "Tokyo" }
  },

  days: [
    // ============ OSAKA ============
    {
      day: 1,
      date: "2026-03-18",
      dayOfWeek: "Wed",
      city: "Osaka",
      title: "Departure Day",
      activities: [
        {
          id: "d1-1",
          time: null,
          title: "Flight from Surabaya to Osaka",
          type: "flight",
          location: "Surabaya Airport",
          notes: "Overnight flight - arrives next day 15:30",
          bookingRef: null
        }
      ]
    },
    {
      day: 2,
      date: "2026-03-19",
      dayOfWeek: "Thu",
      city: "Osaka",
      title: "Arrival Day",
      activities: [
        {
          id: "d2-1",
          time: "15:30",
          title: "Land at Kansai Airport (KIX)",
          type: "flight",
          location: "Kansai International Airport",
          notes: null,
          bookingRef: null
        },
        {
          id: "d2-2",
          time: "15:00",
          title: "Check-in CANDEO HOTELS Osaka The Tower",
          type: "stay",
          location: "CANDEO HOTELS Osaka The Tower, Osaka",
          notes: "4 nights (Mar 19-23)",
          bookingRef: "hotel-osaka"
        },
        {
          id: "d2-3",
          time: null,
          title: "Dinner",
          type: "food",
          location: "Osaka",
          notes: null,
          bookingRef: null
        },
        {
          id: "d2-4",
          time: null,
          title: "Walk around Hozenji Yokocho or Ame-mura",
          type: "see",
          location: "Hozenji Yokocho / Ame-mura, Osaka",
          notes: "Evening stroll - pick one based on mood",
          bookingRef: null
        }
      ]
    },
    {
      day: 3,
      date: "2026-03-20",
      dayOfWeek: "Fri",
      city: "Osaka",
      title: "Osaka Amazing Pass Day 1",
      activities: [
        {
          id: "d3-0",
          time: null,
          title: "Get 2-Day Osaka Amazing Pass",
          type: "transport",
          location: null,
          notes: "Pick up pass - covers many attractions",
          bookingRef: null
        },
        {
          id: "d3-1",
          time: "09:00",
          title: "Osaka Castle",
          type: "see",
          location: "Osaka Castle, Osaka",
          notes: null,
          bookingRef: null
        },
        {
          id: "d3-2",
          time: "10:00",
          title: "Gozabune Boat",
          type: "see",
          location: "Osaka Castle Park",
          notes: "Golden boat ride in castle moat",
          bookingRef: null
        },
        {
          id: "d3-3",
          time: null,
          title: "Shitennoji Temple",
          type: "see",
          location: "Shitennoji Temple, Osaka",
          notes: null,
          bookingRef: null
        },
        {
          id: "d3-4",
          time: null,
          title: "Keitakuen Garden",
          type: "see",
          location: "Keitakuen Garden, Osaka",
          notes: "Rest here or quick lunch/snacks",
          bookingRef: null
        },
        {
          id: "d3-5",
          time: null,
          title: "Tsutenkaku Tower",
          type: "see",
          location: "Tsutenkaku Tower, Shinsekai, Osaka",
          notes: "Observatory + Tower Slider + Dive and Walk (all same tower). Last entry 19:15",
          bookingRef: null
        },
        {
          id: "d3-6",
          time: "20:00",
          title: "Late Dinner + Stroll in Shinsekai",
          type: "food",
          location: "Shinsekai, Osaka",
          notes: "Good nightlife and vibes",
          bookingRef: null
        }
      ]
    },
    {
      day: 4,
      date: "2026-03-21",
      dayOfWeek: "Sat",
      city: "Osaka",
      title: "Osaka Amazing Pass Day 2",
      activities: [
        {
          id: "d4-1",
          time: null,
          title: "Umeda Sky Building + Koji Kinutani Tenku Art Museum",
          type: "see",
          location: "Umeda Sky Building, Osaka",
          notes: null,
          bookingRef: null
        },
        {
          id: "d4-2",
          time: null,
          title: "Osaka Museum of Living",
          type: "see",
          location: "Osaka Museum of Housing and Living",
          notes: null,
          bookingRef: null
        },
        {
          id: "d4-3",
          time: null,
          title: "Go to Dotonbori - Get Night Cruise Ticket",
          type: "other",
          location: "Dotonbori, Osaka",
          notes: "Get ticket time for evening cruise",
          bookingRef: null
        },
        {
          id: "d4-4",
          time: "15:00",
          title: "Santa Maria Cruise",
          type: "see",
          location: "Tempozan Harbor Village, Osaka",
          notes: "Max 15:00 boarding",
          bookingRef: null
        },
        {
          id: "d4-5",
          time: null,
          title: "Tempozan Ferris Wheel",
          type: "see",
          location: "Tempozan, Osaka",
          notes: null,
          bookingRef: null
        },
        {
          id: "d4-6",
          time: null,
          title: "Walk around Dotonbori / Glico Man",
          type: "see",
          location: "Dotonbori, Osaka",
          notes: "Famous Glico running man sign",
          bookingRef: null
        },
        {
          id: "d4-7",
          time: null,
          title: "Dotonbori Wondercruise / Rivercruise",
          type: "see",
          location: "Dotonbori River, Osaka",
          notes: "Night cruise",
          bookingRef: null
        }
      ]
    },
    {
      day: 5,
      date: "2026-03-22",
      dayOfWeek: "Sun",
      city: "Osaka",
      title: "Universal Studios Japan",
      activities: [
        {
          id: "d5-1",
          time: null,
          title: "Universal Studios Japan",
          type: "see",
          location: "Universal Studios Japan, Osaka",
          notes: "Full day at the park",
          bookingRef: null
        }
      ]
    },

    // ============ KYOTO ============
    {
      day: 6,
      date: "2026-03-23",
      dayOfWeek: "Mon",
      city: "Kyoto",
      title: "Travel to Kyoto",
      activities: [
        {
          id: "d6-0",
          time: "11:00",
          title: "Check-out CANDEO HOTELS",
          type: "stay",
          location: "CANDEO HOTELS Osaka The Tower, Osaka",
          notes: "Check-out by 11:00",
          bookingRef: "hotel-osaka"
        },
        {
          id: "d6-1",
          time: null,
          title: "Breakfast in Osaka",
          type: "food",
          location: "Osaka",
          notes: null,
          bookingRef: null
        },
        {
          id: "d6-2",
          time: null,
          title: "Train to Kyoto",
          type: "transport",
          location: "Osaka → Kyoto",
          notes: null,
          bookingRef: null
        },
        {
          id: "d6-3",
          time: "14:15",
          title: "Hikiniku To Come",
          type: "food",
          location: "Hikiniku To Come, Kyoto",
          notes: "Reservation at 14:15",
          bookingRef: null
        },
        {
          id: "d6-4",
          time: "14:00",
          title: "Check-in Sakura Terrace",
          type: "stay",
          location: "Sakura Terrace, Kyoto",
          notes: "3 nights (Mar 23-26). Adult Only property",
          bookingRef: "hotel-kyoto"
        },
        {
          id: "d6-5",
          time: null,
          title: "Dinner + Stroll around Gion Street",
          type: "food",
          location: "Gion, Kyoto",
          notes: "Evening in the geisha district",
          bookingRef: null
        }
      ]
    },
    {
      day: 7,
      date: "2026-03-24",
      dayOfWeek: "Tue",
      city: "Kyoto",
      title: "Arashiyama Day",
      activities: [
        {
          id: "d7-1",
          time: "08:00",
          title: "Breakfast at Onigiri Ranma",
          type: "food",
          location: "Onigiri Ranma, near Arashiyama",
          notes: "Opens 8am, near the bamboo forest",
          bookingRef: null
        },
        {
          id: "d7-2",
          time: null,
          title: "Arashiyama Bamboo Forest",
          type: "see",
          location: "Arashiyama Bamboo Grove, Kyoto",
          notes: null,
          bookingRef: null
        },
        {
          id: "d7-3",
          time: null,
          title: "Otagi Nenbutsuji Temple",
          type: "see",
          location: "Otagi Nenbutsuji Temple, Kyoto",
          notes: null,
          bookingRef: null
        },
        {
          id: "d7-4",
          time: null,
          title: "Adashino Nenbutsuji",
          type: "see",
          location: "Adashino Nenbutsuji, Kyoto",
          notes: null,
          bookingRef: null
        },
        {
          id: "d7-5",
          time: null,
          title: "Tenryu-ji Temple",
          type: "see",
          location: "Tenryu-ji Temple, Kyoto",
          notes: null,
          bookingRef: null
        },
        {
          id: "d7-6",
          time: null,
          title: "Togetsukyo Bridge",
          type: "see",
          location: "Togetsukyo Bridge, Arashiyama",
          notes: null,
          bookingRef: null
        },
        {
          id: "d7-7",
          time: null,
          title: "Sagano Scenic Railway",
          type: "transport",
          location: "Sagano Romantic Train",
          notes: null,
          bookingRef: null
        },
        {
          id: "d7-8",
          time: null,
          title: "Hozugawa Boat Ride (optional)",
          type: "see",
          location: "Hozugawa River",
          notes: "If have time, otherwise JR train back to Kyoto",
          bookingRef: null
        },
        {
          id: "d7-9",
          time: null,
          title: "Stroll Gion + Dinner",
          type: "food",
          location: "Gion, Kyoto",
          notes: "Another evening in Gion",
          bookingRef: null
        }
      ]
    },
    {
      day: 8,
      date: "2026-03-25",
      dayOfWeek: "Wed",
      city: "Kyoto",
      title: "Temples & TeamLab",
      activities: [
        {
          id: "d8-1",
          time: null,
          title: "Fushimi Inari Taisha Shrine",
          type: "see",
          location: "Fushimi Inari Taisha, Kyoto",
          notes: "Don't get stuck taking pics at the beginning - go further in!",
          bookingRef: null
        },
        {
          id: "d8-2",
          time: null,
          title: "TeamLab Biovortex Kyoto",
          type: "see",
          location: "TeamLab Biovortex, Kyoto",
          notes: null,
          bookingRef: null
        },
        {
          id: "d8-3",
          time: null,
          title: "Kiyomizu-dera Temple",
          type: "see",
          location: "Kiyomizu-dera, Kyoto",
          notes: null,
          bookingRef: null
        },
        {
          id: "d8-4",
          time: null,
          title: "Ninenzaka and Sannenzaka",
          type: "see",
          location: "Ninenzaka & Sannenzaka, Kyoto",
          notes: "Historic streets near Kiyomizu-dera",
          bookingRef: null
        },
        {
          id: "d8-5",
          time: "19:00",
          title: "Pontocho Park at Night",
          type: "see",
          location: "Pontocho, Kyoto",
          notes: "Beautiful at night",
          bookingRef: null
        }
      ]
    },
    {
      day: 9,
      date: "2026-03-26",
      dayOfWeek: "Thu",
      city: "Hakone",
      title: "Kyoto → Mt. Fuji → Hakone",
      activities: [
        {
          id: "d9-0",
          time: "11:00",
          title: "Check-out Sakura Terrace",
          type: "stay",
          location: "Sakura Terrace, Kyoto",
          notes: "Check-out by 11:00",
          bookingRef: "hotel-kyoto"
        },
        {
          id: "d9-1",
          time: "07:00",
          title: "Walk on Philosopher's Path",
          type: "see",
          location: "Philosopher's Path, Kyoto",
          notes: "Early morning walk!",
          bookingRef: null
        },
        {
          id: "d9-2",
          time: null,
          title: "Ginkaku-ji Temple",
          type: "see",
          location: "Ginkaku-ji (Silver Pavilion), Kyoto",
          notes: null,
          bookingRef: null
        },
        {
          id: "d9-3",
          time: null,
          title: "Quick Breakfast",
          type: "food",
          location: "Kyoto",
          notes: null,
          bookingRef: null
        },
        {
          id: "d9-4",
          time: null,
          title: "Train to Odawara (Mt. Fuji area)",
          type: "transport",
          location: "Kyoto → Odawara",
          notes: null,
          bookingRef: null
        },
        {
          id: "d9-5",
          time: null,
          title: "Rent Car",
          type: "transport",
          location: "Odawara",
          notes: "Est. ¥11,000-13,000",
          bookingRef: null
        },
        {
          id: "d9-6",
          time: null,
          title: "Mt. Fuji Viewpoints",
          type: "see",
          location: "Mt. Fuji area",
          notes: "Drive to various viewpoints",
          bookingRef: null
        },
        {
          id: "d9-7",
          time: null,
          title: "Gotemba Premium Outlets",
          type: "see",
          location: "Gotemba Premium Outlets",
          notes: "Shopping + Mt. Fuji views",
          bookingRef: null
        },
        {
          id: "d9-8",
          time: "18:00",
          title: "Drive to Hakone",
          type: "transport",
          location: "Gotemba → Hakone",
          notes: "Max 18:00 start driving",
          bookingRef: null
        },
        {
          id: "d9-9",
          time: null,
          title: "Dinner on the way",
          type: "food",
          location: "En route to Hakone",
          notes: "Find a restaurant on the way",
          bookingRef: null
        },
        {
          id: "d9-10",
          time: "15:00",
          title: "Check-in Hakone Hotel",
          type: "stay",
          location: "Hakone Hotel, Hakone",
          notes: "1 night only. Relax and chill!",
          bookingRef: "hotel-hakone"
        }
      ]
    },

    // ============ HAKONE ============
    {
      day: 10,
      date: "2026-03-27",
      dayOfWeek: "Fri",
      city: "Tokyo",
      title: "Hakone → Tokyo",
      activities: [
        {
          id: "d10-1",
          time: null,
          title: "Hakone Shrine",
          type: "see",
          location: "Hakone Shrine",
          notes: "Morning visit",
          bookingRef: null
        },
        {
          id: "d10-2",
          time: null,
          title: "Return Rental Car",
          type: "transport",
          location: "Hakone/Odawara",
          notes: "Return car first",
          bookingRef: null
        },
        {
          id: "d10-3",
          time: null,
          title: "Lake Ashi Pirate Ship",
          type: "see",
          location: "Lake Ashi, Hakone",
          notes: null,
          bookingRef: null
        },
        {
          id: "d10-4",
          time: null,
          title: "Ropeway to Owakudani",
          type: "transport",
          location: "Hakone Ropeway → Owakudani",
          notes: "Volcanic valley with black eggs",
          bookingRef: null
        },
        {
          id: "d10-5",
          time: null,
          title: "Hakone Tozan Cable Car",
          type: "transport",
          location: "Hakone",
          notes: null,
          bookingRef: null
        },
        {
          id: "d10-6",
          time: null,
          title: "Hakone Tozan Train to Gora",
          type: "transport",
          location: "Hakone → Gora",
          notes: null,
          bookingRef: null
        },
        {
          id: "d10-7",
          time: null,
          title: "Hakone Open Air Museum",
          type: "see",
          location: "Hakone Open Air Museum",
          notes: null,
          bookingRef: null
        },
        {
          id: "d10-8",
          time: null,
          title: "Amazake Chaya Tea House",
          type: "food",
          location: "Amazake Chaya, Hakone",
          notes: "Little hiking involved",
          bookingRef: null
        },
        {
          id: "d10-9",
          time: "11:00",
          title: "Check-out Hakone Hotel - Grab Bags",
          type: "stay",
          location: "Hakone Hotel, Hakone",
          notes: "Check-out by 11:00",
          bookingRef: "hotel-hakone"
        },
        {
          id: "d10-10",
          time: null,
          title: "Hakone Yumoto Station → Tokyo",
          type: "transport",
          location: "Hakone Yumoto → Tokyo",
          notes: null,
          bookingRef: null
        },
        {
          id: "d10-11",
          time: "15:00",
          title: "Check-in Boutique Hotel Shinjuku",
          type: "stay",
          location: "Shinjuku, Tokyo",
          notes: "Airbnb - 4 nights (Mar 27-31). Host: Chungsin",
          bookingRef: "hotel-tokyo"
        },
        {
          id: "d10-12",
          time: null,
          title: "Stroll Shinjuku + Dinner",
          type: "food",
          location: "Shinjuku, Tokyo",
          notes: "Chill evening in Tokyo",
          bookingRef: null
        }
      ]
    },

    // ============ TOKYO ============
    {
      day: 11,
      date: "2026-03-28",
      dayOfWeek: "Sat",
      city: "Tokyo",
      title: "Shinjuku & Harajuku",
      activities: [
        {
          id: "d11-1",
          time: null,
          title: "Omoide Yokocho",
          type: "food",
          location: "Omoide Yokocho, Shinjuku",
          notes: "Memory Lane - tiny food stalls",
          bookingRef: null
        },
        {
          id: "d11-2",
          time: null,
          title: "Kabukicho Area",
          type: "see",
          location: "Kabukicho, Shinjuku",
          notes: null,
          bookingRef: null
        },
        {
          id: "d11-3",
          time: null,
          title: "Meiji Jingu + Yoyogi Park",
          type: "see",
          location: "Meiji Jingu Shrine & Yoyogi Park",
          notes: null,
          bookingRef: null
        },
        {
          id: "d11-4",
          time: null,
          title: "Takeshita Street",
          type: "see",
          location: "Takeshita Street, Harajuku",
          notes: null,
          bookingRef: null
        },
        {
          id: "d11-5",
          time: null,
          title: "Shinjuku Gyoen",
          type: "see",
          location: "Shinjuku Gyoen National Garden",
          notes: null,
          bookingRef: null
        },
        {
          id: "d11-6",
          time: null,
          title: "Golden Gai",
          type: "food",
          location: "Golden Gai, Shinjuku",
          notes: "Tiny bars district",
          bookingRef: null
        },
        {
          id: "d11-7",
          time: null,
          title: "Tokyo Metropolitan Government Building",
          type: "see",
          location: "Tokyo Metropolitan Government Building",
          notes: "Free skyview observation deck",
          bookingRef: null
        }
      ]
    },
    {
      day: 12,
      date: "2026-03-29",
      dayOfWeek: "Sun",
      city: "Tokyo",
      title: "Shibuya & Akihabara",
      activities: [
        {
          id: "d12-1",
          time: null,
          title: "Arcades - Kabukicho Tower & Akihabara",
          type: "see",
          location: "Kabukicho Tower / Akihabara",
          notes: "Gaming heaven!",
          bookingRef: null
        },
        {
          id: "d12-2",
          time: null,
          title: "Tokyo Plaza Harajuku",
          type: "see",
          location: "Tokyu Plaza Harajuku",
          notes: null,
          bookingRef: null
        },
        {
          id: "d12-3",
          time: null,
          title: "Omotesando + Cat Street",
          type: "see",
          location: "Omotesando & Cat Street",
          notes: "Luxury shopping street",
          bookingRef: null
        },
        {
          id: "d12-4",
          time: null,
          title: "Shibuya Crossing",
          type: "see",
          location: "Shibuya Crossing, Tokyo",
          notes: "World's busiest intersection",
          bookingRef: null
        },
        {
          id: "d12-5",
          time: null,
          title: "Shibuya Sky",
          type: "see",
          location: "Shibuya Sky, Shibuya Scramble Square",
          notes: "Observation deck",
          bookingRef: null
        },
        {
          id: "d12-6",
          time: null,
          title: "Yodobashi Akiba",
          type: "see",
          location: "Yodobashi Camera Akihabara",
          notes: "Electronics & camera store",
          bookingRef: null
        }
      ]
    },
    {
      day: 13,
      date: "2026-03-30",
      dayOfWeek: "Mon",
      city: "Tokyo",
      title: "DisneySea",
      activities: [
        {
          id: "d13-1",
          time: null,
          title: "Tokyo DisneySea",
          type: "see",
          location: "Tokyo DisneySea",
          notes: "Full day at the park",
          bookingRef: null
        }
      ]
    },
    {
      day: 14,
      date: "2026-03-31",
      dayOfWeek: "Tue",
      city: "Tokyo",
      title: "Tsukiji & Ginza",
      activities: [
        {
          id: "d14-0",
          time: null,
          title: "Check-out Boutique Hotel Shinjuku",
          type: "stay",
          location: "Shinjuku, Tokyo",
          notes: "Check-out Airbnb",
          bookingRef: "hotel-tokyo"
        },
        {
          id: "d14-0b",
          time: "15:00",
          title: "Check-in HOTEL MINATO",
          type: "stay",
          location: "HOTEL MINATO, Tokyo",
          notes: "Junior Suite with Sauna - 1 night",
          bookingRef: "hotel-tokyo-minato"
        },
        {
          id: "d14-1",
          time: "07:00",
          title: "Tsukiji Market",
          type: "food",
          location: "Tsukiji Outer Market, Tokyo",
          notes: "Early morning start - fresh seafood breakfast",
          bookingRef: null
        },
        {
          id: "d14-2",
          time: null,
          title: "Ginza Shopping",
          type: "see",
          location: "Ginza, Tokyo",
          notes: "Muji flagship, Uniqlo, LOFT, Itoya, Shiseido, Onitsuka Tiger, Ginza Six",
          bookingRef: null
        },
        {
          id: "d14-3",
          time: null,
          title: "Eat Good Food",
          type: "food",
          location: "Ginza, Tokyo",
          notes: null,
          bookingRef: null
        },
        {
          id: "d14-4",
          time: null,
          title: "Tokyo Skytree",
          type: "see",
          location: "Tokyo Skytree",
          notes: null,
          bookingRef: null
        }
      ]
    },
    {
      day: 15,
      date: "2026-04-01",
      dayOfWeek: "Wed",
      city: "Tokyo",
      title: "Final Day & Departure",
      activities: [
        {
          id: "d15-0",
          time: "12:00",
          title: "Check-out HOTEL MINATO",
          type: "stay",
          location: "HOTEL MINATO, Tokyo",
          notes: "Check-out by 12:00",
          bookingRef: "hotel-tokyo-minato"
        },
        {
          id: "d15-1",
          time: null,
          title: "Odaiba",
          type: "see",
          location: "Odaiba, Tokyo",
          notes: "TeamLab Borderless or Joypolis, Gundam statue",
          bookingRef: null
        },
        {
          id: "d15-2",
          time: null,
          title: "Roppongi Area",
          type: "see",
          location: "Roppongi, Tokyo",
          notes: null,
          bookingRef: null
        },
        {
          id: "d15-3",
          time: "17:30",
          title: "Head to Narita Airport",
          type: "transport",
          location: "Tokyo → Narita Airport (NRT)",
          notes: "MAX 17:30 - be on the way to airport!",
          bookingRef: null
        },
        {
          id: "d15-4",
          time: null,
          title: "Flight Home",
          type: "flight",
          location: "Narita International Airport",
          notes: "Safe travels!",
          bookingRef: null
        }
      ]
    }
  ],

  // Bookings
  bookings: [
    {
      id: "hotel-osaka",
      type: "hotel",
      name: "CANDEO HOTELS Osaka The Tower",
      location: "CANDEO HOTELS Osaka The Tower, Osaka, Japan",
      city: "Osaka",
      checkIn: "2026-03-19",
      checkInTime: "15:00",
      checkOut: "2026-03-23",
      checkOutTime: "11:00",
      nights: 4,
      days: [2, 3, 4, 5],
      confirmationNumber: null,
      notes: null,
      contact: null
    },
    {
      id: "hotel-kyoto",
      type: "hotel",
      name: "Sakura Terrace -Adult Only-",
      location: "Sakura Terrace, Kyoto, Japan",
      city: "Kyoto",
      checkIn: "2026-03-23",
      checkInTime: "14:00",
      checkOut: "2026-03-26",
      checkOutTime: "11:00",
      nights: 3,
      days: [6, 7, 8],
      confirmationNumber: null,
      notes: "Adult Only property",
      contact: null
    },
    {
      id: "hotel-hakone",
      type: "hotel",
      name: "Hakone Hotel",
      location: "Hakone Hotel, Hakone, Japan",
      city: "Hakone",
      checkIn: "2026-03-26",
      checkInTime: "15:00",
      checkOut: "2026-03-27",
      checkOutTime: "11:00",
      nights: 1,
      days: [9],
      confirmationNumber: null,
      notes: null,
      contact: null
    },
    {
      id: "hotel-tokyo",
      type: "airbnb",
      name: "Boutique Hotel in Shinjuku",
      location: "Shinjuku, Tokyo, Japan",
      city: "Tokyo",
      checkIn: "2026-03-27",
      checkInTime: "15:00",
      checkOut: "2026-03-31",
      checkOutTime: null,
      nights: 4,
      days: [10, 11, 12, 13],
      confirmationNumber: null,
      notes: "Airbnb - Hosted by Chungsin",
      contact: "Host: Chungsin"
    },
    {
      id: "hotel-tokyo-minato",
      type: "hotel",
      name: "HOTEL MINATO (みなと)",
      location: "HOTEL MINATO, Tokyo, Japan",
      city: "Tokyo",
      checkIn: "2026-03-31",
      checkInTime: "15:00",
      checkOut: "2026-04-01",
      checkOutTime: "12:00",
      nights: 1,
      days: [14, 15],
      confirmationNumber: "1693806244",
      notes: "Junior Suite with Sauna - 2 Adults",
      contact: "Guest: Fastre"
    }
  ],

  // Daily quotes - one for each day of the trip
  quotes: [
    { day: 1, text: "Even a journey of a thousand miles begins with a single step.", author: "Traditional wisdom" },
    { day: 2, text: "In the cherry blossom's shade, there's no such thing as a stranger.", author: "Kobayashi Issa" },
    { day: 3, text: "One day, one encounter. Treasure every moment, for it will not happen again.", author: "Ichi-go Ichi-e" },
    { day: 4, text: "The cherry blossom is the king of flowers, and the samurai is the king of men.", author: "Japanese Proverb" },
    { day: 5, text: "Fall seven times, stand up eight.", author: "Nana korobi ya oki" },
    { day: 6, text: "The flowers that bloom in the heart never wither.", author: "Japanese Proverb" },
    { day: 7, text: "Wait for the wind; the blossoms will fall when they are ready.", author: "Traditional Wisdom" },
    { day: 8, text: "The deepest feeling always shows itself in silence.", author: "Japanese Proverb" },
    { day: 9, text: "A flower does not think of competing with the flower next to it. It just blooms.", author: "Zen Wisdom" },
    { day: 10, text: "The moon and the sun are eternal travelers. Even the years that come and go are voyagers.", author: "Matsuo Bashō" },
    { day: 11, text: "Ten men, ten colors.", author: "Jūnin Toiro" },
    { day: 12, text: "There is no beauty like that of a flower that falls at its peak.", author: "Samurai Code" },
    { day: 13, text: "Happiness is like a sunbeam, which the least shadow intercepts.", author: "Japanese Proverb" },
    { day: 14, text: "The morning glory blooms for an hour, yet it differs not at heart from the giant pine.", author: "Zen Proverb" },
    { day: 15, text: "To be able to say goodbye is to be able to grow.", author: "Japanese Proverb" }
  ],

  // City tips
  cityTips: {
    "Osaka": [
      "Stand on the right side of the escalator in Osaka (opposite of Tokyo!).",
      "Try Takoyaki from a street stall—it's Osaka's soul food."
    ],
    "Kyoto": [
      "Many temples require shoe removal. Wear nice socks!",
      "At Shinto shrines: Bow twice, clap twice, make your wish, bow once more.",
      "Never touch or chase a Geiko or Maiko in Gion."
    ],
    "Hakone": [
      "Try the famous black eggs at Owakudani—they add 7 years to your life!",
      "The Hakone Freepass covers all transportation in the area."
    ],
    "Tokyo": [
      "Stand on the left side of the escalator; let others pass on the right.",
      "Keep your phone on 'Manner Mode' on trains.",
      "Convenience stores (Konbini) have clean restrooms and ATMs."
    ]
  },

  // Activity type icons mapping
  activityTypes: {
    flight: { icon: "plane", emoji: null },
    transport: { icon: "train", emoji: null },
    stay: { icon: "hotel", emoji: "🏨" },
    food: { icon: null, emoji: "🍜" },
    see: { icon: null, emoji: "👀" },
    other: { icon: null, emoji: "📌" }
  }
};

// Helper functions
function getDayByNumber(dayNum) {
  return TRIP_DATA.days.find(d => d.day === dayNum);
}

function getDayByDate(dateStr) {
  return TRIP_DATA.days.find(d => d.date === dateStr);
}

function getActivitiesByCity(city) {
  return TRIP_DATA.days
    .filter(d => d.city === city)
    .flatMap(d => d.activities.map(a => ({ ...a, day: d.day, date: d.date })));
}

function getTodayItinerary() {
  const today = new Date().toISOString().split('T')[0];
  return getDayByDate(today);
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TRIP_DATA, getDayByNumber, getDayByDate, getActivitiesByCity, getTodayItinerary };
}
