import City from '@civ-clone/core-city/City';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Unit from '@civ-clone/core-unit/Unit';
import Yield from '@civ-clone/core-yield/Yield';

// What a type of unit is worth to `City` for attacking with or defending with (`Attack` or `Defence`), to be weighed
//  against its cost: the most any rule says. `strength` is how much of that it has of itself. With no rule (Civ1's) it's
//  worth just that, so two units of 1 are as good as one of 2.
export class UnitWorth extends Rule<
  [City, typeof Unit, typeof Yield, number],
  number
> {}

export const unitWorth = (
  ruleRegistry: RuleRegistry,
  city: City,
  UnitType: typeof Unit,
  YieldType: typeof Yield,
  strength: number
): number => {
  const worth = ruleRegistry.process(
    UnitWorth,
    city,
    UnitType,
    YieldType,
    strength
  );

  return worth.length > 0 ? Math.max(...worth) : strength;
};

export default UnitWorth;
