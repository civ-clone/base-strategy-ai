import BuildsSpaceshipParts, {
  buildsSpaceshipParts,
} from '../Rules/BuildsSpaceshipParts';
import ProductionFunding, {
  Funding,
  productionFunding,
} from '../Rules/ProductionFunding';
import City from '@civ-clone/core-city/City';
import Effect from '@civ-clone/core-rule/Effect';
import PlayerTreasury from '@civ-clone/core-treasury/PlayerTreasury';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import { expect } from 'chai';

const city = {} as City,
  treasury = {} as PlayerTreasury;

describe('what a rule set says of production', (): void => {
  it('should say nothing with no rule', (): void => {
    const ruleRegistry = new RuleRegistry();

    expect(productionFunding(ruleRegistry, city, treasury)).equal(null);
    expect(buildsSpaceshipParts(ruleRegistry, city)).equal(null);
  });

  it('should fund a build as the first rule with an answer does', (): void => {
    const ruleRegistry = new RuleRegistry(),
      answer = (funding: Funding | null) =>
        new ProductionFunding(new Effect((): Funding | null => funding));

    ruleRegistry.register(answer(null));

    expect(productionFunding(ruleRegistry, city, treasury)).equal(null);

    ruleRegistry.register(answer({ shields: 0, cost: 0 }));

    expect(productionFunding(ruleRegistry, city, treasury)).deep.equal({
      shields: 0,
      cost: 0,
    });
  });

  it('should build a part where any rule says so', (): void => {
    const ruleRegistry = new RuleRegistry();

    ruleRegistry.register(
      new BuildsSpaceshipParts(new Effect((): boolean => false))
    );

    expect(buildsSpaceshipParts(ruleRegistry, city)).equal(false);

    ruleRegistry.register(
      new BuildsSpaceshipParts(new Effect((): boolean => true))
    );

    expect(buildsSpaceshipParts(ruleRegistry, city)).equal(true);
  });
});
