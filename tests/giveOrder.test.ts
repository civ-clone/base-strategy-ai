import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
import { expect } from 'chai';
import giveOrder from '../lib/Unit/giveOrder';

class March {}
class Rest {}

// A unit with 2 moves and the orders of `types`, which does `act` with any it's given.
const unitWith = (
  types: (new () => object)[],
  act: (state: { moves: number; busy: object | null }) => void
) => {
  const state = { moves: 2, busy: null },
    given: object[] = [];

  return {
    given,
    unit: {
      actions: () => types.map((Type) => new Type()),
      action: (action: object) => {
        given.push(action);
        act(state);
      },
      tile: () => null,
      moves: () => ({ value: () => state.moves }),
      active: () => true,
      busy: () => state.busy,
      destroyed: () => false,
    } as unknown as Unit,
  };
};

describe('giveOrder', (): void => {
  const to = {} as Tile;

  it('should give the order of that kind, and say that it did something', (): void => {
    const { given, unit } = unitWith([Rest, March], (state) => {
      state.moves--;
    });

    expect(giveOrder(unit, to, March as any)).to.equal(true);
    expect(given.length).to.equal(1);
    expect(given[0]).to.be.instanceof(March);
  });

  it('should say so where the order changed nothing', (): void => {
    const { given, unit } = unitWith([March], () => {});

    expect(giveOrder(unit, to, March as any)).to.equal(false);
    expect(given.length).to.equal(1);
  });

  it('should give none that the unit doesn’t have', (): void => {
    const { given, unit } = unitWith([Rest], () => {});

    expect(giveOrder(unit, to, March as any)).to.equal(false);
    expect(given.length).to.equal(0);
  });
});
