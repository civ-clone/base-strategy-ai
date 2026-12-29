"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pursue = exports.nearest = void 0;
const Path_1 = require("@civ-clone/core-world-path/Path");
const reachable_1 = require("./reachable");
const nearest = (unit) => (a, b) => a.distanceFrom(unit.tile()) - b.distanceFrom(unit.tile());
exports.nearest = nearest;
// Whether a route that can pass through `tiles` can end at `tile`: where it ends may be a tile it couldn't pass through.
const isNear = (tiles, tile) => tiles.has(tile) ||
    tile.getNeighbours().some((neighbour) => tiles.has(neighbour));
// Sets `unit` off for the first target in `ranked` it has a path to, and takes that target off `list`. Returns whether
//  there was one. `ranked` is sometimes `list` itself, sorted in place, and sometimes a sorted copy of part of it.
const pursue = (dependencies, memory, unit, list, ranked) => {
    // Only worked out if there's a target to check.
    let reachable, 
    // Where a search that found no route says the unit can go, past what holds it in (another player's units, cities or
    //  borders), which its terrain says nothing of.
    explored = null;
    for (const targetTile of ranked) {
        // Already there: a search would find nothing worth following. Nor where the rules keep the unit out (`CanEnter`),
        //  where no route leads (civ-clone/web-renderer#1897).
        if (targetTile === unit.tile() ||
            !(0, reachable_1.mayEnter)(unit, targetTile, dependencies.ruleRegistry)) {
            continue;
        }
        if (reachable === undefined) {
            reachable = (0, reachable_1.default)(unit, dependencies.turn.value());
        }
        // Out of reach: a search would cover everywhere the unit can go and find nothing.
        if (reachable !== null && !reachable.has(targetTile)) {
            continue;
        }
        // Nor beside anywhere it can go. Each such target had a search of its own, over all of the same tiles again.
        if (explored !== null && !isNear(explored, targetTile)) {
            continue;
        }
        const search = Path_1.default.search(unit, unit.tile(), targetTile, dependencies.pathFinderRegistry);
        if (search.path) {
            list.splice(list.indexOf(targetTile), 1);
            memory.unitPathData.set(unit, search.path);
            return true;
        }
        explored = search.explored;
    }
    return false;
};
exports.pursue = pursue;
exports.default = exports.pursue;
//# sourceMappingURL=mission.js.map