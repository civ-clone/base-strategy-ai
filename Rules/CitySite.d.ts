import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Tile from '@civ-clone/core-world/Tile';
export interface CitySiteWorth {
  worth: number;
  crowded: boolean;
}
export declare class CitySite extends Rule<[Player, Tile], CitySiteWorth> {}
export declare const judgesCitySites: (ruleRegistry: RuleRegistry) => boolean;
export declare const citySiteWorth: (
  ruleRegistry: RuleRegistry,
  player: Player,
  tile: Tile
) => CitySiteWorth | null;
export default CitySite;
