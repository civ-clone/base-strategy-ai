import BattleOdds, { battleOdds } from '../Rules/BattleOdds';
import { Attack, Defence } from '@civ-clone/core-unit/Yields';
import Criterion from '@civ-clone/core-rule/Criterion';
import Effect from '@civ-clone/core-rule/Effect';
import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Unit from '@civ-clone/core-unit/Unit';
import { expect } from 'chai';

describe('BattleOdds', (): void => {
  const [attacker, defender] = [{}, {}] as Unit[],
    ask = (rules: RuleRegistry) =>
      battleOdds(rules, attacker, defender, new Attack(3), new Defence(1));

  it('should be for the rules to say, or nobody', (): void => {
    const rules = new RuleRegistry();

    expect(ask(rules)).to.equal(null);
    rules.register(
      new BattleOdds(new Criterion((): boolean => false), new Effect(() => 1))
    );
    expect(ask(rules)).to.equal(null);
    rules.register(
      new BattleOdds(
        new Effect(
          (_: Unit, __: Unit, attack: Attack, defence: Defence): number =>
            attack.value() / (attack.value() + defence.value())
        )
      )
    );
    expect(ask(rules)).to.equal(0.75);
  });

  it('should be an answer when it is no chance at all', (): void => {
    const rules = new RuleRegistry();

    rules.register(new BattleOdds(new Effect((): number => 0)));
    expect(ask(rules)).to.equal(0);
  });
});
