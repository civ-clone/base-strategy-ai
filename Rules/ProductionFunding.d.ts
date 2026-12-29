import City from '@civ-clone/core-city/City';
import PlayerTreasury from '@civ-clone/core-treasury/PlayerTreasury';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
export interface Funding {
  shields: number;
  cost: number;
}
export declare class ProductionFunding extends Rule<
  [City, PlayerTreasury],
  Funding | null
> {}
export declare const productionFunding: (
  ruleRegistry: RuleRegistry,
  city: City,
  treasury: PlayerTreasury
) => Funding | null;
export default ProductionFunding;
