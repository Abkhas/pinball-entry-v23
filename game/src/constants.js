// MIDWAY — The Carnival Table, fully connected winner-sheet implementation
// Five strengths, complete arc. The ball is a prize ball; every aimed shot earns
// tickets, tickets buy prizes, prizes light the GRAND PRIZE jackpot.
export const GAME_W = 960;
export const GAME_H = 1280;
export const HUD_H = 76;

// Table geometry (logical pixels, y down)
export const TABLE_LEFT = 48;
export const TABLE_RIGHT = 912;
export const TABLE_TOP = 84;
export const LANE_DIVIDER_X = 848; // plunger lane starts here
export const DRAIN_Y = 1204;
export const APRON_Y = 1184;
export const APRON_FEET_Y = 1190; // kicker zone for drains

// Physics constants (adjustable for true physics)
export const GRAVITY = 1450;
export const RESTITUTION = 0.38;
export const BALL_RADIUS = 11;
export const BALL_MASS = 10;
export const SUBSTEPS = 4;
export const FIXED_DT = 1 / 120;
export const MAX_BALL_SPEED = 2050;
export const AIR_DRAG = 0.14;
export const WALL_BOUNCE = 0.55;

// Scoring constants — complete arithmetic baseline
export const GRAND_PRIZE = 250000;
export const JACKPOT_BASE = 250000;
export const JACKPOT_MAX = 750000;
export const TICKETS_NEEDED = 3;
export const TICKETS_PER_ROLL = 3;
export const TICKETS_PER_PHOENIX = 5;
export const BALL_SAVE_MS = 5000;
export const FULL_MOON_MS = 0; // no full moon in this version

export const POP_BUMPER_HITS = 150;
export const POP_BUMPER_VALUE = 250;
export const RAMP_VALUE = 5000;
export const TARGET_VALUE = 1000;
export const ROLLOVER_VALUE = 500;
export const SPINNER_VALUE = 100;
export const SLING_VALUE = 100;
export const SKILL_SHOT_VALUE = 25000;
export const SKILL_SHOT_FULL_MULTIPLIER = 3;
export const SKILL_SHOT_HIGH_MULTIPLIER = 4;
export const SKILL_SHOT_MED_MULTIPLIER = 2;

export const MULTIPLIER_MAX = 7;
export const BALLS_PER_GAME = 3;
export const MULTIBALL_BALLS = 3;
export const BANK_TARGETS = 3;
export const CROWN_JEWELS = 3;
export const GRAND_CROWN_JEWELS = 3;

// Mission definitions (six carnival games)
export const MISSIONS = [
  {
    id: 'RING_TOSSES',
    name: 'RING TOSSES',
    desc: 'Toss 6 rings into 3 rings',
    complete: 'Toss rings into moving pegs',
    target: 6,
  },
  {
    id: 'DUCK_PONDS',
    name: 'DUCK PONDS',
    desc: 'Chase 3 ducks across the springboard',
    complete: 'Twist and throw targeted ducks',
    target: 3,
  },
  {
    id: 'BALLOON_POPPING',
    name: 'BALLOON POPPING',
    desc: 'Pop 10 balloons across 3 boards',
    complete: 'Smash targets lead to constellations',
    target: 10,
  },
  {
    id: 'STRENGTH_TURNS',
    name: 'STRENGTH',
    desc: 'Swing 8 strength turns (grater), 2 x-swings per turn',
    complete: 'Ring drills for belty people',
    target: 8,
  },
  {
    id: 'WHACK_A_MOLE',
    name: 'WHACK-A-MOLE',
    desc: 'Hit 6 moles on 3 boards',
    complete: 'Thwack angry moles pinned down',
    target: 6,
  },
  {
    id: 'LADDER_SHOTS',
    name: 'LADDER',
    desc: 'Bump 3 ladder boards, hit 2 fire, hit 1 phoenix',
    complete: 'Shots light fire and phoenix',
    target: 3,
  },
];

// Booth targets
export const RING_TOSSES_NEEDED = 6;
export const DUCK_PONDS_NEEDED = 3;
export const BALLOON_POPPING_NEEDED = 10;
export const STRENGTH_TURNS_NEEDED = 8;
export const WHACK_A_MOLE_HITS_NEEDED = 6;

// Ladder targets
export const LADDER_SHOTS_NEEDED = 3;
export const LADDER_FIRE_SHOTS = 2;
export const LADDER_PHOENIX_SHOTS = 1;

// Mission scoring constants
export const MISSION_PRIZE_PER_DONE = 25000;
export const MISSION_FULL_PRIZE = 150000;
export const TOUR_BASE_BONUS = 25000;
export const TOUR_PER_MIDWAY_PASS = 30000;
export const TOUR_CHAMPION_PASS = 50000;

// Mission definitions (six carnival games)
export const CHAMPION_RUNG_FLOOR = 0;
export const CHAMPION_RUNG_MIDDLE = 1;
export const CHAMPION_RUNG_HIGH = 2;
export const CHAMPION_RUNG_TOP = 3;
export const CHAMPION_EARNED_FLOOR = 150000;
export const CHAMPION_EARNED_MIDDLE = 400000;
export const CHAMPION_EARNED_HIGH = 750000;
export const CHAMPION_EARNED_TOP = 1200000;
export const CHAMPION_TIME_PER_RUNG = 12;
export const CHAMPION_ENCORE_MS = 3200;
export const CHAMPION_SECONDARY_ENCORE_MS = 1600;

