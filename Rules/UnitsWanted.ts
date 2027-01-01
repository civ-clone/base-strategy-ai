import City from '@civ-clone/core-city/City';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Unit from '@civ-clone/core-unit/Unit';

// A unit type `City` could build, and can support, with what it costs and how many turns it'd take (`Infinity` at no
//  shields a turn).
export interface UnitOffer {
  unit: typeof Unit;
  cost: number;
  turns: number;
}

// A unit the rule set wants built: `need` is what it scores while the player has none, against what a city's other
//  needs score (an attacker in a war is 4, a Temple for one unhappy citizen 4), and less the nearer `have` is to
//  `wanted`. Both count those on order.
export interface UnitWanted {
  unit: typeof Unit;
  need: number;
  have: number;
  wanted: number;
}

// The units the rule set has a computer player's `City` want beyond those every computer player counts (explorers,
//  Settlers, workers, attackers, defenders): guns, say, that neither attack nor defend. Each rule answers for one kind
//  of unit, or with `null` for none of it. With no rule (Civ1's), there are none.
export class UnitsWanted extends Rule<
  [City, readonly UnitOffer[]],
  UnitWanted | null
> {}

// What the rules want of `offers` for `city`, leaving out what isn't offered or there are enough of.
export const unitsWanted = (
  ruleRegistry: RuleRegistry,
  city: City,
  offers: readonly UnitOffer[]
): UnitWanted[] =>
  ruleRegistry
    .process(UnitsWanted, city, offers)
    .filter(
      (wanted): wanted is UnitWanted =>
        wanted !== null &&
        wanted.have < wanted.wanted &&
        offers.some(({ unit }): boolean => unit === wanted.unit)
    );

export default UnitsWanted;
