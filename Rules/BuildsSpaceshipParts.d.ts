import City from '@civ-clone/core-city/City';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
export declare class BuildsSpaceshipParts extends Rule<[City], boolean> {}
export declare const buildsSpaceshipParts: (
  ruleRegistry: RuleRegistry,
  city: City
) => boolean | null;
export default BuildsSpaceshipParts;
