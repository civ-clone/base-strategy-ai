// Generic: one player's working memory, the targets found each turn and what each of its units is doing.
import City from '@civ-clone/core-city/City';
import Path from '@civ-clone/core-world-path/Path';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';

// Why a city was left to fall into disorder at the player's next turn start:
//  - `food`: the next Entertainer would have left it short of food;
//  - `growth`: it will grow, and the next Entertainer, which it needs only at its new size, would stop it growing.
//    Better a turn of disorder than a city that never grows past it: it's calmed at its new size at the end of that
//    turn;
//  - `tiles`: it had no worked tile left to take an Entertainer from.
export type UncalmedReason = 'food' | 'growth' | 'tiles';

// Refilled by the survey at the start of each turn, which empties each list in place. Mission assignment sorts them in
//  place and takes from them, city production reads them, and `cityLost` adds to them during other players' turns, so
//  the same arrays live as long as the client does.
// TODO: could be `City`/`Unit`s?
export interface TargetBoard {
  citiesToLiberate: Tile[];
  enemyCitiesToAttack: Tile[];
  enemyUnitsToAttack: Tile[];
  goodSitesForCities: Tile[];
  landTilesToExplore: Tile[];
  seaTilesToExplore: Tile[];
  undefendedCities: Tile[];
}

// How a worker's way to its city site is going: the fewest tiles it has had left to go and the turn it first did, both
//  begun again when it's sent a longer way round than any yet, and the most it has had.
export interface SiteJourney {
  target: Tile;
  left: number;
  longest: number;
  since: number;
}

// A worker that keeps giving city sites up: where it first did, how many times it has near there, and the turn until
//  which it does other work.
export interface BoxedIn {
  tile: Tile;
  times: number;
  until: number;
}

export interface Memory {
  boxedIn: Map<Unit, BoxedIn>;
  lastUnitMoves: Map<Unit, Tile[]>;
  // How each worker's way to its city site is going, and the sites each has given up, with the turn it may choose them
  //  again (`simple-ai-client`'s `lib/Unit/settlerWork`).
  siteJourneys: Map<Unit, SiteJourney>;
  sitesGivenUp: Map<Unit, Map<Tile, number>>;
  // The turn the survey last filled `targets` for, or `null` until it first does: a memory that has never surveyed is
  //  a new one, such as a computer player's in a game just loaded (`lib/Turn/surveyTargets`).
  surveyedTurn: number | null;
  targets: TargetBoard;
  // The cities the end of the player's last turn left in civil disorder, and why (`simple-ai-client`'s `lib/City/disorder`). Refilled then,
  //  so it's empty until the player's first turn ends.
  uncalmedCities: Map<City, UncalmedReason>;
  unitPathData: Map<Unit, Path>;
  unitTargetData: Map<Unit, Tile>;
}

// The tiles some unit of the player's is already heading for: its target, or where its path ends.
export const claimedTiles = (memory: Memory): Set<Tile> =>
  new Set<Tile>([
    ...memory.unitTargetData.values(),
    ...[...memory.unitPathData.values()].map((path: Path): Tile => path.end()),
  ]);

// Drops everything remembered about `unit`.
export const forgetUnit = (memory: Memory, unit: Unit): void => {
  memory.boxedIn.delete(unit);
  memory.lastUnitMoves.delete(unit);
  memory.siteJourneys.delete(unit);
  memory.sitesGivenUp.delete(unit);
  memory.unitPathData.delete(unit);
  memory.unitTargetData.delete(unit);
};

// Drops what's remembered about units that have since been destroyed, however that happened (in combat, founding a
//  city, disbanded, lost at sea), so the maps don't grow for ever and a dead unit's path or target claims no tile.
export const forgetDestroyedUnits = (memory: Memory): void =>
  [
    memory.boxedIn,
    memory.lastUnitMoves,
    memory.siteJourneys,
    memory.sitesGivenUp,
    memory.unitTargetData,
    memory.unitPathData,
  ].forEach((map: Map<Unit, unknown>): void =>
    [...map.keys()]
      .filter((unit: Unit): boolean => unit.destroyed())
      .forEach((unit: Unit): boolean => map.delete(unit))
  );

export const createMemory = (): Memory => ({
  boxedIn: new Map(),
  lastUnitMoves: new Map(),
  siteJourneys: new Map(),
  sitesGivenUp: new Map(),
  surveyedTurn: null,
  targets: {
    citiesToLiberate: [],
    enemyCitiesToAttack: [],
    enemyUnitsToAttack: [],
    goodSitesForCities: [],
    landTilesToExplore: [],
    seaTilesToExplore: [],
    undefendedCities: [],
  },
  uncalmedCities: new Map(),
  unitPathData: new Map(),
  unitTargetData: new Map(),
});

export default Memory;
