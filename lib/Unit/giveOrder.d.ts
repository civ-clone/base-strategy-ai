import Action from '@civ-clone/core-unit/Action';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';
export type OrderType = new (...args: any[]) => Action;
export declare const giveOrder: (
  unit: Unit,
  to: Tile,
  Type: OrderType
) => boolean;
export default giveOrder;
