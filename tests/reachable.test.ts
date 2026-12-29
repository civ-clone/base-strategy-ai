import { Trireme, Warrior } from '@civ-clone/civ1-unit/Units';
import CanEnter from '@civ-clone/core-unit/Rules/CanEnter';
import Criterion from '@civ-clone/core-rule/Criterion';
import Effect from '@civ-clone/core-rule/Effect';
import Path from '@civ-clone/core-world-path/Path';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
import { expect } from 'chai';
import { instance as unitRegistryInstance } from '@civ-clone/core-unit/UnitRegistry';
import { createMemory } from '../lib/Memory';
import pursue from '../lib/Unit/mission';
import reachableTiles from '../lib/Unit/reachable';
import testGame from './lib/testGame';

// How often `tile`'s neighbours are asked for from now on: once each time a search crosses it.
const countNeighbours = (tile: Tile): (() => number) => {
  const getNeighbours = tile.getNeighbours.bind(tile);
  let calls = 0;

  tile.getNeighbours = (): Tile[] => {
    calls++;

    return getNeighbours();
  };

  return (): number => calls;
};

const at = (tiles: Iterable<Tile>): string[] =>
  [...tiles].map((tile: Tile): string => `${tile.x()},${tile.y()}`).sort();

// Two continents of Grassland, with Ocean between them both ways round the map.
//   012345
// 0 GGOGGO
// 1 GGOGGO
// 2 GGOGGO
const continents = () => testGame('2G1O2G1O'.repeat(3), 3, 6);

describe('reachableTiles', (): void => {
  it("should be the unit's continent for a land unit and its sea for a ship", async (): Promise<void> => {
    const { addPlayer, addUnit } = await continents(),
      player = addPlayer();

    expect(at(reachableTiles(addUnit(Warrior, player, 0, 1))!)).to.deep.equal([
      '0,0',
      '0,1',
      '0,2',
      '1,0',
      '1,1',
      '1,2',
    ]);
    expect(at(reachableTiles(addUnit(Trireme, player, 2, 1))!)).to.deep.equal([
      '2,0',
      '2,1',
      '2,2',
    ]);
  });

  it('should find the same tiles given the turn as without it', async (): Promise<void> => {
    const { addPlayer, addUnit, world } = await continents(),
      player = addPlayer();

    world.entries().forEach((tile: Tile): void => {
      [Warrior, Trireme].forEach((UnitType): void => {
        const unit = addUnit(UnitType, player, tile.x(), tile.y());

        expect(at(reachableTiles(unit, 1)!)).to.deep.equal(
          at(reachableTiles(unit)!)
        );
      });
    });
  });

  // civ-clone/web-renderer#316
  it('should cross each continent once a turn for every unit on it, given the turn', async (): Promise<void> => {
    const { addPlayer, addUnit, world } = await continents(),
      player = addPlayer(),
      tile = world.get(1, 1),
      first = addUnit(Warrior, player, 0, 0),
      second = addUnit(Warrior, player, 1, 2);

    const crossings = countNeighbours(tile),
      reachable = reachableTiles(first, 1);

    expect(reachableTiles(second, 1)).to.equal(reachable);
    expect(reachableTiles(first, 1)).to.equal(reachable);
    expect(crossings()).to.equal(1);

    // The other continent, the sea, and each again the next turn, are crossed afresh.
    expect(reachableTiles(addUnit(Warrior, player, 3, 1), 1)).not.to.equal(
      reachable
    );
    expect(reachableTiles(addUnit(Trireme, player, 2, 1), 1)).not.to.equal(
      reachable
    );
    expect(reachableTiles(first, 2)).not.to.equal(reachable);
    expect(crossings()).to.equal(2);

    // Without the turn, every time.
    reachableTiles(first);

    expect(crossings()).to.equal(3);
  });

  it('should find the land all round a land unit aboard a ship afresh, as it is no one continent', async (): Promise<void> => {
    const { addPlayer, addUnit } = await continents(),
      player = addPlayer(),
      aboard = addUnit(Warrior, player, 2, 1),
      reachable = reachableTiles(aboard, 1)!;

    expect(at(reachable)).to.include.members(['1,1', '3,1']);
    expect(reachableTiles(aboard, 1)).not.to.equal(reachable);
    expect(reachableTiles(addUnit(Warrior, player, 1, 1), 1)).not.to.equal(
      reachable
    );
  });
});