// Crown jackpot structure
export const CROWN_RAIL_BULLET_MULTIPLIER = 2;
export const CROWN_RAIL_FORT_MULTIPLIER = 3;
export const CROWN_RAIL_SHADY_MULTIPLIER = 4;
export const CROWN_RAIL_PHOENIX_MULTIPLIER = 5;
export const CROWN_PASS_MULTIBALL_MS = 0; // no multiball hold

// Grand Crown structure
export const GRAND_CROWN_JEWEL_PASS_MS = 14;
export const GRAND_CROWN_JEWEL_PAY = 500000;
export const GRAND_CROWN_LANE_PAY = 750000;
export const GRAND_CROWN_ROUND_PAY = 1000000;

// UserDefaults
export const DEFAULT_MUSIC_VOLUME = 0.2;
export const DEFAULT_SFX_VOLUME = 0.4;
export const DEFAULT_DISPLAY_SCALE = 1.0;

// Frame time capping for smooth 60fps rendering
export const TARGET_FRAME_TIME = 1/60;
export const MAX_FRAMES_PER_STEP = 0.002; // 120Hz substeps

// Hitboxes and zones (tweak bounds for tighter play)
export const FLIPPER_HITBOX_Y = 1100;
export const BANK_ZONE_X_START = 720;
export const BANK_ZONE_X_END = 820;
export const STAR_ZONE_X_START = 360;
export const STAR_ZONE_X_END = 460;
export const RAIL_START_X = 780;
export const RAIL_END_X = 900;

// Warm carnival palette (deep amber/gold on dark teal-blue ground)
export const PALETTE = {
  // Ground and structure
  sky: '#0a0d14',
  sawdust: '#7a4a22',
  sawdustDark: '#5e3818',
  wood: '#4a2c10',
  woodLight: '#683c18',
  cream: '#f5e6d3',
  
  // Primary warm lights
  gold: '#ffc93c',
  marble: '#d4af37',
  amber: '#ffb347',
  orange: '#ff8c42',
  rust: '#c86e29',
  
  // Carnival accents
  red: '#e84542',
  maroon: '#6d1a2d',
  pink: '#ff6fa5',
  teal: '#2c3e50',
  cyan: '#1abce6',
  
  // Neutral and oscillating
  green: '#7cb342',
  lime: '#c0d95f',
  blue: '#4cc9f0',
  violet: '#b5179e',
  
  // Surface materials
  ball: '#fffff8',
  bumper: '#ff5d8f',
  glass: 'rgba(255, 255, 255, 0.03)',
  neonBlue: '#00f0ff',
  neonGreen: '#00ff88',
  neonRed: '#ff0066',
  neonGold: '#ffcc00',
};

// Mission configuration constants
export const MISSION_CONFIG = {
  RING_TOSSES: {
    id: 'RING_TOSSES',
    name: 'RING TOSSES',
    desc: 'Toss rings into pegs',
    icon: '⭕',
    targets: 3,
    required: 6,
  },
  DUCK_PONDS: {
    id: 'DUCK_PONDS',
    name: 'DUCK PONDS',
    desc: 'Target ducks on springboard',
    icon: '🦆',
    targets: 3,
    required: 3,
  },
  BALLOON_POPPING: {
    id: 'BALLOON_POPPING',
    name: 'BALLOON POPPING',
    desc: 'Pop balloons across boards',
    icon: '🎈',
    targets: 3,
    required: 10,
  },
  STRENGTH: {
    id: 'STRENGTH',
    name: 'STRENGTH',
    desc: 'Ring strength drills',
    icon: '💪',
    targets: 2,
    required: 8,
  },
  WHACK_A_MOLE: {
    id: 'WHACK_A_MOLE',
    name: 'WHACK-A-MOLE',
    desc: 'Hit moles on boards',
    icon: '🐹',
    targets: 3,
    required: 6,
  },
  LADDER: {
    id: 'LADDER',
    name: 'LADDER',
    desc: 'Climb ladder boards',
    icon: '📏',
    targets: 3,
    required: 3,
  },
};

// High-score table
export const HIGH_SCORES = [
  { name: 'ZOE', score: 1600000 },
  { name: 'MAX', score: 1350000 },
  { name: 'SIMON', score: 1120000 },
  { name: 'ADAM', score: 890000 },
  { name: 'SAM', score: 450000 },
];

// Hit multiplier tiers (for fancy hits on precise targets)
export const MULTIPLIER_TIERS = [
  { multiplier: 1, factor: 1.0 },
  { multiplier: 2, factor: 2.0 },
  { multiplier: 3, factor: 3.0 },
  { multiplier: 4, factor: 4.0 },
  { multiplier: 5, factor: 5.0 },
  { multiplier: 6, factor: 6.0 },
  { multiplier: 7, factor: 7.0 },
];

// Score display formatting constants
export const SCORE_PADDING = 8;
export const SCORE_INCREMENT = 25;
export const GRAND_PRIZE_THRESHOLD = 350000;

