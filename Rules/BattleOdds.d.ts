import { Attack, Defence } from '@civ-clone/core-unit/Yields';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Unit from '@civ-clone/core-unit/Unit';
export declare class BattleOdds extends Rule<
  [Unit, Unit, Attack, Defence],
  number
> {}
export declare const battleOdds: (
  ruleRegistry: RuleRegistry,
  attacker: Unit,
  defender: Unit,
  attack: Attack,
  defence: Defence
) => number | null;
export default BattleOdds;
