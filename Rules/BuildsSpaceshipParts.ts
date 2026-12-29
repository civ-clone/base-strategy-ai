import City from '@civ-clone/core-city/City';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';

// Whether `City`, a computer player's whose player has a ship to add to, builds a part for it next rather than anything
//  else: any rule that says so is enough. With no rule (Civ1's), the computer players choose the cities themselves.
export class BuildsSpaceshipParts extends Rule<[City], boolean> {}

// What the rules say of `city`, or `null` with none.
export const buildsSpaceshipParts = (
  ruleRegistry: RuleRegistry,
  city: City
): boolean | null => {
  const answers = ruleRegistry.process(BuildsSpaceshipParts, city);

  return answers.length > 0
    ? answers.some((builds: boolean): boolean => builds)
    : null;
};

export default BuildsSpaceshipParts;
