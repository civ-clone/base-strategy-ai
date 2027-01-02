import Rule from '@civ-clone/core-rule/Rule';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Unit from '@civ-clone/core-unit/Unit';

/**
 * Whether a computer player uses a type of unit to attack rather than defend, where the two strengths don't tell: a rule
 *  set whose units have the one strength for both (Civ IV's) says so here. Where several rules answer, any one is
 *  enough.
 */
export class Attacker extends Rule<[typeof Unit], boolean> {}

/** Whether `UnitType` is used to attack: as the rule set says, or else whether it's the stronger for it. */
export const isAttackerBy = (
  ruleRegistry: RuleRegistry,
  UnitType: typeof Unit,
  attack: number,
  defence: number
): boolean => {
  const answers = ruleRegistry.process(Attacker, UnitType);

  return answers.length > 0 ? answers.some(Boolean) : attack > defence;
};

export default Attacker;
