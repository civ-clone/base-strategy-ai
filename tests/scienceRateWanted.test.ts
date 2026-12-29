import ScienceRateWanted, {
  ScienceRateState,
  scienceRateWanted,
} from '../Rules/ScienceRateWanted';
import Effect from '@civ-clone/core-rule/Effect';
import Player from '@civ-clone/core-player/Player';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import { expect } from 'chai';

const player = {} as Player,
  state: ScienceRateState = { luxuries: 3, gold: 50, scienceBias: 1, turn: 9 },
  wanted = (...rates: number[]): number | null => {
    const ruleRegistry = new RuleRegistry();

    ruleRegistry.register(
      ...rates.map((rate) => new ScienceRateWanted(new Effect(() => rate)))
    );

    return scienceRateWanted(ruleRegistry, player, state);
  };

describe('the science rate a rule set wants', (): void => {
  it('should be none with no rule, for the computer player to work out', (): void => {
    expect(wanted()).equal(null);
  });

  it('should be the most any rule wants, within what the luxuries leave', (): void => {
    expect(wanted(4, 6, 5)).equal(6);
    expect(wanted(9)).equal(7);
    expect(wanted(-1)).equal(0);
  });
});
