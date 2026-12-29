import City from '@civ-clone/core-city/City';
import PlayerTreasury from '@civ-clone/core-treasury/PlayerTreasury';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';

export interface Funding {
  // What goes towards what the city is building. Less than 0 takes shields out: more than the build needs, given back.
  shields: number;
  // What it costs the treasury, or less than 0 for what it's paid for them.
  cost: number;
}

// What `City`'s player, a computer player, puts from `PlayerTreasury` into what the city is building this turn, where
//  the rule set has them pay a little into each city every turn rather than buy a whole build: 0 shields for nothing.
//  `null` where the player buys as any other does, as with no rule (Civ1's).
export class ProductionFunding extends Rule<
  [City, PlayerTreasury],
  Funding | null
> {}

// The first rule's answer that isn't `null`, or `null`.
export const productionFunding = (
  ruleRegistry: RuleRegistry,
  city: City,
  treasury: PlayerTreasury
): Funding | null =>
  ruleRegistry
    .process(ProductionFunding, city, treasury)
    .find((funding: Funding | null): boolean => funding !== null) ?? null;

export default ProductionFunding;
