import BasePathFinder from '@civ-clone/simple-world-path/BasePathFinder';
import Criterion from '@civ-clone/core-rule/Criterion';
import Dependencies from '../lib/Dependencies';
import Effect from '@civ-clone/core-rule/Effect';
import Impassable from '@civ-clone/core-world-path/Rules/Impassable';
import Path from '@civ-clone/core-world-path/Path';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
import { Warrior } from '@civ-clone/civ1-unit/Units';
import { expect } from 'chai';
import routeSearch from '../lib/Unit/routeSearch';
import testGame from './lib/testGame';

const show = (path: Path | undefined): string | undefined =>
  path &&
  `${path.movementCost()}: ` +
    path.map((tile: Tile): string => `${tile.x()},${tile.y()}`).join(' ');

// Ten by five, all Grassland, with columns 4 and 9 closed to every unit passing through.
const walled = async () => {
  const setup = await testGame('10G'.repeat(5), 5, 10),
    unit = setup.addUnit(Warrior, setup.addPlayer(), 1, 2);

  setup.game.rules.register(
    new Impassable(
      new Criterion(
        (unit: Unit, tile: Tile): boolean => tile.x() === 4 || tile.x() === 9
      ),
      new Effect((): boolean => true)
    )
  );

  let searches = 0;

  // One that asks this game's rules, and counts its searches.
  class Finder extends BasePathFinder {
    constructor(unit: Unit, start: Tile, end: Tile) {
      super(
        unit,
        start,
        end,
        setup.game.rules,
        setup.game.cities,
        setup.game.units
      );
    }

    generate(): Path {
      searches++;

      return super.generate();
    }
  }

  return {
    ...setup,
    dependencies: {
      ...setup.dependencies,
      pathFinderRegistry: { entries: () => [Finder] },
    } as unknown as Dependencies,
    searched: (): number => searches,
    unit,
  };
};

describe('routeSearch (civ-clone/web-renderer#1133)', (): void => {
  it('should find the route `Path.for` does to every tile, whatever was asked before', async (): Promise<void> => {
    const { dependencies, unit, world } = await walled(),
      tiles = world.entries().filter((tile) => tile !== unit.tile()),
      expected = tiles.map((tile) =>
        show(Path.for(unit, unit.tile(), tile, dependencies.pathFinderRegistry))
      );

    // The walls themselves can be gone to, and what's behind them can't.
    expect(expected.filter((path) => path === undefined).length).to.equal(20);

    [tiles, [...tiles].reverse()].forEach((order): void => {
      const routeTo = routeSearch(dependencies, unit);

      order.forEach((tile): void =>
        expect(show(routeTo(tile))).to.equal(expected[tiles.indexOf(tile)])
      );
    });
  });

  it('should search once for all the targets a unit is shut off from', async (): Promise<void> => {
    const { dependencies, searched, unit, world } = await walled(),
      routeTo = routeSearch(dependencies, unit);

    [6, 7, 6, 7].forEach((x, y): void => {
      expect(routeTo(world.get(x, y))).to.equal(undefined);
    });
    expect(searched()).to.equal(1);

    expect(routeTo(world.get(3, 2))).to.be.instanceOf(Path);
    expect(searched()).to.equal(2);
  });
});
