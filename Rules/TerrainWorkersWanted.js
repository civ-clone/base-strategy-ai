"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.terrainWorkersWanted = exports.TerrainWorkersWanted = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// How many of `Player`'s Settlers the rule set keeps on terrain work while there are city sites for them to settle: the
//  most any rule says. With no rule (Civ1's), the computer players use their own number.
class TerrainWorkersWanted extends Rule_1.default {
}
exports.TerrainWorkersWanted = TerrainWorkersWanted;
// The number the rules want for `player`, or `null` with none.
const terrainWorkersWanted = (ruleRegistry, player) => {
    const wanted = ruleRegistry.process(TerrainWorkersWanted, player);
    return wanted.length > 0 ? Math.max(...wanted) : null;
};
exports.terrainWorkersWanted = terrainWorkersWanted;
exports.default = TerrainWorkersWanted;
//# sourceMappingURL=TerrainWorkersWanted.js.map