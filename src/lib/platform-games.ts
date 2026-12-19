const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type PlatformGame = {
  id: PlatformGameId;
  title: string;
  description: string;
  cover: string;
  tabImage?: string;
  background: string;
  developer?: string;
  genre: string;
  launchPath: string;
  available: boolean;
  featured?: boolean;
  welcomePreview?: boolean;
  edition?: string;
  standalone?: boolean;
  media?: {
    path: string;
    credit?: string;
    images: readonly { file: string; description: string }[];
  };
  devices: readonly string[];
  keyboard: boolean;
  controller: boolean;
  input: string;
};

export type PlatformGameId = "strada" | "horizon-remade" | "hillbomb-sf" | "gta-times-square" | "gta6-free-trial" | "highval" | "no-flat-ground";

export const platformGames: readonly PlatformGame[] = [
  {
    id: "strada",
    title: "STRADA - Passo Sera",
    description: "Explore 24 km of stunning Italian mountain roads, customize three unique sports cars, experience dynamic weather, and enjoy immersive free driving, competitive races, and time trials.",
    cover: `${basePath}/assets/strada/background.png`,
    tabImage: `${basePath}/assets/strada/tab.png`,
    background: `${basePath}/assets/strada/background.png`,
    genre: "Driving",
    launchPath: `${basePath}/strada/index.html`,
    available: true,
    featured: true,
    standalone: true,
    devices: ["Desktop", "ChromeOS"],
    keyboard: true,
    controller: true,
    input: "Keyboard and mouse or gamepad",
  },
  {
    id: "gta-times-square",
    title: "GTA Times Square",
    developer: "Patrick Sun",
    description: "Explore Times Square in New York City on foot or by car. Navigate busy streets as traffic and weather change.",
    cover: `${basePath}/assets/times-square/logo.webp`,
    background: `${basePath}/assets/times-square/42nd-street-sunset.jpg`,
    genre: "Open-world driving",
    launchPath: `${basePath}/times-square/index.html`,
    available: true,
    featured: true,
    standalone: true,
    devices: ["Desktop"],
    keyboard: true,
    controller: true,
    input: "Keyboard and mouse or gamepad · Developed by Patrick Sun",
    media: {
      path: `${basePath}/assets/times-square/`,
      credit: "Patrick Sun",
      images: [
        { file: "driving.jpg", description: "Driving along Eighth Avenue at night" },
        { file: "times-square-night.jpg", description: "West 42nd Street on foot at night" },
        { file: "42nd-street-sunset.jpg", description: "Sunset at the Port Authority intersection" },
      ],
    },
  },
  {
    id: "gta6-free-trial",
    title: "GTA 6 Free Trial",
    description:
      "An open-world browser sandbox inspired by Grand Theft Auto VI.",
    cover: `${basePath}/assets/cover.webp`,
    background: `${basePath}/assets/console-jason-lucia-beach.webp`,
    genre: "Open-world sandbox",
    launchPath: `${basePath}/play/`,
    available: true,
    featured: true,
    devices: ["Mac", "Windows", "Linux", "iPad"],
    keyboard: true,
    controller: true,
    input: "Keyboard and mouse recommended",
  },
  {
    id: "no-flat-ground",
    welcomePreview: true,
    title: "No Flat Ground",
    developer: "Split82",
    description: "Race downhill through Genoa’s narrow alleys. Carry enough speed to clear both jumps and brake in time for the turns.",
    cover: "https://img.itch.zone/aW1nLzM0MDUxODY0LnBuZw==/original/zeHOvp.png",
    background: "https://img.itch.zone/aW1nLzM0MDUxODY0LnBuZw==/original/zeHOvp.png",
    genre: "Downhill cycling",
    launchPath: "https://itch.io/embed-upload/21585251",
    available: true,
    standalone: true,
    devices: ["Desktop", "Mobile"],
    keyboard: true,
    controller: false,
    input: "WASD or arrows · Space to brake · R to retry · Touch controls",
  },
  {
    id: "hillbomb-sf",
    title: "Hillbomb SF",
    developer: "Aarymanv",
    description: "Explore San Francisco in this open-world driving game. Cruise along iconic streets and tackle the city’s steep hills.",
    cover: `${basePath}/assets/hillbomb-sf/logo.webp`,
    background: `${basePath}/assets/hillbomb-sf/background.webp`,
    genre: "Open-world driving",
    launchPath: `${basePath}/hillbomb-sf/index.html`,
    available: true,
    standalone: true,
    welcomePreview: true,
    devices: ["Desktop"],
    keyboard: true,
    controller: true,
    input: "Keyboard and mouse or gamepad · Developed by Aarymanv",
    media: {
      path: `${basePath}/assets/hillbomb-sf/`,
      credit: "Aarymanv",
      images: [
        { file: "1.webp", description: "Driving through Chinatown in the rain" },
        { file: "2.webp", description: "Bay Bridge at night" },
        { file: "3.webp", description: "Blue sports car on a wet street" },
        { file: "4.webp", description: "Chinatown lanterns in daylight" },
        { file: "5.webp", description: "Driving downhill on Hyde Street" },
        { file: "6.webp", description: "Golden Gate Bridge from Fort Point" },
        { file: "7.webp", description: "Chandeliers above a hotel dining room" },
      ],
    },
  },
  {
    id: "horizon-remade",
    title: "Forza Horizon 6",
    developer: "Forza Horizon 6 contributors",
    description: "Explore a massive open world, race high-performance cars, drift through city streets, and cruise across mountains, deserts, and scenic coastlines with dynamic weather and realistic driving physics.",
    cover: `${basePath}/assets/horizon-remade/logo.webp`,
    background: `${basePath}/assets/horizon-remade/background.webp`,
    genre: "Open-world racing",
    launchPath: `${basePath}/horizon-remade/index.html`,
    available: true,
    standalone: true,
    welcomePreview: true,
    devices: ["Desktop"],
    keyboard: true,
    controller: true,
    input: "Keyboard and mouse or gamepad · Single-player",
    media: {
      path: `${basePath}/assets/horizon-remade/`,
      images: [
        { file: "1.webp", description: "Racing toward a hillside checkpoint" },
        { file: "2.webp", description: "Yellow Porsche rounding a mountain bend" },
        { file: "3.webp", description: "Driving under cherry blossoms" },
        { file: "4.webp", description: "Two cars racing through the city" },
        { file: "5.webp", description: "Red sports car on a neon-lit street" },
        { file: "6.webp", description: "Two Ferraris in the mountains at sunset" },
        { file: "7.webp", description: "Night race through downtown" },
      ],
    },
  },
  {
    id: "highval",
    title: "Highval",
    description: "Explore a vast open world featuring winding mountain roads, vibrant city streets, and scenic landscapes. Choose from 24 unique vehicles, master drifting, experience dynamic weather, and enjoy the freedom of driving or exploring on foot — all directly in your browser.",
    cover: `${basePath}/assets/highval/icon.png`,
    tabImage: `${basePath}/assets/highval/icon.png`,
    background: `${basePath}/assets/highval/background.png`,
    genre: "Open-world driving",
    launchPath: "https://highvale.basicdough1.chatgpt.site/",
    available: true,
    standalone: true,
    welcomePreview: true,
    devices: ["Desktop"],
    keyboard: true,
    controller: true,
    input: "Keyboard and gamepad controls",
    media: {
      path: `${basePath}/assets/highval/`,
      images: [
        { file: "menu.png", description: "Highval home menu at Summit Lodge with a green Porsche 911 Turbo S" },
        { file: "car-selection.png", description: "Highval vehicle selection menu showing available cars" },
        { file: "gameplay.png", description: "Driving a blue car at Summit Lodge with game control hints" },
        { file: "map.png", description: "Highval world map with fast-travel locations" },
        { file: "valley-cars-30fps.png", description: "Vehicles lined up at Summit Lodge with the game running at 30 FPS" },
        { file: "valley-cars-60fps.png", description: "Vehicles lined up at Summit Lodge with the game running at 60 FPS" },
      ],
    },
  },
];

export const platformAssets = {
  name: process.env.NEXT_PUBLIC_PLATFORM_NAME,
  logo: process.env.NEXT_PUBLIC_PLATFORM_LOGO,
  interfaceSounds: `${basePath}/assets/ui`,
  soundtrack: `${basePath}/assets/console-startup.mp3`,
  libraryIcon: `${basePath}/assets/platform-library-outline.png`,
  featuredBadge: `${basePath}/assets/platform-flame-source.png`,
};

export const welcomeBackground = `${basePath}/assets/platform-home-background.png`;

export type PlatformSelection = "welcome" | "library" | PlatformGameId;
