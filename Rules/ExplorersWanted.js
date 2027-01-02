"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.explorersWanted = exports.ExplorersWanted = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// How many of `Player`'s units the rule set has out exploring at once, at the most: the fewest any rule says. With no
//  rule (Civ1's), the computer players use their own number.
class ExplorersWanted extends Rule_1.default {
}
exports.ExplorersWanted = ExplorersWanted;
// The most the rules want out for `player`, or `null` with none.
const explorersWanted = (ruleRegistry, player) => {
    const wanted = ruleRegistry.process(ExplorersWanted, player);
    return wanted.length > 0 ? Math.min(...wanted) : null;
};
exports.explorersWanted = explorersWanted;
exports.default = ExplorersWanted;
//# sourceMappingURL=ExplorersWanted.js.map