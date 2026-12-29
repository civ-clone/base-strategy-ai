import City from '@civ-clone/core-city/City';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
export declare class SettlersFirst extends Rule<[City], boolean> {}
export declare const settlersFirst: (
  ruleRegistry: RuleRegistry,
  city: City
) => boolean;
export default SettlersFirst;
