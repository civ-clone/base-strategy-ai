"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.scienceRateWanted = exports.ScienceRateWanted = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// The science rate, in tenths, the rule set has `Player` set for the turn ahead: the most any rule says. With no rule
//  (Civ1's), the computer players work it out themselves. Not asked of a player that has stopped researching.
class ScienceRateWanted extends Rule_1.default {
}
exports.ScienceRateWanted = ScienceRateWanted;
// The rate the rules want for `player`, from nothing to what the luxuries leave, or `null` with none.
const scienceRateWanted = (ruleRegistry, player, state) => {
    const wanted = ruleRegistry.process(ScienceRateWanted, player, state);
    return wanted.length > 0
        ? Math.max(0, Math.min(10 - state.luxuries, Math.max(...wanted)))
        : null;
};
exports.scienceRateWanted = scienceRateWanted;
exports.default = ScienceRateWanted;
//# sourceMappingURL=ScienceRateWanted.js.map