"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.giveOrder = void 0;
const stateOf = (unit) => [
    unit.tile(),
    unit.moves().value(),
    unit.active(),
    unit.busy(),
    unit.destroyed(),
];
// Gives `unit` the order of `Type` it has for `to`, if any, and says whether it changed anything: a strategy that
//  answers for an order that did nothing would be asked, and give it, again and again.
const giveOrder = (unit, to, Type) => {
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
exports.giveOrder = giveOrder;
exports.default = exports.giveOrder;
//# sourceMappingURL=giveOrder.js.map