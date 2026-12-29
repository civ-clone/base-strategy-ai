"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productionFunding = exports.ProductionFunding = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// What `City`'s player, a computer player, puts from `PlayerTreasury` into what the city is building this turn, where
//  the rule set has them pay a little into each city every turn rather than buy a whole build: 0 shields for nothing.
//  `null` where the player buys as any other does, as with no rule (Civ1's).
class ProductionFunding extends Rule_1.default {
}
exports.ProductionFunding = ProductionFunding;
// The first rule's answer that isn't `null`, or `null`.
const productionFunding = (ruleRegistry, city, treasury) => {
    var _a;
    return (_a = ruleRegistry
        .process(ProductionFunding, city, treasury)
        .find((funding) => funding !== null)) !== null && _a !== void 0 ? _a : null;
};
exports.productionFunding = productionFunding;
exports.default = ProductionFunding;
//# sourceMappingURL=ProductionFunding.js.map