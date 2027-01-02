"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unitWorth = exports.UnitWorth = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// What a type of unit is worth to `City` for attacking with or defending with (`Attack` or `Defence`), to be weighed
//  against its cost: the most any rule says. `strength` is how much of that it has of itself. With no rule (Civ1's) it's
//  worth just that, so two units of 1 are as good as one of 2.
class UnitWorth extends Rule_1.default {
}
exports.UnitWorth = UnitWorth;
const unitWorth = (ruleRegistry, city, UnitType, YieldType, strength) => {
    const worth = ruleRegistry.process(UnitWorth, city, UnitType, YieldType, strength);
    return worth.length > 0 ? Math.max(...worth) : strength;
};
exports.unitWorth = unitWorth;
exports.default = UnitWorth;
//# sourceMappingURL=UnitWorth.js.map