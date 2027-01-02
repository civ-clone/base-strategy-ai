import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
export declare class ExplorersWanted extends Rule<[Player], number> {}
export declare const explorersWanted: (
  ruleRegistry: RuleRegistry,
  player: Player
) => number | null;
export default ExplorersWanted;
