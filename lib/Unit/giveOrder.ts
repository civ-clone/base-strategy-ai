import Action from '@civ-clone/core-unit/Action';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';

export type OrderType = new (...args: any[]) => Action;

const stateOf = (unit: Unit): unknown[] => [
  unit.tile(),
  unit.moves().value(),
  unit.active(),
  unit.busy(),
  unit.destroyed(),
];

// Gives `unit` the order of `Type` it has for `to`, if any, and says whether it changed anything: a strategy that
//  answers for an order that did nothing would be asked, and give it, again and again.
export const giveOrder = (unit: Unit, to: Tile, Type: OrderType): boolean => {
  const action = unit
    .actions(to)
    .find((candidate) => candidate instanceof Type);

  if (action === undefined) {
    return false;
  }

  const before = stateOf(unit);

  unit.action(action);

  return stateOf(unit).some((value, index) => value !== before[index]);
};

export default giveOrder;
