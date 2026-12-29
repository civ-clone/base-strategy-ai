import City from '@civ-clone/core-city/City';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';

// Whether `City`, a computer player's, builds Settlers before anything but a defender it's missing: any rule that says
//  so is enough. It still has to be able to build them, and they have to have a site to go to. With no rule (Civ1's),
//  Settlers are weighed against everything else.
export class SettlersFirst extends Rule<[City], boolean> {}

export const settlersFirst = (
  ruleRegistry: RuleRegistry,
  city: City
): boolean =>
  ruleRegistry
    .process(SettlersFirst, city)
    .some((first: boolean): boolean => first);

export default SettlersFirst;
