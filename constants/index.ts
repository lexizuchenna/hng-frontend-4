import { Dimensions } from "react-native";

export const SIZES = {
  width: Dimensions.get("screen").width,
  height: Dimensions.get("screen").height,
};

export const COLORS = {
  primaryBg: "#686beb",
  secondaryBg: "#1a203c",
  primaryText: "#ffffff",
  secondaryText: "#5a3dbf",
};

export const samplePosts = [
  {
    id: "1",
    user: { name: "Ava Chen", email: "ava.chen@example.com" },
    photoUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800",
    caption: "Golden hour bliss 🌅",
    description:
      "The sunset in Bali hits differently — soft light, warm air, and that gentle ocean breeze. I could watch this forever.",
    created_at: Date.now() - 2 * 60 * 60 * 1000, // 2 hours ago
  },
  {
    id: "2",
    user: { name: "Liam Garcia", email: "liam.garcia@example.com" },
    photoUrl:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800",
    caption: "Morning coffee vibes ☕",
    description:
      "Starting the day with my favorite brew and a moment of peace before diving into work.",
    created_at: Date.now() - 4 * 60 * 60 * 1000,
  },
  {
    id: "3",
    user: { name: "Sophia Miller", email: "sophia.miller@example.com" },
    photoUrl: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=800",
    caption: "City lights ✨",
    description:
      "Exploring downtown at night — every corner tells a new story when the lights come on.",
    created_at: Date.now() - 10 * 60 * 60 * 1000,
  },
  {
    id: "4",
    user: { name: "Ethan Brown", email: "ethan.brown@example.com" },
    photoUrl:
      "https://images.unsplash.com/photo-1514516870926-2061a9b243e1?w=800",
    caption: "Weekend escape 🏕️",
    description:
      "Camping in the mountains this weekend. Nothing beats a campfire under the stars.",
    created_at: Date.now() - 18 * 60 * 60 * 1000,
  },
  {
    id: "5",
    user: { name: "Olivia Jones", email: "olivia.jones@example.com" },
    photoUrl:
      "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=800",
    caption: "Colorful moments 🎨",
    description:
      "Found this beautiful mural while walking through the arts district — couldn’t resist a photo.",
    created_at: Date.now() - 22 * 60 * 60 * 1000,
  },
  {
    id: "6",
    user: { name: "Noah Davis", email: "noah.davis@example.com" },
    photoUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    caption: "Ocean therapy 🌊",
    description:
      "Sometimes all you need is the sound of the waves and endless blue skies.",
    created_at: Date.now() - 1 * 24 * 60 * 60 * 1000, // 1 day ago
  },
  {
    id: "7",
    user: { name: "Mia Patel", email: "mia.patel@example.com" },
    photoUrl:
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=800",
    caption: "Picnic kind of day 🧺",
    description:
      "Just me, a book, and some sunshine at the park. Simple pleasures are the best.",
    created_at: Date.now() - 2 * 24 * 60 * 60 * 1000,
  },
  {
    id: "8",
    user: { name: "Lucas Smith", email: "lucas.smith@example.com" },
    photoUrl:
      "https://images.unsplash.com/photo-1503264116251-35a269479413?w=800",
    caption: "Wanderlust 🌍",
    description:
      "Backpacking across Europe was a dream come true. Every city has its own rhythm. Backpacking across Europe was a dream come true. Every city has its own rhythm. Backpacking across Europe was a dream come true. Every city has its own rhythm.",
    created_at: Date.now() - 3 * 24 * 60 * 60 * 1000,
  },
  {
    id: "9",
    user: { name: "Emma Johnson", email: "emma.johnson@example.com" },
    photoUrl:
      "https://images.unsplash.com/photo-1520975918318-3a4c3c42f921?w=800",
    caption: "Home sweet home 🪴",
    description:
      "Finally finished setting up my little plant corner! Feels cozy and alive 🌿",
    created_at: Date.now() - 4 * 24 * 60 * 60 * 1000,
  },
  {
    id: "10",
    user: { name: "James Lee", email: "james.lee@example.com" },
    photoUrl:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800",
    caption: "Skate and flow 🛹",
    description:
      "Caught this golden light session at the local skatepark. Nothing but good vibes.",
    created_at: Date.now() - 5 * 24 * 60 * 60 * 1000,
  },
  {
    id: "11",
    user: { name: "James Lee", email: "james.lee@example.com" },
    photoUrl:
      "https://market-resized.envatousercontent.com/previews/files/467057981/Image-Preview.jpg?w=590&h=590&cf_fit=crop&crop=top&format=auto&q=85&s=de5d95e9ab62b8a301cae06ec1858f8f6a0239e517cbe45abd4add13a4458b9a",
    caption: "Skate and flow 🛹",
    description:
      "Caught this golden light session at the local skatepark. Nothing but good vibes.",
    created_at: Date.now() - 5 * 24 * 60 * 60 * 1000,
  },
];
