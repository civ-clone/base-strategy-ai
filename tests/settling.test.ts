import CitySite, {
  CitySiteWorth,
  citySiteWorth,
  judgesCitySites,
} from '../Rules/CitySite';
import SettlersFirst, { settlersFirst } from '../Rules/SettlersFirst';
import Attacker, { isAttackerBy } from '../Rules/Attacker';
import ExplorersWanted, { explorersWanted } from '../Rules/ExplorersWanted';
import UnitWorth, { unitWorth } from '../Rules/UnitWorth';
import TerrainWorkersWanted, {
  terrainWorkersWanted,
} from '../Rules/TerrainWorkersWanted';
import City from '@civ-clone/core-city/City';
import Effect from '@civ-clone/core-rule/Effect';
import Player from '@civ-clone/core-player/Player';
import RuleRegistry from '@civ-clone/core-rule/RuleRegistry';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
import { Defence } from '@civ-clone/core-unit/Yields';
import { expect } from 'chai';

const player = {} as Player,
  tile = {} as Tile,
  city = {} as City,
  sites = (...worths: CitySiteWorth[]): RuleRegistry => {
    const ruleRegistry = new RuleRegistry();

    ruleRegistry.register(
      ...worths.map((worth) => new CitySite(new Effect(() => worth)))
    );

    return ruleRegistry;
  };

describe('the rules a rule set settles by', (): void => {
  it('should judge no site with no rule, and leave the numbers to the computer players', (): void => {
    const ruleRegistry = new RuleRegistry();

    expect(judgesCitySites(ruleRegistry)).equal(false);
    expect(citySiteWorth(ruleRegistry, player, tile)).equal(null);
    expect(terrainWorkersWanted(ruleRegistry, player)).equal(null);
    expect(settlersFirst(ruleRegistry, city)).equal(false);
    expect(explorersWanted(ruleRegistry, player)).equal(null);
    expect(unitWorth(ruleRegistry, city, Unit, Defence, 3)).equal(3);
    expect(isAttackerBy(ruleRegistry, Unit, 2, 1)).equal(true);
    expect(isAttackerBy(ruleRegistry, Unit, 2, 2)).equal(false);
  });

  it('should use a unit to attack where the rule set says so, whatever its strengths', (): void => {
    const ruleRegistry = new RuleRegistry(),
      answer = (is: boolean): void =>
        ruleRegistry.register(new Attacker(new Effect(() => is)));

    answer(false);
    expect(isAttackerBy(ruleRegistry, Unit, 2, 1)).equal(false);
    answer(true);
    expect(isAttackerBy(ruleRegistry, Unit, 1, 1)).equal(true);
  });

  it('should take the best worth, one that is not crowded first, and nothing worth 0', (): void => {
    expect(judgesCitySites(sites({ worth: 0, crowded: false }))).equal(true);
    expect(
      citySiteWorth(sites({ worth: 0, crowded: false }), player, tile)
    ).equal(null);
    expect(
      citySiteWorth(
        sites(
          { worth: 15, crowded: true },
          { worth: 8, crowded: false },
          { worth: 9, crowded: false },
          { worth: 0, crowded: false }
        ),
        player,
        tile
      )
    ).deep.equal({ worth: 9, crowded: false });
    expect(
      citySiteWorth(
        sites({ worth: 8, crowded: true }, { worth: 9, crowded: true }),
        player,
        tile
      )
    ).deep.equal({ worth: 9, crowded: true });
  });

  it('should take the most workers any rule wants, and Settlers first where any rule says so', (): void => {
    const ruleRegistry = new RuleRegistry();

    ruleRegistry.register(
      new TerrainWorkersWanted(new Effect((): number => 0)),
      new TerrainWorkersWanted(new Effect((): number => 2)),
      new SettlersFirst(new Effect((): boolean => false)),
      new SettlersFirst(new Effect((): boolean => true))
    );

    expect(terrainWorkersWanted(ruleRegistry, player)).equal(2);
    expect(settlersFirst(ruleRegistry, city)).equal(true);
  });

  it('should keep to the fewest explorers any rule asks for, and the most a unit is worth to any', (): void => {
    const ruleRegistry = new RuleRegistry();

    ruleRegistry.register(
      new ExplorersWanted(new Effect((): number => 3)),
      new ExplorersWanted(new Effect((): number => 1)),
      new UnitWorth(new Effect((): number => 0)),
      new UnitWorth(
        new Effect(
          (city: City, UnitType: unknown, YieldType: unknown, strength) =>
            strength ** 2
        )
      )
    );

    expect(explorersWanted(ruleRegistry, player)).equal(1);
    expect(unitWorth(ruleRegistry, city, Unit, Defence, 3)).equal(9);
  });
});
