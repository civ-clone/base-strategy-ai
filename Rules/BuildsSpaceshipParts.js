"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildsSpaceshipParts = exports.BuildsSpaceshipParts = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// Whether `City`, a computer player's whose player has a ship to add to, builds a part for it next rather than anything
//  else: any rule that says so is enough. With no rule (Civ1's), the computer players choose the cities themselves.
class BuildsSpaceshipParts extends Rule_1.default {
}
exports.BuildsSpaceshipParts = BuildsSpaceshipParts;
// What the rules say of `city`, or `null` with none.
const buildsSpaceshipParts = (ruleRegistry, city) => {
    const answers = ruleRegistry.process(BuildsSpaceshipParts, city);
    return answers.length > 0
        ? answers.some((builds) => builds)
        : null;
};
exports.buildsSpaceshipParts = buildsSpaceshipParts;
exports.default = BuildsSpaceshipParts;
//# sourceMappingURL=BuildsSpaceshipParts.js.map