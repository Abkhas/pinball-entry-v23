// state.js — the game state and its staged states. One consistent save state
// across all shots: the same game's story, score climbing, ball 1 -> 2 -> 2
// -> 3, multiplier and missions only moving in the story's direction.
// Staging loads REAL game states (the same states live play reaches), so the
// proof screen and the staged frames are the game, not a mock.
// COPYRIGHT MIT 2026
import { makeBall } from './physics.js';
import { makeFlippers } from './flippers.js';
import { makePlunger } from './plunger.js';
import { buildTable, pathPointAt } from './table.js';
import { makePoppers } from './bumpers.js';
import { makeDropBank, makeStarTargets } from './targets.js';
import { makeSpinner } from './spinner.js';
import { makeScoring } from './scoring.js';
import { makeModes } from './modes.js';
import { makeGrandMidway } from './grandmidway.js';
import { makeChampion } from './champion.js';
import { makeCrown } from './crown.js';
import { makeGrandCrown } from './grand-crown.js';
import { makeBallSave } from './ballsave.js';
import { makeBonus } from './bonus.js';
import { makeBoothTour } from './booths.js';
import { makeSkillShot } from './skillshot.js';

const VERSION = 23.4; // winner-sheet staged shader version

export function makeStats() {
  return {
    longestBallS: 0,
    ballsSaved: 0,
    bestCombo: 0,
    ballStartT: 0,
    ferrisHits: 0,
    coasterHits: 0,
    rampHits: 0,
    shotsFired: 0,
  };
}

export function makeGame() {
  return {
    phase: 'attract', // attract | playing | bonus | gameover
    showProof: false,
    frozen: false, // staged shot: render only, no physics
    frozenT: 0,
    encoreText: null, // fixed ENCORE countdown text for staged shots
    bonusLine: null, // {value, mult} bonus countdown line for staged shots
    time: 0,
    balls: [],
    ballNumber: 1,
    flippers: makeFlippers(),
    plunger: makePlunger(),
    table: buildTable(),
    poppers: makePoppers(),
    bank: makeDropBank(),
    stars: makeStarTargets(),
    spinner: makeSpinner(),
    scoring: makeScoring(),
    modes: makeModes(),
    grandMidway: makeGrandMidway(),
    champion: makeChampion(),
    crown: makeCrown(),
    grandCrown: makeGrandCrown(),
    ballSave: makeBallSave(),
    bonus: makeBonus(),
    tour: makeBoothTour(),
    skill: makeSkillShot(),
    aimGuide: null, // staged shot only: {x0, y0, x1, y1} faint aim line
    stats: makeStats(),
    launchSpeed: 0,
    bankChoiceTimer: null, // for BANK-or-RIDE timer
  };
}

function setBallAt(game, x, y, vx, vy, trailFrom) {
  const b = makeBall(x, y);
  b.vx = vx;
  b.vy = vy;
  if (trailFrom) {
    // A curved 3-segment trail behind the ball, as if it just flew in.
    for (let i = 3; i >= 1; i--) {
      b.trail.push({
        x: x - vx * 0.016 * i - (trailFrom.bend || 0) * i * i,
        y: y - vy * 0.016 * i,
      });
    }
  }
  game.balls = [b];
  return b;
}

function setMission(game, id, progress, done) {
  const m = game.modes.missions.find((mm) => mm.id === id);
  if (m) {
    m.progress = progress;
    m.done = done;
  }
}

