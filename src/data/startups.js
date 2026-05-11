export const STARTUP_STORAGE_KEY = 'startupverse_startups';

const seedStartups = [
  {
    id: 1,
    name: 'AgroSmart AI',
    category: 'Agriculture',
    description:
      'AI-driven precision farming to optimize crop yields and reduce water waste using satellite imagery.',
    founder: 'Sarah Jenkins',
    funding: 'Seed ($2M)',
    successScore: 88,
    likes: 145,
    trending: true
  },
  {
    id: 2,
    name: 'HealthSync',
    category: 'Health',
    description:
      'Unified healthcare platform that synchronizes patient records across all providers in real-time.',
    founder: 'Dr. Marcus Chen',
    funding: 'Series A ($10M)',
    successScore: 92,
    likes: 320,
    trending: true
  },
  {
    id: 3,
    name: 'FinFlow',
    category: 'Finance',
    description:
      'Automated wealth management for Gen Z using social sentiment analysis and micro-investing strategies.',
    founder: 'Alex Rivera',
    funding: 'Pre-seed ($500K)',
    successScore: 75,
    likes: 89,
    trending: false
  },
  {
    id: 4,
    name: 'EduQuest',
    category: 'Education',
    description:
      'Gamified learning platform for K-12 students with immersive VR history lessons.',
    founder: 'Emily Watson',
    funding: 'Grant ($100K)',
    successScore: 82,
    likes: 210,
    trending: true
  },
  {
    id: 5,
    name: 'EcoCart',
    category: 'E-Commerce',
    description:
      'Browser extension that calculates and offsets the carbon footprint of your online shopping in real-time.',
    founder: 'David Miller',
    funding: 'Seed ($1.5M)',
    successScore: 79,
    likes: 167,
    trending: false
  }
];

const cloneSeed = () => seedStartups.map((item) => ({ ...item }));

export const getStartups = () => {
  try {
    const raw = localStorage.getItem(STARTUP_STORAGE_KEY);
    if (!raw) {
      const seeded = cloneSeed();
      localStorage.setItem(STARTUP_STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    const seeded = cloneSeed();
    localStorage.setItem(STARTUP_STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  } catch (error) {
    console.error('Failed to load startups from localStorage:', error);
    return cloneSeed();
  }
};

export const saveStartups = (startups) => {
  localStorage.setItem(STARTUP_STORAGE_KEY, JSON.stringify(startups));
};

export const getTrendingStartups = () => {
  const startups = getStartups();
  return startups.filter((startup) => startup.trending).slice(0, 3);
};

export const addStartup = (payload) => {
  const startups = getStartups();
  const newStartup = {
    id: Date.now(),
    name: payload.name,
    founder: payload.founder,
    category: payload.category,
    description: payload.description,
    funding: payload.funding,
    successScore: Math.floor(Math.random() * 36) + 60,
    likes: 0,
    trending: false,
    targetAudience: payload.targetAudience,
    email: payload.email,
    uploadedBy: {
      name: payload.founder,
      email: payload.email,
      targetAudience: payload.targetAudience,
      createdAt: new Date().toISOString()
    }
  };
  const updated = [newStartup, ...startups];
  saveStartups(updated);
  return newStartup;
};
