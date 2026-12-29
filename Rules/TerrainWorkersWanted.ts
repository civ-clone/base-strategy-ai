import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';

// How many of `Player`'s Settlers the rule set keeps on terrain work while there are city sites for them to settle: the
//  most any rule says. With no rule (Civ1's), the computer players use their own number.
export class TerrainWorkersWanted extends Rule<[Player], number> {}

// The number the rules want for `player`, or `null` with none.
export const terrainWorkersWanted = (
  ruleRegistry: RuleRegistry,
  player: Player
): number | null => {
  const wanted = ruleRegistry.process(TerrainWorkersWanted, player);

  return wanted.length > 0 ? Math.max(...wanted) : null;
};

export default TerrainWorkersWanted;