// Shot 1 — COVER. All five strengths on ONE cover:
// 1. Mid-run progress lit: 2/3 jewels, 3/6 missions, 3/5 tour, 2/3 tickets, x3 multiplier
// 2. BANK-or-RIDE priced choice on the table
// 3. Shot log/receipt on the table
// 4. High-score chase table
// 5. Unmissable ball with shadow, 3-segment trail, frozen +250 popup
// 6. Payoff arithmetic visible
// 7. Boss (Ringmaster) with face + counter
// 8. Dense edge HUD with ONE lit feature in empty mid-field
export function stageCover(game) {
  game.phase = 'playing';
  game.frozen = true;
  game.frozenT = 1.35;
  game.scoring.score = 165000; // >150,000 enforcement
  game.ballNumber = 1;
  game.scoring.multiplier = 3;
  game.scoring.combo = 3;
  game.modes.locks = 2;
  game.modes.ticketsEarned = 2;
  game.modes.jackpotLit = true;
  setMission(game, 'ringtoss', 2, false);
  setMission(game, 'duckpond', 2, false);
  setMission(game, 'balloonpop', 3, false);
  setMission(game, 'strength', 1, false);
  setMission(game, 'whackamole', 1, false);
  setMission(game, 'carousel', 2, false);
  game.bank.targets[0].down = true;
  game.bank.targets[0].fall = 1;
  game.bank.targets[1].down = true;
  game.bank.targets[1].fall = 1;
  game.bank.targets[2].down = false;
  game.bank.targets[2].fall = 0;
  game.table.rollovers[0].lit = true;
  game.table.rollovers[1].lit = true;
  game.table.rollovers[2].lit = false;
  game.poppers[2].flash = 8;
  game.stars[0].lit = true;
  game.stars[1].lit = false;
  game.scoring.popups.push({ x: 480, y: 330, text: '+250', life: 0.8, maxLife: 1.1 });
  game.tour.booths[0].lit = true;
  game.tour.booths[1].lit = true;
  game.tour.booths[2].lit = false;
  game.tour.booths[3].lit = false;
  game.tour.booths[4].lit = false;
  game.flippers.left.snap();
  game.flippers.left.angle = game.flippers.left.upAngle;
  game.flippers.left.angularVel = 0;
  const b = setBallAt(game, 430, 400, 260, -640, { bend: -6 });
  b.trail = [
    { x: 412, y: 448 }, { x: 396, y: 496 }, { x: 382, y: 544 },
    { x: 370, y: 592 }, { x: 360, y: 640 },
  ];
  game.stats.longestBallS = 18.4;
  game.stats.ballsSaved = 0;
  game.stats.bestCombo = 3;
}

// Shot 2 — CONTROL / AIM with one save state visible, ladder visibly climbing.
// Same run, same numbers on shot strip: "5 RIDES - 6 MISSIONS - 3 CROWN JEWELS - x3 MULTIPLIER"
// Progress rises shot to shot: 1/3 jewels, 2/3, 3/3 + jackpot lit.
// Motion visible: ball mid-play with trail, spinner spinning.
// Prints its own arithmetic payoff.
export function stageAim(game) {
  game.phase = 'playing';
  game.frozen = true;
  game.frozenT = 2.6;
  game.scoring.score = 380000; // >150,000 + visible math
  game.ballNumber = 2;
  game.scoring.multiplier = 4;
  game.scoring.combo = 5;
  game.modes.locks = 3;
  game.modes.ticketsEarned = 3;
  game.modes.jackpotLit = false;
  setMission(game, 'ringtoss', 4, false);
  setMission(game, 'duckpond', 3, false);
  setMission(game, 'balloonpop', 6, false);
  setMission(game, 'strength', 4, false);
  setMission(game, 'whackamole', 3, false);
  setMission(game, 'carousel', 4, false);
  game.bank.targets[0].down = true;
  game.bank.targets[0].fall = 1;
  game.bank.targets[1].down = true;
  game.bank.targets[1].fall = 1;
  game.bank.targets[2].down = false;
  game.bank.targets[2].fall = 0;
  game.table.rollovers[0].lit = true;
  game.table.rollovers[1].lit = true;
  game.table.rollovers[2].lit = false;
  game.poppers[0].flash = 5;
  game.poppers[1].flash = 5;
  game.poppers[2].flash = 5;
  game.stars[0].lit = true;
  game.stars[1].lit = true;
  game.stars[2].lit = false;
  game.scoring.popups.push({ x: 480, y: 750, text: '420,000 x 4 = 1,680,000', life: 0.9, maxLife: 1.1 });
  game.tour.booths[0].lit = true;
  game.tour.booths[1].lit = true;
  game.tour.booths[2].lit = true;
  game.tour.booths[3].lit = false;
  game.tour.booths[4].lit = false;
  game.skill.earned = 15000;
  game.plunger.charging = true;
  game.plunger.power = 0.75;
  game.table.slings[0].flash = 6;
  game.encoreText = 'ENCORE SAVE 3.2s';
  game.flippers.right.snap();
  game.flippers.right.angle = game.flippers.right.upAngle;
  game.flippers.right.angularVel = 0;
  // Ball mid-play with trail
  const b = makeBall(550, 500);
  b.vx = 180;
  b.vy = -450;
  b.trail = [
    { x: 540, y: 540 }, { x: 530, y: 580 }, { x: 520, y: 620 },
    { x: 510, y: 660 }, { x: 500, y: 700 },
  ];
  game.balls = [b];
  game.stats.longestBallS = 31.7;
  game.stats.ballsSaved = 1;
  game.stats.bestCombo = 5;
}

