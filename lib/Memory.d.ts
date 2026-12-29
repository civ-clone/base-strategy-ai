import City from '@civ-clone/core-city/City';
import Path from '@civ-clone/core-world-path/Path';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
export type UncalmedReason = 'food' | 'growth' | 'tiles';
export interface TargetBoard {
  citiesToLiberate: Tile[];
  enemyCitiesToAttack: Tile[];
  enemyUnitsToAttack: Tile[];
  goodSitesForCities: Tile[];
  landTilesToExplore: Tile[];
  seaTilesToExplore: Tile[];
  undefendedCities: Tile[];
}
export interface SiteJourney {
  target: Tile;
  left: number;
  longest: number;
  since: number;
}
export interface BoxedIn {
  tile: Tile;
  times: number;
  until: number;
}
export interface Memory {
  boxedIn: Map<Unit, BoxedIn>;
  lastUnitMoves: Map<Unit, Tile[]>;
  siteJourneys: Map<Unit, SiteJourney>;
  sitesGivenUp: Map<Unit, Map<Tile, number>>;
  surveyedTurn: number | null;
  targets: TargetBoard;
  uncalmedCities: Map<City, UncalmedReason>;
  unitPathData: Map<Unit, Path>;
  unitTargetData: Map<Unit, Tile>;
}
export declare const claimedTiles: (memory: Memory) => Set<Tile>;
export declare const forgetUnit: (memory: Memory, unit: Unit) => void;
export declare const forgetDestroyedUnits: (memory: Memory) => void;
export declare const createMemory: () => Memory;
export default Memory;
