import City from '@civ-clone/core-city/City';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Unit from '@civ-clone/core-unit/Unit';
export interface UnitOffer {
  unit: typeof Unit;
  cost: number;
  turns: number;
}
export interface UnitWanted {
  unit: typeof Unit;
  need: number;
  have: number;
  wanted: number;
}
export declare class UnitsWanted extends Rule<
  [City, readonly UnitOffer[]],
  UnitWanted | null
> {}
export declare const unitsWanted: (
  ruleRegistry: RuleRegistry,
  city: City,
  offers: readonly UnitOffer[]
) => UnitWanted[];
export default UnitsWanted;
