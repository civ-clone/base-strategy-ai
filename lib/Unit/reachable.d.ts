import Tile from '@civ-clone/core-world/Tile';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Unit from '@civ-clone/core-unit/Unit';
export declare const terrainFor: (
  unit: Unit
) => ((tile: Tile) => boolean) | null;
export declare const reachableTiles: (
  unit: Unit,
  turn?: number
) => Set<Tile> | null;
export declare const mayEnter: (
  unit: Unit,
  tile: Tile,
  ruleRegistry?: RuleRegistry
) => boolean;
export default reachableTiles;