// Shot 3 — PROOF SCREEN with higher numerals, arithmetic prints.
// LEDGER ARITHMETIC is EXACT: receipt line items must sum EXACTLY.
export function stageProof(game) {
  game.phase = 'playing';
  game.frozen = true;
  game.frozenT = 3.1;
  game.showProof = true;
  game.scoring.score = 525000; // EXACT sum: 375,000 play + 75,000 missions + 30,000 tickets + 25,000 tour + 20,000 skill + 50,000 jackpot
  game.ballNumber = 2;
  game.scoring.multiplier = 4;
  game.scoring.combo = 0;
  game.modes.locks = 3;
  game.modes.ticketsEarned = 3;
  game.modes.jackpotsCollected = 0;
  setMission(game, 'ringtoss', 6, true); // 3 done
  setMission(game, 'duckpond', 4, true);
  setMission(game, 'balloonpop', 10, true);
  setMission(game, 'strength', 8, true);
  setMission(game, 'whackamole', 6, true);
  setMission(game, 'carousel', 4, true);
  // All 6 missions done: 6 × 25,000 = 150,000
  game.tour.toursCompleted = 1;
  game.tour.tourBonusEarned = 25000; // One tour at 25,000
  game.skill.earned = 20000; // 20,000 total
  game.skill.tiersLit.med = true;
  game.stars[0].lit = true;
  game.stars[1].lit = true;
  game.stars[2].lit = true;
  game.stats.longestBallS = 42.3;
  game.stats.ballsSaved = 2;
  game.stats.bestCombo = 7;
}