describe('pursue', (): void => {
  // civ-clone/web-renderer#316
  it("should check targets against the unit's continent as found for the turn", async (): Promise<void> => {
    const { addPlayer, addUnit, dependencies, world } = await continents(),
      player = addPlayer(),
      memory = createMemory(),
      unit = addUnit(Warrior, player, 0, 0),
      target = world.get(1, 1),
      targets = [target];

    // What `pursue` will be handed, for the game's turn. Nothing else takes a tile out of it; this does, to see it used.
    reachableTiles(unit, dependencies.turn.value())!.delete(target);

    expect(pursue(dependencies, memory, unit, targets, [...targets])).false;
    expect(memory.unitPathData.has(unit)).false;

    // Next turn, it's found afresh.
    dependencies.turn.increment();

    expect(pursue(dependencies, memory, unit, targets, [...targets])).true;
    expect(memory.unitPathData.has(unit)).true;
    expect(targets).empty;
  });

  // civ-clone/web-renderer#1897: judged from the target's neighbours, not from where the unit stands.
  it('should keep a target a rule refuses only from where the unit stands now', async (): Promise<void> => {
    const { addPlayer, addUnit, dependencies, world } = await continents(),
      player = addPlayer(),
      memory = createMemory(),
      unit = addUnit(Warrior, player, 0, 0),
      target = world.get(1, 2),
      targets = [target];

    dependencies.ruleRegistry.register(
      new CanEnter(
        new Criterion(
          (other: Unit, to: Tile, from: Tile): boolean =>
            to === target && from === unit.tile()
        ),
        new Effect((): boolean => false)
      )
    );

    expect(pursue(dependencies, memory, unit, targets, [...targets])).true;
    expect(targets).empty;
  });

  // civ-clone/web-renderer#1897
  it('should skip a target the rules keep the unit out of, without searching for a route to it', async (): Promise<void> => {
    const { addPlayer, addUnit, dependencies, world } = await continents(),
      player = addPlayer(),
      memory = createMemory(),
      unit = addUnit(Warrior, player, 0, 0),
      [kept, next] = [world.get(1, 0), world.get(1, 2)],
      targets = [kept, next];

    dependencies.ruleRegistry.register(
      new CanEnter(
        new Criterion((other: Unit, to: Tile): boolean => to === kept),
        new Effect((): boolean => false)
      )
    );

    const searchedFor: Tile[] = [],
      search = Path.search;

    Path.search = (...args: Parameters<typeof Path.search>) => {
      searchedFor.push(args[2]);

      return search(...args);
    };

    try {
      expect(pursue(dependencies, memory, unit, targets, [...targets])).true;
    } finally {
      Path.search = search;
    }

    expect(at(searchedFor)).to.deep.equal(at([next]));
    expect(memory.unitPathData.get(unit)!.end() === next).true;
    expect(at(targets)).to.deep.equal(at([kept]));
  });

  // A rival's units across the only way through, on one landmass: each target past them had a search of its own over
  //  everywhere the unit can go.
  it('should search once to find the way through is held, however many targets are past it', async (): Promise<void> => {
    // A strip of Grassland, three tiles high, with Ocean at the ends and along the bottom.
    const { addPlayer, addUnit, dependencies, world } = await testGame(
        '1O8G1O'.repeat(3) + '10O'.repeat(3),
        6,
        10
      ),
      player = addPlayer(),
      rival = addPlayer(),
      memory = createMemory(),
      unit = addUnit(Warrior, player, 1, 1),
      // Where a path finder made by `Path.search` looks for them.
      held = [0, 1, 2].map((y: number): Unit => addUnit(Warrior, rival, 4, y)),
      wall = held.map((unit: Unit): Tile => unit.tile()),
      past = [6, 7, 8].flatMap((x: number): Tile[] =>
        [0, 1, 2].map((y: number): Tile => world.get(x, y))
      ),
      searchedFor: Tile[] = [],
      search = Path.search;

    Path.search = (...args: Parameters<typeof Path.search>) => {
      searchedFor.push(args[2]);

      return search(...args);
    };

    unitRegistryInstance.register(...held);

    try {
      const targets = [...past, wall[1]];

      // The one it can reach is a rival's own tile, beside where it can go: last, and still found.
      expect(pursue(dependencies, memory, unit, targets, [...targets])).true;
      expect(at(targets)).to.deep.equal(at(past));
    } finally {
      Path.search = search;
      unitRegistryInstance.unregister(...held);
    }

    expect(at(searchedFor)).to.deep.equal(at([past[0], wall[1]]));
    expect(memory.unitPathData.get(unit)!.end() === wall[1]).true;
  });

  it('should still search for a target beside where it can go at a corner alone', async (): Promise<void> => {
    // The unit's tile touches the rival's only diagonally, and nothing else but a target it can't reach.
    //   0123456
    // 0 OOOOOOO
    // 1 OGOOOGO
    // 2 OOGOOOO
    // 3 OOOOOOO
    const { addPlayer, addUnit, dependencies, world } = await testGame(
        '8O1G3O1G3O1G11O',
        4,
        7
      ),
      player = addPlayer(),
      memory = createMemory(),
      unit = addUnit(Warrior, player, 1, 1),
      held = addUnit(Warrior, addPlayer(), 2, 2),
      beyond = world.get(5, 1),
      targets = [beyond, held.tile()],
      reachable = reachableTiles(unit, dependencies.turn.value())!;

    // So that it's searched for first, and not found.
    reachable.add(beyond);
    unitRegistryInstance.register(held);

    try {
      expect(pursue(dependencies, memory, unit, targets, [...targets])).true;
    } finally {
      unitRegistryInstance.unregister(held);
    }

    expect(memory.unitPathData.get(unit)!.end() === held.tile()).true;
    expect(at(targets)).to.deep.equal(at([beyond]));
  });
});
