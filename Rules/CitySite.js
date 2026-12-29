"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.citySiteWorth = exports.judgesCitySites = exports.CitySite = void 0;
const Rule_1 = require("@civ-clone/core-rule/Rule");
// How good a site for one of `Player`'s cities `Tile` is, by the rule set's own reckoning (Civ2's fertility and the
//  distance to the nearest city). The best answer counts. A rule set that registers any judges every site by them, and
//  has its computer players' Settlers go to a site they can reach before working the land; with none (Civ1's), the
//  computer players judge sites themselves, as they always have.
//
// It's asked of every tile a player knows at the start of each of its turns, so it should be quick to answer.
class CitySite extends Rule_1.default {
}
exports.CitySite = CitySite;
// Whether the rule set judges city sites itself.
const judgesCitySites = (ruleRegistry) => ruleRegistry.get(CitySite).length > 0;
exports.judgesCitySites = judgesCitySites;
// What the `CitySite` rules make of `tile` for `player`: the best worth above 0, one that isn't crowded before one that
//  is, or `null` where it's no site by any of them (or there are none: ask `judgesCitySites` first).
const citySiteWorth = (ruleRegistry, player, tile) => ruleRegistry
    .process(CitySite, player, tile)
    .reduce((best, site) => site.worth > 0 &&
    (best === null ||
        (best.crowded && !site.crowded) ||
        (best.crowded === site.crowded && site.worth > best.worth))
    ? site
    : best, null);
exports.citySiteWorth = citySiteWorth;
exports.default = CitySite;
//# sourceMappingURL=CitySite.js.map