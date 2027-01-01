import { Attack, Defence } from '@civ-clone/core-unit/Yields';
import Rule from '@civ-clone/core-rule/Rule';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Unit from '@civ-clone/core-unit/Unit';

// How likely `attacker` is to beat `defender`, from 0 to 1, at the strengths they'd fight at, as a computer player is to
//  see it: for a rule set that knows its own odds. 0 is an attack it's never to make. With no rule, the shared AI works
//  them out as Civilization II's battles go.
export class BattleOdds extends Rule<[Unit, Unit, Attack, Defence], number> {}

// What the rules make of the battle, or `null` with none to say.
export const battleOdds = (
  ruleRegistry: RuleRegistry,
  attacker: Unit,
  defender: Unit,
  attack: Attack,
  defence: Defence
): number | null =>
  ruleRegistry.get(BattleOdds).length === 0
    ? null
    : ruleRegistry.process(
        BattleOdds,
        attacker,
        defender,
        attack,
        defence
      )[0] ?? null;

export default BattleOdds;
