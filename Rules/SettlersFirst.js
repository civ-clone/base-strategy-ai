"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.settlersFirst = exports.SettlersFirst = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// Whether `City`, a computer player's, builds Settlers before anything but a defender it's missing: any rule that says
//  so is enough. It still has to be able to build them, and they have to have a site to go to. With no rule (Civ1's),
//  Settlers are weighed against everything else.
class SettlersFirst extends Rule_1.default {
}
exports.SettlersFirst = SettlersFirst;
const settlersFirst = (ruleRegistry, city) => ruleRegistry
    .process(SettlersFirst, city)
    .some((first) => first);
exports.settlersFirst = settlersFirst;
exports.default = SettlersFirst;
//# sourceMappingURL=SettlersFirst.js.map