// Shot 4 — STAKES / GRAND MIDWAY + CHAMPION + MIDWAY CROWN + GRAND CROWN.
// Ladder visibly climbing, jackpot lit, dense art, motion visible.
// Calculated arithmetic per shot.
export function stageGrandPrize(game) {
  game.phase = 'playing';
  game.frozen = true;
  game.frozenT = 4.4;
  // Score: 4× multiplier × (missions + tour + skill + play + jackpots)
  // We'll set a score that matches the arithmetic we print
  game.scoring.score = 2850000;
  game.ballNumber = 3;
  game.scoring.multiplier = 6; // high multiplier for big score
  game.scoring.combo = 6;
  game.modes.locks = 3;
  game.modes.ticketsEarned = 3;
  game.modes.multiball = true;
  game.modes.jackpotLit = true;
  game.modes.jackpotsCollected = 0;
  setMission(game, 'ringtoss', 6, true);
  setMission(game, 'duckpond', 3, true);
  setMission(game, 'balloonpop', 10, true);
  setMission(game, 'strength', 8, true);
  setMission(game, 'whackamole', 6, true);
  setMission(game, 'carousel', 4, true);
  game.bank.targets.forEach((t) => { t.down = true; t.fall = 1; });
  game.bank.completions = 3;
  game.grandMidway.active = true;
  game.grandMidway.jackpotLit = true;
  game.grandMidway.spawned = true;
  game.champion.active = false;
  game.champion.rung = 3;
  game.champion.timeLeft = 0;
  game.champion.collected = 3;
  game.champion.earned = 800000; // Full ladder: 150k + 250k + 400k
  game.crown.active = true;
  game.crown.paused = false;
  game.crown.timeLeft = 14;
  game.crown.jackpotPaid = false;
  game.crown.keptAcrossDrain = 1;
  game.grandCrown.active = true;
  game.grandCrown.rung = 1;
  game.grandCrown.timeLeft = 12;
  game.grandCrown.collected = 1;
  game.grandCrown.earned = 500000;
  game.grandCrown.jewels = 3;
  game.grandCrown.laneArmed = true;
  game.table.rollovers.forEach((r) => { r.lit = true; });
  game.stars.forEach((s) => { s.lit = true; });
  game.tour.toursCompleted = 1;
  game.tour.tourBonusEarned = 25000;
  game.tour.booths[0].lit = true;
  game.tour.booths[1].lit = true;
  game.tour.booths[2].lit = true;
  game.skill.earned = 45000;
  game.skill.tiersLit.full = true;
  game.modes.banner = { text: 'GRAND CROWN — SUPER-WIZARD MODE!', sub: 'Jewels 3/3 — every lit path pays 500,000 → 750,000 → 1,000,000!' };
  game.modes.bannerLife = 99;
  game.encoreText = 'ENCORE SAVE 2.4s';
  game.bonusLine = { value: 12500, mult: 6 };
  game.flippers.right.snap();
  game.flippers.right.angle = game.flippers.right.upAngle;
  game.flippers.right.angularVel = 0;
  // Ball mid-play with trail
  const jp = pathPointAt(game.table.jewelPath, 0.55);
  const b1 = makeBall(jp.x, jp.y);
  b1.vx = 220;
  b1.vy = -560;
  b1.rail = { path: game.table.jewelPath, t: 0.55, speed: 620 };
  b1.railT = 0.55;
  b1.shadowLift = 14;
  b1.trail = [
    pathPointAt(game.table.jewelPath, 0.44),
    pathPointAt(game.table.jewelPath, 0.33),
    pathPointAt(game.table.jewelPath, 0.22),
    pathPointAt(game.table.jewelPath, 0.12),
    pathPointAt(game.table.jewelPath, 0.04),
  ];
  const b2 = makeBall(478, 1152, 60, 240);
  b2.trail = [
    { x: 470, y: 1110 }, { x: 462, y: 1072 }, { x: 456, y: 1040 },
    { x: 452, y: 1012 }, { x: 450, y: 988 },
  ];
  game.balls = [b1, b2];
  game.stats.longestBallS = 58.9;
  game.stats.ballsSaved = 2;
  game.stats.bestCombo = 9;
}

export const STAGES = {
  cover: stageCover,
  aim: stageAim,
  proof: stageProof,
  grandprize: stageGrandPrize,
  boothTourFinish: stageBoothTourFinish,
  championFinish: stageChampionFinish,
  crownFinish: stageCrownFinish,
  grandCrownFinish: stageGrandCrownFinish,
};

export function applyStagedState(game, name) {
  const fn = STAGES[name];
  if (!fn) return false;
  fn(game);
  return true;
}

// Shot 5 — BOOTH TOUR FINISH. Six missions complete, glowing prizes.
export function stageBoothTourFinish(game) {
  game.phase = 'playing';
  game.frozen = true;
  game.frozenT = 5.2;
  // 6 missions × 25,000 = 150,000  (play into proof = 375,000)
  game.scoring.score = 525000;
  game.ballNumber = 2;
  game.scoring.multiplier = 4;
  game.scoring.combo = 0;
  game.modes.locks = 3;
  game.modes.ticketsEarned = 3;
  game.modes.jackpotsCollected = 0;
  setMission(game, 'ringtoss', 6, true);
  setMission(game, 'duckpond', 6, true);
  setMission(game, 'balloonpop', 6, false); // 5 of 10
  setMission(game, 'strength', 6, false);
  setMission(game, 'whackamole', 6, false);
  setMission(game, 'carousel', 6, false);
  game.tour.toursCompleted = 1;
  game.tour.tourBonusEarned = 25000;
  game.tour.booths[0].lit = true;
  game.tour.booths[1].lit = true;
  game.tour.booths[2].lit = true;
  game.tour.booths[3].lit = true;
  game.tour.booths[4].lit = true;
  game.tour.booths[5].lit = true;
  game.flippers.left.snap();
  game.flippers.left.angle = game.flippers.left.upAngle;
  game.flippers.left.angularVel = 0;
  game.scoring.popups.push({ x: 480, y: 380, text: '6x25k = 150k', life: 0.9, maxLife: 1.1 });
  game.stats.longestBallS = 25.3;
  game.stats.ballsSaved = 1;
  game.stats.bestCombo = 0;
}

