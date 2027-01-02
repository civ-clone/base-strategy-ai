import City from '@civ-clone/core-city/City';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Unit from '@civ-clone/core-unit/Unit';
import Yield from '@civ-clone/core-yield/Yield';
export declare class UnitWorth extends Rule<
  [City, typeof Unit, typeof Yield, number],
  number
> {}
export declare const unitWorth: (
  ruleRegistry: RuleRegistry,
  city: City,
  UnitType: typeof Unit,
  YieldType: typeof Yield,
  strength: number
) => number;
export default UnitWorth;
