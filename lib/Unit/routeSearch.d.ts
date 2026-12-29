import Dependencies from '../Dependencies';
import Path from '@civ-clone/core-world-path/Path';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
export declare const routeSearch: (
  { pathFinderRegistry }: Dependencies,
  unit: Unit
) => (target: Tile) => Path | undefined;
export default routeSearch;