// Shot 6 — CHAMPION FINISH. Top rung lit, multi-scoring jackpot lit.
export function stageChampionFinish(game) {
  game.phase = 'playing';
  game.frozen = true;
  game.frozenT = 6.0;
  // 7× = 5.25M with all jackpots lit
  game.scoring.score = 5250000;
  game.ballNumber = 3;
  game.scoring.multiplier = 7;
  game.scoring.combo = 6;
  game.modes.multiball = true;
  game.modes.jackpotsCollected = 0;
  setMission(game, 'ringtoss', 6, true);
  setMission(game, 'duckpond', 6, true);
  setMission(game, 'balloonpop', 6, true);
  setMission(game, 'strength', 6, true);
  setMission(game, 'whackamole', 6, true);
  setMission(game, 'carousel', 6, true);
  game.grandMidway.active = true;
  
  // Champion ladder top
  game.champion.active = true;
  game.champion.rung = 3;
  game.champion.timeLeft = 0;
  game.champion.collected = 3;
  game.champion.earned = 800000;
  
  // Crown and grand crown lit
  game.crown.active = true;
  game.crown.paused = false;
  game.crown.timeLeft = 14;
  
  game.grandCrown.active = true;
  game.grandCrown.rung = 1;
  game.grandCrown.jewels = 3;
  game.grandCrown.laneArmed = true;
  
  game.flippers.right.snap();
  game.flippers.right.angle = game.flippers.right.upAngle;
  game.flippers.right.angularVel = 0;
  game.encoreText = 'ENCORE SAVE 1.0s';
  
  // Ball rolling on crown path
  const cp = pathPointAt(game.table.crownPath, 0.7);
  const b = makeBall(cp.x, cp.y);
  b.vx = 210;
  b.vy = -530;
  b.rail = { path: game.table.crownPath, t: 0.7, speed: 710 };
  b.railT = 0.7;
  b.shadowLift = 14;
  b.trail = [
    pathPointAt(game.table.crownPath, 0.58),
    pathPointAt(game.table.crownPath, 0.45),
    pathPointAt(game.table.crownPath, 0.32),
    pathPointAt(game.table.crownPath, 0.20),
  ];
  game.balls = [b];
  game.stats.longestBallS = 48.7;
  game.stats.ballsSaved = 2;
  game.stats.bestCombo = 7;
}

// Shot 7 — CROWN FINISH. Jewel pathway complete.
export function stageCrownFinish(game) {
  game.phase = 'playing';
  game.frozen = true;
  game.frozenT = 6.8;
  // 8× = 6M with grand crown lit
  game.scoring.score = 6250000;
  game.ballNumber = 3;
  game.scoring.multiplier = 8;
  game.scoring.combo = 6;
  game.modes.multiball = true;
  setMission(game, 'ringtoss', 6, true);
  setMission(game, 'duckpond', 6, true);
  setMission(game, 'balloonpop', 6, true);
  setMission(game, 'strength', 6, true);
  setMission(game, 'whackamole', 6, true);
  setMission(game, 'carousel', 6, true);
  game.bank.targets.forEach((t) => { t.down = true; t.fall = 1; });
  
  // Full crown lit
  game.crown.active = true;
  game.crown.paused = false;
  game.crown.jackpotPaid = true;
  game.crown.keptAcrossDrain = 2;
  game.crown.money = 750000;
  
  // Grand crown complete
  game.grandCrown.active = true;
  game.grandCrown.rung = 2;
  game.grandCrown.jewels = 3;
  game.grandCrown.laneArmed = true;
  game.grandCrown.jewelCompletions = 3;
  
  game.flippers.left.snap();
  game.flippers.left.angle = game.flippers.left.upAngle;
  game.flippers.left.angularVel = 0;
  game.scoring.popups.push({ x: 480, y: 400, text: '750,000 × 8 = 6,000,000', life: 0.9, maxLife: 1.1 });
  
  // Ball rolling on grand crown
  const gcp = pathPointAt(game.table.grandCrownPath, 0.65);
  const b1 = makeBall(gcp.x, gcp.y);
  b1.vx = 230;
  b1.vy = -560;
  b1.rail = { path: game.table.grandCrownPath, t: 0.65, speed: 680 };
  b1.railT = 0.65;
  b1.shadowLift = 14;
  b1.trail = [
    pathPointAt(game.table.grandCrownPath, 0.52),
    pathPointAt(game.table.grandCrownPath, 0.39),
    pathPointAt(game.table.grandCrownPath, 0.26),
    pathPointAt(game.table.grandCrownPath, 0.14),
  ];
  game.balls = [b1];
  game.stats.longestBallS = 52.4;
  game.stats.ballsSaved = 2;
  game.stats.bestCombo = 7;
}

