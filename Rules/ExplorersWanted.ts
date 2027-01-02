import Player from '@civ-clone/core-player/Player';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';

// How many of `Player`'s units the rule set has out exploring at once, at the most: the fewest any rule says. With no
//  rule (Civ1's), the computer players use their own number.
export class ExplorersWanted extends Rule<[Player], number> {}

// The most the rules want out for `player`, or `null` with none.
export const explorersWanted = (
  ruleRegistry: RuleRegistry,
  player: Player
): number | null => {
  const wanted = ruleRegistry.process(ExplorersWanted, player);

  return wanted.length > 0 ? Math.min(...wanted) : null;
};

export default ExplorersWanted;
