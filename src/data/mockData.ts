export const CATEGORIES = [
  { name: "Technology", icon: "Monitor", color: "bg-primary/10 text-primary" },
  { name: "Health", icon: "Heart", color: "bg-red-100 text-red-600" },
  { name: "Agriculture", icon: "Sprout", color: "bg-green-100 text-green-600" },
  { name: "Finance", icon: "TrendingUp", color: "bg-emerald-100 text-emerald-600" },
  { name: "Arts & Crafts", icon: "Palette", color: "bg-purple-100 text-purple-600" },
  { name: "Cooking", icon: "ChefHat", color: "bg-orange-100 text-orange-600" },
  { name: "Education", icon: "BookOpen", color: "bg-blue-100 text-blue-600" },
  { name: "DIY", icon: "Wrench", color: "bg-amber-100 text-amber-600" },
  { name: "Music", icon: "Music", color: "bg-pink-100 text-pink-600" },
  { name: "Fitness", icon: "Dumbbell", color: "bg-teal-100 text-teal-600" },
] as const;

export interface SkillPost {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  steps: string[];
  extraTip?: string;
  author: {
    name: string;
    avatar: string;
    id: string;
  };
  likes: number;
  comments: number;
  saves: number;
  createdAt: string;
  featured?: "day" | "week" | "month";
}

export const MOCK_SKILLS: SkillPost[] = [
  {
    id: "1",
    title: "Build a Responsive Website with CSS Grid",
    category: "Technology",
    description: "Learn how to create modern, responsive layouts using CSS Grid. Perfect for beginners who want to level up their web development skills.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
    steps: [
      "Set up your HTML structure with semantic elements",
      "Define the grid container with display: grid",
      "Use grid-template-columns for column layout",
      "Add grid-gap for spacing between items",
      "Use media queries for responsive breakpoints",
    ],
    extraTip: "Use Firefox DevTools for the best CSS Grid debugging experience!",
    author: { name: "Alex Chen", avatar: "https://i.pravatar.cc/150?img=1", id: "u1" },
    likes: 234,
    comments: 45,
    saves: 89,
    createdAt: "2026-03-06",
    featured: "day",
  },
  {
    id: "2",
    title: "Grow Tomatoes in Small Spaces",
    category: "Agriculture",
    description: "You don't need a big garden to grow delicious tomatoes. Learn container gardening techniques for urban spaces.",
    image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=600&h=400&fit=crop",
    steps: [
      "Choose compact tomato varieties like Cherry or Patio",
      "Select a container at least 5 gallons in size",
      "Use well-draining potting mix with compost",
      "Place in a spot with 6-8 hours of sunlight",
      "Water consistently and feed every 2 weeks",
    ],
    extraTip: "Add crushed eggshells to the soil for extra calcium!",
    author: { name: "Maria Santos", avatar: "https://i.pravatar.cc/150?img=5", id: "u2" },
    likes: 187,
    comments: 32,
    saves: 156,
    createdAt: "2026-03-01",
    featured: "week",
  },
  {
    id: "3",
    title: "Basic Personal Budget in 30 Minutes",
    category: "Finance",
    description: "Create a simple but effective personal budget using the 50/30/20 rule. No spreadsheet skills required.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
    steps: [
      "Calculate your monthly after-tax income",
      "List all fixed expenses (rent, utilities, etc.)",
      "Allocate 50% to needs, 30% to wants, 20% to savings",
      "Track spending for one week to find patterns",
      "Adjust categories based on your real spending",
    ],
    author: { name: "Jordan Lee", avatar: "https://i.pravatar.cc/150?img=3", id: "u3" },
    likes: 312,
    comments: 67,
    saves: 245,
    createdAt: "2026-02-15",
    featured: "month",
  },
  {
    id: "4",
    title: "Watercolor Basics for Beginners",
    category: "Arts & Crafts",
    description: "Start your watercolor journey with these fundamental techniques. Create beautiful paintings from day one.",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop",
    steps: [
      "Get basic supplies: paints, brushes, watercolor paper",
      "Practice wet-on-wet technique for soft blends",
      "Learn wet-on-dry for defined edges",
      "Start with simple shapes and color mixing",
      "Paint a simple landscape using both techniques",
    ],
    extraTip: "Always test colors on scrap paper before applying to your painting.",
    author: { name: "Priya Sharma", avatar: "https://i.pravatar.cc/150?img=9", id: "u4" },
    likes: 198,
    comments: 28,
    saves: 134,
    createdAt: "2026-03-04",
  },
  {
    id: "5",
    title: "Perfect Homemade Pasta from Scratch",
    category: "Cooking",
    description: "Making fresh pasta at home is easier than you think. Learn the classic Italian method with just flour and eggs.",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop",
    steps: [
      "Measure 200g flour per person, make a well",
      "Add 1 egg per 100g flour into the well",
      "Mix gradually from center outward",
      "Knead for 10 minutes until smooth and elastic",
      "Rest for 30 min, then roll and cut to desired shape",
    ],
    extraTip: "Dust with semolina flour instead of regular flour to prevent sticking.",
    author: { name: "Marco Rossi", avatar: "https://i.pravatar.cc/150?img=11", id: "u5" },
    likes: 456,
    comments: 89,
    saves: 312,
    createdAt: "2026-03-05",
  },
  {
    id: "6",
    title: "Learn Guitar Chords in One Week",
    category: "Music",
    description: "Master the 8 essential guitar chords that let you play thousands of songs. A structured daily practice plan.",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&h=400&fit=crop",
    steps: [
      "Day 1-2: Learn G, C, and D major chords",
      "Day 3-4: Add E minor and A minor",
      "Day 5: Practice smooth chord transitions",
      "Day 6: Learn basic strumming patterns",
      "Day 7: Play your first complete song",
    ],
    author: { name: "Sam Wilson", avatar: "https://i.pravatar.cc/150?img=7", id: "u6" },
    likes: 278,
    comments: 56,
    saves: 201,
    createdAt: "2026-03-03",
  },
  {
    id: "7",
    title: "5-Minute Morning Stretch Routine",
    category: "Fitness",
    description: "Wake up your body with this quick stretch routine. Great for reducing stiffness and improving flexibility.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop",
    steps: [
      "Neck rolls: 30 seconds each direction",
      "Shoulder shrugs and arm circles: 30 seconds",
      "Standing forward fold: hold for 45 seconds",
      "Hip circles and lunges: 1 minute each side",
      "Cat-cow stretch on mat: 1 minute",
    ],
    extraTip: "Do this before your morning coffee for best results!",
    author: { name: "Lisa Chang", avatar: "https://i.pravatar.cc/150?img=10", id: "u7" },
    likes: 523,
    comments: 41,
    saves: 398,
    createdAt: "2026-03-02",
  },
  {
    id: "8",
    title: "Fix a Leaky Faucet Yourself",
    category: "DIY",
    description: "Save money on plumber visits by learning to fix the most common faucet leaks. Simple tools, big savings.",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&h=400&fit=crop",
    steps: [
      "Turn off the water supply under the sink",
      "Remove the faucet handle with a screwdriver",
      "Replace the worn O-ring or washer",
      "Reassemble the faucet handle",
      "Turn water back on and test for leaks",
    ],
    author: { name: "Dave Miller", avatar: "https://i.pravatar.cc/150?img=12", id: "u8" },
    likes: 145,
    comments: 23,
    saves: 167,
    createdAt: "2026-02-28",
  },
];