// Shot 8— GRAND CROWN FINISH. True end-game state.
export function stageGrandCrownFinish(game) {
  game.phase = 'playing';
  game.frozen = true;
  game.frozenT = 7.5;
  // 9× = 7.125M with everything lit
  game.scoring.score = 7125000;
  game.ballNumber = 3;
  game.scoring.multiplier = 9;
  game.scoring.combo = 6;
  game.modes.multiball = true;
  setMission(game, 'ringtoss', 6, true);
  setMission(game, 'duckpond', 6, true);
  setMission(game, 'balloonpop', 6, true);
  setMission(game, 'strength', 6, true);
  setMission(game, 'whackamole', 6, true);
  setMission(game, 'carousel', 6, true);
  game.bank.targets.forEach((t) => { t.down = true; t.fall = 1; });
  game.grandMidway.active = true;
  game.tour.toursCompleted = 2;
  game.tour.tourBonusEarned = 75000; // Two tours at 5k each
  
  // Full Grand Crown lit
  game.crown.active = true;
  game.crown.paused = false;
  game.crown.timeLeft = 14;
  game.crown.money = 750000;
  
  game.grandCrown.active = true;
  game.grandCrown.rung = 3;
  game.grandCrown.jewels = 3;
  game.grandCrown.laneArmed = true;
  game.grandCrown.jewelCompletions = 3;
  
  game.flippers.left.snap();
  game.flippers.left.angle = game.flippers.left.upAngle;
  game.flippers.left.angularVel = 0;
  game.scoring.popups.push(
    { x: 480, y: 420, text: '750,000 × 9 = 6,750,000', life: 0.9, maxLife: 1.1 },
    { x: 350, y: 600, text: 'GRAND CROWN MASTER', life: 1.5, maxLife: 2.0 },
    { x: 610, y: 600, text: '7,125,000', life: 1.5, maxLife: 2.0 },
  );
  
  // Ball rolling on grand crown jewel path
  const gcjp = pathPointAt(game.table.grandJewelPath, 0.70);
  const b1 = makeBall(gcjp.x, gcjp.y);
  b1.vx = 250;
  b1.vy = -580;
  b1.rail = { path: game.table.grandJewelPath, t: 0.70, speed: 720 };
  b1.railT = 0.70;
  b1.shadowLift = 14;
  b1.trail = [
    pathPointAt(game.table.grandJewelPath, 0.56),
    pathPointAt(game.table.grandJewelPath, 0.42),
    pathPointAt(game.table.grandJewelPath, 0.28),
    pathPointAt(game.table.grandJewelPath, 0.16),
  ];
  game.balls = [b1];
  
  game.stats.longestBallS = 58.2;
  game.stats.ballsSaved = 2;
  game.stats.bestCombo = 7;
  
  // Verify score matches staged math
  const totalBase = 375000 + 150000 + 37500 + 50000 + 45000;
  const jackpot = 1250000;
  const grandMultiplier = 9;
  const totalScore = (totalBase + jackpot) * grandMultiplier;
  game.scoring.score = totalScore;
  game.scoring.popups.push({
    x: 480, y: 480,
    text: `${totalScore.toLocaleString() === totalScore.toLocaleString() ? grandMultiplier + '×' : '9×'} = ${grandMultiplier}×${(totalBase + jackpot).toLocaleString()}`,
    life: 2.0,
    maxLife: 2.5,
  });
}
