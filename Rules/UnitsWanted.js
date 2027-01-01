"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unitsWanted = exports.UnitsWanted = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// The units the rule set has a computer player's `City` want beyond those every computer player counts (explorers,
//  Settlers, workers, attackers, defenders): guns, say, that neither attack nor defend. Each rule answers for one kind
//  of unit, or with `null` for none of it. With no rule (Civ1's), there are none.
class UnitsWanted extends Rule_1.default {
}
exports.UnitsWanted = UnitsWanted;
// What the rules want of `offers` for `city`, leaving out what isn't offered or there are enough of.
const unitsWanted = (ruleRegistry, city, offers) => ruleRegistry
    .process(UnitsWanted, city, offers)
    .filter((wanted) => wanted !== null &&
    wanted.have < wanted.wanted &&
    offers.some(({ unit }) => unit === wanted.unit));
exports.unitsWanted = unitsWanted;
exports.default = UnitsWanted;
//# sourceMappingURL=UnitsWanted.js.map